import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-maschenpanel',
  imports: [],
  templateUrl: './maschenpanel.html',
  styleUrl: './maschenpanel.css',
})
export class Maschenpanel {
  @Input() img:string='/assets/pictures/shikonoko.png';
  @Input() ueberschrift:string='Überschrift';
  @Input() beschreibung:string='Beschreibung';
  @Input() link:string='Link';
  @Input() linkname:string='Linkname';
}
