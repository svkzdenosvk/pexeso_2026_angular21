import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AboutNav } from '../../page_parts/about-nav/about-nav';

@Component({
  selector: 'app-about-layout',
  imports: [RouterModule, AboutNav],
  templateUrl: './about-layout.html',
  styleUrl: './about-layout.css',
})
export class AboutLayout {

}
