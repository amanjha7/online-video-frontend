import { Injectable } from '@angular/core';
import { ApiService } from '../core/api.service';
import { Semester } from '../models/semester.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SemesterService {
  constructor(private api: ApiService) {}
  list(): Observable<Semester[]> { return this.api.get<Semester[]>('/semesters'); }
  create(payload: Partial<Semester>) { return this.api.post<Semester>('/semesters', payload); }
  update(id: string, payload: Partial<Semester>) { return this.api.put<Semester>(`/semesters/${id}`, payload); }
  delete(id: string) { return this.api.delete<void>(`/semesters/${id}`); }
}
