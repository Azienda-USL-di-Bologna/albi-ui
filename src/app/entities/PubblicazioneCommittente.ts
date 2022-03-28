import { NextSDRDateInformation, NextSDRDateTypes, NextSdrEntity } from "@nfa/next-sdr";
import { Pubblicazione } from "./Pubblicazione";

export class PubblicazioneCommittente implements NextSdrEntity {
    id: number;
    tipologiaGara: string;
    cig: string;
    cigAzienda: string;
    importo: string;
    fornitore: string;
    ragioniSceltaFornitore: string;
    checkFornitoreRequisitiGenerali: boolean;
    checkFornitoreRequisitiProfessionali: boolean;
    procedura: string;
    oggetto_affidamento: string;
    operatoriEconomiciInviati: string;
    operatoriEconomiciOfferenti: string;
    aggiudicatario: string;
    codiceProfiloCommittente: string;
    testoProfiloCommittente: string;
    pubblicazione: Pubblicazione;
    dataAggiudicazione: Date;
    version: string;

    nextSdrDateInformation: NextSDRDateInformation = {
        dataAggiudicazione: NextSDRDateTypes.ZonedDateTime
    }

}
