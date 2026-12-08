import config from '../config';
import mysql from 'mysql2/promise';
import { Sequelize } from 'sequelize';
import accountModel from '../accounts/account.model';
import refreshTokenModel from '../accounts/refresh-token.model';

const db: any = {};
export default db;

db.ready = initialize().catch((err) => {
    console.error('Failed to initialize database:', err);
});

async function initialize() {
    const { dialect, host, port, user, password, database, storage } = config.database;
    let sequelize: Sequelize;

    if (dialect === 'sqlite') {
        // Hosted demo: self-contained SQLite database (resets when the server restarts)
        sequelize = new Sequelize({ dialect: 'sqlite', storage, logging: false });
    } else {
        const connection = await mysql.createConnection({ host, port, user, password });

        // Create DB if it doesn't exist
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
        await connection.end();

        // Connect to DB
        sequelize = new Sequelize(database, user, password, { host, port, dialect: 'mysql' });
    }

    // Init models
    db.Account = accountModel(sequelize);
    db.RefreshToken = refreshTokenModel(sequelize);

    // Define relationships
    db.Account.hasMany(db.RefreshToken, { onDelete: 'CASCADE' });
    db.RefreshToken.belongsTo(db.Account);

    // Sync models with database
    await sequelize.sync();
}
