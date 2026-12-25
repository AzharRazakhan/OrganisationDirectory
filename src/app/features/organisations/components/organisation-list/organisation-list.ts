import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Organisation } from '../../../../core/models/organisation.model';

@Component({
  selector: 'app-organisation-list',
  imports: [DatePipe],
  templateUrl: './organisation-list.html',
  styleUrl: './organisation-list.scss',
})
export class OrganisationList {
 @Input() rows:Organisation[]=[]; @Input() sort:'name'|'created'='name'; @Input() ascending=true; @Input() translate:(key:string)=>string=(key)=>key;
 @Output() sortChange=new EventEmitter<'name'|'created'>();
}
