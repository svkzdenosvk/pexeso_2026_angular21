import { Component } from '@angular/core';
import { Footer } from '../../page_parts/footer/footer/footer';
import { MainNav } from '../../page_parts/main-nav/main-nav';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-pexeso-info-layout',
  imports: [Footer, MainNav, RouterModule],
  templateUrl: './pexeso-info-layout.html',
  styleUrl: './pexeso-info-layout.css',
})
export class PexesoInfoLayout {

}
