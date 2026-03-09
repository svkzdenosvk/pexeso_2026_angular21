import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-images',
  imports: [CommonModule, RouterLink],
  templateUrl: './images.html',
  styleUrl: './images.css',
})
export class Images {
  title = 'Hracie obrázky';

  // list of image identifiers (without extension)
  imgNames: string[] = [
    "drop",
    "wood",
    "lightning",
    "wind",
    "vibration",
    "sun",
    "space",
    "sea",
  ];

  /** helper for routerLink binding (optional) */
  detailLink(name: string) {
    return ["/about-game/images", name];
  }
}

