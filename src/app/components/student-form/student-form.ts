import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnInit {

  studentForm: FormGroup;
  isEditMode = false;
  studentId = 0;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.studentForm = this.fb.group({
      fullName: ['', [
        Validators.required,
        Validators.minLength(2)
      ]],
      email: ['', [
        Validators.required,
        Validators.email
      ]],
      course: ['', Validators.required],
      age: ['', [
        Validators.required,
        Validators.min(16),
        Validators.max(100)
      ]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {
      this.studentId = Number(id);

      const student =
        this.studentService.getStudentById(this.studentId);

      if (student) {
        this.isEditMode = true;
        this.studentForm.patchValue(student);
      } else {
        this.errorMessage = 'Student not found.';
      }
    }
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const formValue = this.studentForm.value;

    const studentData = {
      fullName: String(formValue.fullName).trim(),
      email: String(formValue.email).trim(),
      course: String(formValue.course).trim(),
      age: Number(formValue.age)
    };

    if (
      studentData.fullName.length < 2 ||
      !studentData.course
    ) {
      this.errorMessage = 'Please enter valid student details.';
      return;
    }

    const emailExists = this.studentService
      .getStudents()
      .some(student =>
        student.email.toLowerCase() ===
          studentData.email.toLowerCase() &&
        student.id !== this.studentId
      );

    if (emailExists) {
      this.errorMessage = 'This email is already registered.';
      return;
    }

    if (this.isEditMode) {
      this.studentService.updateStudent({
        id: this.studentId,
        ...studentData
      });
    } else {
      this.studentService.addStudent(studentData);
    }

    this.router.navigate(['/students'], {
      state: {
        message: this.isEditMode
          ? 'Student updated successfully!'
          : 'Student added successfully!'
      }
    });
  }
}