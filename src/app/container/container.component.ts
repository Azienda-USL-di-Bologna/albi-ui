import { Input } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Albo, SpecificheTabellaAlbi, TipiTabellaAlbi } from './albi-constants';
import { URL_MAP } from './url-map-constants';

@Component({
  selector: 'app-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss']
})
export class ContainerComponent implements OnInit {

  public azienda: string;
  // public albo: Albo;
  @Input('albo') albo: Albo;

  constructor() { 

  }

  ngOnInit(): void {
    this.azienda = this.albo.azienda;
    console.log(this.azienda);
  }

}

/**Ora le rotte non servono più, quindi questa roba non serve */
    // private route: ActivatedRoute
  //   this.albo = {
  //     tipo: this.route.snapshot.paramMap.get('tipo') as TipiTabellaAlbi,
  //     specifica: this.route.snapshot.paramMap.get('specifica') as SpecificheTabellaAlbi || null,
  //     ambiente: null,
  //     azienda: "auslbo"
  // }
    
    // this.azienda = this.route.snapshot.paramMap.get('azienda');
    // this.albo.ambiente = this.route.snapshot.paramMap.get('ambiente');