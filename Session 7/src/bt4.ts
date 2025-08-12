abstract class Person {
    name :string
    constructor(name: string){
        this.name = name
    }
    abstract displayInfo():void 
}
class Student extends Person{
    id :number 
    constructor(name :string , id: number){
        super(name);
        this.id = id
    }
    displayInfo(): void {
        console.log(`Tên ${this.name}, ID: ${this.id}`);
    }
}
class Teacher extends Person{
    subject : string
    constructor(name: string, subject :string){
        super(name)
        this.subject = subject
    }
    displayInfo(): void {
        console.log(`Tên: ${this.name}, Môn học: ${this.subject}`);
        
    }
}
const sv2 = new Student ("Nguyễn Văn A", 1)
const gv1 = new Teacher("Trần thị B", "English")
sv2.displayInfo();
gv1.displayInfo();