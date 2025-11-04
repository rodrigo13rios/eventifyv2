import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Event } from '../../services/event';
import { IEvent, INewEvent } from '../../models/event.models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-event-form',
  imports: [ReactiveFormsModule],
  templateUrl: './event-form.html',
  styleUrl: './event-form.css',
})
export class EventForm {

  private fb = inject(FormBuilder);
  eventService = inject(Event);

  isEditMode = signal(false);
  private eventToEdit: IEvent | null = null;

  private router = inject(Router);

  form = this.fb.nonNullable.group(
    {
      name: ['',[Validators.required, Validators.minLength(3)]],
      date: ['',[Validators.required]],
      category: ['',[Validators.required]],
      description: ['',[Validators.required]]
    }
  )

  constructor(){
    effect(()=>{
      this.eventToEdit = this.eventService.eventsToEdit();
      if(this.eventToEdit){
        this.isEditMode.set(true);
        this.form.patchValue({
          name: this.eventToEdit.name,
          date: this.eventToEdit.date,
          category: this.eventToEdit.category,
          description: this.eventToEdit.description
        });
      } else{
        this.isEditMode.set(false);
        this.form.reset();
      }
    });
  }

  saveEvent(){
    if(this.form.invalid){
      return;
    }
    const formValue: INewEvent = this.form.getRawValue();

    if(this.isEditMode() && this.eventToEdit){
      const updatedEvent = {...this.eventToEdit,...formValue};
      this.eventService.update(updatedEvent).subscribe(()=>{
        console.log("Evento Actualizado");
        this.eventService.clearEventToEdit();
        this.reditect();
      });
    } else{
      this.eventService.post(formValue).subscribe(()=>{
        console.log("Evento Registrado");
        this.form.reset();
        this.reditect();
      });
    }
  }

  cancelEdit(){
    this.eventService.clearEventToEdit();
  }

  reditect(){
    this.router.navigate(['/event']);
  }
}
