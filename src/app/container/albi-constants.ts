import { EntitiesConfiguration } from "@nfa/next-sdr";
import { Azienda } from "../entities/Azienda";


export enum TipiTabellaAlbi {
    ALBO = "ALBO",
    PROVVEDIMENTI = "PROVVEDIMENTI",
    PROFILO_COMMITTENTE = "PROFILO_COMMITTENTE",
    REGISTRO_ACCESSI = "REGISTRO_ACCESSI"
}

export enum SpecificheTabellaAlbi {
    DIRIGENTI = "DIRIGENTI",
    POLITICI = "POLITICI",
    ATTI = "ATTI",
    PROCEDURE = "PROCEDURE",
    ESITI = "ESITI",
    DETERMINE = "DETERMINE"
}

export enum AmbientiTabellaAlbi {
    PROD,
    TEST,
    BABELCARE,
    SVILUPPO
}

export interface Albo {
    tipo: TipiTabellaAlbi;
    specifica: SpecificheTabellaAlbi;
    ambiente: AmbientiTabellaAlbi;
    azienda: string;
}

export interface EntitiesStructure {
    [key: string]: EntitiesConfiguration;
}

export const ENTITIES_STRUCTURE: EntitiesStructure = {
    albi: {
        pubblicazioni: {
            path: "pubblicazione",
            standardProjections: {}
            ,
            customProjections: {
            },
            collectionResourceRel: "pubblicazione",
            keyName: "id"
        },
        azienda: {
            path: "azienda",
            standardProjections: {}
            ,
            customProjections: {
            },
            collectionResourceRel: "azienda",
            keyName: "id"
        }
    }
}
