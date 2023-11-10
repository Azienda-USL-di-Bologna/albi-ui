import { NextSdrEntity, NextSDRDateInformation } from "@bds/next-sdr";
import { Pubblicazione } from "./Pubblicazione";

export class Provvedimento implements NextSdrEntity {
    id: number;
    tipoProvvedimento: string;
    importo: string;
    note_generali: string;
    pubblicazione: Pubblicazione;
    version: string;

    nextSdrDateInformation : NextSDRDateInformation = {
    };
}

