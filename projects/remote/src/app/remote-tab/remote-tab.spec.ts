import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemoteTab } from './remote-tab';

describe('RemoteTab', () => {
  let component: RemoteTab;
  let fixture: ComponentFixture<RemoteTab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemoteTab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemoteTab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
