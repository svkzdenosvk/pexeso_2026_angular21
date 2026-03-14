import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface LevelInfo { name: string; description: string; }

@Component({
  selector: 'app-rules',
  imports: [CommonModule],
  templateUrl: './rules.html',
  styleUrl: './rules.css',
})
export class Rules {
  title = 'Pravidlá';
  principleText = 'Hľadať zhodný pár obrázkov pod obrázkom jokera.';
  principleImage = '/pictures/joker.jpg';

  levelsSectionData: LevelInfo[] = [
    { name: 'Ľahký', description: 'Klasické pexeso ako v reálnom živote.' },
    { name: 'Stredný ', description: 'Usporiadanie neuhádnutých obrázkov sa mieša po každom neuhádnutom pokuse.' },
    { name: 'Ťažký ', description: 'Usporiadanie obrázkov uhádnutých aj neuhádnutých sa mieša takmer každú polsekundu.' },
  ];
}
