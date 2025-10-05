import { Component, EventEmitter, Input, Output, OnChanges, Inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { VideoService } from '../../services/video.service';
import { Video } from '../../models/video.model';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-video-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './video-form.component.html',
  styleUrls: ['./video-form.component.scss']
})
export class VideoFormComponent implements OnChanges {

  @Input() subjectId!: string;
  @Input() editing?: Video | null;
  @Output() saved = new EventEmitter<void>();

  f: FormGroup;
  constructor(private fb: FormBuilder, private vs: VideoService,
     private dialogRef: MatDialogRef<VideoFormComponent>,
     @Inject(MAT_DIALOG_DATA) public data: { subjectId: string; video?: Video }

  ) {
    this.f = this.fb.group({
      title: ['', Validators.required],
      url: ['', Validators.required],
      description: ['']
    });
  }

  ngOnChanges() {
    if (this.editing) this.f.patchValue(this.editing);
  }

  save() {
    if (this.f.invalid) return;

    const payload = { ...this.f.value, subject: this.data.subjectId };

    if (this.editing?._id) {
      this.vs.update(this.editing._id, payload).subscribe(() => this.dialogRef.close(true));
    } else {
      this.vs.create(payload).subscribe(() => this.dialogRef.close(true));
    }
  }
}
