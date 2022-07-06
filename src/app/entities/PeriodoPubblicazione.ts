import { NextSdrEntity, ForeignKey, NextSDRDateTypes, NextSDRDateInformation } from "@nfa/next-sdr";
import { Allegato } from './Allegato';
import { Pubblicazione } from "./Pubblicazione";

export class PeriodoPubblicazione implements NextSdrEntity {
    id: number;
    dataDal: Date;
    dataAl: Date;
    dataDefissione: Date;
    idPubblicazione: Pubblicazione;
    idRelata: Allegato;
    version: string;

    nextSdrDateInformation : NextSDRDateInformation = {
        dataDefissione: NextSDRDateTypes.ZonedDateTime,
        dataDal: NextSDRDateTypes.ZonedDateTime,
        dataAl: NextSDRDateTypes.ZonedDateTime
    };
}

