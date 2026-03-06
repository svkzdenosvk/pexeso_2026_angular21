import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PexesoInfoLayout } from './pexeso-info-layout';
import { Footer } from '../../page_parts/footer/footer/footer';
import { MainNav } from '../../page_parts/main-nav/main-nav';
import { RouterModule } from '@angular/router';


describe('PexesoInfoLayout', () => {
  let component: PexesoInfoLayout;
  let fixture: ComponentFixture<PexesoInfoLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PexesoInfoLayout, Footer, MainNav, RouterModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PexesoInfoLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
