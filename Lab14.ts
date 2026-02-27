class Student {
  public name: string;
  public age: number;
  private rollNo: number;
  readonly id: number;

  constructor(name: string, age: number, rollNo: number, id: number) {
    this.name = name;
    this.age = age;
    this.rollNo = rollNo;
    this.id = id;
  }

  showRollNo(): void {
    console.log("Roll No:", this.rollNo);
  }
}


const student = new Student("keerthana", 19, 101, 5001);


console.log(student.name);
console.log(student.age);
console.log(student.id);
student.showRollNo();