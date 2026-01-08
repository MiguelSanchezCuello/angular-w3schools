import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TemplateReferenceVariables } from './template-reference-variables/template-reference-variables';

@Component({
  selector: 'app-root',
  imports: [CommonModule, TemplateReferenceVariables],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  name = 'World';
  title = 'Templates & Interpolation';
  val = '';
}
