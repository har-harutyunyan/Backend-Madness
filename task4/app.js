const utils = require('./utils');

const today = new Date();
console.log('Today is:', utils.date(today));

const n = utils.random(1, 10);
console.log('Random number between 1 and 10:', n);

utils.logger('Application finished successfully.');
