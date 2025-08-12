"use strict";
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(speed) {
        this.speed = speed;
    }
    speedUp(speed) {
        this.speed = speed;
    }
    showSpeed() {
        console.log(`Tốc độ hiện tại: ${this.speed}`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
}
const vehicle1 = new Bicycle("Axer", 30, 1, 5);
vehicle1.speedUp(50);
vehicle1.showSpeed();
vehicle1.slowDown(20);
vehicle1.showSpeed();
