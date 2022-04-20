import { FILTER_TYPES, NextSDRDateTypes } from "@nfa/next-sdr";
import { ColonnaBds } from "@bds/primeng-plugin";
import { Registro } from "src/app/entities/TipoDocumento";
import { CodiceName, CodiceProfiloCommittente } from "src/app/entities/PubblicazioneCommittente";
import { Utils } from "src/app/utilities/utils";



export const cols: ColonnaBds[] = [
  {
    field: "oggetto",
    header: "Oggetto",
    filterField: "oggetto",
    //sortField: "oggetto",
    style: {},
    headerClass: ["header-column", "oggetto-column"],
    filterClass: ["filter-column", "oggetto-column"],
    bodyClass: ["oggetto-column"],
    fieldType: "string",
    filterMatchMode: FILTER_TYPES.string.containsIgnoreCase,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "datiPubblicazione",
    header: "Dati Pubblicazione",
    filterField: "numeroPubblicazione",
    // sortField: ["numeroPubblicazione","annoPubblicazione"]
    style: {},
    headerClass: ["header-column", "dati-pubblicazione-column"],
    filterClass: ["filter-column", "dati-pubblicazione-column"],
    bodyClass: ["dati-pubblicazione-column"],
    fieldType: "number",
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "articolazione",
    header: "Articolazione",
    filterField: "articolazione",
    // sortField: "tipologia",
    style: {},
    headerClass: ["header-column", "articolazione-column"],
    filterClass: ["filter-column", "articolazione-column"],
    bodyClass: ["articolazione-column"],
    fieldType: "string",
    filterMatchMode: FILTER_TYPES.string.containsIgnoreCase,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "numeroPubblicazione",
    header: "Numero pubblicazione",
    filterField: "numeroPubblicazione",
    // sortField: ["annoRegistrazione", "numeroRegistrazione"],
    style: {},
    headerClass: ["header-column", "numero-pubblicazione-column"],
    filterClass: ["filter-column", "numero-pubblicazione-column"],
    bodyClass: ["numero-pubblicazione-column"],
    fieldType: "number",
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "annoPubblicazione",
    header: "Anno pubblicazione",
    filterField: "annoPubblicazione",
    // sortField: ["annoProposta", "numeroProposta"],
    sortField:"annoPubblicazione",
    style: {},
    headerClass: ["header-column", "anno-pubblicazione-column"],
    filterClass: ["filter-column", "anno-pubblicazione-column"],
    bodyClass: ["anno-pubblicazione-column"],
    fieldType: "number",
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "dataInserimento",
    header: "Data Inserimento",
    filterField: "dataInserimento",
    sortField: "dataInserimento",
    style: {},
    headerClass: ["header-column", "data-inserimento-column"],
    filterClass: ["filter-column", "data-inserimento-column"],
    bodyClass: ["data-inserimento-column"],
    fieldType: NextSDRDateTypes.ZonedDateTime,
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "dataEsecutivita",
    header: "Data Esecutività",
    filterField: "dataEsecutivita",
    sortField: "tipiDocumentiList.dataEsecutivita",
    style: {},
    headerClass: ["header-column", "data-esecutivita-column"],
    filterClass: ["filter-column", "data-esecutivita-column"],
    bodyClass: ["data-esecutivita-column"],
    fieldType: NextSDRDateTypes.ZonedDateTime,
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "datiRegistro",
    header: "Dati Registro",
    filterField: "tipiDocumentiList.numeroRegistro",
    // sortField: "datiRegistrazio",
    style: {},
    headerClass: ["header-column", "dati-registro-column"],
    filterClass: ["filter-column", "dati-registro-column"],
    bodyClass: ["dati-registro-column"],
    fieldType: "number",
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "dataAdozione",
    header: "Data Adozione",
    filterField: "tipiDocumentiList.dataAdozione",
    sortField: "tipiDocumentiList.dataAdozione",
    style: {},
    headerClass: ["header-column", "data-adozione-column"],
    filterClass: ["filter-column", "data-adozione-column"],
    bodyClass: ["data-adozione-column"],
    fieldType: NextSDRDateTypes.ZonedDateTime,
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: false
  },
  {
    field: "tipoProvvedimento",
    header: "Tipo Provvedimento",
    filterField: "tipoProvvedimento",
    // sortField: "oggetto",
    style: {},
    headerClass: ["header-column", "tipo-provvedimento-column"],
    filterClass: ["filter-column", "tipo-provvedimento-column"],
    bodyClass: ["tipo-provvedimento-column"],
    fieldType: "string",
    filterMatchMode: FILTER_TYPES.string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "dataUltimaModifica",
    header: "Data Ultima Modifica",
    filterField: "dataUltimaModifica",
    // sortField: "stato",
    style: {},
    headerClass: ["header-column", "data-ultima-modifica-column"],
    filterClass: ["filter-column", "data-ultima-modifica-column"],
    bodyClass: ["data-ultima-modifica-column"],
    fieldType: NextSDRDateTypes.ZonedDateTime,
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "registro",
    header: "Registro",
    filterField: "tipiDocumentiList.codiceRegistro",
    sortField: "tipiDocumentiList.registro", 
    style: {},
    headerClass: ["header-column", "registro-column"],
    filterClass: ["filter-column", "registro-column"],
    bodyClass: ["registro-column"],
    fieldType: "object",
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "esecutivita",
    header: "Esecutività",
    filterField: "esecutivita",
    // sortField: "stato",
    style: {},
    headerClass: ["header-column", "esecutivita-column"],
    filterClass: ["filter-column", "esecutivita-column"],
    bodyClass: ["esecutivita-column"],
    fieldType: "string",
    filterMatchMode: FILTER_TYPES.string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "numeroRegistro",
    header: "Numero registro",
    filterField: "tipiDocumentiList.numeroRegistro",
    sortField:"tipiDocumentiList.numeroRegistro",
    style: {},
    headerClass: ["header-column", "numero-registro-column"],
    filterClass: ["filter-column", "numero-registro-column"],
    bodyClass: ["numero-registro-column"],
    fieldType: "number",
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "annoRegistro",
    header: "Anno registro",
    filterField: "tipiDocumentiList.annoRegistro",
    sortField: "tipiDocumentiList.annoRegistro",
    style: {},
    headerClass: ["header-column", "anno-registro-column"],
    filterClass: ["filter-column", "anno-registro-column"],
    bodyClass: ["anno-registro-column"],
    fieldType: "number",
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "dataRegistrazione",
    header: "Data registrazione",
    filterField: "tipiDocumentiList.dataRegistro",
    sortField: "tipiDocumentiList.dataRegistro",
    style: {},
    headerClass: ["header-column", "data-registrazione-column"],
    filterClass: ["filter-column", "data-registrazione-column"],
    bodyClass: ["data-registrazione-column"],
    fieldType: NextSDRDateTypes.ZonedDateTime,
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "dataInizioPubblicazione",
    header: "Data pubblicazione",
    filterField: "periodoPubblicazioneList.dataDal",
    sortField: "periodoPubblicazioneList.dataDal",
    style: {},
    headerClass: ["header-column", "data-pubblicazione-column"],
    filterClass: ["filter-column", "data-pubblicazione-column"],
    bodyClass: ["data-pubblicazione-column"],
    fieldType: NextSDRDateTypes.ZonedDateTime,
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "dataPubblicazioneProfCom",
    header: "Data pubblicazione",
    filterField: "dataInserimento",
    sortField: "dataInserimento",
    style: {},
    headerClass: ["header-column", "data-inserimento-column"],
    filterClass: ["filter-column", "data-inserimento-column"],
    bodyClass: ["data-inserimento-column"],
    fieldType: NextSDRDateTypes.ZonedDateTime,
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "controinteressati",
    header: "Controintestatari",
    filterField: "controinteressati",
    // sortField: "stato",
    style: {},
    headerClass: ["header-column", "controinteressati-column"],
    filterClass: ["filter-column", "controinteressati-column"],
    bodyClass: ["controinteressati-column"],
    fieldType: "number", //------------------------------------------------------------------------------------------
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "esito",
    header: "Esito",
    filterField: "esito",
    // sortField: "stato",
    style: {},
    headerClass: ["header-column", "esito-column"],
    filterClass: ["filter-column", "esito-column"],
    bodyClass: ["esito-column"],
    fieldType: "string",
    filterMatchMode: FILTER_TYPES.string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "motivazione",
    header: "Motivazione",
    filterField: "motivazione",
    // sortField: "stato",
    style: {},
    headerClass: ["header-column", "motivazione-column"],
    filterClass: ["filter-column", "motivazione-column"],
    bodyClass: ["motivazione-column"],
    fieldType: "string",
    filterMatchMode: FILTER_TYPES.string.equals,
    useFilterMatchMode: true,
    default: true
  },
  {
    field: "dataFinePubblicazione",
    header: "Data fine pubblicazione",
    filterField: "periodoPubblicazioneList.dataAl",
    sortField: "periodoPubblicazioneList.dataAl",
    style: {},
    headerClass: ["header-column", "data-fine-pubblicazione-column"],
    filterClass: ["filter-column", "data-fine-pubblicazione-column"],
    bodyClass: ["data-fine-pubblicazione-column"],
    fieldType: NextSDRDateTypes.ZonedDateTime,
    filterMatchMode: FILTER_TYPES.not_string.equals,
    useFilterMatchMode: true,
    default: true
  }
];

export const albiMainFieldsCols: string[] = [
  "datiPubblicazione",
  "datiRegistro",
  "oggetto",
  "esecutivita",
  "dataEsecutivita",
  "dataAdozione",
  "articolazione",
  "dataInizioPubblicazione",
  "dataFinePubblicazione"
]
export const provvedimentiFieldsCols: string[] = [
  "dataInserimento",
  "datiRegistro",
  "oggetto",
  "articolazione",
  "dataAdozione",
  "tipoProvvedimento",
  "dataUltimaModifica"
]
export const profiloCommittenteFieldsCols: string[] = [
  "registro",
  "numeroRegistro",
  "annoRegistro",
  "dataRegistrazione",
  "dataPubblicazioneProfCom", 
  "oggetto",
  "articolazione",
  "dataUltimaModifica"
]
export const registroAccessiFieldsCols: string[] = [
  // Id pubblicazione ?
  "tipoProvvedimento",
  // UO precedente ?
  // Atto di iniziativa ?
  // Del
  "oggetto",
  "controinteressati",
  "esito",
  // Provvedimento finale
  // Del
  "motivazione"
]


export const colsCSV: any[] = [
  {
   
    field: (x)=>{
      // var dom = new DOMParser().parseFromString(x.oggetto, 'text/html')
      // return  dom.body.innerText.replace(/\n/g," ");
      const tmp = document.createElement('DIV');
      tmp.innerHTML = x.oggetto;
      return (tmp.textContent || tmp.innerText || '').replace(/[\n,]/g," ");
    },
    header: "Oggetto",
    fieldType: "string",
    fieldId: "oggetto"
  },
  {
    field: "datiPubblicazioneVisualizzazione",
    header: "Dati Pubblicazione",
    fieldType: "number",
    fieldId: "datiPubblicazione"
  },
  {
    field: "articolazione",
    header: "Articolazione",
    fieldType: "string",
    fieldId: "articolazione"
  },
  {
    field: "numeroPubblicazione",
    header: "Numero pubblicazione",
    fieldType: "number",
    fieldId: "numeroPubblicazione"
  },
  {
    field: "annoPubblicazione",
    header: "Anno pubblicazione",
    fieldType: "number",
    fieldId: "annoPubblicazione"
  },
  {
    field: (doc) => {
      return doc.dataInserimento ? Utils.dateFormatter(doc.dataInserimento) : "";
    },
    header: "Data Inserimento",
    fieldType:  "date",
    fieldId: "dataInserimento"
  },
  {
    field: (doc) => {
      return doc.dataEsecutivitaVisualizzazione ? Utils.dateFormatter(doc.dataEsecutivitaVisualizzazione) : "";
    },
    header: "Data Esecutività",
    fieldType: "date",
    fieldId: "dataEsecutivita"
  },
  {
    field: "datiRegistroVisualizzazione",
    header: "Dati Registro",
    fieldType: "number",
    fieldId: "datiRegistro"
  },
  { 
    field: (doc) => {
      return doc.dataAdozioneVisualizzazione ? Utils.dateFormatter(doc.dataAdozioneVisualizzazione) : "";
    },
    header: "Data Adozione",
    fieldType: "date",
    fieldId: "dataAdozione"
  },
  {
    field: "provvedimento.tipoProvvedimento",
    header: "Tipo Provvedimento",
    fieldType: "string",
    fieldId: "tipoProvvedimento"
  },
  { 
    field: (doc) => {
      return doc.dataUltimaModifica ? Utils.dateFormatter(doc.dataUltimaModifica) : "";
    },
    header: "Data Ultima Modifica",
    fieldType:  "date",
    fieldId: "dataUltimaModifica"
  },
  {
    field: "registroVisualizzazione",
    header: "Registro", 
    fieldType: "object",
    fieldId: "registro"
  },
  {
    field: "esecutivitaVisualizzazione",
    header: "Esecutività", 
    fieldType: "string", 
    fieldId: "esecutivita"
  },
  {
    field: "numeroRegistroVisualizzazione",
    header: "Numero registro", 
    fieldType: "string", 
    fieldId: "numeroRegistro"
  },
  {
    field: "annoRegistroVisualizzazione",
    header: "Anno registro", 
    fieldType: "string", 
    fieldId: "annoRegistro"
  },
  { 
    field: (doc) => {
      return doc.dataRegistrazioneVisualizzazione ? Utils.dateFormatter(doc.dataRegistrazioneVisualizzazione) : "";
    },
    header: "Data registrazione", 
    fieldType:  "date",
    fieldId: "dataRegistrazione"
  },
  {
    field: (doc) => {
      return doc.dataInserimento ? Utils.dateFormatter(doc.dataInserimento) : "";
    },
    header: "Data pubblicazione", 
    fieldType:  "date",
    fieldId: "dataPubblicazioneProfCom"
  },
  {
    field: (doc) => {
      return doc.dataInizioPubblicazioneVisualizzazione ? Utils.dateFormatter(doc.dataInizioPubblicazioneVisualizzazione) : "";
    },
    header: "Data pubblicazione", 
    fieldType:  "date",
    fieldId: "dataInizioPubblicazione"
  },
  {
    field: "controinteressati",
    header: "Controintestatari", 
    fieldType: "number", 
    fieldId: "controinteressati"
  }, 
  {
    field: (doc) => {
      return doc.dataFinePubblicazioneVisualizzazione ? Utils.dateFormatter(doc.dataFinePubblicazioneVisualizzazione) : "";
    },
    header: "Data fine pubblicazione", 
    fieldType: "date",
    fieldId: "dataFinePubblicazione" 
  } 
]

export const registroFields = [
  { value: "", nome: "TUTTI"},
  { value: Registro.PG, nome: "Protocollo generale"},
  { value: Registro.DELI, nome: "Deliberazioni"},
  { value: Registro.DETE, nome: "Determinazioni"}
]



export const codiceEsitiFields = [
  { 
    value: [ 
      CodiceProfiloCommittente.Esito_di_procedura_soprasoglia_dete,
      CodiceProfiloCommittente.Esito_di_procedura_cumulativa_soprasoglia_dete,
    ],
    nome: CodiceName.Soprasoglia
  },
  { 
    value: [
      CodiceProfiloCommittente.Esito_di_procedura_sottosoglia_dete,
      CodiceProfiloCommittente.Esito_di_procedura_cumulativa_sottosoglia_dete
    ],
    nome: CodiceName.Sottosoglia
  },
  { 
    value: [
    CodiceProfiloCommittente.Esito_di_procedura_cumulativo,
    CodiceProfiloCommittente.Esito_di_procedura_40000_dete,
    CodiceProfiloCommittente.Esito_di_procedura_cumulativa_40000_dete,
    CodiceProfiloCommittente.Esito_di_procedura_procton
    ],
     nome: CodiceName.MilaEuro
  }
]


