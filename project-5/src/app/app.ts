import { Component } from '@angular/core';
import { GeneralModule } from './general/general-module';

@Component({
  selector: 'app-root',
  imports: [GeneralModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
