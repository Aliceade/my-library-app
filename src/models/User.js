// Base Abstract Class
export class User {
  constructor(id, name) {
    if (this.constructor === User) throw new Error("Cannot instantiate abstract class");
    this.id = id;
    this.name = name;
    this.borrowedBooks = [];
  }

  // Observer Pattern: Method to receive notifications
  update(message) {
    console.log(`Notification for ${this.name}: ${message}`);
    alert(`Notification for ${this.name}: ${message}`);
  }
}

export class Student extends User {
  constructor(id, name) {
    super(id, name);
    this.type = "Student";
    this.borrowLimit = 5;
  }
}

export class Teacher extends User {
  constructor(id, name) {
    super(id, name);
    this.type = "Teacher";
    this.borrowLimit = 10;
  }
}