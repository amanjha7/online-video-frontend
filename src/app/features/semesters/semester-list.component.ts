import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { SemesterService } from '../../services/semester.service';
import { Semester } from '../../models/semester.model';
import { SemesterFormComponent } from './semester-form.component';
import { MatCard, MatCardActions, MatCardTitle } from '@angular/material/card';

@Component({
  selector: 'app-semester-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatListModule, MatButtonModule, MatDialogModule, MatCard, MatCardTitle, MatCardActions],
  templateUrl: './semester-list.component.html',
  styleUrls: ['./semester-list.component.scss']
})
export class SemesterListComponent implements OnInit {
  semesters: Semester[] = [];

  constructor(private semesterService: SemesterService, private dialog: MatDialog) {}

  ngOnInit() {
    this.loadSemesters();
  }

  loadSemesters() {
    this.semesterService.list().subscribe((data: Semester[]) => this.semesters = data);
  }

  openAddSemester() {
    const dialogRef = this.dialog.open(SemesterFormComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe((result:any) => {
      if (result) {
        this.loadSemesters();
      }
    });
  }
}
