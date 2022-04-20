import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Albo } from 'src/app/albi-constants';
import { Allegato } from 'src/app/entities/Allegato';
import { Pubblicazione } from 'src/app/entities/Pubblicazione';
import { AllegatoService } from 'src/app/services/allegato.service';

@Component({
  selector: 'app-pubblicazione-detail',
  templateUrl: './pubblicazione-detail.component.html',
  styleUrls: ['./pubblicazione-detail.component.scss']
})
export class PubblicazioneDetailComponent implements OnInit {

  // @Input('pubElement') pubElement: Pubblicazione; 
  @Input('albo') albo: Albo;

  _pubElement: Pubblicazione;
  get pubElement(): Pubblicazione {
    return this._pubElement;
  }
  @Input() set pubElement(value: Pubblicazione) {
    this._pubElement = value;
    this.publicazioneChanged();
  }

  @Output('closeRightPanel') closeRightPanel = new EventEmitter();

  public allegati: Allegato[];
  allegatoSelezionato: any;
  public noAnteprima: boolean = false;
  public rowChanged: boolean;
  @ViewChild("anteprima") private anteprima: ElementRef;
 
  constructor(
    private allegatoService: AllegatoService    
  ) { }
  
  ngOnInit(): void { 
  }
  public publicazioneChanged(){
    this.rowChanged=true;
    console.log(this.pubElement.allegatiList)
    if(this.pubElement.allegatiList.length!=0){
      this.allegatoSelezionato=this.pubElement.allegatiList[0];
      this.setAnteprimaUrl();
    }
  }
  //public downloadAllegati(allegatiEl: Allegato){
  // console.log(allegatiEl);
  //  }

  public allegatoSelected(event: any) {
    console.log("string",event);
    if (event && event.value) {
      this.allegatoSelezionato = event.value;
      this.setAnteprimaUrl();
    } else {
      this.allegatoSelezionato = null;
    }

  }

  fullscreen(event: any) {
    const iframeElement: any = this.anteprima.nativeElement;
    const fullScreenFunction = iframeElement.requestFullscreen || iframeElement.webkitRequestFullscreen || iframeElement.mozRequestFullScreen || iframeElement.msRequestFullscreen;
    fullScreenFunction.call(iframeElement);
  }


  public setAnteprimaUrl() {
    /* if ( this.attivitaSelezionata.idApplicazione.id === "dete" && this.attivitaSelezionata.descrizione === "Bozza" ) {
      this.noAnteprima = true;
    } else { */
      this.rowChanged=false;
      this.noAnteprima = false;
      this.allegatoService
        .downloadAllegatoFile(this.allegatoSelezionato)
        .subscribe({
          next: (file) => {
            //console.log(file);
            this.anteprima.nativeElement.src = URL.createObjectURL(file);
          },
          error: () => {
            this.noAnteprima = true;
          }
        });
   /*  } */
  }




}
