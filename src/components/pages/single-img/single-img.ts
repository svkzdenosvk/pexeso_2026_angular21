import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IMAGES, IMAGE_LABELS } from '../../../app/image-data'; //this will be part of angular redux

@Component({
  selector: 'app-single-img',
  imports: [CommonModule, RouterLink],
  templateUrl: './single-img.html',
  styleUrl: './single-img.css',
})
export class SingleImg {
  title = 'Detail obrázka';
  name: string | null = null;
  displayName = '';
  error = false;

  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe((params) => {
      const n = params.get('name');
      this.name = n;
      if (n && IMAGES.includes(n)) {
        this.error = false;
        this.displayName = IMAGE_LABELS[n] || n;
        // this.title = this.displayName;
      } else {
        this.error = true;
        this.displayName = '';
      }
    });
  }
}
