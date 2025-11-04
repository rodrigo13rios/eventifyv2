import { HttpClient } from '@angular/common/http';
import { IEvent, INewEvent } from './../models/event.models';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Event {
  private apiUrl = 'http://localhost:3000/events';

  private eventState = signal<IEvent[]>([]);
  private eventToEditState = signal<IEvent | null>(null);

  public events = this.eventState.asReadonly();
  public eventsToEdit = this.eventToEditState.asReadonly();

  private http = inject(HttpClient);

  private getEvents(){
    this.http.get<IEvent[]>(this.apiUrl).subscribe(data=>{
      this.eventState.set(data);
    });
  }

  constructor(){
    this.getEvents();
  }

  post(event : INewEvent):Observable<IEvent>{
    return this.http.post<IEvent>(this.apiUrl, event).pipe(
      tap( newEvent=> {
        this.eventState.update(currentEvents=> [...currentEvents, newEvent])
      })
    )
  }

  delete(id: string): Observable<any>{
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(()=>{
        this.eventState.update(currentEvents=>
          currentEvents.filter(event=>event.id !== id)
        )
      })
    )
  }

  update(eventToUpdate: IEvent): Observable<IEvent>{
    return this.http.put<IEvent>(`${this.apiUrl}/${eventToUpdate.id}`,eventToUpdate).pipe(
      tap(updatedEvent =>{
        this.eventState.update(currentEvents =>
          currentEvents.map(event=>
            event.id === updatedEvent.id ? updatedEvent : event
          )
        );
      })
    );
  }

  selectEventToEdit(event: IEvent){
    this.eventToEditState.set(event);
  }

  clearEventToEdit(){
    this.eventToEditState.set(null);
  }
}
