import { NextSdrEntity, NextSDRDateInformation } from "@bds/next-sdr";
import { Pubblicazione } from "./Pubblicazione";

export class Provvedimento implements NextSdrEntity {
    id: number;
    tipoProvvedimento: string;
    importo: string;
    noteGenerali: string;
    pubblicazione: Pubblicazione;
    version: string;

    nextSdrDateInformation : NextSDRDateInformation = {
    };
}

