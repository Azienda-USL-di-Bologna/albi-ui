import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Albo, SpecificheTabellaAlbi, TipiTabellaAlbi } from './albi-constants';

@Component({
  selector: 'app-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss']
})
export class ContainerComponent implements OnInit {

  public azienda: string;
  public albo: Albo;

  constructor(private route: ActivatedRoute) { 
    this.albo = {
      tipo: this.route.snapshot.paramMap.get('tipo') as TipiTabellaAlbi,
      specifica: this.route.snapshot.paramMap.get('specifica') as SpecificheTabellaAlbi || null,
      ambiente: null
  }
    this.azienda = this.route.snapshot.paramMap.get('azienda');
    // this.albo.ambiente = this.route.snapshot.paramMap.get('ambiente');
  }

  ngOnInit(): void {
  }

}
