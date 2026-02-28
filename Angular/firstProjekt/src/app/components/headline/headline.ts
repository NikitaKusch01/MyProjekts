import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-headline',
  imports: [],
  templateUrl: './headline.html',
  styleUrl: './headline.css',
})
export class Headline {
  @Input() seitenueberschrift:string='Überschrift';
}
