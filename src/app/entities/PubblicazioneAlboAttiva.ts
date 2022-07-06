import { NextSdrEntity,  NextSDRDateTypes, NextSDRDateInformation } from "@nfa/next-sdr";
import { Allegato } from "./Allegato";
import { Applicazione } from "./Applicazione";
import { Azienda } from "./Azienda";
import { PeriodoPubblicazione } from "./PeriodoPubblicazione";
import { TipoDocumento } from "./TipoDocumento";

export class PubblicazioneAlboAttiva implements NextSdrEntity {
    id: number;
    oggetto: string;
    articolazione: string;
    numeroPubblicazione: number;
    annoPubblicazione: number;
    dataInserimento: Date;
    dataUltimaModifica: Date;
    idApplicazione: Applicazione;
    idAzienda: Azienda;
    periodoPubblicazioneList: PeriodoPubblicazione[];
    tipiDocumentiList: TipoDocumento[];
    allegatiList: Allegato[];
    dataDal: Date;
    dataAl: Date;
    dataDefissione: Date;
    version: string;

    nextSdrDateInformation: NextSDRDateInformation = {
        dataInserimento: NextSDRDateTypes.ZonedDateTime,
        dataUltimaModifica: NextSDRDateTypes.ZonedDateTime,
        dataDefissione: NextSDRDateTypes.ZonedDateTime,
        dataDal: NextSDRDateTypes.ZonedDateTime,
        dataAl: NextSDRDateTypes.ZonedDateTime
    };
}
