module.exports = function () {
    console.log('Main function from advancedExports called');
};

exports.helper = function () {
    console.log('Helper function called');
};

module.exports.helper = exports.helper;

module.exports.config = {
    appName: 'Advanced Exports Demo',
    version: '1.0.0',
};