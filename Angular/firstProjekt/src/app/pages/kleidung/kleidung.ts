import { Component } from '@angular/core';
import { Amigurumi } from '../amigurumi/amigurumi';
import { Projektanleitungen } from '../../components/projektanleitungen/projektanleitungen';
import { Kleidungpanel } from '../../components/kleidungpanel/kleidungpanel';
import { Maschenpanel } from '../../components/maschenpanel/maschenpanel';
import { Headline } from '../../components/headline/headline';

@Component({
  selector: 'app-kleidung',
  imports: [
    Maschenpanel, Amigurumi, 
    Projektanleitungen, Kleidungpanel,
    Headline],
  templateUrl: './kleidung.html',
  styleUrl: './kleidung.css',
})
export class Kleidung {}
