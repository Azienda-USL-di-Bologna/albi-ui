import { Component, Input, OnInit } from '@angular/core';
import { albiMainFieldsCols, cols, profiloCommittenteFieldsCols, provvedimentiFieldsCols, registroAccessiFieldsCols } from './pubblicazioni-list-constants';
import { LazyLoadEvent } from 'primeng/api';
import { FiltersAndSorts, PagingConf } from "@nfa/next-sdr";
import { Subscription } from 'rxjs';
import { ColonnaBds } from "@bds/primeng-plugin";
import { Albo, TipiTabellaAlbi } from '../albi-constants';

@Component({
  selector: 'app-pubblicazioni-list',
  templateUrl: './pubblicazioni-list.component.html',
  styleUrls: ['./pubblicazioni-list.component.scss']
})
export class PubblicazioniListComponent implements OnInit {

  public pubblicazioni;
  public selectableColumns;
  public mandatoryColumns;
  public cols: ColonnaBds[];
  public initialSortField: string = "dataCreazione";
  public rowsNumber: number = 20;
  public totalRecords: number;
  private resetPubblicazioniArrayLenght: boolean = true;
  public loading: boolean = false;
  private loadPubblicazioniListSubscription: Subscription;

  @Input() azienda: string;
  @Input() albo: Albo;

  private storedLazyLoadEvent: LazyLoadEvent;
  private pageConf: PagingConf = { mode: "LIMIT_OFFSET_NO_COUNT", conf: { limit: 0, offset: 0 } };

  constructor() { }

  ngOnInit(): void {
    this.loadConfigurationAndSetItUp();
  }

  /**
   * Metodo chiamato dalla tabella.
   * Calcola il pageconf, salva i filtri e chiama la loadData
   * @param event
   */
  public onLazyLoad(event: LazyLoadEvent): void {
    console.log("event lazload", event);

    if (event.first === 0 && event.rows === this.rowsNumber) {
      event.rows = event.rows * 2;
      this.resetPubblicazioniArrayLenght = true;
    }

    console.log(`Chiedo ${this.pageConf.conf.limit} righe con offset di ${this.pageConf.conf.offset}`);
    this.storedLazyLoadEvent = event;

    // if (this.filtriPuliti) {
    //   this.filtriPuliti = false;
    //   this.resetCalendarToInitialValues();
    //   this.dataTable.filters["dataCreazione"] = { value: this.calendarcreazione.value, matchMode: "is" };

    //   if (this.dropdownAzienda) {
    //     const value = this.aziendeFiltrabili.find(a => a.value[0] === this.utenteUtilitiesLogin.getUtente().idPersona.fk_idAziendaDefault.id).value;
    //     this.dropdownAzienda.writeValue(value);
    //     this.lastAziendaFilterValue = value;
    //     this.dataTable.filters["idAzienda.id"] = { value: this.dropdownAzienda.value, matchMode: "in" };
    //   }
    //   // if (this.multiselectStati) {
    //   //   const value = this.aziendeFiltrabili.find(a => a.value[0] === this.utenteUtilitiesLogin.getUtente().idPersona.fk_idAziendaDefault.id).value;
    //   //   this.dropdownAzienda.writeValue(value);
    //   //   this.lastAziendaFilterValue = value;
    //   //   this.dataTable.filters["idAzienda.id"] = { value: this.dropdownAzienda.value, matchMode: "in" };
    //   // }
    // }

    this.loadData();
  }

  /**
   * Builda i filtri della tabella. Aggiunge eventuali altri filtri.
   * Carica i docs per la lista.
   * @param event
   */
  private loadData(): void {
    this.loading = true;
    this.pageConf.conf = {
      limit: this.storedLazyLoadEvent.rows,
      offset: this.storedLazyLoadEvent.first
    };
    if (this.loadPubblicazioniListSubscription) {
      this.loadPubblicazioniListSubscription.unsubscribe();
      this.loadPubblicazioniListSubscription = null;
    }
    // const filtersAndSorts: FiltersAndSorts = this.buildCustomFilterAndSort();
    // this.loadDocsListSubscription = this.serviceForGetData.getData(
    //   this.projectionFotGetData,
    //   filtersAndSorts,
    //   buildLazyEventFiltersAndSorts(this.storedLazyLoadEvent, this.cols, this.datepipe),
    //   this.pageConf).subscribe((data: any) => {
    //     console.log(data);
    //     this.totalRecords = data.page.totalElements;
    //     this.loading = false;

    //     if (this.resetPubblicazioniArrayLenght) {
    //       /* Ho bisogno di far capire alla tabella quanto l'array docs è virtualmente grande
    //         in questo modo la scrollbar sarà sufficientemente lunga per scrollare fino all'ultimo elemento
    //         ps:a quanto pare la proprietà totalRecords non è sufficiente. */
    //       this.resetPubblicazioniArrayLenght = false;
    //       this.dataTable.resetScrollTop();
    //       this.docs = Array.from({ length: this.totalRecords });
    //     }

    //     if (this.pageConf.conf.offset === 0 && data.page.totalElements < this.pageConf.conf.limit) {
    //       /* Questo meccanismo serve per cancellare i risultati di troppo della tranche precedente.
    //       Se entro qui probabilmente ho fatto una ricerca */
    //       Array.prototype.splice.apply(this.docs, [0, this.docs.length, ...this.setCustomProperties(data.results)]);
    //     } else {
    //       Array.prototype.splice.apply(this.docs, [this.storedLazyLoadEvent.first, this.storedLazyLoadEvent.rows, ...this.setCustomProperties(data.results)]);
    //     }
    //     this.docs = [...this.docs]; // trigger change detection
    //   },
    //     err => {
    //       this.messageService.add({
    //         severity: "warn",
    //         key : "docsListToast",
    //         summary: "Attenzione",
    //         detail: `Si è verificato un errore nel caricamento, contattare Babelcare`
    //       });
    //   });
    this.pubblicazioni = [
      {
        "id" : 4,
        "oggetto" : "pubblicazione 1",
        "articolazione" : "bds",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 2",
        "articolazione" : "UO Servizi Amministrativi Distrettuali (SC)",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 3",
        "articolazione" : "Servizio Unico Metropolitano",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 1",
        "articolazione" : "bds",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 2",
        "articolazione" : "UO Servizi Amministrativi Distrettuali (SC)",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 3",
        "articolazione" : "Servizio Unico Metropolitano",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 1",
        "articolazione" : "bds",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 2",
        "articolazione" : "UO Servizi Amministrativi Distrettuali (SC)",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 3",
        "articolazione" : "Servizio Unico Metropolitano",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 1",
        "articolazione" : "bds",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 2",
        "articolazione" : "UO Servizi Amministrativi Distrettuali (SC)",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 3",
        "articolazione" : "Servizio Unico Metropolitano",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 1",
        "articolazione" : "bds",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 2",
        "articolazione" : "UO Servizi Amministrativi Distrettuali (SC)",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 3",
        "articolazione" : "Servizio Unico Metropolitano",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 1",
        "articolazione" : "bds",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 2",
        "articolazione" : "UO Servizi Amministrativi Distrettuali (SC)",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 3",
        "articolazione" : "Servizio Unico Metropolitano",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 1",
        "articolazione" : "bds",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 2",
        "articolazione" : "UO Servizi Amministrativi Distrettuali (SC)",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 3",
        "articolazione" : "Servizio Unico Metropolitano",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 1",
        "articolazione" : "bds",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 2",
        "articolazione" : "UO Servizi Amministrativi Distrettuali (SC)",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      },
      {
        "id" : 4,
        "oggetto" : "pubblicazione 3",
        "articolazione" : "Servizio Unico Metropolitano",
        "numeroPubblicazione": 1,
        "annoPubblicazione": 1,
        "dataInserimento": "2021-12-22T15:55:18.146Z",
        "dataUltimaModifica": "2021-12-22T15:55:18.146Z",
        "tipologiaAlbo": "ALBO",
        "sottoTipologiaAlbo": null,
        "idApplicazione": {
          "id" : "pico",
          "nome" : "PICO",
          "descrizione" : "Protocollo Informatico\r\n",
          "urlTemplate" : null,
          "version" : "2021-12-22T15:53:47.607Z"
        },
        "idProvvedimento": null,
        "idAzienda": {
          "id" : "auslbo",
          "nome" : "AUSLBO",
          "logo" : null,
          "path" : null,
          "version" : "2021-12-22T15:53:15.969Z",
          "codice" : "105",
          "codiceRegione" : "080"
        },
        "idRegistroAccessi": null,
        "periodoPubblicazioneList": [],
        "tipiDocumentiList": [],
        "allegatiList": [
          {
            "id" : 1,
            "id_pubblicazione" : 4,
            "codice" : "babel_suite_stampaunica_40A52566-AEDB-BDF3-4DB8-C9D06ACEB27F",
            "tipoAllegato" : "STAMPA_UNICA",
            "nomeAllegato" : "afdgdfhdfh",
            "version" : "2021-12-22T15:56:04.363Z"
          }
      
        ],
          "version": "2021-12-22T15:55:18.146Z"
      }
    ];
    this.loading = false;
  }

   /**
   * Questa funzione si occupa di caricare la configurazione delle colonne
   * in base al tipo di albo richiesto tramite url
   * Sulla base di questo vengono poi settate le colonne visualizzate
   * ed il filtro "miei documenti"
   */
  private loadConfigurationAndSetItUp(): void {
    let colsToUse;

    switch(this.albo.tipo){
      case TipiTabellaAlbi.ALBO:
        colsToUse = albiMainFieldsCols;
        break;
      case TipiTabellaAlbi.PROVVEDIMENTI:
        colsToUse = provvedimentiFieldsCols;
        break;
      case TipiTabellaAlbi.PROFILO_COMMITTENTE:
        colsToUse = profiloCommittenteFieldsCols;
        break;
      case TipiTabellaAlbi.REGISTRO_ACCESSI:
        colsToUse = registroAccessiFieldsCols;
        break;
    }

    this.cols = cols.filter(col => colsToUse.find(x => x == col.field));
  }

}
