import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganisationPagination } from './organisation-pagination';

describe('OrganisationPagination', () => {
  let component: OrganisationPagination;
  let fixture: ComponentFixture<OrganisationPagination>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganisationPagination]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrganisationPagination);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
