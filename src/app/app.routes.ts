import { Routes } from '@angular/router';
import { SemesterListComponent } from './features/semesters/semester-list.component';
import { SubjectListComponent } from './features/subjects/subject-list.component';
import { VideoListComponent } from './features/videos/video-list.component';

export const appRoutes: Routes = [
  { path: '', component: SemesterListComponent },
  { path: 'semester/:semesterId/subjects', component: SubjectListComponent },
  { path: 'subject/:subjectId/videos', component: VideoListComponent }
];
