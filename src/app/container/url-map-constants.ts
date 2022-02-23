import { Albo, AmbientiTabellaAlbi, SpecificheTabellaAlbi, TipiTabellaAlbi } from "../albi-constants"
import { albiMainFieldsCols } from "./pubblicazioni-list/pubblicazioni-list-constants"


export const URL_MAP = {
    "http://localhost:4200/" :  {
        tipo: TipiTabellaAlbi.ALBO,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        azienda: "auslbo",
    } as Albo,
    "http://localhost:4200/index_dirigenti.html" :  {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/profilo-committente/#/determine" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        azienda: "auslbo",
    }as Albo
} 