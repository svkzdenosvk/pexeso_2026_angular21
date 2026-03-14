import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

type Level = 'easy' | 'medium' | 'hard';
type ImgCount = 4 | 6 | 8 | 12;

interface LevelOption {
  value: Level;
  label: string;
}

@Component({
  selector: 'app-settings-page',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.css',
})
export class SettingsPage {
  title = 'Nastavenia';
  settingsForm: FormGroup;
  error: string | null = null;

  levels: LevelOption[] = [
    { value: 'easy', label: 'ľatko' },
    { value: 'medium', label: 'Stredné' },
    { value: 'hard', label: 'Tťažké' },
  ];

  imgCountValues: ImgCount[] = [4, 6, 8, 12];

  constructor(private fb: FormBuilder) {
    this.settingsForm = this.fb.group({
      level: ['easy'],
      imageCount: [4],
    });
  }

  onSubmit() {
    const formValue = this.settingsForm.value;
    console.log('Form submitted:', formValue);
    // add your game logic here
  }
}
