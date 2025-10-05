import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { SubjectService } from '../../services/subject.service';
import { Subject } from '../../models/subject.model';
import { SubjectFormComponent } from './subject-form.component';
import { MatCard, MatCardActions, MatCardHeader, MatCardTitle } from '@angular/material/card';

@Component({
  selector: 'app-subject-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatListModule, MatButtonModule, MatIconModule, MatDialogModule, MatCard, MatCardTitle, MatCardHeader, MatCardActions],
  templateUrl: './subject-list.component.html',
  styleUrls: ['./subject-list.component.scss']
})
export class SubjectListComponent implements OnInit {
  semesterId!: string;
  subjects: any = [];

  constructor(
    private subjectService: SubjectService,
    private route: ActivatedRoute,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.semesterId = this.route.snapshot.paramMap.get('semesterId')!;
    this.loadSubjects();
  }

  loadSubjects() {
    this.subjectService.list(this.semesterId).subscribe((data:any) => this.subjects = data);
  }

  openForm(subject?: Subject) {
    const dialogRef = this.dialog.open(SubjectFormComponent, {
      width: '400px',
      data: { semesterId: this.semesterId, subject }
    });
    dialogRef.afterClosed().subscribe((result:any) => {
      if (result) this.loadSubjects();
    });
  }

  deleteSubject(subjectId: string) {
    this.subjectService.delete( subjectId).subscribe(() => this.loadSubjects());
  }
}
