// test.js

const advanced = require('./advancedExports');

console.log('Imported value:', advanced);
console.log('Type of advanced:', typeof advanced);
console.log('Type of advanced.helper:', typeof advanced.helper);
console.log('Config property:', advanced.config);

advanced();
console.log('Config appName:', advanced.config.appName);
console.log('Config version:', advanced.config.version);