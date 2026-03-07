import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-single-img',
  imports: [],
  templateUrl: './single-img.html',
  styleUrl: './single-img.css',
})
export class SingleImg {
  title = 'Detail obrázka';
  name: string | null = null;

  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe(params => {
      this.name = params.get('name');
    });
  }
}