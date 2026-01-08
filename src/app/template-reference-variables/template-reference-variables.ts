import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-template-reference-variables',
  imports: [CommonModule],
  templateUrl: './template-reference-variables.html',
  styleUrl: './template-reference-variables.scss',
})
export class TemplateReferenceVariables {
  current = '';
  read(value: string) {
    this.current = value ?? '';
  }
}
