import { NextSdrEntity, ForeignKey, NextSDRDateTypes, NextSDRDateInformation } from "@nfa/next-sdr";
import { Applicazione } from "./Applicazione";
import { Pubblicazione } from "./Pubblicazione";

export class TipoDocumento implements NextSdrEntity {
    id: number;
    registro: string;
    numeroRegistro: number;
    annoRegistro: number;
    dataRegistro: Date;
    idDocumento: string;
    tipologia: string;
    idApplicazione: Applicazione;
    esecutivita: string;
    dataEsecutivita: Date;
    tipoRelazione: string;
    dataAdozione: Date;
    idPubblicazione: Pubblicazione;
    version: string;

    nextSdrDateInformation : NextSDRDateInformation = {
        dataRegistro: NextSDRDateTypes.ZonedDateTime,
        dataEsecutivita: NextSDRDateTypes.ZonedDateTime,
        dataAdozione: NextSDRDateTypes.ZonedDateTime
    };
}

