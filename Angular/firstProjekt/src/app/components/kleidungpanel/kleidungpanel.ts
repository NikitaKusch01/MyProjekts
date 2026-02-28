import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-kleidungpanel',
  imports: [],
  templateUrl: './kleidungpanel.html',
  styleUrl: './kleidungpanel.css',
})
export class Kleidungpanel {
  @Input() img:string='/assets/pictures/shikonoko.png';
  @Input() ueberschrift:string='Überschrift';
  @Input() beschreibung:string='Beschreibung';
  @Input() link:string='Link';
  @Input() linkname:string='Linkname';
}
