abstract class CAnimal{
    name: string;
    abstract makeNoise():void;
    constructor(name : string){
        this.name = name;
    }
    printName():void{
        console.log(`Tên con vật: ${this.name}`);
    }
}
class Dog extends CAnimal{
    constructor(name : string){
        super(name)
    }
    makeNoise():void{
        console.log("gâu gâu");
    }
}
class Cat extends CAnimal{
    constructor(name:string){
        super(name)
    }
    makeNoise(): void {
        console.log("meo meo");
    }
}
const dog = new Dog("Sú gơ")
const cat = new Cat("Mỹ Diệu")
dog.printName()
cat.printName()