import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-organisation-filters',
  imports: [],
  templateUrl: './organisation-filters.html',
  styleUrl: './organisation-filters.scss',
})
export class OrganisationFilters {
 @Input() query=''; @Input() status='all'; @Input() statuses: string[]=[]; @Input() translate:(key:string)=>string=(key)=>key;
 @Output() searchChange=new EventEmitter<string>(); @Output() statusChange=new EventEmitter<string>();
}
