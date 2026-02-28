import { Component } from '@angular/core';
import { Projektanleitungen } from '../../components/projektanleitungen/projektanleitungen';
import { Maschenpanel } from '../../components/maschenpanel/maschenpanel';
import { Kleidungpanel } from '../../components/kleidungpanel/kleidungpanel';
import { Headline } from '../../components/headline/headline';


@Component({
  standalone: true,
  selector: 'app-amigurumi',
  imports: [
    Maschenpanel, Projektanleitungen, 
    Kleidungpanel, Headline],
  templateUrl: './amigurumi.html',
  styleUrl: './amigurumi.css',
})
export class Amigurumi {}
