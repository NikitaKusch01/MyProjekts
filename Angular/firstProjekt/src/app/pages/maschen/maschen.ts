import { Component } from '@angular/core';
import { Projektanleitungen } from '../../components/projektanleitungen/projektanleitungen';
import { Maschenpanel } from '../../components/maschenpanel/maschenpanel';
import { Kleidungpanel } from '../../components/kleidungpanel/kleidungpanel';
import { Headline } from '../../components/headline/headline';

@Component({
  selector: 'app-maschen',
  imports: [Maschenpanel, Projektanleitungen, 
    Kleidungpanel, Headline],
  templateUrl: './maschen.html',
  styleUrl: './maschen.css',
})
export class Maschen {}
