import { Albo, AmbientiTabellaAlbi, SpecificheTabellaAlbi, TipiTabellaAlbi } from "./albi-constants"
import { albiMainFieldsCols } from "./container/pubblicazioni-list/pubblicazioni-list-constants"


export const URL_BACKEND = {
    LOCALHOST: "http://localhost:10010/albi-api/resources",
    SVILUPPO: "http://localhost:10010/albi-api/resources",
    TEST: "http://localhost:10010/albi-api/resources",
    PROD: "http://localhost:10010/albi-api/resources"
}

export const URL_MAP = {
    "http://localhost:4200" :  {
        tipo: TipiTabellaAlbi.ALBO,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.LOCALHOST,
        azienda: "auslbo",
    } as Albo,
    "http://localhost:4200/index_dirigenti.html" :  {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.LOCALHOST,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.LOCALHOST,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.LOCALHOST,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/profilo-committente/#/determine" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.LOCALHOST,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.LOCALHOST,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.LOCALHOST,
        azienda: "auslbo",
    }as Albo,
    "http://localhost:4200/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.LOCALHOST,
        azienda: "auslbo",
    }as Albo,


    //GDML URL
    "https://gdml.internal.ausl.bologna.it/albi" :  {
        tipo: TipiTabellaAlbi.ALBO,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.SVILUPPO,
        azienda: "auslbo",
    } as Albo,
    "https://gdml.internal.ausl.bologna.it/albi/index_dirigenti.html" :  {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "https://gdml.internal.ausl.bologna.it/albi/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "https://gdml.internal.ausl.bologna.it/albi/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "https://gdml.internal.ausl.bologna.it/albi/profilo-committente/#/determine" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "https://gdml.internal.ausl.bologna.it/albi/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "https://gdml.internal.ausl.bologna.it/albi/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.SVILUPPO,
        azienda: "auslbo",
    }as Albo,
    "https://gdml.internal.ausl.bologna.it/albi/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.SVILUPPO,
        backend: URL_BACKEND.SVILUPPO,
        azienda: "auslbo",
    }as Albo,


    //AUSLBO TEST URL
    "https://arena.internal.ausl.bologna.it/albi/albo" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslbo",
    }as Albo,
    "https://arena.internal.ausl.bologna.it/albi/albo/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslbo",
    }as Albo,
    "https://arena.internal.ausl.bologna.it/albi/albo/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslbo",
    }as Albo,
    "https://arena.internal.ausl.bologna.it/albi/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslbo",
    }as Albo,
    "https://arena.internal.ausl.bologna.it/albi/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslbo",
    }as Albo,
    "https://arena.internal.ausl.bologna.it/albi/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslbo",
    }as Albo,
    "https://arena.internal.ausl.bologna.it/albi/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslbo",
    }as Albo,
    "https://arena.internal.ausl.bologna.it/albi/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslbo",
    }as Albo,

    //AZERO TEST URL
    "https://albi-test.azero.veneto.it/albi/albo" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi-test.azero.veneto.it/albi/albo/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi-test.azero.veneto.it/albi/albo/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi-test.azero.veneto.it/albi/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi-test.azero.veneto.it/albi/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi-test.azero.veneto.it/albi/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi-test.azero.veneto.it/albi/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi-test.azero.veneto.it/albi/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,

     //AOSPBO TEST URL
     "https://babeltest-aospbo.avec.emr.it/albo" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospbo",
    }as Albo,
    "https://babeltest-aospbo.avec.emr.it/albo/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospbo",
    }as Albo,
    "https://babeltest-aospbo.avec.emr.it/albo/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospbo",
    }as Albo,
    "http://babeltest-aospbo.avec.emr.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospbo",
    }as Albo,
    "http://babeltest-aospbo.avec.emr.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospbo",
    }as Albo,
    "http://babeltest-aospbo.avec.emr.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospbo",
    }as Albo,
    "http://babeltest-aospbo.avec.emr.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospbo",
    }as Albo,
    "https://babeltest-aospbo.avec.emr.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospbo",
    }as Albo,

    //IOR TEST URL
    "http://babeltest-ior.avec.emr.it/albo" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "ior",
    }as Albo,
    "https://babeltest-ior.avec.emr.it/albo/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "ior",
    }as Albo,
    "https://babeltest-ior.avec.emr.it/albo/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "ior",
    }as Albo,
    "http://babeltest-ior.avec.emr.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "ior",
    }as Albo,
    "http://babeltest-ior.avec.emr.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "ior",
    }as Albo,
    "http://babeltest-ior.avec.emr.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "ior",
    }as Albo,
    "http://babeltest-ior.avec.emr.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "ior",
    }as Albo,
    "https://babeltest-ior.avec.emr.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "ior",
    }as Albo,
     
    //AUSLIM TEST URL
    "https://babeltest-auslim.avec.emr.it/albo" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslim",
    }as Albo,
    "http://babeltest-auslim.avec.emr.it/albo/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslim",
    }as Albo,
    "http://babeltest-auslim.avec.emr.it/albo/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslim",
    }as Albo,
    "http://babeltest-auslim.avec.emr.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslim",
    }as Albo,
    "http://babeltest-auslim.avec.emr.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslim",
    }as Albo,
    "http://babeltest-auslim.avec.emr.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslim",
    }as Albo,
    "http://babeltest-auslim.avec.emr.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslim",
    }as Albo,
    "https://babeltest-auslim.avec.emr.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslim",
    }as Albo,
    
    //AUSLFE TEST URL
    "http://babeltest-auslfe.avec.emr.it/albo" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslfe",
    }as Albo,
    "http://babeltest-auslfe.avec.emr.it/albo/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslfe",
    }as Albo,
    "http://babeltest-auslfe.avec.emr.it/albo/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslfe",
    }as Albo,
    "http://babeltest-auslfe.avec.emr.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslfe",
    }as Albo,
    "http://babeltest-auslfe.avec.emr.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslfe",
    }as Albo,
    "http://babeltest-auslfe.avec.emr.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslfe",
    }as Albo,
    "http://babeltest-auslfe.avec.emr.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslfe",
    }as Albo,
    "https://babeltest-auslfe.avec.emr.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslfe",
    }as Albo,

    //AOSPFE TEST URL
    "http://babeltest-aospfe.avec.emr.it/albo" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospfe",
    }as Albo,
    "http://babeltest-aospfe.avec.emr.it/albo/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospfe",
    }as Albo,
    "http://babeltest-aospfe.avec.emr.it/albo/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospfe",
    }as Albo,
    "http://babeltest-aospfe.avec.emr.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospfe",
    }as Albo,
    "http://babeltest-aospfe.avec.emr.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospfe",
    }as Albo,
    "http://babeltest-aospfe.avec.emr.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospfe",
    }as Albo,
    "http://babeltest-aospfe.avec.emr.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospfe",
    }as Albo,
    "https://babeltest-aospfe.avec.emr.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aospfe",
    }as Albo,

    //AUSLPR TEST URL
    "http://babel-test.ausl.pr.it/albo" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslpr",
    }as Albo,
    "http://babel-test.ausl.pr.it/albo/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslpr",
    }as Albo,
    "http://babel-test.ausl.pr.it/albo/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslpr",
    }as Albo,
    "http://babel-test.ausl.pr.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslpr",
    }as Albo,
    "https://babel-test.ausl.pr.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslpr",
    }as Albo,
    "https://babel-test.ausl.pr.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslpr",
    }as Albo,
    "http://babel-test.ausl.pr.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslpr",
    }as Albo,
    "https://babel-test.ausl.pr.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "auslpr",
    }as Albo,
        
    //AOSPPR TEST URL
    "https://babeltest-aopr.avec.emr.it/albo" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aosppr",
    }as Albo,
    "https://babeltest-aopr.avec.emr.it/albo/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aosppr",
    }as Albo,
    "https://babeltest-aopr.avec.emr.it/albo/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aosppr",
    }as Albo,
    "http://babeltest-auslpr.avec.emr.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aosppr",
    }as Albo,
    "http://babeltest-auslpr.avec.emr.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aosppr",
    }as Albo,
    "http://babeltest-aopr.avec.emr.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aosppr",
    }as Albo,
    "http://babeltest-auslpr.avec.emr.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aosppr",
    }as Albo,
    "https://babeltest-auslpr.avec.emr.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "aosppr",
    }as Albo,

    //AUSLBO PROD URL
    "http://albonline.ausl.bologna.it" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslbo",
    }as Albo,
    "http://trasparenza.ausl.bologna.it/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslbo",
    }as Albo,
    "http://trasparenza.ausl.bologna.it/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslbo",
    }as Albo,
    "http://trasparenza.ausl.bologna.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslbo",
    }as Albo,
    "http://trasparenza.ausl.bologna.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslbo",
    }as Albo,
    "http://trasparenza.ausl.bologna.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslbo",
    }as Albo,
    "http://trasparenza.ausl.bologna.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslbo",
    }as Albo,
    "http://trasparenza.ausl.bo.it/pub/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslbo",
    }as Albo,

     //AOSPBO PROD URL
     "http://albonline.aosp.bo.it" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospbo",
    }as Albo,
    "http://trasparenza.aosp.bo.it/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospbo",
    }as Albo,
    "http://trasparenza.aosp.bo.it/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospbo",
    }as Albo,
    "http://trasparenza.aosp.bo.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospbo",
    }as Albo,
    "http://trasparenza.aosp.bo.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospbo",
    }as Albo,
    "http://trasparenza.aosp.bo.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospbo",
    }as Albo,
    "http://trasparenza.aosp.bo.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospbo",
    }as Albo,
    "http://trasparenza.aosp.bo.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospbo",
    }as Albo,

    //IOR PROD URL
    "http://albonline.ior.it" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "ior",
    }as Albo,
    "http://trasparenza.ior.it/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "ior",
    }as Albo,
    "http://trasparenza.ior.it/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "ior",
    }as Albo,
    "http://trasparenza.ior.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "ior",
    }as Albo,
    "http://trasparenza.ior.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "ior",
    }as Albo,
    "http://trasparenza.ior.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "ior",
    }as Albo,
    "http://trasparenza.ior.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "ior",
    }as Albo,
    "http://trasparenza.ior.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "ior",
    }as Albo,
     
    //AUSLIM PROD URL
    "http://albonline.ausl.imola.bo.it" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslim",
    }as Albo,
    "http://trasparenza.ausl.imola.bo.it/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslim",
    }as Albo,
    "http://trasparenza.ausl.imola.bo.it/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslim",
    }as Albo,
    "http://trasparenza.ausl.imola.bo.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslim",
    }as Albo,
    "http://trasparenza.ausl.imola.bo.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslim",
    }as Albo,
    "http://trasparenza.ausl.imola.bo.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslim",
    }as Albo,
    "http://trasparenza.ausl.imola.bo.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslim",
    }as Albo,
    "http://trasparenza.ausl.imola.bo.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslim",
    }as Albo,
    
    //AUSLFE PROD URL
    "http://albonline.ausl.fe.it" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslfe",
    }as Albo,
    "http://trasparenza.ausl.fe.it/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslfe",
    }as Albo,
    "http://trasparenza.ausl.fe.it/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslfe",
    }as Albo,
    "http://trasparenza.ausl.fe.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslfe",
    }as Albo,
    "http://trasparenza.ausl.fe.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslfe",
    }as Albo,
    "http://trasparenza.ausl.fe.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslfe",
    }as Albo,
    "http://trasparenza.ausl.fe.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslfe",
    }as Albo,
    "http://trasparenza.ausl.fe.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslfe",
    }as Albo,

    //AOSPFE PROD URL
    "http://albonline.ospfe.it" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospfe",
    }as Albo,
    "http://trasparenza-atti.ospfe.it/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospfe",
    }as Albo,
    "http://trasparenza-atti.ospfe.it/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospfe",
    }as Albo,
    "http://trasparenza-atti.ospfe.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospfe",
    }as Albo,
    "http://trasparenza-atti.ospfe.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospfe",
    }as Albo,
    "http://trasparenza-atti.ospfe.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospfe",
    }as Albo,
    "http://trasparenza-atti.ospfe.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospfe",
    }as Albo,
    "http://trasparenza-atti.ospfe.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aospfe",
    }as Albo,

    //AZERO PROD URL
    "https://albi.azero.veneto.it/albi/albo" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi.azero.veneto.it/albi/albo/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi.azero.veneto.it/albi/albo/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi.azero.veneto.it/albi/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi.azero.veneto.it/albi/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi.azero.veneto.it/albi/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi.azero.veneto.it/albi/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,
    "https://albi.azero.veneto.it/albi/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.TEST,
        azienda: "azero",
    }as Albo,

    //AUSLPR PROD URL
    "http://albonline.ausl.pr.it/" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslpr",
    }as Albo,
    "http://trasparenza.ausl.pr.it/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslpr",
    }as Albo,
    "http://trasparenza.ausl.pr.it/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslpr",
    }as Albo,
    "http://trasparenza.ausl.pr.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslpr",
    }as Albo,
    "http://trasparenza.ausl.pr.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslpr",
    }as Albo,
    "http://trasparenza.ausl.pr.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslpr",
    }as Albo,
    "http://trasparenza.ausl.pr.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslpr",
    }as Albo,
    "http://trasparenza.ausl.pr.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "auslpr",
    }as Albo,
    
        
    //AOSPPR PROD URL
    "http://albonline.ao.pr.it/" : {
        tipo: TipiTabellaAlbi.ALBO,
        specifica:  null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aosppr",
    }as Albo,
    "http://trasparenza.ao.pr.it/index_dirigenti.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.DIRIGENTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aosppr",
    }as Albo,
    "http://trasparenza.ao.pr.it/index_politici.html" : {
        tipo: TipiTabellaAlbi.PROVVEDIMENTI,
        specifica: SpecificheTabellaAlbi.POLITICI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aosppr",
    }as Albo,
    "http://trasparenza.ao.pr.it/profilo-committente/#/atti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ATTI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aosppr",
    }as Albo,
    "http://trasparenza.ao.pr.it/profilo-committente/#/procedure" : {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.PROCEDURE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aosppr",
    }as Albo,
    "http://trasparenza.ao.pr.it/profilo-committente/#/esiti" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.ESITI,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aosppr",
    }as Albo,
    "http://trasparenza.ao.pr.it/profilo-committente/#/determine" :  {
        tipo: TipiTabellaAlbi.PROFILO_COMMITTENTE,
        specifica:  SpecificheTabellaAlbi.DETERMINE,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aosppr",
    }as Albo,
    "http://trasparenza.ao.pr.it/registro-accessi" :  {
        tipo: TipiTabellaAlbi.REGISTRO_ACCESSI,
        specifica: null,
        ambiente: AmbientiTabellaAlbi.PROD,
        azienda: "aosppr",
    }as Albo
    

}