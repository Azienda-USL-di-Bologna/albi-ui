import { NextSdrEntity, NextSDRDateInformation } from "@bds/next-sdr";
import { Pubblicazione } from "./Pubblicazione";

export class Azienda implements NextSdrEntity {
    id: number;
    nome: string;
    logo: string;
    path: string[];
    codice: string;
    codiceRegione: string;
    pubblicazioniList: Pubblicazione[];
    version: string;

    nextSdrDateInformation : NextSDRDateInformation = {
    };
}

