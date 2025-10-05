import { Injectable } from '@angular/core';
import { ApiService } from '../core/api.service';
import { Subject } from '../models/subject.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SubjectService {
  constructor(private api: ApiService) {}
  listBySemester(semesterId: string): Observable<Subject[]> {
    return this.api.get<Subject[]>(`/subjects/semester/${semesterId}`);
  }
  create(payload: Partial<Subject>) { return this.api.post<Subject>('/subjects', payload); }
  update(id: string, payload: Partial<Subject>) { return this.api.put<Subject>(`/subjects/${id}`, payload); }
  delete(id: any) { return this.api.delete<void>(`/subjects/${id}`); }
  list(id:any){ return this.api.get<any>(`/subjects/semester/${id}`) }
}
