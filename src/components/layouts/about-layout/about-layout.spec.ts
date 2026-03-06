import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutLayout } from './about-layout';
import { RouterModule } from '@angular/router';
import { AboutNav } from '../../page_parts/about-nav/about-nav';


describe('AboutLayout', () => {
  let component: AboutLayout;
  let fixture: ComponentFixture<AboutLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutLayout, RouterModule, AboutNav]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
