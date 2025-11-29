const Car = require('./Car');

const car1 = new Car('Toyota', 'Corolla', 2020);
const car2 = new Car('Tesla', 'Model 3', 2023);

console.log(car1.getInfo());
car1.drive();

console.log(car2.getInfo());
car2.drive();
