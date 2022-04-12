import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { albiMainFieldsCols, codiceEsitiFields, cols, colsCSV, profiloCommittenteFieldsCols, provvedimentiFieldsCols, registroAccessiFieldsCols, registroFields } from './pubblicazioni-list-constants';
import { LazyLoadEvent, MessageService } from 'primeng/api';
import { FilterDefinition, FiltersAndSorts, FILTER_TYPES, PagingConf, SortDefinition, SORT_MODES } from "@nfa/next-sdr";
import { Subscription } from 'rxjs';
import { buildLazyEventFiltersAndSorts, ColonnaBds, CsvExtractor } from "@bds/primeng-plugin";
import { Albo, SpecificheTabellaAlbi, TipiTabellaAlbi } from '../../albi-constants';
import { ExtendedPubblicazione } from './extended-pubblicazione';
import { PubblicazioniListService } from './pubblicazioni-list.service';
import { ViewChild } from '@angular/core';
import { ColumnFilter, Table } from 'primeng/table';
import { Pubblicazione } from 'src/app/entities/Pubblicazione'; 
import { ViewChildren } from '@angular/core';
import { QueryList } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Calendar } from 'primeng/calendar';
import { Esecutivita } from 'src/app/entities/TipoDocumento';
import { AutoComplete } from 'primeng/autocomplete';
import { ElementRef } from '@angular/core'; 
import { element } from 'protractor';
@Component({
  selector: 'app-pubblicazioni-list',
  templateUrl: './pubblicazioni-list.component.html',
  styleUrls: ['./pubblicazioni-list.component.scss']
})
export class PubblicazioniListComponent implements OnInit {

  public pubblicazioni: ExtendedPubblicazione[]; 
  public cols: ColonnaBds[]; 
  public initialSortField: string;
  public rowsNumber: number = 20;
  public totalRecords: number;
  private resetPubblicazioniArrayLenght: boolean = true;
  public loading: boolean = false;
  private loadPubblicazioniListSubscription: Subscription;
  public selectedColumns: ColonnaBds[];
  public dataMinima: Date = new Date("2000-01-01");
  public dataMassima: Date = new Date("2030-12-31");
  public filtriPuliti: boolean = true;
  public projectionToUse: string;
  public selectedPubblicazione: Pubblicazione;
  public registroFiltrabili = registroFields;
  public selectedRegistro: any = registroFields[0];
  public selectCodiceEsitiItems = codiceEsitiFields;
  public selectedCodiceEsiti= this.selectCodiceEsitiItems[0];
  public exportCsvInProgress: boolean = false;
  public showEsitiCaption: boolean = false;
  public exportCsvName: string;
 
  
  

  private storedLazyLoadEvent: LazyLoadEvent;
  private pageConf: PagingConf = { mode: "LIMIT_OFFSET_NO_COUNT", conf: { limit: 0, offset: 0 } };

  public filteredEsecutivita: any[];

  @Output() showRightPanel = new EventEmitter<{showPanel: boolean, rowSelected: Pubblicazione }>();
  @Output() showSpinning = new EventEmitter<{showSpinning: boolean}>();
 
  @Input() azienda: string;
  @Input() albo: Albo;

  
  @ViewChildren(ColumnFilter) filterColumns: QueryList<ColumnFilter>;       
  @ViewChild("dt") public dataTable: Table;
  @ViewChild("autocompleteEsecutivita") public autocompleteEsecutivita: AutoComplete;
  //@ViewChild("inputGobalFilter") public inputGobalFilter: ElementRef;

  constructor(private pubblicazioniListService: PubblicazioniListService,
    private messageService: MessageService,
    private datepipe: DatePipe
  ) { }
  // private route: ActivatedRoute,
  // private router: Router
  ngOnInit(): void {
    // this.router.navigate([], { relativeTo: this.route});
    this.loadConfigurationAndSetItUp();
  }


  //When selecting a row pubb.detail component is called with row params
  public onRowSelected(show: boolean, rowContent: Pubblicazione){
    this.showRightPanel.emit({
      showPanel: show,
      rowSelected: rowContent
    })
  }
 
  /**
   * Metodo chiamato dalla tabella.
   * Calcola il pageconf, salva i filtri e chiama la loadData
   * @param event
   */
  public onLazyLoad(event: LazyLoadEvent): void {
    // console.log("event lazyyload", event);

    if (event.first === 0 && event.rows === this.rowsNumber) {
      event.rows = event.rows * 2;
      //this.resetPubblicazioniArrayLenght = true;
    }

    console.log(`Chiedo ${this.pageConf.conf.limit} righe con offset di ${this.pageConf.conf.offset}`);
    this.storedLazyLoadEvent = event;
    this.loadData();
  }

  /**
   * Builda i filtri della tabella. Aggiunge eventuali altri filtri.
   * Carica i docs per la lista.
   * @param event
   */
  private loadData(): void {
    // console.log(this.storedLazyLoadEvent)    
    this.loading = true;

    this.pageConf.conf = {
      limit: this.storedLazyLoadEvent.rows,
      offset: this.storedLazyLoadEvent.first
    };
    if (this.loadPubblicazioniListSubscription) {
      this.loadPubblicazioniListSubscription.unsubscribe();
      this.loadPubblicazioniListSubscription = null;
    }
    const filtersAndSorts: FiltersAndSorts = this.buildCustomFilterAndSort();
    this.loadPubblicazioniListSubscription = this.pubblicazioniListService.getData(
      this.projectionToUse,
      filtersAndSorts,
      buildLazyEventFiltersAndSorts(this.storedLazyLoadEvent, this.cols, this.datepipe),
      this.pageConf).subscribe({
        next:(data: any) => {
          //console.log(data);
          this.totalRecords = data.page.totalElements;
          this.loading = false;

          if (this.resetPubblicazioniArrayLenght) {
            /* Ho bisogno di far capire alla tabella quanto l'array  è virtualmente grande
              in questo modo la scrollbar sarà sufficientemente lunga per scrollare fino all'ultimo elemento
              ps:a quanto pare la proprietà totalRecords non è sufficiente. */
            this.resetPubblicazioniArrayLenght = false;
            this.dataTable.resetScrollTop();
            this.pubblicazioni = Array.from({ length: this.totalRecords });
          }
          if (this.pageConf.conf.offset === 0 && data.page.totalElements < this.pageConf.conf.limit) {
            /* Questo meccanismo serve per cancellare i risultati di troppo della tranche precedente.
            Se entro qui probabilmente ho fatto una ricerca */
            Array.prototype.splice.apply(this.pubblicazioni, [0, this.pubblicazioni.length, ...this.setCustomProperties(data.results)]);
          } else {
            Array.prototype.splice.apply(this.pubblicazioni, [this.storedLazyLoadEvent.first, this.storedLazyLoadEvent.rows, ...this.setCustomProperties(data.results)]);
          }
          this.pubblicazioni = [...this.pubblicazioni]; // trigger change detection
          console.log(this.pubblicazioni)
      },
        error: ()=> {
          this.messageService.add({
            severity: "warn",
            key: "pubblicazioniListToast",
            summary: "Attenzione",
            detail: `Si è verificato un errore nel caricamento, contattare Babelcare`
          });
        }
      });
  }

  

  /**
     * Parso Pubblicazione[] facendolo diventare ExtendedPubblicazione[] con le
     * proprietà utili alla visualizzazione popolate
     * @param docsList
     * @returns
     */
  private setCustomProperties(pubblicazioniList: Pubblicazione[]): ExtendedPubblicazione[] {
    const extendedPubblicazione: ExtendedPubblicazione[] = pubblicazioniList as ExtendedPubblicazione[];
    extendedPubblicazione.forEach((pubblicazione: ExtendedPubblicazione) => {
      Object.setPrototypeOf(pubblicazione, ExtendedPubblicazione.prototype);
      pubblicazione.datiPubblicazioneVisualizzazione = null;
      pubblicazione.datiRegistroVisualizzazione = null;
      pubblicazione.esecutivitaVisualizzazione = null;
      pubblicazione.dataEsecutivitaVisualizzazione = null;
      pubblicazione.dataFinePubblicazioneVisualizzazione = null;
      pubblicazione.dataInizioPubblicazioneVisualizzazione = null;
      pubblicazione.dataAdozioneVisualizzazione = null;
      pubblicazione.dataRegistrazioneVisualizzazione=null;
      pubblicazione.registroVisualizzazione=null;
      pubblicazione.annoRegistroVisualizzazione=null;
      pubblicazione.numeroRegistroVisualizzazione=null;

    });
    return extendedPubblicazione;
  }


  /**
* Metodo che intercetta la ricerca globale. E' solo un passa carte.
* Di fatto poi scatta l'onLazyLoad
* @param event
* @param matchMode
*/
  public applyFilterGlobal(event: Event, matchMode: string) {
    const stringa: string = (event.target as HTMLInputElement).value;
    if (!!!stringa || stringa === "") {
      this.resetSort();
    }
    this.dataTable.filterGlobal(stringa, matchMode);
  }


  /**
 * Metodo che reimposta il sort di default. Cioè al campo definito in initialSortField
 */
  public resetSort(): void {
    this.dataTable.sortField = this.initialSortField;
    this.dataTable.sortOrder = this.dataTable.defaultSortOrder;
    this.dataTable.sortSingle();
  }

  /**
   * Metodo che toglie il sort dalle colonne della tabella.
   * In particolare è usata dagli input dei campi che quando usati ordinano per ranking
   */
  public removeSort(): void {
    this.dataTable.sortField = null;
    this.dataTable.sortOrder = null;
    this.dataTable.tableService.onSort(null);
  }

  /**
 * Questa funzione gestisce l'utilizzo dei pulsanti custom dei calendari
 * @param calendar 
 * @param command 
 * @param event 
 */
  public handleCalendarButtonEvent(calendar: Calendar, command: string, event: Event, filterCallback: (value: Date[]) => {}) {
    if (command === "doFilter" || command === "onClickOutside") { // pulsante OK
      calendar.hideOverlay();
    } else if (command === "setToday") { // pulsante OGGI
      calendar.writeValue([new Date(), null]);
      calendar.hideOverlay();
    } else if (command === "clear") { // pulsante SVUOTA
      calendar.onClearButtonClick(event);
    }
    if (calendar.inputId === "calendar") {
      calendar.clearButtonStyleClass;
    }
    filterCallback(calendar.value);
  }

 
  /**
 * Funzione che si occupa di fare il clear di tutti i filtri della tabella.
 * In particolare quelli delle autocomplete che sono "separati" dal semplice
 * table.reset() vengono fatti a patto che quell'autocomplete esista.
 * @param table
 */
    public clear(): void {
    //this.inputGobalFilter.nativeElement.value = "";
    if (this.autocompleteEsecutivita) this.autocompleteEsecutivita.writeValue(null);

    this.myDatatableReset();
  }

    /**
 * this.dataTable.reset(); fa un po' troppa roba e non riesco a gestirlo.
 * Quindi il reset me lo faccio io a mano.
 */
  public myDatatableReset() {
    for (const key in this.dataTable.filters) {
      (this.dataTable.filters as any)[key]["value"] = null;
    }
    this.dataTable.filteredValue = null;
    this.dataTable.first = 0;
    this.resetSort();
  }

  /**
  * Questa funzione si occupa di caricare la configurazione delle colonne
  * in base al tipo di albo richiesto tramite url
  * Sulla base di questo vengono poi settate le colonne visualizzate
  *
  */
  private loadConfigurationAndSetItUp(): void {
    this.nomeOfCsvFile();
    let colsToUse;  
    switch (this.albo.tipo) {
      case TipiTabellaAlbi.ALBO:
        colsToUse = albiMainFieldsCols;
        this.initialSortField = "periodoPubblicazioneList.dataDal";
        this.projectionToUse = "PubblicazioneWithAllegatiListAndPeriodoPubblicazioneListAndTipiDocumentiList";
        break;
      case TipiTabellaAlbi.PROVVEDIMENTI:
        colsToUse = provvedimentiFieldsCols;
        this.initialSortField = "dataInserimento";
        this.projectionToUse = "PubblicazioneWithAllegatiListAndProvvedimentoAndTipiDocumentiList";
        break;
      case TipiTabellaAlbi.PROFILO_COMMITTENTE:    
        this.initialSortField = "periodoPubblicazioneList.dataDal"; 
        this.projectionToUse = "PubblicazioneWithAllegatiListAndPeriodoPubblicazioneListAndPubblicazioneCommittenteAndTipiDocumentiList";
        colsToUse = profiloCommittenteFieldsCols;
        if(this.albo.specifica == SpecificheTabellaAlbi.ESITI){
          this.showEsitiCaption=true;
        }
        break;
      case TipiTabellaAlbi.REGISTRO_ACCESSI:
        colsToUse = registroAccessiFieldsCols;
        //todo change in the next RM-s
        this.initialSortField = "dataInserimento";
        this.projectionToUse = "PubblicazioneWithProvvedimentoAndTipiDocumentiList";
        break;
    }

    this.cols = [];
    colsToUse.forEach(x => {
      this.cols.push(cols.find(y => y.field == x))
    });
    console.log('le colonne sono ', this.cols);

  }


  /**
  * Questo metodo costruisce filtri e sorting non provenienti dalla p-table
  * In particolare si occupa di impostare i giusti filtri a seconda
  * del tab selezionato (docsListMode)
  * @returns
  */
  private buildCustomFilterAndSort(): FiltersAndSorts {
    const filterAndSort = new FiltersAndSorts();    
    filterAndSort.addFilter(new FilterDefinition("tipologiaAlbo", FILTER_TYPES.not_string.equals, this.albo.tipo));    
    filterAndSort.addFilter(new FilterDefinition("idAzienda.id", FILTER_TYPES.string.equals, this.albo.azienda));
    if(this.albo.tipo != TipiTabellaAlbi.ALBO){
      filterAndSort.addFilter(new FilterDefinition("sottoTipologiaAlbo", FILTER_TYPES.string.equals, this.albo.specifica));      
      //filterAndSort.addSort(new SortDefinition("dataAl", SORT_MODES.desc));
    }
    if(this.albo.specifica == SpecificheTabellaAlbi.ESITI){
      this.selectedCodiceEsiti.value.forEach(element => {
        filterAndSort.addFilter(new FilterDefinition("pubblicazioneCommittente.codiceProfiloCommittente", FILTER_TYPES.string.contains,element));   
      })      
    }

    return filterAndSort;
  }

  /**
   * Oltre desottoscrivermi dalle singole sottoscrizioni, mi
   * desottoscrivo anche dalla specifica loadDocsListSubscription
   * Che appositamente è separata in quanto viene spesso desottoscritta
   * e risottroscritta.
   */
   public ngOnDestroy(): void {

    if (this.loadPubblicazioniListSubscription) {
      this.loadPubblicazioniListSubscription.unsubscribe();
    }
  }

  //method when detail pubblicazione is closed from X
  clearSelectedRow(): void {
    this.selectedPubblicazione = null;
  }

  //method to download the csv file
  public exportCSV2() {
    this.showSpinning.emit({showSpinning: true})
    this.exportCsvInProgress = true;
    const tableTemp = {} as Table;
    Object.assign(tableTemp, this.dataTable);
    const pageConfNoLimit: PagingConf = {
      conf: {
        page: 0,
        size: 999999
      },
      mode: "PAGE_NO_COUNT"
    };
    const filtersAndSorts: FiltersAndSorts = this.buildCustomFilterAndSort();
    this.pubblicazioniListService.getData(
      this.projectionToUse,
      filtersAndSorts,
      buildLazyEventFiltersAndSorts(this.storedLazyLoadEvent, this.cols, this.datepipe),
      pageConfNoLimit)
      .subscribe(
        res => {
          if (res && res.results) {
            tableTemp.value = this.setCustomProperties(res.results);
            console.log(tableTemp.value) 

            tableTemp.columns = colsCSV.filter(c => this.cols.some(e => e.field === c.fieldId)); 
            console.log(tableTemp.columns)
            const extractor = new CsvExtractor();
            extractor.exportCsv(tableTemp);
          }
          this.showSpinning.emit({showSpinning: false})
          this.exportCsvInProgress = false;
        },
        err => {
          this.showSpinning.emit({showSpinning: false})
          this.exportCsvInProgress = false;
        }
      );
  }

  //method to get the name of csv doc which is downloaded
  public nomeOfCsvFile() {
    if(this.albo.specifica){ 
      this.exportCsvName=this.albo.tipo.replace(/\n/g," ") + " " +this.albo.specifica;    
    }
    else this.exportCsvName=this.albo.tipo.replace(/\n/g," "); 
  }

  //method to change bettwen different tabs of profilo-committente esiti
  public onSelectButtonItemSelection(event: any): void {
    this.selectedCodiceEsiti = event.option
    this.loadData();
  }
}
