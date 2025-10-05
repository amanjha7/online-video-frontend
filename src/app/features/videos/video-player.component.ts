import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { Video } from '../../models/video.model';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule, MatDialogModule],
  template: `
    <h2 mat-dialog-title>{{ data.title }}</h2>
    <mat-dialog-content>
      <div *ngIf="isYouTube(data.url)">
        <iframe [src]="youtubeUrl" width="100%" height="480" frameborder="0" allowfullscreen></iframe>
      </div>

      <div *ngIf="isVimeo(data.url)">
        <iframe [src]="vimeoUrl" width="100%" height="480" frameborder="0"
          allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
      </div>

      <div *ngIf="isDirectVideo(data.url)">
        <video #videoPlayer width="100%" height="480" controls [src]="data.url"></video>
      </div>

      <p>{{ data.description }}</p>
    </mat-dialog-content>
  `
})
export class VideoPlayerComponent {
  youtubeUrl!: SafeResourceUrl;
  vimeoUrl!: SafeResourceUrl;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Video,
    private sanitizer: DomSanitizer
  ) {
    if (this.isYouTube(data.url)) {
      this.youtubeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.embedYouTubeUrl(data.url));
    }
    if (this.isVimeo(data.url)) {
      this.vimeoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.embedVimeoUrl(data.url));
    }
  }

  isYouTube(url: string) {
    return /youtube\.com|youtu\.be/.test(url);
  }

  embedYouTubeUrl(url: string) {
    const idMatch = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
    const id = idMatch ? idMatch[1] : '';
    return `https://www.youtube.com/embed/${id}?rel=0&autoplay=0`;
  }

  isVimeo(url: string) {
    return /vimeo\.com/.test(url);
  }

  embedVimeoUrl(url: string) {
    // Preserve the original Vimeo query string if present
    return url.replace('&speed=0', '&speed=1');
  }

  isDirectVideo(url: string) {
    return /\.(mp4|webm|ogg)$/i.test(url);
  }
}
