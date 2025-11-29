class Car {
    constructor(brand, model, year) {
      this.brand = brand;
      this.model = model;
      this.year = year;
    }
  
    getInfo() {
      return `${this.year} ${this.brand} ${this.model}`;
    }
  
    drive() {
      console.log(`${this.getInfo()} is now driving...`);
    }
  }

  module.exports = Car;
  