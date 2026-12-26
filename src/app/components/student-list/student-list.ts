import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];
  searchText = '';
  successMessage = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();

    const message = history.state?.message;

    if (typeof message === 'string') {
      this.successMessage = message;
    }
  }

  loadStudents(): void {
    this.students =
      this.studentService.searchStudents(this.searchText);
  }

  searchStudents(): void {
    this.loadStudents();
  }

  deleteStudent(id: number): void {
    const confirmed = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmed) {
      this.studentService.deleteStudent(id);
      this.loadStudents();

      this.successMessage = 'Student deleted successfully!';
    }
  }
}