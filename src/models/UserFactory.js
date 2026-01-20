import { Student, Teacher } from './User';

export class UserFactory {
  static createUser(type, id, name) {
    if (type === 'Student') return new Student(id, name);
    if (type === 'Teacher') return new Teacher(id, name);
    throw new Error("Invalid User Type");
  }
}