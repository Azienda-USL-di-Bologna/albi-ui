import { Input } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Albo, SpecificheTabellaAlbi, TipiTabellaAlbi } from '../albi-constants';
import { AziendaService } from '../services/azienda.service';
import { URL_MAP } from '../url-map-constants';
import { MessageService } from 'primeng/api';
import { Azienda } from '../entities/Azienda';

@Component({
  selector: 'app-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss']
})
export class ContainerComponent implements OnInit {

  public azienda: Azienda;
  public logoImg: any;
  public boh;
  // public albo: Albo;
  @Input('albo') albo: Albo;

  constructor(private aziendaService: AziendaService, private messageService: MessageService) {
    
  }

  ngOnInit(): void {
    this.aziendaService.getByIdHttpCall(this.albo.azienda).subscribe((data: Azienda) => {
      this.azienda = data;
      this.logoImg = this.azienda.logo;
    },
      err => {
      }
    );
    // this.azienda = this.albo.azienda;
    // console.log(this.azienda);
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