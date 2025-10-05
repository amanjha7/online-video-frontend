import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { SemesterService } from '../../services/semester.service';
import { Semester } from '../../models/semester.model';

@Component({
  selector: 'app-semester-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './semester-form.component.html',
  styleUrls: ['./semester-form.component.scss']
})
export class SemesterFormComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    protected dialogRef: MatDialogRef<SemesterFormComponent>,
    private semesterService: SemesterService,
    @Inject(MAT_DIALOG_DATA) public data?: { semester?: Semester }
  ) {
    this.form = this.fb.group({
      name: [data?.semester?.name || '', Validators.required],
      description: [data?.semester?.description || '']
    });
  }

  save() {
    if (this.form.invalid) return;

    const payload = this.form.value;

    if (this.data?.semester) {
      // Edit existing semester
      this.semesterService.update(this.data.semester._id!, payload)
        .subscribe(() => this.dialogRef.close(true));
    } else {
      // Create new semester
      this.semesterService.create(payload)
        .subscribe(() => this.dialogRef.close(true));
    }
  }
}
