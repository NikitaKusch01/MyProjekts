import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-projektanleitungen',
  imports: [],
  templateUrl: './projektanleitungen.html',
  styleUrl: './projektanleitungen.css',
})
export class Projektanleitungen {
  @Input() img:string='/assets/pictures/shikonoko.png';
  @Input() ueberschrift:string='Überschrift';
  @Input() beschreibung:string='Beschreibung';
  @Input() link:string='Link';
  @Input() linkname:string='Linkname';
}
