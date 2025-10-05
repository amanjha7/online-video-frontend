import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { VideoService } from '../../services/video.service';
import { Video } from '../../models/video.model';
import { VideoPlayerComponent } from './video-player.component';
import { VideoFormComponent } from './video-form.component';
import { MatCard, MatCardActions, MatCardHeader, MatCardTitle } from '@angular/material/card';

@Component({
  selector: 'app-video-list',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatListModule, MatIconModule, MatButtonModule, MatCard, MatCardActions, MatCardTitle, MatCardHeader],
  templateUrl: './video-list.component.html',
  styleUrls: ['./video-list.component.scss']
})
export class VideoListComponent implements OnInit {
  subjectId!: string;
  videos: Video[] = [];

  constructor(private vs: VideoService, private dialog: MatDialog, private route: ActivatedRoute) {}

  ngOnInit() { 
    this.subjectId = this.route.snapshot.paramMap.get('subjectId')!;
    this.load();
  }

  load() {
    if (!this.subjectId) return;
    this.vs.listBySubject(this.subjectId).subscribe((v: Video[]) => this.videos = v);
  }

  play(video: Video) {
    this.dialog.open(VideoPlayerComponent, { data: video, width: '90vw',
    maxWidth: '1200px',    // optional: cap at 1200px
    height: '90vh',        // 90% of viewport height
    panelClass: 'video-dialog-panel'
     });
  }

  edit(video: Video) {
    this.openForm(video);
  }

  remove(video: Video) {
    if (confirm('Delete this video?')) {
      this.vs.delete(video._id!).subscribe(() => this.load());
    }
  }

  addVideo() {
    this.openForm();
  }

  private openForm(video?: Video) {
    const dialogRef = this.dialog.open(VideoFormComponent, {
      width: '600px',
      data: { subjectId: this.subjectId, video }
    });
    dialogRef.afterClosed().subscribe((result:any) => {
      if (result) this.load();
    });
  }
}
