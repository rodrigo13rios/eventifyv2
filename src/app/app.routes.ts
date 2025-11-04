import { Routes } from '@angular/router';
import { EventList } from './pages/event-list/event-list';
import { EventForm } from './pages/event-form/event-form';
import { EventDetail } from './pages/event-detail/event-detail';

export const routes: Routes = [
  {path: 'event', component:EventList},
  {path: 'create', component:EventForm},
  {path: 'edit', component:EventForm},
  {path: '', redirectTo: '/event', pathMatch:'full'},
  {path: 'event/:id', component:EventDetail}
];
