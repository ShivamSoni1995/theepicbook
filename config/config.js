'use strict';

const parseBoolean = (value, defaultValue = false) => {
  if (value === undefined) {
    return defaultValue;
  }

  return String(value).toLowerCase() === 'true';
};

const buildConfig = (databaseName) => {
  const config = {
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || null,
    database: databaseName,
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql'
  };

  if (parseBoolean(process.env.DB_SSL, false)) {
    config.dialectOptions = {
      ssl: {
        rejectUnauthorized: parseBoolean(process.env.DB_SSL_REJECT_UNAUTHORIZED, true)
      }
    };
  }

  return config;
};

const sharedUrlConfig = {
  use_env_variable: 'DATABASE_URL',
  dialect: 'mysql'
};

if (parseBoolean(process.env.DB_SSL, false)) {
  sharedUrlConfig.dialectOptions = {
    ssl: {
      rejectUnauthorized: parseBoolean(process.env.DB_SSL_REJECT_UNAUTHORIZED, true)
    }
  };
}

module.exports = {
  development: process.env.DATABASE_URL
    ? { ...sharedUrlConfig }
    : buildConfig(process.env.DB_NAME || 'bookstore'),
  test: process.env.DATABASE_URL_TEST
    ? { ...sharedUrlConfig, use_env_variable: 'DATABASE_URL_TEST' }
    : buildConfig(process.env.DB_NAME_TEST || 'database_test'),
  production: process.env.DATABASE_URL
    ? { ...sharedUrlConfig }
    : buildConfig(process.env.DB_NAME || 'bookstore')
};
