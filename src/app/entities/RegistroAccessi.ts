import { NextSdrEntity, NextSDRDateInformation } from "@nfa/next-sdr";
import { Pubblicazione } from "./Pubblicazione";

export class RegistroAccessi implements NextSdrEntity {
    id: number;
    tipoProcedimento: string;
    controinteressati: boolean;
    noteControinteressati: string;
    esito: string;
    motivazione: string;
    pubblicazione: Pubblicazione;
    version: string;

    nextSdrDateInformation : NextSDRDateInformation = {
    };
}

