const { User, validateUser, ROLES } = require('./userService');

const user = new User('Alice', 'student');

const isValid = validateUser(user);
console.log('User valid:', isValid);

console.log('Available roles:', ROLES);
