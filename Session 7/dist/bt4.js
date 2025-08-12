"use strict";
class Person {
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Tên ${this.name}, ID: ${this.id}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Tên: ${this.name}, Môn học: ${this.subject}`);
    }
}
const sv2 = new Student("Nguyễn Văn A", 1);
const gv1 = new Teacher("Trần thị B", "English");
sv2.displayInfo();
gv1.displayInfo();
