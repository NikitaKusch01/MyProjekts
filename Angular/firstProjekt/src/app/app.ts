import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Maschenpanel } from './components/maschenpanel/maschenpanel';
import { Projektanleitungen } from './components/projektanleitungen/projektanleitungen';
import { Kleidung } from './pages/kleidung/kleidung';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('firstProjekt');
}
