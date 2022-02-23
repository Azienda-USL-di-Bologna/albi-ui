import { Input } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Albo, SpecificheTabellaAlbi, TipiTabellaAlbi } from '../albi-constants';
import { AziendaService } from '../services/azienda.service';
import { URL_MAP } from './url-map-constants';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss']
})
export class ContainerComponent implements OnInit {

  public azienda: string;
  public logoImg;
  public boh;
  // public albo: Albo;
  @Input('albo') albo: Albo;

  constructor(private aziendaService: AziendaService, private messageService: MessageService) {
    // aziendaService.getByIdHttpCall(this.albo.azienda).subscribe((data: any) => {
    //   console.log(data);
    // },
    //   err => {
    //     this.messageService.add({
    //       severity: "warn",
    //       key: "pubblicazioniListToast",
    //       summary: "Attenzione",
    //       detail: `Si è verificato un errore nel caricamento, contattare Babelcare`
    //     });
    //   }
    // );
  }

  ngOnInit(): void {
    this.aziendaService.getByIdHttpCall(this.albo.azienda).subscribe((data: any) => {
      this.logoImg = data.logo;
    },
      err => {
        this.messageService.add({
          severity: "warn",
          key: "pubblicazioniListToast",
          summary: "Attenzione",
          detail: `Si è verificato un errore nel caricamento, contattare Babelcare`
        });
      }
    );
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