import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { NextSDREntityProvider } from '@nfa/next-sdr';
import { ENTITIES_STRUCTURE } from '../../albi-constants';

@Injectable({
  providedIn: 'root'
})
export class PubblicazioniListService extends NextSDREntityProvider{

 
  constructor(protected _http: HttpClient, protected _datepipe: DatePipe) {
    super(_http, _datepipe, ENTITIES_STRUCTURE.albi.pubblicazioni, "http://localhost:10010/albi-api/resources");
  }
  
}
