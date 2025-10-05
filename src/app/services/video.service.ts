import { Injectable } from '@angular/core';
import { ApiService } from '../core/api.service';
import { Video } from '../models/video.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class VideoService {
  constructor(private api: ApiService) {}
  listBySubject(subjectId: string): Observable<Video[]> {
    return this.api.get<Video[]>(`/videos/subject/${subjectId}`);
  }
  create(payload: Partial<Video>) { return this.api.post<Video>('/videos', payload); }
  update(id: string, payload: Partial<Video>) { return this.api.put<Video>(`/videos/${id}`, payload); }
  delete(id: string) { return this.api.delete<void>(`/videos/${id}`); }
  get(id: string) { return this.api.get<Video>(`/videos/${id}`); }
}
