const PORT = 3000;

const DATABASE_URL = 'mongodb://localhost:27017/mydb';

const isProduction = process.env.NODE_ENV === 'production';

function getEnvironmentInfo() {
  return {
    port: PORT,
    databaseUrl: DATABASE_URL,
    isProduction,
    nodeEnv: process.env.NODE_ENV || 'development',
  };
}

module.exports = {
  PORT,
  DATABASE_URL,
  isProduction,
  getEnvironmentInfo,
};
