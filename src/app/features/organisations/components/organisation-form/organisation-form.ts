import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-organisation-form',
  imports: [ReactiveFormsModule],
  templateUrl: './organisation-form.html',
  styleUrl: './organisation-form.scss',
})
export class OrganisationForm {
 @Input() form!:FormGroup; @Input() statuses:string[]=[]; @Input() translate:(key:string)=>string=(key)=>key;
 @Input() showError:(key:string)=>boolean=()=>false; @Input() message:(key:string)=>string=()=>'';
 @Output() save=new EventEmitter<void>(); @Output() cancel=new EventEmitter<void>();
}
