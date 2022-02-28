import { Pubblicazione } from "src/app/entities/Pubblicazione";

export class ExtendedPubblicazione extends Pubblicazione {
  private _datiPubblicazioneVisualizzazione: string;
  private _datiRegistroVisualizzazione: string;
  private _esecutivitaVisualizzazione: string;
  private _dataEsecutivitaVisualizzazione: Date;
  private _dataFinePubblicazioneVisualizzazione: Date;
  private _dataInizioPubblicazioneVisualizzazione: Date;
  private _dataAdozioneVisualizzazione: Date;

  constructor() { super(); }

  public get datiPubblicazioneVisualizzazione(): string {
    return this._datiPubblicazioneVisualizzazione;
  }

  public set datiPubblicazioneVisualizzazione(datiPubblicazioneVisualizzazione: string) {
    this._datiPubblicazioneVisualizzazione = this.numeroPubblicazione + "/" + this.annoPubblicazione;
    if (datiPubblicazioneVisualizzazione) {
      const pad: string = "0000000";
      this._datiPubblicazioneVisualizzazione = this.numeroPubblicazione + "/" + this.annoPubblicazione;
    }
  }

  public get datiRegistroVisualizzazione(): string {
    return this._datiRegistroVisualizzazione;
  }

  public set datiRegistroVisualizzazione(datiPubblicazioneVisualizzazione: string) {
    if(this.tipiDocumentiList) {
      const pad: string = "0000000";
    this._datiRegistroVisualizzazione =
      this.tipiDocumentiList[0].registro + " " +
      pad.substring(0, pad.length - this.tipiDocumentiList[0].numeroRegistro.toString().length) + this.tipiDocumentiList[0].numeroRegistro +
      "/" +
      this.tipiDocumentiList[0].annoRegistro;
    }
    

  }

  public get esecutivitaVisualizzazione(): string {
    return this._esecutivitaVisualizzazione;
  }

  public set esecutivitaVisualizzazione(esecutivitaVisualizzazione: string) {
    this._esecutivitaVisualizzazione = "";
    if (this.tipiDocumentiList) {
      this._esecutivitaVisualizzazione = this.tipiDocumentiList[0].esecutivita.toString();
    }
  }

  public get dataEsecutivitaVisualizzazione(): Date {
    return this._dataEsecutivitaVisualizzazione;
  }

  public set dataEsecutivitaVisualizzazione(dataEsecutivitaVisualizzazione: Date) {
    if (this.tipiDocumentiList) {
      this._dataEsecutivitaVisualizzazione = this.tipiDocumentiList[0].dataEsecutivita;
    }
  }

  public get dataInizioPubblicazioneVisualizzazione(): Date {
    return this._dataInizioPubblicazioneVisualizzazione;
  }

  public set dataInizioPubblicazioneVisualizzazione(dataInizioPubblicazioneVisualizzazione: Date) {
    if (this.periodoPubblicazioneList) {
      this._dataInizioPubblicazioneVisualizzazione = this.periodoPubblicazioneList[0].dataDal;
    }
  }

  public get dataFinePubblicazioneVisualizzazione(): Date {
    return this._dataFinePubblicazioneVisualizzazione;
  }

  public set dataFinePubblicazioneVisualizzazione(dataFinePubblicazioneVisualizzazione: Date) {
    if (this.periodoPubblicazioneList) {
      this._dataFinePubblicazioneVisualizzazione = this.periodoPubblicazioneList[0].dataAl;
    }
  }

  public get dataAdozioneVisualizzazione(): Date {
    return this._dataAdozioneVisualizzazione;
  }

  public set dataAdozioneVisualizzazione(dataAdozioneVisualizzazione: Date) {
    if (this.tipiDocumentiList) {
      this._dataAdozioneVisualizzazione = this.tipiDocumentiList[0].dataAdozione;
    }
  }



}