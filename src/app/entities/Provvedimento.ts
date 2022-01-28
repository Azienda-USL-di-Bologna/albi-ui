import { NextSdrEntity, NextSDRDateInformation } from "@nfa/next-sdr";
import { Pubblicazione } from "./Pubblicazione";

export class Provvedimento implements NextSdrEntity {
    id: number;
    tipoProvvedimento: string;
    pubblicazione: Pubblicazione;
    version: string;

    nextSdrDateInformation : NextSDRDateInformation = {
    };
}

