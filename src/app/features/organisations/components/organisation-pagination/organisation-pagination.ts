import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-organisation-pagination',
  imports: [],
  templateUrl: './organisation-pagination.html',
  styleUrl: './organisation-pagination.scss',
})
export class OrganisationPagination {
 readonly Math=Math;
 @Input() page=1; @Input() pages=1; @Input() pageSize=10; @Input() total=0; @Input() translate:(key:string)=>string=(key)=>key;
 @Output() pageChange=new EventEmitter<number>(); @Output() pageSizeChange=new EventEmitter<number>();
}
