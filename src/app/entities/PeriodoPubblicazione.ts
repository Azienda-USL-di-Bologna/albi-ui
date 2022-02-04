import { NextSdrEntity, ForeignKey, NextSDRDateTypes, NextSDRDateInformation } from "@nfa/next-sdr";
import { Pubblicazione } from "./Pubblicazione";

export class PeriodoPubblicazione implements NextSdrEntity {
    id: number;
    dataDal: Date;
    dataAl: Date;
    idPubblicazione: Pubblicazione;
    version: string;

    nextSdrDateInformation : NextSDRDateInformation = {
        dataDal: NextSDRDateTypes.ZonedDateTime,
        dataAl: NextSDRDateTypes.ZonedDateTime
    };
}

