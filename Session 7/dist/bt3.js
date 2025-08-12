"use strict";
class CAnimal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Tên con vật: ${this.name}`);
    }
}
class Dog extends CAnimal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        console.log("gâu gâu");
    }
}
class Cat extends CAnimal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        console.log("meo meo");
    }
}
const dog = new Dog("Sú gơ");
const cat = new Cat("Mỹ Diệu");
dog.printName();
cat.printName();
