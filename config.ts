// Settings come from environment variables when hosted, and fall back to
// config.json (not committed) for local development.
let fileConfig: any = {};
try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    fileConfig = require('./config.json');
} catch {
    // config.json is not present on the hosting server
}

const fileDb = fileConfig.database || {};

const config = {
    database: {
        // 'mysql' (default) or 'sqlite' for the hosted demo
        dialect: process.env.DB_DIALECT || fileDb.dialect || 'mysql',
        host: process.env.DB_HOST || fileDb.host || 'localhost',
        port: Number(process.env.DB_PORT || fileDb.port || 3306),
        user: process.env.DB_USER || fileDb.user || 'root',
        password: process.env.DB_PASSWORD ?? fileDb.password ?? '',
        database: process.env.DB_NAME || fileDb.database || 'node_mysql_api',
        storage: process.env.DB_STORAGE || ':memory:'
    },
    secret: process.env.JWT_SECRET || fileConfig.secret || 'demo-secret-change-me',
    emailFrom: process.env.EMAIL_FROM || fileConfig.emailFrom || 'no-reply@example.com',
    smtpOptions: fileConfig.smtpOptions || null,
    // Demo mode: mark new accounts as verified so visitors can log in without email
    autoVerify: process.env.AUTO_VERIFY === 'true'
};

export default config;
