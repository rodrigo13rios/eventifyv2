import { Component, inject } from '@angular/core';
import { Event } from '../../services/event';
import { IEvent } from '../../models/event.models';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-event-list',
  imports: [RouterLink],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  eventService = inject(Event);
  events = this.eventService.events;
  private router = inject(Router);

  deleteEvent(id: string){
    if(confirm('¿Estas seguro de que quieres eliminar a este usuario?')){
      this.eventService.delete(id).subscribe(()=>{
        console.log(`Usuario con id ${id} eliminado.`)
      });
    }
  }

  editEvent(event: IEvent){
    this.eventService.selectEventToEdit(event);
    this.router.navigate(['/edit']);

  }
}
