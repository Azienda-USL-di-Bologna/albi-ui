import { NextSdrEntity, NextSDRDateInformation } from "@nfa/next-sdr";

export class Applicazione implements NextSdrEntity {
    id: number;
    nome: string;
    descrizione: string;
    urlTemplate: string;
    version: string;

    nextSdrDateInformation : NextSDRDateInformation = {
    };
}

