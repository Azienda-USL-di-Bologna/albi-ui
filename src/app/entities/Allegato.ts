import { NextSdrEntity, NextSDRDateInformation } from "@bds/next-sdr";
import { Pubblicazione } from "./Pubblicazione";

export class Allegato implements NextSdrEntity {
    id: number;
    codice: string;
    tipoAllegato: string;
    nomeAllegato: string;
    idPubblicazione: Pubblicazione;
    version: string;

    nextSdrDateInformation : NextSDRDateInformation = {
    };
}

