const config = require('./config');

const envInfo = config.getEnvironmentInfo();

console.log('Environment info:');
console.log('PORT:', config.PORT);
console.log('DATABASE_URL:', config.DATABASE_URL);
console.log('isProduction:', config.isProduction);
console.log('Full object:', envInfo);
