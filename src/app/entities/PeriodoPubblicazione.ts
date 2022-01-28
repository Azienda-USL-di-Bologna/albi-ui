import { NextSdrEntity, ForeignKey, NextSDRDateTypes, NextSDRDateInformation } from "@nfa/next-sdr";
import { Pubblicazione } from "./Pubblicazione";

export class PeriodoPubblicazione implements NextSdrEntity {
    id: number;
    dataDal: Date;
    dataAl: Date;
    idPubblicazione: Pubblicazione;
    version: string;

    //serialVersionUID

    
    parametri: string;
    schemaGru: string;
    aoo: string;
    idAziendaGru: number;
    ribaltaInternauta: boolean;
    ribaltaArgo: boolean;
    ribaltoneDaLanciareList: RibaltoneDaLanciare[];

    fk_strutturaSet: ForeignKey;
    fk_idpEntityIdSet: ForeignKey;
    fk_pecSet: ForeignKey;
    fk_utenteSet: ForeignKey;

    urlCommands: any; // valorizzato quando stiamo usando la projection CustomAziendaLogin

    parametriAzienda: any; // valorizzato quando stiamo usando la projection CustomAziendaLogin

    nextSdrDateInformation : NextSDRDateInformation = {
    };
}

