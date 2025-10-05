import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { SubjectService } from '../../services/subject.service';
import { Subject } from '../../models/subject.model';

@Component({
  selector: 'app-subject-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './subject-form.component.html',
  styleUrls: ['./subject-form.component.scss']
})
export class SubjectFormComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    protected dialogRef: MatDialogRef<SubjectFormComponent>,
    private subjectService: SubjectService,
    @Inject(MAT_DIALOG_DATA) public data: { semesterId: string; subject?: Subject }
  ) {
    this.form = this.fb.group({
      name: [data.subject?.name || '', Validators.required]
    });
  }

  save() {
    if (this.form.invalid) return;

    const payload = {...this.form.value, title: this.form.value.name, semester: this.data.semesterId};

    if (this.data.subject) {
      this.subjectService
        .update( this.data.subject._id!, payload)
        .subscribe(() => this.dialogRef.close(true));
    } else {
      this.subjectService
        .create( payload)
        .subscribe(() => this.dialogRef.close(true));
    }
  }
}
