class Vehicle {
    protected name : string
    protected speed :number
    protected id : number
    constructor(name: string, speed : number, id: number){
        this.name= name
        this.speed = speed
        this.id = id
    }
    slowDown(speed : number):void{
        this.speed = speed
    }
    speedUp(speed :number):void{
        this.speed = speed
    }
    showSpeed():void{
        console.log(`Tốc độ hiện tại: ${this.speed}`);
    }
}
class Bicycle extends Vehicle{
    gear :number
    constructor(name: string, speed :number, id: number, gear: number){
        super(name, speed, id)
        this.gear = gear
    }
}
const vehicle1 = new Bicycle("Axer", 30 , 1 , 5 );
vehicle1.speedUp(50);
vehicle1.showSpeed();
vehicle1.slowDown(20);
vehicle1.showSpeed();