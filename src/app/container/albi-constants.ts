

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
    BABELCARE
}

export interface Albo {
    tipo: TipiTabellaAlbi;
    specifica: SpecificheTabellaAlbi;
    ambiente: AmbientiTabellaAlbi;
}
