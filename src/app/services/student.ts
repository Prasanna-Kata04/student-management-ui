import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [
    {
      id: 1,
      fullName: 'Rahul Sharma',
      email: 'rahul@example.com',
      course: 'Java',
      age: 22
    },
    {
      id: 2,
      fullName: 'Priya Reddy',
      email: 'priya@example.com',
      course: 'Angular',
      age: 21
    }
  ];

  private nextId = 3;

  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find(student => student.id === id);
  }

  addStudent(student: Omit<Student, 'id'>): void {
    this.students.push({
      ...student,
      id: this.nextId++
    });
  }

  updateStudent(updatedStudent: Student): void {
    const index = this.students.findIndex(
      student => student.id === updatedStudent.id
    );

    if (index !== -1) {
      this.students[index] = { ...updatedStudent };
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(
      student => student.id !== id
    );
  }

  searchStudents(keyword: string): Student[] {
    const search = keyword.toLowerCase().trim();

    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }

  getTotalStudents(): number {
    return this.students.length;
  }
}