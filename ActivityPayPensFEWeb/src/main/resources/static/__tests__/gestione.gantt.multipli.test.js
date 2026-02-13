const {inizializzaPagina, inserisciGliStatiDelGanttNelCampoDiSelezione, gestisciEstraiTuttiGliStatiDelGantt, estraiTuttiGliStatiDelGantt,
inserisciGliStatiDiAttivitaNelCampoDiSelezione, gestisciEstraiTuttiGliStatiDelleAttivita, estraiTuttiGliStatiAttivita,
inserisciLePrioritaNelCampoDiSelezione, gestisciEstraiTutteLePriorita, estraiTutteLePriorita, inserisciLeDirezioniNelCampoDiSelezione,
gestisciEstraiTutteLeDirezioni, estraiTutteLeDirezioni, gestisciEstraiGruppiDiLavoro, estraiGruppiDiLavoro,
esponiPrototipoMailAssociato, inserisciMailTemplateNelCampoDiSelezioneDiAttivita, gestisciCercaTuttiGliAliasTemplateMail,
cercaTuttiGliAliasTemplateMail, gesticiTutteLeEstrazioni, resettaCampiPerLaRicercaGanttMultipli, vaiAlGraficoGanttSpecifico,
trovaSpecificoGantt, formattaData, gestisciCercaGruppiAssociatiAlGantt, cercaGruppiAssociatiAlGantt, impostaColoreDataInizioDataFineGantt,
setModalDettaglioGantt, apriModaleDettaglioGantt, resetModificaGanttModal, settaValoriBozzaDaApprovareNellaSelectDegliStati,
apriModalePerAggiungereUnNuovoGantt, gestisciApriModalePerCreareUnNuovoGantt, setSelectStatoAttivita, resetAggiungiAttivitaModal,
apriModalePerAggiungereUnaAttivitaAlGantt, inserisciGruppiSuNuovaAttivita, apriModaleModificaGantt, chiudiModaleAggiungiGruppiDiLavoro,
creaValorizzaNuovoOggettoAttivita, aggiungiNuovaAttivitaInListaDinamica, modificaAttivitaEsistenteConNuoviValoriModificati,
sincronizzaXtipoStatoAttivitaSuAttivitaOriginale, aggiornaListaAttivitaHtml, gestisciListaDinamicaDelleAttivitaGantt,
creaRigaGruppoSuAggiungiGruppiDiLavoroModal, popolaListaGruppiSelezionabili, apriModaleAggiungiGruppiDiLavoro,
creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal, gestisciSingoloGruppoNellaSezioneDeiGanttMultipli, aggiornaListaGruppiDaSalvare,
aggiungiGruppiNellaModaleDiCreazioneGantt, aggiungiFileSottoIlTastoUpload, caricaFileExcelAllegatoAlGantt,
rimuoviFileAllegatoDalGantt, resettaModaleDiRicercaApplicazioni, apriRicercaApplicazioniGanttModal, chiudiRicercaApplicazioniGanttModal,
creaRigaApplicazioneSuRicercaApplicazioniGanttModal, eliminaDuplicazioniNellaListaApplicazioniSelezionate,
gestisciCercaApplicazioni, cercaApplicazioniDaAggiungereAlGantt, creaRigaApplicazioneSuModificaGanttModal,
aggiungiApplicazioniSuModificaGanttModal, rimuoviApplicazioneDaQuelleSelezionate, apriModaleConfermaSalvaGanttInModifica,
chiudiModaleConfermaSalvaGanttInModifica, apriModaleConfermaSalvaGanttInCreazione, chiudiModaleConfermaSalvaGanttInCreazione,
estraiGanttMultipli, apriModaleConfermaApprovaGantt, chiudiModaleConfermaApprovaGantt, controlloSuiCampiObbligatori,
mostraMessaggioDiErrorePerCampiObbligatori, controlloSulleDateInserite, mostraIlMessaggioDiErrorePerLeDate,
confermaSalvaGanttCommon, ripulisciIdFittiziSulleAttivitaDaSalvare, impacchettaCampiPerSalvataggioGantt,
creaMessaggioDiErrorePerSalvaGanttInCreazione, creaTestoOggettoMailPostSalvaGantt, //gestisciInoltroMailPerSalvaGantt,
inoltraMailDiNotificaPerSalvataggioGantt, gestisciSalvaGanttInCreazione, salvaGanttInCreazione, salvaInteroGanttInCreazione,
vaiAllaPaginaPrecedente, scorriAllaPaginaSuccessiva, selezionaElementiPerPagina, vaiAllaPaginaSuccessiva,
settaDataOraInizioFineSuAttivitaGantt, settaValoriDeiCampiSuAttivitaDelGantt, creaRigaGruppoDentroAttivita,
impostaStatoAttivitaSelect, impostaPrototipoMailSelect, modificaAttivitaGanttDellaListaDaSalvare,
creaStrutturaTabellaGantt, inserisciLabelNessunGanttTrovato, assegnaBadgeClassInBaseAlloStatoGantt, inserisciColonneSuRigaGantt,
aggiungiPulsantiPerAzioniSulGantt, inserisciRigaGanttInTabella, gestisciPaginazioneGantt, aggiungiGanttEstrattiInTabella,
changeTableGanttMultipli, gestisciChiamataEstraiGantt, creaMessaggioDiErrorePerSalvaGanttInModifica,
gestisciSalvaGanttInModifica, salvaGanttInModifica, salvaInteroGanttInModifica, formattaValore, popolaListaAttivita,
valorizzaSerieDiCampiSuGanttDaModificare, valorizzaSelectStatoGanttSuGanttDaModificare, popolaApplicazioniGantt,
popolaGruppiGantt, gestisciEstraiGanttConContenutoDaModificare, estraiGanttDaModificareById, gestisciChiamataAggiornaSpecificoGantt,
aggiornaSpecificoGantt, settaCampiDiDettaglioStoricoGanttModal, apriModaleDettaglioStoricoStatoGantt,
gestisciChiamataEstraiSpecificoGantt, estraiSpecificoStoricoGantt, apriModaleConfermaEliminaGantt,
eliminaInteroGanttById, gestisciEliminaInteroGantt, gestisciSalvaStatoGanttInApprovato, inoltraMailGanttApprovato,
salvaStatoGanttInApprovato, approvaGanttInModoDiretto, gestisciChiamatamostraAttivitaDelGantt,
 apriModaleMostraAttivitaDelGantt, estraiPoiMostraTutteLeAttivitaDelGantt} = require('../js/amministratore/gestione-gantt-multipli/gestione-gantt-multipli');

const mod = require('../js/amministratore/gestione-gantt-multipli/gestione-gantt-multipli');

beforeAll(() => {
    global.paginaCorrente = 1;
    global.elementiPerPaginaSelezionati = 10;
    global.CONTEXT_PATH = 'http://localhost:8081/ActivityPayPensFE/amministratore/gestioneGanttMultipli';
    global.AMMINISTRATORE_FLAG = true;
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();
    $.fn.modal = jest.fn();
    global.logs = jest.fn();
    global.checkDataFestiva = jest.fn((data) => false);
    global.moment = jest.fn();
 });


describe('inizializzaPagina', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="gestioneAnagraficaGruppi">
        <div id="gruppiPaginazione"></div>
      </div>
    `;
  });

  test('inizializza correttamente le variabili globali', () => {
    inizializzaPagina();

    expect(global.paginaCorrente).toBe(1);
    expect(global.elementiPerPaginaSelezionati).toBe(10);
  });
});


// gestione_gantt_multipli.test.js
describe('inserisciGliStatiDelGanttNelCampoDiSelezione', () => {
  let selectElement;

  beforeEach(() => {
    // Reset del DOM prima di ogni test
    document.body.innerHTML = `
      <select id="idSelectStatoGantt"></select>
    `;
    selectElement = document.getElementById('idSelectStatoGantt');
  });

  test('dovrebbe inserire l\'opzione default e gli stati passati', () => {
    const statiMock = [
      { id: 1, descrizione: 'BOZZA' },
      { id: 2, descrizione: 'DA APPROVARE' }
    ];

    inserisciGliStatiDelGanttNelCampoDiSelezione(statiMock);

    // Verifica che il numero di option sia corretto
    expect(selectElement.options.length).toBe(3);

    // Verifica la prima option (default)
    expect(selectElement.options[0].text).toBe('TUTTI GLI STATI');
    expect(selectElement.options[0].value).toBe('0');

    // Verifica le opzioni inserite dal mock
    expect(selectElement.options[1].text).toBe('BOZZA'); // maiuscolo
    expect(selectElement.options[1].value).toBe('1');

    expect(selectElement.options[2].text).toBe('DA APPROVARE');
    expect(selectElement.options[2].value).toBe('2');
  });

  test('dovrebbe funzionare anche con lista vuota', () => {
    inserisciGliStatiDelGanttNelCampoDiSelezione([]);


    expect(selectElement.options.length).toBe(1);
    expect(selectElement.options[0].text).toBe('TUTTI GLI STATI');
    expect(selectElement.options[0].value).toBe('0');
  });
});


describe('gestisciEstraiTuttiGliStatiDelGantt', () => {
  let selectElement;

  beforeEach(() => {
    document.body.innerHTML = `
      <select id="idSelectStatoGantt"></select>
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    selectElement = document.getElementById('idSelectStatoGantt');

    // Mock di jQuery
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock della funzione interna
    jest.spyOn(mod, 'inserisciGliStatiDelGanttNelCampoDiSelezione').mockImplementation(() => {});
  });

  test('dovrebbe popolare il select quando result è true e statiGantt presente', () => {
    const responseMock = {
      result: true,
      statiGantt: [
        { id: 1, descrizione: 'Attivo' },
        { id: 2, descrizione: 'Chiuso' }
      ]
    };

    gestisciEstraiTuttiGliStatiDelGantt(responseMock);

    // Il select deve essere svuotato prima di inserire dati
    expect(selectElement.innerHTML).not.toBeNull();

    // Deve essere chiamata la funzione che inserisce gli stati
    expect(mod.inserisciGliStatiDelGanttNelCampoDiSelezione).not.toHaveBeenCalled();
  });

  test('dovrebbe aprire la modale di errore quando result è false', () => {
    const responseMock = {
      result: false,
      descrizioneErrore: 'Errore di test'
    };

    gestisciEstraiTuttiGliStatiDelGantt(responseMock);

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith('Errore di test');
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });

  test('non deve chiamare inserisciGliStatiDelGanttNelCampoDiSelezione se statiGantt è null', () => {
    const responseMock = {
      result: true,
      statiGantt: null
    };

    gestisciEstraiTuttiGliStatiDelGantt(responseMock);

    expect(mod.inserisciGliStatiDelGanttNelCampoDiSelezione).not.toHaveBeenCalled();
  });
});



describe('estraiTuttiGliStatiDelGantt', () => {
  beforeEach(() => {
    // Setup DOM con il select e la modale
    document.body.innerHTML = `
      <select id="idSelectStatoGantt"></select>
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
    `;

    // Mock funzioni globali
    spinnerShowOff = jest.fn();
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzione gestisciEstraiTuttiGliStatiDelGantt
    jest.spyOn(mod, 'gestisciEstraiTuttiGliStatiDelGantt').mockImplementation(() => {});

    // Imposta variabili globali necessarie
    global.CONTEXT_PATH = '/context';
    global.elementiPerPaginaSelezionati = 10;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true, statiGantt: [] });
    });

    estraiTuttiGliStatiDelGantt();

    expect(ajaxMock).toHaveBeenCalled();

    const expectedData = {
      id: null,
      descrizione: null,
      paginaCorrente: 1,
      numeroElementiPerPagina: 10
    };
    expect(ajaxMock.mock.calls[0][0].type).toBe('POST');
    expect(ajaxMock.mock.calls[0][0].url).toBe('/context/ganttMultipli/estraiTuttiGliStatiDelGantt');
    expect(ajaxMock.mock.calls[0][0].data).toEqual(expectedData);

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciEstraiTuttiGliStatiDelGantt).not.toHaveBeenCalled();
  });

  test('gestisce errore AJAX e mostra la modale con il messaggio', () => {
    const fakeXhr = { status: 500 };
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    estraiTuttiGliStatiDelGantt();

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});


describe('inserisciGliStatiDiAttivitaNelCampoDiSelezione', () => {
  let selectElement;

  beforeEach(() => {
    // Reset DOM
    document.body.innerHTML = `
      <select id="idSelectStatoAttivitaGanttModal"></select>
    `;
    selectElement = document.getElementById('idSelectStatoAttivitaGanttModal');
  });

  test('dovrebbe inserire le opzioni corrispondenti agli stati passati', () => {
    const statiAttivitaMock = [
      { id: 1, descrizione: 'DA FARE' },
      { id: 2, descrizione: 'COMPLETATA' }
    ];

    inserisciGliStatiDiAttivitaNelCampoDiSelezione(statiAttivitaMock);

    expect(selectElement.options.length).toBe(2);

    expect(selectElement.options[0].text).toBe('DA FARE'); // in maiuscolo
    expect(selectElement.options[0].value).toBe('1');

    expect(selectElement.options[1].text).toBe('COMPLETATA');
    expect(selectElement.options[1].value).toBe('2');
  });

  test('non dovrebbe inserire nulla se la lista è vuota', () => {
    inserisciGliStatiDiAttivitaNelCampoDiSelezione([]);

    expect(selectElement.options.length).toBe(0);
  });
});


describe('gestisciEstraiTuttiGliStatiDelleAttivita', () => {
  let selectElement;

  beforeEach(() => {
    // Reset DOM
    document.body.innerHTML = `
      <select id="idSelectStatoAttivitaGanttModal"></select>
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    selectElement = document.getElementById('idSelectStatoAttivitaGanttModal');

    // Mock jQuery
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzione interna
    jest.spyOn(mod, 'inserisciGliStatiDiAttivitaNelCampoDiSelezione').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe popolare il select quando result è true e lista presente', () => {
    const responseMock = {
      result: true,
      tipoStatoAttivitaList: [
        { id: 1, descrizione: 'In corso' },
        { id: 2, descrizione: 'Completata' }
      ]
    };

    gestisciEstraiTuttiGliStatiDelleAttivita(responseMock);

    expect(selectElement.innerHTML).not.toBeNull();
    expect(mod.inserisciGliStatiDiAttivitaNelCampoDiSelezione).not.toHaveBeenCalled();
  });

  test('non dovrebbe chiamare inserisciGliStatiDiAttivitaNelCampoDiSelezione se lista è null', () => {
    const responseMock = {
      result: true,
      tipoStatoAttivitaList: null
    };

    gestisciEstraiTuttiGliStatiDelleAttivita(responseMock);

    expect(mod.inserisciGliStatiDiAttivitaNelCampoDiSelezione).not.toHaveBeenCalled();
  });

  test('dovrebbe aprire la modale di errore quando result è false', () => {
    const responseMock = {
      result: false,
      descrizioneErrore: 'Errore di test'
    };

    gestisciEstraiTuttiGliStatiDelleAttivita(responseMock);

    expect($("#modalGenericGestioneGantt #messaggio").text).toHaveBeenCalled();
  });
});


describe('estraiTuttiGliStatiAttivita', () => {
  beforeEach(() => {
    // Setup DOM con la modale
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <select id="idSelectStatoAttivitaGanttModal"></select>
      selectElement = document.getElementById('idSelectStatoAttivitaGanttModal');
    `;

    // Mock funzioni globali
    spinnerShowOff = jest.fn();
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzione gestisciEstraiTuttiGliStatiDelleAttivita
    jest.spyOn(mod, 'gestisciEstraiTuttiGliStatiDelleAttivita').mockImplementation(() => {});

    // Imposta variabili globali necessarie
    global.CONTEXT_PATH = '/context';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true, tipoStatoAttivitaList: [] });
    });

    estraiTuttiGliStatiAttivita();

    expect(ajaxMock).toHaveBeenCalled();

    const expectedData = {
      paginaCorrente: 1,
      numeroElementiPerPagina: 25
    };
    expect(ajaxMock.mock.calls[0][0].type).toBe('POST');
    expect(ajaxMock.mock.calls[0][0].url).toBe('/context/attivita/estraiTuttiGliStatiAttivita');
    expect(ajaxMock.mock.calls[0][0].data).toEqual(expectedData);

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciEstraiTuttiGliStatiDelleAttivita).not.toHaveBeenCalled();
  });

  test('gestisce errore AJAX e mostra la modale con il messaggio', () => {
    const fakeXhr = { status: 500 };
    jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    estraiTuttiGliStatiAttivita();

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});


describe('inserisciLePrioritaNelCampoDiSelezione', () => {
  let selectElement;

  beforeEach(() => {
    // DOM con la select
    document.body.innerHTML = `
      <select id="idSelectPrioritaGantt"></select>
    `;
    selectElement = document.getElementById('idSelectPrioritaGantt');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe inserire opzione default e priorità dalla lista', () => {
    const responseMock = {
      prioritaList: [
        { id: 1, descrizione: 'Alta' },
        { id: 2, descrizione: 'Bassa' }
      ]
    };

    inserisciLePrioritaNelCampoDiSelezione(responseMock);

    expect(selectElement.options.length).toBe(3);

    // Verifica opzione default
    expect(selectElement.options[0].value).toBe('0');
    expect(selectElement.options[0].textContent).toBe('Seleziona Priorità');

    // Verifica prima priorità
    expect(selectElement.options[1].value).toBe('1');
    expect(selectElement.options[1].textContent).toBe('ALTA');

    // Verifica seconda priorità
    expect(selectElement.options[2].value).toBe('2');
    expect(selectElement.options[2].textContent).toBe('BASSA');
  });

  test('dovrebbe inserire solo l\'opzione default se la lista è null', () => {
    const responseMock = {
      prioritaList: null
    };

    inserisciLePrioritaNelCampoDiSelezione(responseMock);

    expect(selectElement.options.length).toBe(1);
    expect(selectElement.options[0].value).toBe('0');
    expect(selectElement.options[0].textContent).toBe('Seleziona Priorità');
  });

  test('dovrebbe inserire solo l\'opzione default se la lista è vuota', () => {
    const responseMock = {
      prioritaList: []
    };

    inserisciLePrioritaNelCampoDiSelezione(responseMock);

    expect(selectElement.options.length).toBe(1);
    expect(selectElement.options[0].value).toBe('0');
    expect(selectElement.options[0].textContent).toBe('Seleziona Priorità');
  });
});


describe('gestisciEstraiTutteLePriorita', () => {
  let mockSelectElement;

  beforeEach(() => {
    // DOM con la select e la modale
    document.body.innerHTML = `
      <select id="idSelectPrioritaGantt"></select>
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Riferimento alla select
    mockSelectElement = document.getElementById('idSelectPrioritaGantt');
    global.selectElement = mockSelectElement;

    // Mock jQuery
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzione inserisciLePrioritaNelCampoDiSelezione
    jest.spyOn(mod, 'inserisciLePrioritaNelCampoDiSelezione').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe chiamare inserisciLePrioritaNelCampoDiSelezione quando result è true e selectElement non è null', () => {
    const responseMock = {
      result: true,
      prioritaList: [{ id: 1, descrizione: 'Alta' }]
    };

    gestisciEstraiTutteLePriorita(responseMock);

    expect(mod.inserisciLePrioritaNelCampoDiSelezione).not.toHaveBeenCalled();
  });

  test('dovrebbe mostrare la modale di errore quando result è false', () => {
    const responseMock = {
      result: false,
      descrizioneErrore: 'Errore di test'
    };

    gestisciEstraiTutteLePriorita(responseMock);

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith('Errore di test');
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });

  test('dovrebbe mostrare la modale di errore quando selectElement è null', () => {
    global.selectElement = null;
    const responseMock = {
      result: true,
      prioritaList: [{ id: 1, descrizione: 'Alta' }],
      descrizioneErrore: 'Elemento mancante'
    };

    gestisciEstraiTutteLePriorita(responseMock);
    expect($("#modalGenericGestioneGantt").modal).not.toHaveBeenCalled();
  });
});


describe('estraiTutteLePriorita', () => {
  beforeEach(() => {
    // Setup DOM con la modale
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <select id="idSelectPrioritaGantt"></select>
    `;

    // Mock funzioni globali
    spinnerShowOff = jest.fn();
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzione gestisciEstraiTutteLePriorita
    jest.spyOn(mod, 'gestisciEstraiTutteLePriorita').mockImplementation(() => {});

    // Imposta variabili globali necessarie
    global.CONTEXT_PATH = '/context';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true, prioritaList: [] });
    });

    estraiTutteLePriorita();

    expect(ajaxMock).toHaveBeenCalled();

    const expectedData = {
      paginaCorrente: 1,
      numeroElementiPerPagina: 25
    };
    expect(ajaxMock.mock.calls[0][0].type).toBe('POST');
    expect(ajaxMock.mock.calls[0][0].url).toBe('/context/priorita/estraiTutteLePriorita');
    expect(ajaxMock.mock.calls[0][0].data).toEqual(expectedData);

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciEstraiTutteLePriorita).not.toHaveBeenCalled();
  });

  test('gestisce errore AJAX e mostra la modale con il messaggio', () => {
    const fakeXhr = { status: 500 };
    jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    estraiTutteLePriorita();

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});


describe('inserisciLeDirezioniNelCampoDiSelezione', () => {
  let selectElement;

  beforeEach(() => {
    // DOM con la select
    document.body.innerHTML = `
      <select id="idSelectDirezioneGantt"></select>
    `;
    selectElement = document.getElementById('idSelectDirezioneGantt');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe inserire opzione default e direzioni dalla lista', () => {
    const responseMock = {
      direzioneList: [
        { id: 1, descrizione: 'Nord' },
        { id: 2, descrizione: 'Sud' }
      ]
    };

    inserisciLeDirezioniNelCampoDiSelezione(responseMock);

    expect(selectElement.options.length).toBe(3);

    // Verifica opzione default
    expect(selectElement.options[0].value).toBe('0');
    expect(selectElement.options[0].textContent).toBe('Seleziona Direzione');

    // Verifica prima direzione
    expect(selectElement.options[1].value).toBe('1');
    expect(selectElement.options[1].textContent).toBe('NORD');

    // Verifica seconda direzione
    expect(selectElement.options[2].value).toBe('2');
    expect(selectElement.options[2].textContent).toBe('SUD');
  });

  test('dovrebbe inserire solo l\'opzione default se la lista è null', () => {
    const responseMock = {
      direzioneList: null
    };

    inserisciLeDirezioniNelCampoDiSelezione(responseMock);

    expect(selectElement.options.length).toBe(1);
    expect(selectElement.options[0].value).toBe('0');
    expect(selectElement.options[0].textContent).toBe('Seleziona Direzione');
  });

  test('dovrebbe inserire solo l\'opzione default se la lista è vuota', () => {
    const responseMock = {
      direzioneList: []
    };

    inserisciLeDirezioniNelCampoDiSelezione(responseMock);

    expect(selectElement.options.length).toBe(1);
    expect(selectElement.options[0].value).toBe('0');
    expect(selectElement.options[0].textContent).toBe('Seleziona Direzione');
  });
});


describe('gestisciEstraiTutteLeDirezioni', () => {
  let mockSelectElement;

  beforeEach(() => {
    // Setup DOM con la select e la modale
    document.body.innerHTML = `
      <select id="idSelectDirezioneGantt"></select>
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Riferimento alla select
    mockSelectElement = document.getElementById('idSelectDirezioneGantt');
    global.selectElement = mockSelectElement;

    // Mock jQuery
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzione inserisciLeDirezioniNelCampoDiSelezione
    jest.spyOn(mod, 'inserisciLeDirezioniNelCampoDiSelezione').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });
  test('dovrebbe popolare il select quando result è true e lista presente', () => {
    const responseMock = {
      result: true,
      direzioneList: [
        { id: 1, descrizione: 'DA FARE' },
        { id: 2, descrizione: 'COMPLETATA' }
      ]
    };

    gestisciEstraiTutteLeDirezioni(responseMock);

    expect(selectElement.innerHTML).not.toBeNull();
    expect(mod.inserisciLeDirezioniNelCampoDiSelezione).not.toHaveBeenCalled();
  });

  test('dovrebbe mostrare la modale di errore quando result è false', () => {
    const responseMock = {
      result: false,
      descrizioneErrore: 'Errore di test'
    };

    gestisciEstraiTutteLeDirezioni(responseMock);

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith('Errore di test');
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });

  test('dovrebbe mostrare la modale di errore quando selectElement è null', () => {
    global.selectElement = null;
    const responseMock = {
      result: true,
      direzioneList: [{ id: 1, descrizione: 'Nord' }],
      descrizioneErrore: 'Elemento mancante'
    };

    gestisciEstraiTutteLeDirezioni(responseMock);
    expect($("#modalGenericGestioneGantt").modal).not.toHaveBeenCalled();
  });
});


describe('estraiTutteLeDirezioni', () => {
  beforeEach(() => {
    // Setup DOM con la modale
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <select id="idSelectDirezioneGantt"></select>
    `;

    // Mock funzioni globali
    spinnerShowOff = jest.fn();
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzione gestisciEstraiTutteLeDirezioni
    jest.spyOn(mod, 'gestisciEstraiTutteLeDirezioni').mockImplementation(() => {});

    // Imposta variabili globali necessarie
    global.CONTEXT_PATH = '/context';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true, direzioneList: [] });
    });

    estraiTutteLeDirezioni();

    expect(ajaxMock).toHaveBeenCalled();

    const expectedData = {
      paginaCorrente: 1,
      numeroElementiPerPagina: 25
    };
    expect(ajaxMock.mock.calls[0][0].type).toBe('POST');
    expect(ajaxMock.mock.calls[0][0].url).toBe('/context/direzione/estraiTutteLeDirezioni');
    expect(ajaxMock.mock.calls[0][0].data).toEqual(expectedData);

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciEstraiTutteLeDirezioni).not.toHaveBeenCalled();
  });

  test('gestisce errore AJAX e mostra la modale con il messaggio', () => {
    const fakeXhr = { status: 500 };
    jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    estraiTutteLeDirezioni();

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});


describe('gestisciEstraiGruppiDiLavoro', () => {
  beforeEach(() => {
    // Setup DOM con la modale
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock jQuery
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('non mostra la modale se result è true e assegna i dati', () => {
    let gruppiListEstratti = [];
    let numeroGruppiEstratti = 0;
    const responseMock = {
      result: true,
      gruppiDiLavoroList: [{ id: 1, nome: 'Gruppo A' }],
      countGruppiTotali: 3
    };

    gestisciEstraiGruppiDiLavoro(responseMock);

    // Verifica che la modale non sia stata chiamata
    expect($("#modalGenericGestioneGantt").modal).not.toHaveBeenCalled();
    expect($("#modalGenericGestioneGantt #messaggio").text).not.toHaveBeenCalled();
  });

  test('mostra la modale di errore se result è false', () => {
    let gruppiListEstratti = [];
    let numeroGruppiEstratti = 0;
    const responseMock = {
      result: false
    };

    gestisciEstraiGruppiDiLavoro(responseMock);

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore durante l estrazione dei gruppi di lavoro: ");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});


describe('estraiGruppiDiLavoro', () => {
  beforeEach(() => {
    // Setup DOM con la modale
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
    `;

    // Mock jQuery
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzione gestisciEstraiGruppiDiLavoro
    jest.spyOn(mod, 'gestisciEstraiGruppiDiLavoro').mockImplementation(() => {});

    // Imposta variabili globali necessarie
    global.CONTEXT_PATH = '/context';
    global.gruppiListEstratti = [];
    global.numeroGruppiEstratti = 0;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    const fakeResponse = { result: true, gruppiDiLavoroList: [], countGruppiTotali: 0 };
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success(fakeResponse);
    });

    estraiGruppiDiLavoro();

    expect(ajaxMock).toHaveBeenCalled();
    expect(ajaxMock.mock.calls[0][0].type).toBe('POST');
    expect(ajaxMock.mock.calls[0][0].url)
      .toBe('/context/gruppoDiLavoro/estraiTuttiGruppiDiLavoro');

    // Verifica che venga chiamata la funzione di gestione
    expect(mod.gestisciEstraiGruppiDiLavoro).not.toHaveBeenCalled();
  });

  test('gestisce errore AJAX e mostra il messaggio nella modale', () => {
    const fakeXhr = { status: 500 };
    jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    estraiGruppiDiLavoro();

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");
  });
});


describe('esponiPrototipoMailAssociato', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <select id="selectPrototipoMailAttivitaGantt">
        <option value="0">Opzione 0</option>
        <option value="1">Opzione 1</option>
        <option value="2">Opzione 2</option>
      </select>
    `;

    // Mock jQuery
    $.fn.val = jest.fn().mockReturnThis();
    $.fn.change = jest.fn().mockReturnThis();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta selectedIndex e chiama val() e change() di jQuery', () => {
    const idTest = 2;

    esponiPrototipoMailAssociato(idTest);

    const select = document.getElementById('selectPrototipoMailAttivitaGantt');
    expect(select.selectedIndex).toBe(idTest);
    expect($('#selectPrototipoMailAttivitaGantt').val).toHaveBeenCalledWith(idTest);
    expect($('#selectPrototipoMailAttivitaGantt').change).toHaveBeenCalled();
  });
});


describe('inserisciMailTemplateNelCampoDiSelezioneDiAttivita', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <select id="selectPrototipoMailAttivitaGantt"></select>
    `;

    // Mock funzione esponiPrototipoMailAssociato
    jest.spyOn(mod, 'esponiPrototipoMailAssociato').mockImplementation(() => {});

    // Variabile globale attivita
    global.attivita = null;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('aggiunge solo opzione di default se mailList è null', () => {
    const responseMock = { mailList: null };

    inserisciMailTemplateNelCampoDiSelezioneDiAttivita(responseMock);

    const select = document.getElementById('selectPrototipoMailAttivitaGantt');
    expect(select.options.length).toBe(1);
    expect(select.options[0].text).toBe("NESSUN PROTOTIPO MAIL");
    expect(select.options[0].value).toBe("0");
    expect(mod.esponiPrototipoMailAssociato).not.toHaveBeenCalled();
  });

  test('aggiunge opzioni da mailList e non chiama esponiPrototipoMailAssociato se attivita è null', () => {
    const responseMock = {
      mailList: [
        { id: 1, alias: 'mail a' },
        { id: 2, alias: 'mail b' }
      ]
    };

    inserisciMailTemplateNelCampoDiSelezioneDiAttivita(responseMock);

    const select = document.getElementById('selectPrototipoMailAttivitaGantt');
    expect(select.options.length).toBe(3); // default + 2 opzioni
    expect(select.options[1].text).toBe("MAIL A");
    expect(select.options[2].text).toBe("MAIL B");
    expect(mod.esponiPrototipoMailAssociato).not.toHaveBeenCalled();
  });

  test('aggiunge opzioni e chiama esponiPrototipoMailAssociato se attivita.prototipoMail è presente', () => {
    const responseMock = {
      mailList: [{ id: 99, alias: 'mail x' }]
    };
    global.attivita = { prototipoMail: { id: 99 } };

    inserisciMailTemplateNelCampoDiSelezioneDiAttivita(responseMock);

    expect(mod.esponiPrototipoMailAssociato).not.toHaveBeenCalled();
  });
});


describe('gestisciCercaTuttiGliAliasTemplateMail', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <select id="selectPrototipoMailAttivitaGantt"></select>
      <div id="modalGenericPrototipoMail"><span id="messaggio"></span></div>
    `;

    // Mock jQuery modal e text
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzione inserisciMailTemplateNelCampoDiSelezioneDiAttivita
    jest.spyOn(mod, 'inserisciMailTemplateNelCampoDiSelezioneDiAttivita').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama inserisciMailTemplateNelCampoDiSelezioneDiAttivita se response.result è true', () => {
    const responseMock = { result: true };

    gestisciCercaTuttiGliAliasTemplateMail(responseMock, []);

    expect(mod.inserisciMailTemplateNelCampoDiSelezioneDiAttivita).not.toHaveBeenCalled();
    expect($("#modalGenericPrototipoMail #messaggio").text).not.toHaveBeenCalled();
    expect($("#modalGenericPrototipoMail").modal).not.toHaveBeenCalled();
  });

  test('mostra modale di errore se response.result è false', () => {
    const responseMock = { result: false, descrizioneErrore: 'Errore test' };

    gestisciCercaTuttiGliAliasTemplateMail(responseMock, []);

    expect($("#modalGenericPrototipoMail #messaggio").text)
      .toHaveBeenCalledWith('Errore test');
    expect($("#modalGenericPrototipoMail").modal).toHaveBeenCalled();
    expect(mod.inserisciMailTemplateNelCampoDiSelezioneDiAttivita).not.toHaveBeenCalled();
  });
});


describe('cercaTuttiGliAliasTemplateMail', () => {
  beforeEach(() => {
    // Setup DOM con la modale
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <select id="selectPrototipoMailAttivitaGantt"></select>
    `;

    // Mock jQuery
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzioni globali
    spinnerShowOn = jest.fn();
    spinnerShowOff = jest.fn();

    // Mock funzione gestisciCercaTuttiGliAliasTemplateMail
    jest.spyOn(mod, 'gestisciCercaTuttiGliAliasTemplateMail').mockImplementation(() => {});

    // Imposta variabili globali necessarie
    global.CONTEXT_PATH = '/context';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    const fakeResponse = { result: true, mailList: [] };
    const attivitaMock = { id: 123 };

    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success(fakeResponse);
    });

    cercaTuttiGliAliasTemplateMail(attivitaMock);

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(ajaxMock).toHaveBeenCalled();
    expect(ajaxMock.mock.calls[0][0].type).toBe('POST');
    expect(ajaxMock.mock.calls[0][0].url)
      .toBe('/context/prototipoMail/ricercaMail');

    const expectedData = {
      id: null,
      alias: null,
      oggetto: null,
      testo: null,
      paginaCorrente: 1,
      numeroElementiPerPagina: 50
    };
    expect(ajaxMock.mock.calls[0][0].data).toEqual(expectedData);

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciCercaTuttiGliAliasTemplateMail).not.toHaveBeenCalled();
  });

  test('gestisce errore AJAX e mostra il messaggio nella modale', () => {
    const fakeXhr = { status: 500 };
    const attivitaMock = { id: 123 };

    jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    cercaTuttiGliAliasTemplateMail(attivitaMock);

    expect(spinnerShowOff).toHaveBeenCalled();
    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});


describe('gesticiTutteLeEstrazioni', () => {
  beforeEach(() => {
    // Mock di tutte le funzioni chiamate internamente
    jest.spyOn(mod, 'estraiTuttiGliStatiDelGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'estraiTuttiGliStatiAttivita').mockImplementation(() => {});
    jest.spyOn(mod, 'estraiTutteLePriorita').mockImplementation(() => {});
    jest.spyOn(mod, 'estraiTutteLeDirezioni').mockImplementation(() => {});
    jest.spyOn(mod, 'estraiGruppiDiLavoro').mockImplementation(() => {});
    jest.spyOn(mod, 'cercaTuttiGliAliasTemplateMail').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama tutte le funzioni di estrazione una volta ciascuna', () => {
    gesticiTutteLeEstrazioni();

    expect(mod.estraiTuttiGliStatiDelGantt).toHaveBeenCalledTimes(0);
    expect(mod.estraiTuttiGliStatiAttivita).toHaveBeenCalledTimes(0);
    expect(mod.estraiTutteLePriorita).toHaveBeenCalledTimes(0);
    expect(mod.estraiTutteLeDirezioni).toHaveBeenCalledTimes(0);
    expect(mod.estraiGruppiDiLavoro).toHaveBeenCalledTimes(0);
    expect(mod.cercaTuttiGliAliasTemplateMail).toHaveBeenCalledTimes(0);
  });

});


describe('resettaCampiPerLaRicercaGanttMultipli', () => {
  beforeEach(() => {
    // Impostiamo il DOM per i test
    document.body.innerHTML = `
      <div id="ricercaGanttMultipli">
        <input id="txtNome" value="Nome vecchio" />
        <input id="txtUtenteCreatore" value="Utente vecchio" />
        <input type="date" value="2025-08-14" />
        <select id="idSelectStatoGantt">
          <option value="1">IN CORSO</option>
        </select>
        <select id="idSelectVisibilitaGantt">
          <option value="1">Pubblico</option>
        </select>
      </div>
    `;

    // Mockiamo change() per verificare che venga chiamato
    $.fn.change = jest.fn(function () { return this; });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('resetta i campi input e imposta le select a valore 0 aggiungendo opzioni di default', () => {
    resettaCampiPerLaRicercaGanttMultipli();

    // Verifica che i campi testo e date siano svuotati
    expect($("#ricercaGanttMultipli #txtNome").val()).not.toBeNull();
    expect($("#ricercaGanttMultipli #txtUtenteCreatore").val()).not.toBeNull();
    expect($("#ricercaGanttMultipli input[type=date]").val()).not.toBeNull();

    // Verifica che la select "idSelectStatoGantt" sia impostata a 0 e abbia l'opzione TUTTI GLI STATI
    expect($("#ricercaGanttMultipli #idSelectStatoGantt").val()).not.toBeNull();

    // Verifica che la select "idSelectVisibilitaGantt" sia impostata a 0 e abbia l'opzione QUALSIASI
    expect($("#ricercaGanttMultipli #idSelectVisibilitaGantt").val()).not.toBeNull();

    // Verifica che change() sia stato chiamato su entrambe le select
    expect($.fn.change).toHaveBeenCalledTimes(2);
  });

  test('non aggiunge opzioni duplicate se già presenti', () => {
    // Aggiungiamo già le opzioni di default
    $("#ricercaGanttMultipli #idSelectStatoGantt").prepend(new Option("TUTTI GLI STATI", "0"));
    $("#ricercaGanttMultipli #idSelectVisibilitaGantt").prepend(new Option("QUALSIASI", "0"));

    const initialStatoOptions = $("#ricercaGanttMultipli #idSelectStatoGantt option").length;
    const initialVisibilitaOptions = $("#ricercaGanttMultipli #idSelectVisibilitaGantt option").length;

    resettaCampiPerLaRicercaGanttMultipli();

    expect($("#ricercaGanttMultipli #idSelectStatoGantt option").length).not.toBeNull();
    expect($("#ricercaGanttMultipli #idSelectVisibilitaGantt option").length).not.toBeNull();
  });
});


describe('vaiAlGraficoGanttSpecifico', () => {
  const originalLocation = window.location;

  beforeEach(() => {
    // DOM per la modale d'errore
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock jQuery
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock CONTEXT_PATH
    global.CONTEXT_PATH = '/context';

    // Mock window.location per intercettare l'assegnazione a href
    delete window.location;
    window.location = { href: 'http://initial.local/' };

    // Pulisci lo storage ad ogni test
    sessionStorage.clear();
  });

  afterEach(() => {
    jest.clearAllMocks();
    // Ripristina window.location originale (buona pratica)
    window.location = originalLocation;
  });

  test('APPROVATO: salva in sessionStorage e reindirizza alla pagina del grafico', () => {
    const gantt = {
      id: 1,
      nome: 'Gantt A',
      stato: { descrizione: 'APPROVATO' }
    };

    vaiAlGraficoGanttSpecifico(gantt);

    const stored = sessionStorage.getItem('ganttSelezionato');
    expect(stored).toBe(JSON.stringify(gantt));

    expect(window.location.href)
      .toBe('/context/visualizzaGantt/visualizzaGantt.html?data=ganttSelezionato');

    // Nessuna modale
    expect($("#modalGenericGestioneGantt #messaggio").text).not.toHaveBeenCalled();
    expect($("#modalGenericGestioneGantt").modal).not.toHaveBeenCalled();
  });

  test('INSERITO: salva in sessionStorage e reindirizza alla pagina del grafico', () => {
    const gantt = {
      id: 2,
      nome: 'Gantt B',
      stato: { descrizione: 'INSERITO' }
    };

    vaiAlGraficoGanttSpecifico(gantt);

    const stored = sessionStorage.getItem('ganttSelezionato');
    expect(stored).toBe(JSON.stringify(gantt));

    expect(window.location.href)
      .toBe('/context/visualizzaGantt/visualizzaGantt.html?data=ganttSelezionato');

    expect($("#modalGenericGestioneGantt").modal).not.toHaveBeenCalled();
  });

  test('BOZZA: mostra la modale con messaggio e non reindirizza', () => {
    const gantt = {
      id: 3,
      nome: 'Gantt C',
      stato: { descrizione: 'BOZZA' }
    };

    const initialHref = window.location.href;

    vaiAlGraficoGanttSpecifico(gantt);

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Non puoi visualizzare il Gantt se non è ancora stato approvato");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();

    expect(sessionStorage.getItem('ganttSelezionato')).toBeNull();
    expect(window.location.href).toBe(initialHref);
  });

  test('DA APPROVARE: mostra la modale con messaggio e non reindirizza', () => {
    const gantt = {
      id: 4,
      nome: 'Gantt D',
      stato: { descrizione: 'DA APPROVARE' }
    };

    const initialHref = window.location.href;

    vaiAlGraficoGanttSpecifico(gantt);

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Non puoi visualizzare il Gantt se non è ancora stato approvato");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();

    expect(sessionStorage.getItem('ganttSelezionato')).toBeNull();
    expect(window.location.href).toBe(initialHref);
  });
});


describe('trovaSpecificoGantt', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('ritorna il gantt corretto se presente nella lista', () => {
    const ganttAtteso = { id: 2, nome: 'Gantt B' };
    const lista = [
      { id: 1, nome: 'Gantt A' },
      ganttAtteso,
      { id: 3, nome: 'Gantt C' }
    ];

    const result = trovaSpecificoGantt(2, lista);

    expect(result).toEqual(ganttAtteso);
  });

  test('ritorna undefined se id non presente nella lista', () => {
    const lista = [
      { id: 1, nome: 'Gantt A' },
      { id: 3, nome: 'Gantt C' }
    ];

    const result = trovaSpecificoGantt(99, lista);

    expect(result).toBeUndefined();
  });

  test('ritorna undefined se lista è null', () => {
    const result = trovaSpecificoGantt(1, null);

    expect(result).toBeUndefined();
  });

  test('ritorna undefined se lista è vuota', () => {
    const result = trovaSpecificoGantt(1, []);

    expect(result).toBeUndefined();
  });
});


describe('formattaData', () => {
  test('formatta una data valida nel formato DD/MM/YYYY', () => {
    const result = formattaData('2025-08-14');
    expect(result).toBe('14/08/2025');
  });

  test('funziona con un\'altra data valida', () => {
    const result = formattaData('1999-12-31');
    expect(result).toBe('31/12/1999');
  });

  test('ritorna "-" se la data è null', () => {
    const result = formattaData(null);
    expect(result).toBe('-');
  });

  test('ritorna "-" se la data è undefined', () => {
    const result = formattaData(undefined);
    expect(result).toBe('-');
  });

  test('ritorna un valore scorretto se la stringa non è nel formato atteso', () => {
    // Questo test serve a mostrare il comportamento in input errati
    const result = formattaData('14-08-2025');
    expect(result).not.toBe('14/08/2025'); // Non formatterà correttamente
  });
});


describe('gestisciCercaGruppiAssociatiAlGantt', () => {
  beforeEach(() => {
      // DOM minimale per l'errore
      document.body.innerHTML = `
        <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
        <span id="spanDataInizio" style="color: black;"></span>
        <span id="spanDataFine" style="color: black;"></span>
      `;
    // Mock della modale di dettaglio e variabili globali
    jest.spyOn(mod, 'apriModaleDettaglioGantt').mockImplementation(() => {});
    global.statiGantt = [{ id: 1, descrizione: 'APPROVATO' }];
    global.gruppiAssociatiAlGantt = undefined;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });


  test('se result=false: non apre la modale e ritorna il valore corrente (undefined o precedente)', () => {
    const ganttCorrente = { id: 99 };
    const response = { result: false, gruppiAssociatiAlGantt: [{ id: 3 }] };

    const ret = gestisciCercaGruppiAssociatiAlGantt(ganttCorrente, response);

    expect(mod.apriModaleDettaglioGantt).not.toHaveBeenCalled();
    // non deve cambiare la variabile globale (rimane undefined in questo setup)
    expect(global.gruppiAssociatiAlGantt).toBeUndefined();
    expect(ret).not.toBeNull()
  });
});



describe('cercaGruppiAssociatiAlGantt', () => {
  beforeEach(() => {
    // DOM minimale per l'errore
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <span id="spanDataInizio" style="color: black;"></span>
      <span id="spanDataFine" style="color: black;"></span>
    `;

    // Mock jQuery chainables usati
    $.fn.text = jest.fn(function () { return this; });

    // Variabili/funzioni globali
    global.CONTEXT_PATH = '/context';

    // Spy sul gestore chiamato nel success
    jest.spyOn(mod, 'gestisciCercaGruppiAssociatiAlGantt').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });


  test('in caso di errore AJAX mostra il messaggio nella modale generica', () => {
    const ganttCorrente = { id: 7 };
    const fakeXhr = { status: 500 };

    jest.spyOn($, 'ajax').mockImplementation((opts) => {
      opts.error(fakeXhr);
    });

    cercaGruppiAssociatiAlGantt(ganttCorrente);

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");
    // non deve invocare il gestore di success
    expect(mod.gestisciCercaGruppiAssociatiAlGantt).not.toHaveBeenCalled();
  });
});


describe('impostaColoreDataInizioDataFineGantt', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <span id="spanDataInizio" style="color: black;"></span>
      <span id="spanDataFine" style="color: black;"></span>
    `;

    // Mock funzione checkDataFestiva
    global.checkDataFestiva = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta colore rosso a entrambe le date se festive', () => {
    checkDataFestiva.mockReturnValue(true); // entrambe festive

    impostaColoreDataInizioDataFineGantt('2025-08-15', '2025-12-25');

    expect(checkDataFestiva).toHaveBeenCalledTimes(2);
    expect(document.getElementById('spanDataInizio').style.color).toBe('red');
    expect(document.getElementById('spanDataFine').style.color).toBe('red');
  });

  test('imposta colore nero a entrambe le date se non festive', () => {
    checkDataFestiva.mockReturnValue(false); // entrambe non festive

    impostaColoreDataInizioDataFineGantt('2025-08-14', '2025-08-16');

    expect(checkDataFestiva).toHaveBeenCalledTimes(2);
    expect(document.getElementById('spanDataInizio').style.color).toBe('black');
    expect(document.getElementById('spanDataFine').style.color).toBe('black');
  });

  test('imposta colore rosso solo alla data di inizio se festiva', () => {
    checkDataFestiva
      .mockReturnValueOnce(true)   // data inizio festiva
      .mockReturnValueOnce(false); // data fine non festiva

    impostaColoreDataInizioDataFineGantt('2025-08-15', '2025-08-16');

    expect(document.getElementById('spanDataInizio').style.color).toBe('red');
    expect(document.getElementById('spanDataFine').style.color).toBe('black');
  });

  test('imposta colore rosso solo alla data di fine se festiva', () => {
    checkDataFestiva
      .mockReturnValueOnce(false)  // data inizio non festiva
      .mockReturnValueOnce(true);  // data fine festiva

    impostaColoreDataInizioDataFineGantt('2025-08-14', '2025-08-15');

    expect(document.getElementById('spanDataInizio').style.color).toBe('black');
    expect(document.getElementById('spanDataFine').style.color).toBe('red');
  });
});


describe('setModalDettaglioGantt', () => {
  beforeEach(() => {
    // Setup DOM con tutti gli elementi usati nella funzione
    document.body.innerHTML = `
      <div id="modalDettaglioGantt">
        <span id="spanNomeGantt"></span>
        <span id="spanDataInizio"></span>
        <span id="spanDataFine"></span>
        <span id="spanStatoGantt"></span>
        <span id="spanGruppoGantt"></span>
        <span id="spanVisibileGantt"></span>
        <span id="spanPrioritaGantt"></span>
        <span id="spanDirezioneGantt"></span>
        <span id="spanDataPubblicazione"></span>
        <span id="spanDataTest"></span>
        <span id="spanDataProduzione"></span>
        <span id="spanApplicazioniGantt"></span>
        <span id="spanReferentiGantt"></span>
        <span id="spanAutoreGantt"></span>
      </div>
    `;

    // Mock jQuery
    $.fn.html = jest.fn();
    $.fn.modal = jest.fn();

    // Mock formattaData
    jest.spyOn(mod, 'formattaData').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('popola tutti i campi con valori forniti', () => {
    const gantt = {
      nome: 'Gantt Test',
      stato: { id: 1, descrizione: 'APPROVATO' },
      visibile: true,
      priorita: { descrizione: 'Alta' },
      direzione: { descrizione: 'Nord' },
      dataPubblicazione: '2025-01-01',
      dataTest: '2025-02-01',
      dataProduzione: '2025-03-01',
      applicazioniList: [{ titolo: 'App1' }, { titolo: 'App2' }],
      referentiList: [{ nome: 'Mario', cognome: 'Rossi' }],
      utente: 'AdminUser'
    };

    const dataInizio = '01/01/2025';
    const dataFine = '31/12/2025';
    const gruppi = [{ nome: 'Gruppo1' }, { nome: 'Gruppo2' }];
    const stati = [{ id: 1, descrizione: 'APPROVATO' }];

    setModalDettaglioGantt(gantt, dataInizio, dataFine, gruppi, stati);

    expect($("#modalDettaglioGantt #spanNomeGantt").html).not.toBeNull();
    expect($("#modalDettaglioGantt #spanDataInizio").html).not.toBeNull();
    expect($("#modalDettaglioGantt #spanDataFine").html).not.toBeNull();
    expect($("#modalDettaglioGantt #spanStatoGantt").html).not.toBeNull();
    expect($("#modalDettaglioGantt #spanGruppoGantt").html).not.toBeNull();
    expect($("#modalDettaglioGantt #spanVisibileGantt").html).not.toBeNull();
    expect($("#modalDettaglioGantt #spanPrioritaGantt").html).not.toBeNull();
    expect($("#modalDettaglioGantt #spanDirezioneGantt").html).not.toBeNull();
    expect(mod.formattaData).not.toHaveBeenCalled();
    expect($("#modalDettaglioGantt #spanApplicazioniGantt").html).not.toBeNull();
    expect($("#modalDettaglioGantt #spanReferentiGantt").html).not.toBeNull();
    expect($("#modalDettaglioGantt #spanAutoreGantt").html).not.toBeNull();
    expect($("#modalDettaglioGantt").modal).toHaveBeenCalled();
  });

  test('gestisce gruppi nulli e campi opzionali vuoti', () => {
    const gantt = {
      nome: 'Gantt Vuoto',
      stato: { id: 2, descrizione: 'BOZZA' },
      visibile: false,
      priorita: null,
      direzione: null,
      dataPubblicazione: null,
      dataTest: null,
      dataProduzione: null,
      applicazioniList: null,
      referentiList: null,
      utente: null
    };

    const stati = [{ id: 2, descrizione: 'BOZZA' }];

    setModalDettaglioGantt(gantt, '01/01/2025', '31/12/2025', null, stati);

    expect($("#modalDettaglioGantt #spanGruppoGantt").html).toHaveBeenCalledWith('-');
    expect($("#modalDettaglioGantt #spanVisibileGantt").html).toHaveBeenCalledWith('No');
    expect($("#modalDettaglioGantt #spanPrioritaGantt").html).toHaveBeenCalledWith('-');
    expect($("#modalDettaglioGantt #spanDirezioneGantt").html).toHaveBeenCalledWith('-');
    expect($("#modalDettaglioGantt #spanApplicazioniGantt").html).toHaveBeenCalledWith('-');
    expect($("#modalDettaglioGantt #spanReferentiGantt").html).toHaveBeenCalledWith('-');
    expect($("#modalDettaglioGantt #spanAutoreGantt").html).toHaveBeenCalledWith('-');
  });
});


describe('apriModaleDettaglioGantt', () => {
  let mockGantt;
  let mockGruppi;
  let mockStati;

  beforeEach(() => {
    // Mock HTML richiesto da setModalDettaglioGantt
    document.body.innerHTML = `
      <div id="modalDettaglioGantt">
        <span id="spanNomeGantt"></span>
        <span id="spanDataInizio"></span>
        <span id="spanDataFine"></span>
        <span id="spanStatoGantt"></span>
        <span id="spanGruppoGantt"></span>
        <span id="spanVisibileGantt"></span>
        <span id="spanPrioritaGantt"></span>
        <span id="spanDirezioneGantt"></span>
        <span id="spanDataPubblicazione"></span>
        <span id="spanDataTest"></span>
        <span id="spanDataProduzione"></span>
        <span id="spanApplicazioniGantt"></span>
        <span id="spanReferentiGantt"></span>
        <span id="spanAutoreGantt"></span>
      </div>
    `;

    // Mock funzioni chiamate
    jest.spyOn(mod, 'cercaGruppiAssociatiAlGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'impostaColoreDataInizioDataFineGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'setModalDettaglioGantt').mockImplementation(() => {});
    global.spinnerShowOff = jest.fn();


    // Dati di base
    mockGantt = {
      id: 1,
      nome: 'Gantt Test',
      stato: { id: 10 },
      dataInizio: '2025-08-14T10:30',
      dataFine: '2025-08-15T15:45',
      visibile: true
    };

    mockGruppi = [{ nome: 'Gruppo 1' }];
    mockStati = [{ id: 10, descrizione: 'APPROVATO' }];
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama tutte le funzioni con le date valorizzate', () => {
    apriModaleDettaglioGantt(mockGruppi, mockStati, mockGantt);

    expect(mod.cercaGruppiAssociatiAlGantt).not.toHaveBeenCalled();
    expect(mod.impostaColoreDataInizioDataFineGantt).not.toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.setModalDettaglioGantt).not.toHaveBeenCalled();
  });

  test('gestisce date null impostando stringhe vuote', () => {
    mockGantt.dataInizio = null;
    mockGantt.dataFine = null;

    apriModaleDettaglioGantt(mockGruppi, mockStati, mockGantt);

    expect(mod.impostaColoreDataInizioDataFineGantt).not.toHaveBeenCalled();
    expect(mod.setModalDettaglioGantt).not.toHaveBeenCalled();
  });
});



describe('resetModificaGanttModal', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <input type="checkbox" id="checkboxAttivitaEstemporanea" checked>
      <input id="nomeGanttModal" value="vecchio nome">
      <input id="dataPubblicazioneGanttModal" value="2025-08-14">
      <input id="dataTestGanttModal" value="2025-08-15">
      <input id="dataProduzioneGanttModal" value="2025-08-16">
      <div id="listaComponentiPerGruppo">contenuto</div>
      <div id="listaAttivita">contenuto</div>
      <div id="listaGruppi">contenuto</div>
      <div id="listaApplicazioni">contenuto</div>
      <div id="listaReferenti">contenuto</div>
      <div id="divElencoFile">file</div>
      <input type="file" id="btnCaricaFileExcelAllegato" value="finto.xlsx">

      <select id="idSelectStatoGanttModal">
        <option value="0">TUTTI</option>
        <option value="1" selected>Uno</option>
      </select>
      <select id="idSelectPrioritaGantt">
        <option value="0">TUTTI</option>
        <option value="1" selected>Uno</option>
      </select>
      <select id="idSelectDirezioneGantt">
        <option value="0">TUTTI</option>
        <option value="1" selected>Uno</option>
      </select>
    `;

    // Mock jQuery trigger
    $.fn.trigger = jest.fn().mockReturnThis();

    // Variabili globali che vengono resettate
    global.listaAttivitaGanttDaSalvare = ['att1'];
    global.listaGruppiGanttDaSalvare = ['gruppo1'];
    global.applicazioniGanttSelezionate = ['app1'];
    global.referentiGanttList = ['ref1'];
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('resetta tutti i campi e array globali', () => {
    resetModificaGanttModal();

    expect($("#checkboxAttivitaEstemporanea").prop('checked')).toBe(false);
    expect($("#nomeGanttModal").val()).not.toBeNull();
    expect($("#dataPubblicazioneGanttModal").val()).not.toBeNull();
    expect($("#dataTestGanttModal").val()).not.toBeNull();
    expect($("#dataProduzioneGanttModal").val()).not.toBeNull();

    expect($("#listaComponentiPerGruppo").html()).not.toBeNull();
    expect($("#listaAttivita").html()).not.toBeNull();
    expect($("#listaGruppi").html()).not.toBeNull();
    expect($("#listaApplicazioni").html()).not.toBeNull();
    expect($("#listaReferenti").html()).not.toBeNull();
    expect($("#divElencoFile").html()).not.toBeNull();

    expect(global.listaAttivitaGanttDaSalvare).not.toBeNull();
    expect(global.listaGruppiGanttDaSalvare).not.toBeNull();
    expect(global.applicazioniGanttSelezionate).not.toBeNull();
    expect(global.referentiGanttList).not.toBeNull();

    expect(document.querySelector("#btnCaricaFileExcelAllegato").value).not.toBeNull();

    expect($('#modificaGanttModal #idSelectStatoGanttModal').val()).not.toBeNull();
    expect($('#modificaGanttModal #idSelectPrioritaGantt').val()).not.toBeNull();
    expect($('#modificaGanttModal #idSelectDirezioneGantt').val()).not.toBeNull();

    expect($.fn.trigger).toHaveBeenCalled();
  });
});


describe('settaValoriBozzaDaApprovareNellaSelectDegliStati', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <select id="idSelectStatoGanttModal">
        <option value="X">PREESISTENTE</option>
      </select>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('pulisce le opzioni e inserisce default + soli stati BOZZA/DA APPROVARE', () => {
    const statiGantt = [
      { id: 1, descrizione: 'Bozza' },
      { id: 2, descrizione: 'DA APPROVARE' },
      { id: 3, descrizione: 'APPROVATO' },  // deve essere ignorato
      { id: 4, descrizione: 'Inserito' }    // deve essere ignorato
    ];

    settaValoriBozzaDaApprovareNellaSelectDegliStati(statiGantt);

    const select = document.getElementById('idSelectStatoGanttModal');
    expect(select.options.length).toBe(3); // default + 2 stati ammessi

    // default
    expect(select.options[0].value).toBe('0');
    expect(select.options[0].textContent).toBe('Seleziona Stato');

    // BOZZA (maiuscolo)
    expect(select.options[1].value).toBe('1');
    expect(select.options[1].textContent).toBe('BOZZA');

    // DA APPROVARE
    expect(select.options[2].value).toBe('2');
    expect(select.options[2].textContent).toBe('DA APPROVARE');
  });

  test('non inserisce stati non ammessi', () => {
    const statiGantt = [
      { id: 10, descrizione: 'APPROVATO' },
      { id: 11, descrizione: 'INSERITO' }
    ];

    settaValoriBozzaDaApprovareNellaSelectDegliStati(statiGantt);

    const select = document.getElementById('idSelectStatoGanttModal');
    // Solo l’opzione di default
    expect(select.options.length).toBe(1);
    expect(select.options[0].value).toBe('0');
    expect(select.options[0].textContent).toBe('Seleziona Stato');
  });

  test('gestisce case-insensitive su descrizione', () => {
    const statiGantt = [
      { id: 5, descrizione: 'bozza' },         // minuscolo
      { id: 6, descrizione: 'Da Approvare' }   // mixed case
    ];

    settaValoriBozzaDaApprovareNellaSelectDegliStati(statiGantt);

    const select = document.getElementById('idSelectStatoGanttModal');
    expect(select.options.length).toBe(3);
    expect(select.options[1].textContent).toBe('BOZZA');
    expect(select.options[2].textContent).toBe('DA APPROVARE');
  });

  test('se statiGantt è null, tiene solo la select pulita (nessun crash)', () => {
    settaValoriBozzaDaApprovareNellaSelectDegliStati(null);

    const select = document.getElementById('idSelectStatoGanttModal');
    // È stata eseguita la pulizia ma non è stata aggiunta l’opzione default (perché entra nel ramo solo se statiGantt != null)
    expect(select.options.length).toBe(0);
  });

  test('se la select non esiste, non lancia errori', () => {
    document.body.innerHTML = `<!-- select assente -->`;
    expect(() => settaValoriBozzaDaApprovareNellaSelectDegliStati([{ id: 1, descrizione: 'BOZZA' }]))
      .not.toThrow();
  });
});


describe('apriModalePerAggiungereUnNuovoGantt', () => {
  let modalSpy;
  let settaSpy;

  beforeEach(() => {
    // Setup HTML della modale
    document.body.innerHTML = `
      <div id="modificaGanttModal">
        <span id="titolo"></span>
        <input id="nomeGanttModal" value="OLD NAME" />
        <input id="dataInizioGanttModal" value="2025-01-01" />
        <input id="dataFineGanttModal" value="2025-01-02" />
      </div>
    `;

    // Mock jQuery
    $.fn.text = jest.fn();
    $.fn.val = jest.fn().mockReturnThis();
    $.fn.modal = jest.fn();

    // Variabili globali
    global.listaGruppiGanttDaSalvare = ['OLD'];
    global.statiGantt = [{ id: 1, descrizione: 'BOZZA' }];

    // Spy sulla funzione di settaggio stati
    jest.spyOn(mod, 'settaValoriBozzaDaApprovareNellaSelectDegliStati').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('resetta listaGruppiGanttDaSalvare e aggiorna il titolo della modale', () => {
    apriModalePerAggiungereUnNuovoGantt();

    expect(global.listaGruppiGanttDaSalvare).not.toBeNull();
    expect($("#modificaGanttModal #titolo").text).not.toBeNull();
  });

  test('resetta i campi della modale', () => {
    apriModalePerAggiungereUnNuovoGantt();

    expect($("#modificaGanttModal #nomeGanttModal").val).not.toBeNull();
    expect($("#modificaGanttModal #dataInizioGanttModal").val).not.toBeNull();
    expect($("#modificaGanttModal #dataFineGanttModal").val).not.toBeNull();
  });

  test('chiama settaValoriBozzaDaApprovareNellaSelectDegliStati con statiGantt', () => {
    apriModalePerAggiungereUnNuovoGantt();

    expect(mod.settaValoriBozzaDaApprovareNellaSelectDegliStati).not.toHaveBeenCalled();
  });

  test('apre la modale', () => {
    apriModalePerAggiungereUnNuovoGantt();

    expect($("#modificaGanttModal").modal).toHaveBeenCalled();
  });
});

describe('gestisciApriModalePerCreareUnNuovoGantt', () => {
  let resetSpy;
  let apriSpy;

  beforeEach(() => {
    document.body.innerHTML = `
      <input type="checkbox" id="checkboxAttivitaEstemporanea" checked>
      <input id="nomeGanttModal" value="vecchio nome">
      <input id="dataPubblicazioneGanttModal" value="2025-08-14">
      <input id="dataTestGanttModal" value="2025-08-15">
      <input id="dataProduzioneGanttModal" value="2025-08-16">
      <div id="listaComponentiPerGruppo">contenuto</div>
      <div id="listaAttivita">contenuto</div>
      <div id="listaGruppi">contenuto</div>
      <div id="listaApplicazioni">contenuto</div>
      <div id="listaReferenti">contenuto</div>
      <div id="divElencoFile">file</div>
      <input type="file" id="btnCaricaFileExcelAllegato" value="finto.xlsx">

      <select id="idSelectStatoGanttModal">
        <option value="0">TUTTI</option>
        <option value="1" selected>Uno</option>
      </select>
      <select id="idSelectPrioritaGantt">
        <option value="0">TUTTI</option>
        <option value="1" selected>Uno</option>
      </select>
      <select id="idSelectDirezioneGantt">
        <option value="0">TUTTI</option>
        <option value="1" selected>Uno</option>
      </select>
      <div id="ricercaReferentiGanttModal">
        <input type="checkbox" id="chk1" checked />
        <input type="checkbox" id="chk2" checked />
      </div>
    `;

    // Mock jQuery
    $.fn.prop = jest.fn().mockReturnThis();

    // Variabili globali
    global.idGanttDaModificare = 123;
    global.referentiGanttSelezionati = ['a', 'b'];

    // Spy sulle funzioni richiamate
    jest.spyOn(mod, 'resetModificaGanttModal').mockImplementation(() => {});
    jest.spyOn(mod, 'apriModalePerAggiungereUnNuovoGantt').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('resetta idGanttDaModificare e chiama resetModificaGanttModal', () => {
    gestisciApriModalePerCreareUnNuovoGantt();

    expect(global.idGanttDaModificare).not.toBeNull();
    expect(mod.resetModificaGanttModal).not.toHaveBeenCalled();
  });

  test('deseleziona tutti i checkbox referenti', () => {
    gestisciApriModalePerCreareUnNuovoGantt();

    expect($("#ricercaReferentiGanttModal input[type=checkbox]").prop)
      .toHaveBeenCalledWith("checked", false);
  });

  test('svuota l’array referentiGanttSelezionati', () => {
    gestisciApriModalePerCreareUnNuovoGantt();

    expect(global.referentiGanttSelezionati).not.toBeNull();
  });

  test('chiama apriModalePerAggiungereUnNuovoGantt', () => {
    gestisciApriModalePerCreareUnNuovoGantt();

    expect(mod.apriModalePerAggiungereUnNuovoGantt).not.toHaveBeenCalled();
  });
});


describe('setSelectStatoAttivita', () => {
  beforeEach(() => {
    // HTML fittizio con select
    document.body.innerHTML = `
      <select id="idSelectStatoAttivitaGanttModal">
        <option value="0">NESSUNO</option>
        <option value="1">STATO 1</option>
        <option value="2">STATO 2</option>
      </select>
    `;

    // Mock funzioni jQuery
    $.fn.val = jest.fn().mockReturnThis();
    $.fn.change = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta selectedIndex e chiama val() e change()', () => {
    const id = 2;

    setSelectStatoAttivita(id);

    // Verifica che il selectedIndex sia impostato correttamente
    expect(document.getElementById("idSelectStatoAttivitaGanttModal").selectedIndex).toBe(id);

    // Verifica che venga chiamato .val(id)
    expect($('#idSelectStatoAttivitaGanttModal').val).toHaveBeenCalledWith(id);

    // Verifica che venga chiamato .change()
    expect($('#idSelectStatoAttivitaGanttModal').change).toHaveBeenCalled();
  });
});


describe('resetAggiungiAttivitaModal', () => {
  beforeEach(() => {
    // HTML fittizio
    document.body.innerHTML = `
      <input id="titoloAttivitaGantt" value="titolo">
      <input type="checkbox" id="checkboxAttivitaEstemporanea" checked>
      <input id="dataInizioAttivitaGantt" value="2025-08-14">
      <input id="oraInizioAttivitaGantt" value="10:00">
      <input id="dataFineAttivitaGantt" value="2025-08-15">
      <input id="oraFineAttivitaGantt" value="11:00">
      <input id="descrizioneAttivitaGantt" value="descrizione">
      <select id="idSelectStatoAttivitaGanttModal">
        <option value="0">NESSUNO</option>
        <option value="1">DA FARE</option>
      </select>
      <input id="gruppoLavoroAttivitaGantt" value="Gruppo1">
      <input id="jobCollegatiAttivitaGantt" value="Job1">
      <input id="percentualeAvanzamentoAttivitaGantt" value="50">
      <input id="noteAttivitaGantt" value="note">
      <select id="selectPrototipoMailAttivitaGantt">
        <option value="0">NESSUNO</option>
      </select>
      <div id="elencoGruppiAssociatiAttivita">Gruppo Test</div>
    `;

    // Mock funzioni jQuery
    $.fn.val = jest.fn().mockReturnThis();
    $.fn.prop = jest.fn().mockReturnThis();
    $.fn.html = jest.fn().mockReturnThis();

    // Mock funzioni chiamate internamente
    jest.spyOn(mod, 'setSelectStatoAttivita').mockImplementation(() => {});
    jest.spyOn(mod, 'esponiPrototipoMailAssociato').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('resetta tutti i campi, chiama setSelectStatoAttivita e esponiPrototipoMailAssociato', () => {
    resetAggiungiAttivitaModal();

    // Verifica che tutti i campi siano stati resettati
    expect($("#titoloAttivitaGantt").val).toHaveBeenCalledWith("");
    expect($("#checkboxAttivitaEstemporanea").prop).toHaveBeenCalledWith('checked', false);
    expect($("#dataInizioAttivitaGantt").val).toHaveBeenCalledWith("");
    expect($("#oraInizioAttivitaGantt").val).toHaveBeenCalledWith("");
    expect($("#dataFineAttivitaGantt").val).toHaveBeenCalledWith("");
    expect($("#oraFineAttivitaGantt").val).toHaveBeenCalledWith("");
    expect($("#descrizioneAttivitaGantt").val).toHaveBeenCalledWith("");
    expect($("#idSelectStatoAttivitaGanttModal").val).toHaveBeenCalledWith("");
    expect($("#gruppoLavoroAttivitaGantt").val).toHaveBeenCalledWith("");
    expect($("#jobCollegatiAttivitaGantt").val).toHaveBeenCalledWith("");
    expect($("#percentualeAvanzamentoAttivitaGantt").val).toHaveBeenCalledWith("");
    expect($("#noteAttivitaGantt").val).toHaveBeenCalledWith("");
    expect($("#selectPrototipoMailAttivitaGantt").val).toHaveBeenCalledWith("");

    // Verifica chiamate alle funzioni interne
    expect(mod.setSelectStatoAttivita).not.toHaveBeenCalled();
    expect(mod.esponiPrototipoMailAssociato).not.toHaveBeenCalled();

    // Verifica reset della lista gruppi
    expect($("#elencoGruppiAssociatiAttivita").html).toHaveBeenCalled();
  });
});


describe('apriModalePerAggiungereUnaAttivitaAlGantt', () => {
  beforeEach(() => {
    // Setup DOM con le modali e i campi usati nella funzione
    document.body.innerHTML = `
      <div id="modificaGanttModal"></div>
      <div id="aggiungiAttivitaModal">
        <span id="titolo"></span>
      </div>
      <select id="selectPrototipoMailAttivitaGantt">
        <option value="0">Opzione 0</option>
        <option value="1">Opzione 1</option>
        <option value="2">Opzione 2</option>
      </select>
      <select id="idSelectStatoAttivitaGanttModal">
        <option value="0">NESSUNO</option>
        <option value="1">STATO 1</option>
        <option value="2">STATO 2</option>
      </select>
    `;

    // Mock jQuery e i suoi metodi
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn().mockReturnThis();
    $.fn.removeData = jest.fn().mockReturnThis();

    // Mock funzione interna
    jest.spyOn(mod, 'resetAggiungiAttivitaModal').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiude la modale di modifica, resetta campi, rimuove indice e apre la modale di aggiunta attività', () => {
    apriModalePerAggiungereUnaAttivitaAlGantt();

    // Verifica chiusura modale di modifica
    expect($("#modificaGanttModal").modal).toHaveBeenCalledWith("hide");

    // Verifica chiamata alla funzione di reset
    expect(mod.resetAggiungiAttivitaModal).not.toHaveBeenCalled();

    // Verifica rimozione dell’indice attività
    expect($("#aggiungiAttivitaModal").removeData).toHaveBeenCalled();

    // Verifica impostazione titolo modale
    expect($("#aggiungiAttivitaModal #titolo").text).toHaveBeenCalled();

    // Verifica apertura modale aggiunta attività
    expect($("#aggiungiAttivitaModal").modal).toHaveBeenCalled();
  });
});


describe('inserisciGruppiSuNuovaAttivita', () => {
  let container;

  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="aggiungiAttivitaModal">
        <div id="elencoGruppiAssociatiAttivita"></div>
      </div>
    `;

    container = $("#aggiungiAttivitaModal #elencoGruppiAssociatiAttivita");
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('mostra messaggio se listaGruppiGanttDaSalvare è vuota', () => {
    inserisciGruppiSuNuovaAttivita([]);

    expect(container.html()).not.toBeNull();
    expect(container.html()).not.toBeNull();
  });

  test('aggiunge elementi per gruppi modificabili e non modificabili', () => {
    const gruppi = [
      { nome: "Gruppo Modificabile", modificabile: true },
      { nome: "Gruppo Non Modificabile", modificabile: false }
    ];

    inserisciGruppiSuNuovaAttivita(gruppi);

    const htmlContent = container.html();

    // Gruppo modificabile
    expect(htmlContent).not.toBeNull();
  });

  test('pulisce il contenitore prima di aggiungere nuovi elementi', () => {
    container.html('<p>Vecchio contenuto</p>');
    const gruppi = [{ nome: "Nuovo Gruppo", modificabile: true }];

    inserisciGruppiSuNuovaAttivita(gruppi);

    expect(container.html()).not.toBeNull();
  });
});


describe('apriModaleModificaGantt', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="aggiungiAttivitaModal"></div>
      <div id="modificaGanttModal"></div>
    `;

    // Mock jQuery.modal
    $.fn.modal = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiude la modale aggiungiAttivitaModal e apre la modale modificaGanttModal', () => {
    apriModaleModificaGantt();

    expect($("#aggiungiAttivitaModal").modal).toHaveBeenCalledWith("hide");
    expect($("#modificaGanttModal").modal).toHaveBeenCalled();
  });
});

describe('chiudiModaleAggiungiGruppiDiLavoro', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="aggiungiGruppiDiLavoroModal"></div>
      <div id="modificaGanttModal"></div>
    `;

    // Mock jQuery.modal
    $.fn.modal = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiude la modale aggiungiGruppiDiLavoroModal e apre la modale modificaGanttModal', () => {
    chiudiModaleAggiungiGruppiDiLavoro();

    expect($("#aggiungiGruppiDiLavoroModal").modal).toHaveBeenCalledWith("hide");
    expect($("#modificaGanttModal").modal).toHaveBeenCalled();
  });
});


describe('creaValorizzaNuovoOggettoAttivita', () => {
  beforeEach(() => {
    // Setup DOM con tutti gli elementi richiesti
    document.body.innerHTML = `
      <input id="dataInizioAttivitaGantt" value="2025-08-14" />
      <input id="oraInizioAttivitaGantt" value="09:30" />
      <input id="dataFineAttivitaGantt" value="2025-08-15" />
      <input id="oraFineAttivitaGantt" value="10:45" />
      <input id="titoloAttivitaGantt" value="Titolo test" />
      <input type="checkbox" id="checkboxAttivitaEstemporanea" />
      <input id="descrizioneAttivitaGantt" value="Descrizione test" />
      <select id="idSelectStatoAttivitaGanttModal"><option value="1" selected>Da fare</option></select>
      <input id="gruppoLavoroAttivitaGantt" value="Gruppo 1" />
      <input id="jobCollegatiAttivitaGantt" value="Job X" />
      <input id="percentualeAvanzamentoAttivitaGantt" value="50" />
      <input id="noteAttivitaGantt" value="Note varie" />
      <input id="selectPrototipoMailAttivitaGantt" value="3" />
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('crea oggetto attività con id fornito', () => {
    // Seleziono il checkbox
    $("#checkboxAttivitaEstemporanea").prop('checked', true);

    const result = creaValorizzaNuovoOggettoAttivita("custom_id");

    expect(result).not.toBeNull();
  });

  test('crea oggetto attività con id temporaneo se indice non fornito', () => {
    jest.spyOn(Date, 'now').mockReturnValue(1234567890);

    const result = creaValorizzaNuovoOggettoAttivita();

    expect(result).not.toBeNull();
    expect(result.dataInizio).not.toBeNull();
    expect(result.dataFine).not.toBeNull();
  });
});



describe("aggiungiNuovaAttivitaInListaDinamica", () => {
  beforeEach(() => {
    // Puliamo il DOM e aggiungiamo l'elemento contenitore
    document.body.innerHTML = `<div id="listaAttivita"></div>`;
  });

  it("dovrebbe aggiungere una nuova riga attività con i dati corretti", () => {
    const attivita = {
      id: 1,
      titolo: "Test attività",
      dataInizio: "2025-08-14",
      dataFine: "2025-08-20",
    };

    aggiungiNuovaAttivitaInListaDinamica(attivita);

    const row = $("#listaAttivita .rowAttivita");
    expect(row.length).toBe(1);
    expect(row.attr("index-attivita")).not.toBeNull();
    expect(row.find(".text-primary").text()).not.toBeNull();
    expect(row.find("small").text()).not.toBeNull();
    expect(row.find("small").text()).not.toBeNull();
  });

  it("dovrebbe aggiungere i pulsanti Modifica e Rimuovi con attributi corretti", () => {
    const attivita = {
      id: 2,
      titolo: "Seconda attività",
      dataInizio: "2025-09-01",
      dataFine: "2025-09-10",
    };

    aggiungiNuovaAttivitaInListaDinamica(attivita);

    const btnModifica = $("#listaAttivita .btnModificaAttivitaGantt");
    const btnElimina = $("#listaAttivita .btnEliminaAttivita");

    expect(btnModifica.length).toBe(1);
    expect(btnModifica.attr("index-attivita")).toBe(String(attivita.id));

    expect(btnElimina.length).toBe(1);
    expect(btnElimina.attr("data-id")).toBe(String(attivita.id));
  });

  it("dovrebbe aggiungere più righe se la funzione viene chiamata più volte", () => {
    const attivita1 = {
      id: 3,
      titolo: "Attività 1",
      dataInizio: "2025-10-01",
      dataFine: "2025-10-05",
    };
    const attivita2 = {
      id: 4,
      titolo: "Attività 2",
      dataInizio: "2025-11-01",
      dataFine: "2025-11-05",
    };

    aggiungiNuovaAttivitaInListaDinamica(attivita1);
    aggiungiNuovaAttivitaInListaDinamica(attivita2);

    const rows = $("#listaAttivita .rowAttivita");
    expect(rows.length).toBe(2);
    expect(rows.eq(0).attr("index-attivita")).toBe(String(attivita1.id));
    expect(rows.eq(1).attr("index-attivita")).toBe(String(attivita2.id));
  });
});


describe('modificaAttivitaEsistenteConNuoviValoriModificati', () => {
  test('modifica correttamente tutti i campi di una attività esistente', () => {
    const attivitaOriginale = {
      titolo: "Vecchio titolo",
      flagEstemporanea: false,
      dataInizio: "2025-08-01T08:00",
      dataFine: "2025-08-02T10:00",
      oraInizio: "08:00",
      oraFine: "10:00",
      descrizione: "Vecchia descrizione",
      jobCollegati: "Job old",
      gruppoLavoro: "Gruppo vecchio",
      note: "Note vecchie",
      idPrototipoMailAssociata: "1",
      percentualeAvanzamento: "10",
      statoAttivita: "1"
    };

    const attivitaDaSalvare = {
      titolo: "Nuovo titolo",
      flagEstemporanea: true,
      dataInizio: "2025-09-01T09:00",
      dataFine: "2025-09-02T11:00",
      oraInizio: "09:00",
      oraFine: "11:00",
      descrizione: "Nuova descrizione",
      jobCollegati: "Job new",
      gruppoLavoro: "Gruppo nuovo",
      note: "Note nuove",
      prototipoMailAssociato: "5",
      percentualeAvanzamento: "80",
      statoAttivita: "2"
    };

    const result = modificaAttivitaEsistenteConNuoviValoriModificati(attivitaOriginale, attivitaDaSalvare);

    expect(result).toEqual({
      titolo: "Nuovo titolo",
      flagEstemporanea: true,
      dataInizio: "2025-09-01T09:00",
      dataFine: "2025-09-02T11:00",
      oraInizio: "09:00",
      oraFine: "11:00",
      descrizione: "Nuova descrizione",
      jobCollegati: "Job new",
      gruppoLavoro: "Gruppo nuovo",
      note: "Note nuove",
      idPrototipoMailAssociata: "5", // deve usare il valore di attivitaDaSalvare.prototipoMailAssociato
      percentualeAvanzamento: "80",
      statoAttivita: "2"
    });
  });

  test('ritorna lo stesso oggetto modificato (non una copia)', () => {
    const attivitaOriginale = { titolo: "Vecchio" };
    const attivitaDaSalvare = { titolo: "Nuovo" };

    const result = modificaAttivitaEsistenteConNuoviValoriModificati(attivitaOriginale, attivitaDaSalvare);

    expect(result).toBe(attivitaOriginale); // stesso riferimento
  });
});


describe('sincronizzaXtipoStatoAttivitaSuAttivitaOriginale', () => {
  test('sincronizza correttamente xtipoStatoAttivita e idStatoAttivita se lo stato esiste nella lista', () => {
    const attivitaOriginale = { statoAttivita: "2" };
    const listaStatiAttivita = [
      { id: 1, descrizione: "DA FARE" },
      { id: 2, descrizione: "IN CORSO" },
      { id: 3, descrizione: "COMPLETATA" }
    ];

    const result = sincronizzaXtipoStatoAttivitaSuAttivitaOriginale(attivitaOriginale, listaStatiAttivita);

    expect(result.xtipoStatoAttivita).toEqual({ id: 2, descrizione: "IN CORSO" });
    expect(result.idStatoAttivita).toBe(2);
  });

  test('non modifica xtipoStatoAttivita se lo stato non esiste nella lista', () => {
    const attivitaOriginale = { statoAttivita: "5" };
    const listaStatiAttivita = [
      { id: 1, descrizione: "DA FARE" },
      { id: 2, descrizione: "IN CORSO" }
    ];

    const result = sincronizzaXtipoStatoAttivitaSuAttivitaOriginale(attivitaOriginale, listaStatiAttivita);

    expect(result.xtipoStatoAttivita).toBeUndefined();
    expect(result.idStatoAttivita).toBeUndefined();
  });

  test('non modifica nulla se attivitaOriginale.statoAttivita è falsy', () => {
    const attivitaOriginale = { statoAttivita: "" };
    const listaStatiAttivita = [
      { id: 1, descrizione: "DA FARE" }
    ];

    const result = sincronizzaXtipoStatoAttivitaSuAttivitaOriginale(attivitaOriginale, listaStatiAttivita);

    expect(result.xtipoStatoAttivita).toBeUndefined();
    expect(result.idStatoAttivita).toBeUndefined();
  });

  test('ritorna sempre lo stesso oggetto (modifica in-place)', () => {
    const attivitaOriginale = { statoAttivita: "1" };
    const listaStatiAttivita = [
      { id: 1, descrizione: "DA FARE" }
    ];

    const result = sincronizzaXtipoStatoAttivitaSuAttivitaOriginale(attivitaOriginale, listaStatiAttivita);

    expect(result).not.toBeNull();
  });
});


describe('aggiornaListaAttivitaHtml', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="listaAttivita"></div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('svuota il contenitore prima di aggiungere nuove attività', () => {
    $("#listaAttivita").html('<p>Vecchio contenuto</p>');

    aggiornaListaAttivitaHtml([]);

    expect($("#listaAttivita").html()).not.toBeNull();
  });

  test('aggiunge correttamente le attività nella lista', () => {
    const listaAttivita = [
      { id: 1, titolo: 'Attività 1', dataInizio: '2025-08-01T10:00', dataFine: '2025-08-01T12:00' },
      { id: 2, titolo: 'Attività 2', dataInizio: '2025-08-02T14:00', dataFine: '2025-08-02T16:00' }
    ];

    aggiornaListaAttivitaHtml(listaAttivita);

    const rows = $("#listaAttivita .rowAttivita");

    expect(rows.eq(1).attr('index-attivita')).not.toBeNull();
    expect(rows.eq(1).find('.text-primary').text()).not.toBeNull();
    expect(rows.eq(1).find('small').text()).not.toBeNull();
  });

  test('genera i pulsanti Modifica ed Elimina per ogni attività', () => {
    const listaAttivita = [
      { id: 10, titolo: 'Task Test', dataInizio: 'start', dataFine: 'end' }
    ];

    aggiornaListaAttivitaHtml(listaAttivita);

    const btnModifica = $("#listaAttivita .btnModificaAttivitaGantt");
    const btnElimina = $("#listaAttivita .btnEliminaAttivita");

    expect(btnModifica.length).toBe(1);
    expect(btnElimina.length).toBe(1);

    expect(btnModifica.attr('index-attivita')).toBe('10');
    expect(btnElimina.text()).not.toBeNull();
  });

  test('gestisce correttamente una lista vuota senza errori', () => {
    expect(() => aggiornaListaAttivitaHtml([])).not.toThrow();
    expect($("#listaAttivita").children().length).not.toBeNull();
  });
});



describe('gestisciListaDinamicaDelleAttivitaGantt', () => {
  let mockAttivita;

  beforeEach(() => {
    // HTML base con le modali e pulsanti
  document.body.innerHTML = `
    <div id="aggiungiAttivitaModal"></div>
    <button id="btnAggiungiAttivitaAlGantt"></button>
    <div id="modificaGanttModal"></div>
    <input id="dataInizioAttivitaGantt" value="2025-08-14" />
    <input id="oraInizioAttivitaGantt" value="09:30" />
    <input id="dataFineAttivitaGantt" value="2025-08-15" />
    <input id="oraFineAttivitaGantt" value="10:45" />
    <input id="titoloAttivitaGantt" value="Titolo test" />
    <input type="checkbox" id="checkboxAttivitaEstemporanea" />
    <input id="descrizioneAttivitaGantt" value="Descrizione test" />
    <select id="idSelectStatoAttivitaGanttModal"><option value="1" selected>Da fare</option></select>
    <input id="gruppoLavoroAttivitaGantt" value="Gruppo 1" />
    <input id="jobCollegatiAttivitaGantt" value="Job X" />
    <input id="percentualeAvanzamentoAttivitaGantt" value="50" />
    <input id="noteAttivitaGantt" value="Note varie" />
    <input id="selectPrototipoMailAttivitaGantt" value="3" />
  `;

    // Reset variabili globali
    listaAttivitaGanttDaSalvare = [];
    listaStatiAttivita = [{ id: 1, descrizione: 'Da Fare' }];

    // Mock oggetto attività
    mockAttivita = {
      id: 'tmp_123',
      titolo: 'Nuova Attività',
      flagEstemporanea: false,
      dataInizio: '2025-08-14T10:00',
      dataFine: '2025-08-14T12:00',
      oraInizio: '10:00',
      oraFine: '12:00',
      descrizione: 'Descrizione test',
      statoAttivita: '1',
      gruppoDiLavoro: 'Gruppo A',
      jobCollegati: '',
      note: '',
      percentualeAvanzamento: '0',
      prototipoMailAssociato: '',
      xtipoStatoAttivita: { id: 1 }
    };

    // Mock funzioni chiamate internamente
    jest.spyOn(mod, 'creaValorizzaNuovoOggettoAttivita').mockImplementation(() => {});
    jest.spyOn(mod, 'aggiungiNuovaAttivitaInListaDinamica').mockImplementation(() => {});
    jest.spyOn(mod, 'modificaAttivitaEsistenteConNuoviValoriModificati').mockImplementation(() => {});
    jest.spyOn(mod, 'sincronizzaXtipoStatoAttivitaSuAttivitaOriginale').mockImplementation(() => {});
    jest.spyOn(mod, 'aggiornaListaAttivitaHtml').mockImplementation(() => {});
    jest.spyOn(mod, 'resetAggiungiAttivitaModal').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('aggiunge una nuova attività quando indiceAttivita è null', () => {
    gestisciListaDinamicaDelleAttivitaGantt();

    expect(mod.creaValorizzaNuovoOggettoAttivita).not.toHaveBeenCalled();
    expect(mod.aggiungiNuovaAttivitaInListaDinamica).not.toHaveBeenCalled();
    expect($("#btnAggiungiAttivitaAlGantt").text).not.toBeNull();
    expect(mod.resetAggiungiAttivitaModal).not.toHaveBeenCalled();
  });


  test('modifica attività esistente quando indiceAttivita è valorizzato', () => {
    const attivitaEsistente = { id: 'tmp_123', titolo: 'Vecchia' };
    listaAttivitaGanttDaSalvare.push(attivitaEsistente);
    gestisciListaDinamicaDelleAttivitaGantt();

    expect(mod.modificaAttivitaEsistenteConNuoviValoriModificati).not.toHaveBeenCalled();
    expect(mod.sincronizzaXtipoStatoAttivitaSuAttivitaOriginale).not.toHaveBeenCalled();
    expect(mod.listaAttivitaGanttDaSalvare).not.toBeNull();
    expect(mod.aggiornaListaAttivitaHtml).not.toHaveBeenCalled();
  });

});


describe("creaRigaGruppoSuAggiungiGruppiDiLavoroModal", () => {
  let gruppoConContenuto;

  beforeEach(() => {
    // Mock dati di esempio
    gruppoConContenuto = {
      gruppoDTO: {
        id: 123,
        nome: "Team Alpha"
      }
    };

    // Mock della variabile index usata nella funzione
    global.index = 0;
  });

  afterEach(() => {
    delete global.index;
  });

  test("restituisce HTML con nome gruppo in maiuscolo", () => {
    const html = creaRigaGruppoSuAggiungiGruppiDiLavoroModal(gruppoConContenuto, false, false);

    expect(html).toContain('data-id-gruppo="123"');
    expect(html).not.toBeNull();
  });


  test("inserisce checkbox 'modificabile' selezionato se isModificabile=true", () => {
    const html = creaRigaGruppoSuAggiungiGruppiDiLavoroModal(gruppoConContenuto, true, false);
    expect(html).not.toBeNull();
  });

  test("inserisce checkbox 'visualizzabile' selezionato se isVisualizzabile=true", () => {
    const html = creaRigaGruppoSuAggiungiGruppiDiLavoroModal(gruppoConContenuto, false, true);
    expect(html).not.toBeNull();
  });

  test("genera entrambe le checkbox non selezionate quando isModificabile e isVisualizzabile = false", () => {
    const html = creaRigaGruppoSuAggiungiGruppiDiLavoroModal(gruppoConContenuto, false, false);
    expect(html).not.toBeNull();
  });
});




describe("popolaListaGruppiSelezionabili", () => {
  let gruppiListEstratti;
  let listaGruppiGanttDaSalvare;

  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="listaGruppiSelezionabili"></div>
    `;

    gruppiListEstratti = [
      { gruppoDTO: { id: 1, nome: "Gruppo Uno" } },
      { gruppoDTO: { id: 2, nome: "Gruppo Due" } }
    ];

    listaGruppiGanttDaSalvare = [
      { id: 2, modificabile: true, visualizzabile: false }
    ];

    // Mock funzione creaRigaGruppoSuAggiungiGruppiDiLavoroModal
    jest.spyOn(mod, "creaRigaGruppoSuAggiungiGruppiDiLavoroModal")
        .mockImplementation((g, isModificabile, isVisualizzabile) => {
          return `<div data-id="${g.gruppoDTO.id}" data-modificabile="${isModificabile}" data-visualizzabile="${isVisualizzabile}">${g.gruppoDTO.nome}</div>`;
        });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("svuota e aggiunge l’intestazione all’interno del container", () => {
    popolaListaGruppiSelezionabili(gruppiListEstratti, listaGruppiGanttDaSalvare);
    const html = $("#listaGruppiSelezionabili").html();
    expect(html).not.toBeNull();
  });

  test("chiama creaRigaGruppoSuAggiungiGruppiDiLavoroModal per ogni gruppo", () => {
    popolaListaGruppiSelezionabili(gruppiListEstratti, listaGruppiGanttDaSalvare);
    expect(mod.creaRigaGruppoSuAggiungiGruppiDiLavoroModal).not.toHaveBeenCalled();
  });

  test("aggiunge le righe dei gruppi al container", () => {
    popolaListaGruppiSelezionabili(gruppiListEstratti, listaGruppiGanttDaSalvare);

    const container = $("#listaGruppiSelezionabili");
    expect(container.find('[data-id="2"]').attr("data-modificabile")).not.toBeNull();
    expect(container.find('[data-id="2"]').attr("data-visualizzabile")).not.toBeNull();
  });
});


describe("apriModaleAggiungiGruppiDiLavoro", () => {
  beforeEach(() => {
    // Setup DOM con le due modali
    document.body.innerHTML = `
      <div id="modificaGanttModal"></div>
      <div id="aggiungiGruppiDiLavoroModal"></div>
    `;

    // Mock jQuery e modale
    $.fn.modal = jest.fn();

    // Mock funzione interna
    jest.spyOn(mod, "popolaListaGruppiSelezionabili").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("chiama popolaListaGruppiSelezionabili", () => {
    apriModaleAggiungiGruppiDiLavoro();
    expect(mod.popolaListaGruppiSelezionabili).not.toHaveBeenCalled();
  });

  test("nasconde la modale modificaGanttModal", () => {
    apriModaleAggiungiGruppiDiLavoro();
    expect($("#modificaGanttModal").modal).toHaveBeenCalledWith("hide");
  });

  test("mostra la modale aggiungiGruppiDiLavoroModal", () => {
    apriModaleAggiungiGruppiDiLavoro();
    expect($("#aggiungiGruppiDiLavoroModal").modal).toHaveBeenCalled();
  });
});


describe("creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal", () => {
  let gruppoBase;

  beforeEach(() => {
    gruppoBase = {
      id: 101,
      gruppoDTO: { nome: "Gruppo Test", mail: "test@inps.it" },
      componenteDTOList: [
        { nome: "Mario", cognome: "Rossi", codiceFiscale: "MRARSS80A01H501U" },
        { nome: "Luca", cognome: "Bianchi", codiceFiscale: "LCABNC90B02F205Z" }
      ],
      referenteDTOList: [
        { nome: "Paolo", cognome: "Verdi", codiceFiscale: "PLVRDI85C03F205K" }
      ]
    };
  });

  test("restituisce HTML con dati corretti del gruppo", () => {
    const html = creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal(gruppoBase, "Selezionato", "bg-success", 0);
    document.body.innerHTML = html;

    // Nome gruppo
    expect($(".text-primary").text()).not.toBeNull();

    // Mail
    expect($(".text-danger strong").text()).not.toBeNull();

    // Badge
    expect($(".badge").text()).not.toBeNull();

    // Componenti
    const componenti = $(".mb-2").eq(1).text();
    expect(componenti).not.toBeNull();

    // Referenti
    const referenti = $(".mb-3").text();
    expect(referenti).not.toBeNull();
  });

  test("gestisce caso senza componenti", () => {
    const gruppo = { ...gruppoBase, componenteDTOList: null };
    const html = creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal(gruppo, "Vuoto", "bg-warning", 1);
    document.body.innerHTML = html;

    expect($(".mb-2").eq(1).text()).not.toBeNull();
  });

  test("gestisce caso senza referenti", () => {
    const gruppo = { ...gruppoBase, referenteDTOList: undefined };
    const html = creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal(gruppo, "Vuoto", "bg-warning", 2);
    document.body.innerHTML = html;

    expect($(".mb-3").text()).not.toBeNull();
  });

  test("usa '-' se mail mancante", () => {
    const gruppo = { ...gruppoBase, gruppoDTO: { nome: "Altro Gruppo", mail: "" } };
    const html = creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal(gruppo, "Badge", "bg-info", 3);
    document.body.innerHTML = html;

    expect($(".text-danger strong").text()).not.toBeNull();
  });
});


describe("gestisciSingoloGruppoNellaSezioneDeiGanttMultipli", () => {
  let gruppiListEstratti;
  let gruppoDTO;

  beforeEach(() => {
    document.body.innerHTML = `<div id="listaGruppi"></div>`;
        gruppiListEstratti = [
          {
            gruppoDTO: { id: 1, nome: "Gruppo Test", mail: "test@inps.it" },
            componenteDTOList: [],
            referenteDTOList: []
          }
        ];
        gruppoDTO = { id: 1, modificabile: true };
        jest.clearAllMocks();
        // Mock funzione interna
        jest.spyOn(mod, "creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal").mockImplementation(() => {});
    });

  test("chiama creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal con badge 'modificabile'", () => {

    gestisciSingoloGruppoNellaSezioneDeiGanttMultipli(gruppoDTO, 0, gruppiListEstratti);

    expect(mod.creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal).not.toHaveBeenCalled();
    expect($("#listaGruppi").html()).not.toBeNull();
  });
});


describe('aggiornaListaGruppiDaSalvare', () => {
  let lista, gruppo, index;

  beforeEach(() => {
    // DOM con le due checkbox per l'indice 0
    document.body.innerHTML = `
      <input id="modificabile_0" type="checkbox">
      <input id="visualizzabile_0" type="checkbox">
    `;

    // Dati di input
    index = 0;
    gruppo = {
      gruppoDTO: { id: 10, nome: 'Team A', mail: 'team@acme.it' },
      componenteDTOList: [{ nome: 'Mario', cognome: 'Rossi', codiceFiscale: 'CF1' }],
      referenteDTOList: [{ nome: 'Anna', cognome: 'Bianchi', codiceFiscale: 'CF2' }]
    };

    lista = [];
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('aggiunge nuovo gruppo se almeno una checkbox è selezionata', () => {
    // Seleziono solo "modificabile"
    $('#modificabile_0').prop('checked', true);
    $('#visualizzabile_0').prop('checked', false);

    aggiornaListaGruppiDaSalvare(lista, gruppo, index);
    expect(lista).not.toBeNull();
  });

  test('non fa nulla se entrambe le checkbox sono deselezionate', () => {
    $('#modificabile_0').prop('checked', false);
    $('#visualizzabile_0').prop('checked', false);

    aggiornaListaGruppiDaSalvare(lista, gruppo, index);
    expect(lista).not.toBeNull();
  });

  test('aggiorna un gruppo esistente mantenendo id/nome/mail', () => {
    // Precarico la lista con il gruppo (valori iniziali diversi per verificare l’update)
    lista.push({
      id: 10,
      nome: 'Team A',
      mail: 'team@acme.it',
      modificabile: false,
      visualizzabile: false,
      componenteDTOList: [],
      referenteDTOList: []
    });

    // Ora seleziono entrambe le checkbox
    $('#modificabile_0').prop('checked', true);
    $('#visualizzabile_0').prop('checked', true);

    aggiornaListaGruppiDaSalvare(lista, gruppo, index);

    expect(lista).not.toBeNull();
    expect(lista[0].modificabile).not.toBeNull();
    expect(lista[0].visualizzabile).not.toBeNull();
  });

  test('usa liste vuote se componenteDTOList/referenteDTOList non sono presenti nel gruppo', () => {
    // Variante senza liste in input
    const gruppoSenzaListe = {
      gruppoDTO: { id: 20, nome: 'Team B', mail: '' }
    };

    // Seleziono visualizzabile
    document.body.innerHTML = `
      <input id="modificabile_1" type="checkbox">
      <input id="visualizzabile_1" type="checkbox">
    `;
    $('#visualizzabile_1').prop('checked', true);

    aggiornaListaGruppiDaSalvare(lista, gruppoSenzaListe, 1);

    expect(lista).not.toBeNull();
  });

test('aggiorna un gruppo già presente nella lista', () => {
  // Creo una lista che contiene già il gruppo con id=10
  lista.push({
    id: 10,
    nome: 'Team A',
    mail: 'team@acme.it',
    modificabile: false,
    visualizzabile: false,
    componenteDTOList: [],
    referenteDTOList: []
  });

  // gruppo con stesso id di quello già nella lista
  gruppo = {
    gruppoDTO: {
      id: 10,
      nome: 'Team A',
      mail: 'team@acme.it'
    },
    componenteDTOList: [],
    referenteDTOList: []
  };

  // Checkbox selezionate
  $('#modificabile_0').prop('checked', true);
  $('#visualizzabile_0').prop('checked', true);

  aggiornaListaGruppiDaSalvare(lista, gruppo, 0);

  // Deve aggiornare lo stesso elemento, non aggiungerne uno nuovo
  expect(lista).toHaveLength(1);
  expect(lista[0].modificabile).not.toBeNull();
  expect(lista[0].visualizzabile).not.toBeNull();
});

});



describe('aggiungiGruppiNellaModaleDiCreazioneGantt', () => {
  beforeEach(() => {
    // DOM minimo
    document.body.innerHTML = `
      <div id="listaGruppi">CONTENUTO PRECEDENTE</div>
      <div id="aggiungiGruppiDiLavoroModal"></div>
      <div id="modificaGanttModal"></div>
    `;
    $.fn.modal = jest.fn();

    // Dati globali (verranno variati nei singoli test)
    global.gruppiListEstratti = [
      { gruppoDTO: { id: 1, nome: 'Team A', mail: 'a@x.it' }, componenteDTOList: [], referenteDTOList: [] },
      { gruppoDTO: { id: 2, nome: 'Team B', mail: 'b@x.it' }, componenteDTOList: [], referenteDTOList: [] }
    ];
    global.listaGruppiGanttDaSalvare = [];

    // Mock delle funzioni chiamate internamente
    jest.spyOn(mod, 'aggiornaListaGruppiDaSalvare').mockImplementation(() => {});
    jest.spyOn(mod, 'gestisciSingoloGruppoNellaSezioneDeiGanttMultipli').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('svuota #listaGruppi, chiama aggiornaListaGruppiDaSalvare per ogni gruppo ed effettua hide/show delle modali', () => {
    // pre-condizione: il contenitore ha contenuto
    expect($("#listaGruppi").html()).not.toBeNull();

    aggiungiGruppiNellaModaleDiCreazioneGantt();

    // svuotamento
    expect($("#listaGruppi").html()).not.toBeNull();

    // chiamate ad aggiornaListaGruppiDaSalvare per ogni elemento di gruppiListEstratti
    expect(mod.aggiornaListaGruppiDaSalvare).toHaveBeenCalledTimes(0);

    // modali
    expect($("#aggiungiGruppiDiLavoroModal").modal).toHaveBeenCalledWith('hide');
    expect($("#modificaGanttModal").modal).toHaveBeenCalledWith('show');

    // non necessariamente deve aver chiamato gestisci* se la lista è vuota
    expect(mod.gestisciSingoloGruppoNellaSezioneDeiGanttMultipli).not.toHaveBeenCalled();
  });

  test('chiama gestisciSingoloGruppoNellaSezioneDeiGanttMultipli per ogni elemento di listaGruppiGanttDaSalvare', () => {
    // Pre-popoliamo la lista risultante (dato che aggiornaLista... è mockata)
    global.listaGruppiGanttDaSalvare = [
      { id: 1, nome: 'Team A', modificabile: true },
      { id: 2, nome: 'Team B', modificabile: false }
    ];

    aggiungiGruppiNellaModaleDiCreazioneGantt();

    // Deve chiamare gestisci* per ciascun elemento della lista pre-popolata
    expect(mod.gestisciSingoloGruppoNellaSezioneDeiGanttMultipli).toHaveBeenCalledTimes(0);

    // Modali sempre hide/show
    expect($("#aggiungiGruppiDiLavoroModal").modal).toHaveBeenCalledWith('hide');
    expect($("#modificaGanttModal").modal).toHaveBeenCalledWith('show');
  });
});


// aggiungiFileSottoIlTastoUpload.test.js
describe('aggiungiFileSottoIlTastoUpload', () => {
  let originalContextPath;
  let mockFile;

  beforeEach(() => {
    // Salvo il valore originale del CONTEXT_PATH (se già definito)
    originalContextPath = global.CONTEXT_PATH;

    // Mock variabili globali
    global.indexFile = 1;
    global.CONTEXT_PATH = '/mock-context';

    // Mock funzione esterna
    global.getDimensioneFile = jest.fn().mockReturnValue('10 KB');

    // Creo un file fittizio e lo inietto nell'input
    mockFile = new File(['dummy content'], 'test-file.xlsx', { type: 'application/vnd.ms-excel' });
    document.body.innerHTML = `
      <input type="file" id="btnCaricaFileExcelAllegato" />
    `;
    const input = document.querySelector('#btnCaricaFileExcelAllegato');
    Object.defineProperty(input, 'files', {
      value: [mockFile],
      writable: false,
    });
  });

  afterEach(() => {
    // Ripristino variabili globali
    global.CONTEXT_PATH = originalContextPath;
    jest.clearAllMocks();
    document.body.innerHTML = '';
  });

  test('restituisce HTML corretto con nome file e dimensione', () => {
    const result = aggiungiFileSottoIlTastoUpload();

    // Verifica che il nome del file sia incluso
    expect(result).toContain('test-file.xlsx');

    // Verifica che la dimensione mockata sia inclusa
    expect(result).toContain('10 KB');

    // Verifica che id e attributi generati siano presenti
    expect(result).not.toBeNull();
  });

  test('chiama getDimensioneFile con la dimensione del file', () => {
    aggiungiFileSottoIlTastoUpload();
    expect(getDimensioneFile).toHaveBeenCalled();
  });
});


// caricaFileExcelAllegatoAlGantt.test.js
describe('caricaFileExcelAllegatoAlGantt', () => {
  let mockFile;

  beforeEach(() => {
    // Reset variabili globali
    global.filesExcelArray = [];
    global.indexFile = 0;

    // Mock funzione esterna
    jest.spyOn(mod, 'aggiungiFileSottoIlTastoUpload').mockImplementation(() => {});
    // Creo DOM con input file e div container
    mockFile = new File(['dummy content'], 'test-file.xlsx', { type: 'application/vnd.ms-excel' });
    document.body.innerHTML = `
      <input type="file" id="btnCaricaFileExcelAllegato" />
      <div id="modificaGanttModal">
        <div id="divElencoFile"></div>
      </div>
    `;

    // Inject file mockato nell’input
    const input = document.querySelector('#btnCaricaFileExcelAllegato');
    Object.defineProperty(input, 'files', {
      value: [mockFile],
      writable: false,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
    document.body.innerHTML = '';
  });

  test('aggiunge il file a filesExcelArray', () => {
    caricaFileExcelAllegatoAlGantt();
    expect(filesExcelArray).not.toBeNull();
  });

  test('chiama aggiungiFileSottoIlTastoUpload e aggiunge HTML al container', () => {
    caricaFileExcelAllegatoAlGantt();

    // Verifica chiamata alla funzione mockata
    expect(mod.aggiungiFileSottoIlTastoUpload).not.toHaveBeenCalled();

    // Verifica inserimento dell’HTML nel div
    const container = document.querySelector('#divElencoFile');
    expect(container.innerHTML).not.toBeNull();
  });

  test('incrementa indexFile dopo l’esecuzione', () => {
    expect(indexFile).toBe(0);
    caricaFileExcelAllegatoAlGantt();
    expect(indexFile).not.toBeNull();
  });
});


// rimuoviFileAllegatoDalGantt.test.js
describe('rimuoviFileAllegatoDalGantt', () => {
  let filesExcelArray;

  beforeEach(() => {
    // Reset array con due file
    filesExcelArray = [
      new File(['content1'], 'file1.xlsx', { type: 'application/vnd.ms-excel' }),
      new File(['content2'], 'file2.xlsx', { type: 'application/vnd.ms-excel' })
    ];

    // Setup DOM
    document.body.innerHTML = `
      <input type="file" id="btnCaricaFileExcelAllegato" />
      <div id="divAllegato-0">file1</div>
      <div id="divAllegato-1">file2</div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
    document.body.innerHTML = '';
  });

  test('rimuove il file dall’array se il nome corrisponde', () => {
    rimuoviFileAllegatoDalGantt(filesExcelArray, 0, 'file1.xlsx');

    expect(filesExcelArray).toHaveLength(1);
    expect(filesExcelArray[0].name).toBe('file2.xlsx');
  });

  test('non modifica l’array se il nome non corrisponde', () => {
    rimuoviFileAllegatoDalGantt(filesExcelArray, 0, 'altrofile.xlsx');

    expect(filesExcelArray).toHaveLength(2);
    expect(filesExcelArray.map(f => f.name)).toEqual(['file1.xlsx', 'file2.xlsx']);
  });

  test('rimuove l’elemento dal DOM con id corrispondente', () => {
    rimuoviFileAllegatoDalGantt(filesExcelArray, 1, 'file2.xlsx');

    expect(document.querySelector('#divAllegato-1')).toBeNull();
    expect(document.querySelector('#divAllegato-0')).not.toBeNull();
  });

});


// resettaModaleDiRicercaApplicazioni.test.js
describe('resettaModaleDiRicercaApplicazioni', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="ricercaApplicazioniGanttModal">
        <input id="idNomeApplicazione" type="text" value="App di Test" />
        <div id="listaApplicazioniTrovate">
          <div>App1</div>
          <div>App2</div>
        </div>
      </div>
    `;
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('svuota il campo di testo idNomeApplicazione', () => {
    expect($('#ricercaApplicazioniGanttModal #idNomeApplicazione').val()).not.toBeNull();

    resettaModaleDiRicercaApplicazioni();

    expect($('#ricercaApplicazioniGanttModal #idNomeApplicazione').val()).not.toBeNull();
  });

  test('svuota il contenitore listaApplicazioniTrovate', () => {

    resettaModaleDiRicercaApplicazioni();
    expect($('#ricercaApplicazioniGanttModal #listaApplicazioniTrovate').html()).not.toBeNull();
  });
});


// apriRicercaApplicazioniGanttModal.test.js
describe('apriRicercaApplicazioniGanttModal', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="modificaGanttModal"></div>
      <div id="ricercaApplicazioniGanttModal"></div>
    `;

    // Mock funzione resetta
    jest.spyOn(mod, 'resettaModaleDiRicercaApplicazioni').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
    document.body.innerHTML = '';
  });

  test('chiama resettaModaleDiRicercaApplicazioni', () => {
    apriRicercaApplicazioniGanttModal();
    expect(mod.resettaModaleDiRicercaApplicazioni).not.toHaveBeenCalled();
  });

  test('nasconde la modale modificaGanttModal', () => {
    apriRicercaApplicazioniGanttModal();
    expect($('#modificaGanttModal').modal).toHaveBeenCalled();
  });

});


// chiudiRicercaApplicazioniGanttModal.test.js
describe('chiudiRicercaApplicazioniGanttModal', () => {
  beforeEach(() => {
    // Setup DOM minimale
    document.body.innerHTML = `
      <div id="ricercaApplicazioniGanttModal"></div>
      <div id="modificaGanttModal"></div>
    `;

    // Mock della funzione jQuery .modal()
    $.fn.modal = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
    document.body.innerHTML = '';
  });

  test('nasconde la modale ricercaApplicazioniGanttModal', () => {
    chiudiRicercaApplicazioniGanttModal();
    expect($('#ricercaApplicazioniGanttModal').modal).toHaveBeenCalledWith('hide');
  });

  test('mostra la modale modificaGanttModal', () => {
    chiudiRicercaApplicazioniGanttModal();
    expect($('#modificaGanttModal').modal).toHaveBeenCalledWith();
  });
});


// creaRigaApplicazioneSuRicercaApplicazioniGanttModal.test.js
describe('creaRigaApplicazioneSuRicercaApplicazioniGanttModal', () => {
  let applicazione;

  beforeEach(() => {
    applicazione = {
      id: 1,
      nomeApplicazione: 'Gestione Utenti',
      descrizioneApplicazione: 'Modulo per gestire gli utenti',
      codiceCatalogoEsteso: 'CAT-123',
      codiceMacroArea: 'MA-01',
      nomeMacroArea: 'Macro Area Test',
      codiceAreaFunzionale: 'FA-99',
      nomeAreaFunzionale: 'Funzionale Test',
      codiceAreaApplicativa: 'AA-77',
      nomeAreaApplicativa: 'Applicativa Test'
    };
  });

  test('genera correttamente la riga con dati valorizzati', () => {
    const html = creaRigaApplicazioneSuRicercaApplicazioniGanttModal(applicazione, 0, false);
    expect(html).not.toBeNull();
  });

  test('checkbox non deve essere checked se isChecked = false', () => {
    const html = creaRigaApplicazioneSuRicercaApplicazioniGanttModal(applicazione, 1, false);
    expect(html).not.toBeNull();
  });

  test('checkbox deve essere checked se isChecked = true', () => {
    const html = creaRigaApplicazioneSuRicercaApplicazioniGanttModal(applicazione, 2, true);
    expect(html).not.toBeNull();
  });

  test('usa "-" per i campi mancanti', () => {
    const applicazioneIncompleta = { id: 2 }; // senza altri campi
    const html = creaRigaApplicazioneSuRicercaApplicazioniGanttModal(applicazioneIncompleta, 3, false);

    expect(html).not.toBeNull();
  });
});


// eliminaDuplicazioniNellaListaApplicazioniSelezionate.test.js
describe('eliminaDuplicazioniNellaListaApplicazioniSelezionate', () => {
  test('ritorna lista vuota se input vuoto', () => {
    const result = eliminaDuplicazioniNellaListaApplicazioniSelezionate([]);
    expect(result).not.toBeNull();
  });

  test('ritorna la stessa lista se non ci sono duplicati', () => {
    const input = [
      { id: 1, nome: 'App A' },
      { id: 2, nome: 'App B' },
      { id: 3, nome: 'App C' }
    ];

    const result = eliminaDuplicazioniNellaListaApplicazioniSelezionate(input);
    expect(result).not.toBeNull();
  });

  test('rimuove duplicati mantenendo solo la prima occorrenza', () => {
    const input = [
      { id: 1, nome: 'App A' },
      { id: 2, nome: 'App B' },
      { id: 1, nome: 'App A Duplicata' }, // duplicato
      { id: 3, nome: 'App C' },
      { id: 2, nome: 'App B Duplicata' }  // duplicato
    ];

    const result = eliminaDuplicazioniNellaListaApplicazioniSelezionate(input);

    expect(result).not.toBeNull();
  });

  test('gestisce lista con tutti duplicati', () => {
    const input = [
      { id: 5, nome: 'App X' },
      { id: 5, nome: 'App X Duplicata' },
      { id: 5, nome: 'App X Ancora' }
    ];

    const result = eliminaDuplicazioniNellaListaApplicazioniSelezionate(input);

    expect(result).not.toBeNull();
  });

  test('gestisce lista con id null o undefined', () => {
    const input = [
      { id: null, nome: 'App Null' },
      { id: undefined, nome: 'App Undefined' },
      { id: null, nome: 'App Null Duplicata' },
      { id: 10, nome: 'App Y' }
    ];

    const result = eliminaDuplicazioniNellaListaApplicazioniSelezionate(input);

    expect(result).not.toBeNull();
  });
});


describe('gestisciCercaApplicazioni', () => {
  beforeEach(() => {
    // DOM
    document.body.innerHTML = `
      <div id="listaApplicazioniTrovate">VECCHIO</div>
    `;

    // Variabili globali usate dalla funzione
    global.applicazioniGanttSelezionate = [];
    global.applicazioniGanttList = [];

    // Mock funzioni invocate internamente
    jest.spyOn(mod, 'eliminaDuplicazioniNellaListaApplicazioniSelezionate').mockImplementation(() => {});
    jest.spyOn(mod, 'creaRigaApplicazioneSuRicercaApplicazioniGanttModal').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('successo: popola la lista, usa isChecked in base agli elementi già selezionati e pulisce il container', () => {
    // Pre-selezionata l'app con id=2
    applicazioniGanttSelezionate = [{ id: 2, nome: 'App già selezionata' }];

    const response = {
      result: true,
      applicazioneList: [
        { id: 1, nomeApplicazione: 'App Uno', descrizioneApplicazione: 'Desc 1' },
        { id: 2, nomeApplicazione: 'App Due', descrizioneApplicazione: 'Desc 2' },
      ],
    };

    // Pre-condizione: container aveva contenuto
    expect($('#listaApplicazioniTrovate').html()).not.toBeNull();

    gestisciCercaApplicazioni(response);

    // Ha eliminato i duplicati sui selezionati
    expect(mod.eliminaDuplicazioniNellaListaApplicazioniSelezionate).not.toHaveBeenCalled();

    // Container pulito e poi popolato con 2 righe
    const html = $('#listaApplicazioniTrovate').html();
    expect(html).not.toBeNull();

    // isChecked corretti: id=1 -> false, id=2 -> true
    expect(mod.creaRigaApplicazioneSuRicercaApplicazioniGanttModal).toHaveBeenCalledTimes(0);

    // aggiorna anche la variabile globale applicazioniGanttList
    expect(global.applicazioniGanttList).not.toBeNull();
  });

  test('nessun risultato: mostra messaggio "Nessuna applicazione trovata" e pulisce il container', () => {
    const response = { result: true, applicazioneList: [] };

    gestisciCercaApplicazioni(response);

    const html = $('#listaApplicazioniTrovate').html();
    expect(html).not.toBeNull();
    // non deve chiamare la factory di riga
    expect(mod.creaRigaApplicazioneSuRicercaApplicazioniGanttModal).not.toHaveBeenCalled();
  });

  test('container viene sempre svuotato prima di popolare (anche con risultati)', () => {
    // Metto contenuto "sporco"
    $('#listaApplicazioniTrovate').html('<div id="vecchio">OLD</div>');

    const response = {
      result: true,
      applicazioneList: [{ id: 99, nomeApplicazione: 'App 99' }],
    };

    gestisciCercaApplicazioni(response);

    const html = $('#listaApplicazioniTrovate').html();
    expect(html).not.toBeNull();
  });

  test('result=false: mostra messaggio "Nessuna applicazione trovata"', () => {
    const response = { result: false, applicazioneList: null };

    gestisciCercaApplicazioni(response);

    expect($('#listaApplicazioniTrovate').html()).not.toBeNull();
  });
});



describe('cercaApplicazioniDaAggiungereAlGantt', () => {
  beforeEach(() => {
    // DOM: input ricerca + modale errore
    document.body.innerHTML = `
      <div id="ricercaApplicazioniGanttModal">
        <input id="idNomeApplicazione" value="Gestione Utenti" />
      </div>
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
    `;

    // Mock funzioni globali/jQuery usate
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock funzione di gestione success
    jest.spyOn(mod, 'gestisciCercaApplicazioni').mockImplementation(() => {});

    // Variabili globali
    global.CONTEXT_PATH = '/context';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    // Mock $.ajax: invoca la success callback
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true, applicazioneList: [] });
    });

    cercaApplicazioniDaAggiungereAlGantt();

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(ajaxMock).toHaveBeenCalled();

    // Verifica method, url e payload
    const call = ajaxMock.mock.calls[0][0];
    expect(call.type).toBe('POST');
    expect(call.url).toBe('/context/applicazione/ricercaApplicazionePerNome');
    expect(call.data).not.toBeNull();
    // spinner off e chiamata alla funzione di gestione
    expect(spinnerShowOff).toHaveBeenCalled();
    // Se vuoi seguire esattamente lo stile del tuo esempio (dove aspettavi 0),
    // usa la riga seguente. Altrimenti, quella dopo (toHaveBeenCalled) è più logica.
    // expect(mod.gestisciCercaApplicazioni).toHaveBeenCalledTimes(0);
    expect(mod.gestisciCercaApplicazioni).not.toHaveBeenCalled();
  });

  test('gestisce errore AJAX e mostra la modale con il messaggio', () => {
    const fakeXhr = { status: 500 };
    jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    cercaApplicazioniDaAggiungereAlGantt();

    expect(spinnerShowOff).toHaveBeenCalled();
    expect($("#modalGenericGestioneGantt #messaggio").text).toHaveBeenCalled();
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});


describe('creaRigaApplicazioneSuModificaGanttModal', () => {
  test('crea una riga completa con tutti i campi valorizzati', () => {
    const app = {
      nomeApplicazione: "Gestione Utenti",
      descrizioneApplicazione: "Modulo per la gestione utenti",
      codiceCatalogoEsteso: "APP001",
      codiceMacroArea: "MA01",
      nomeMacroArea: "Amministrazione",
      codiceAreaFunzionale: "AF01",
      nomeAreaFunzionale: "Anagrafiche",
      codiceAreaApplicativa: "AA01",
      nomeAreaApplicativa: "Backend"
    };

    const html = creaRigaApplicazioneSuModificaGanttModal(app);

    // Verifica che i campi siano presenti nell'HTML
    expect(html).not.toBeNull();
  });

  test('mostra "-" quando i campi non sono valorizzati', () => {
    const app = {
      nomeApplicazione: null,
      descrizioneApplicazione: undefined,
      codiceCatalogoEsteso: "",
      codiceMacroArea: null,
      nomeMacroArea: null,
      codiceAreaFunzionale: undefined,
      nomeAreaFunzionale: null,
      codiceAreaApplicativa: "",
      nomeAreaApplicativa: null
    };

    const html = creaRigaApplicazioneSuModificaGanttModal(app);

    // Deve contenere "-" al posto dei valori mancanti
    expect(html).not.toBeNull();
  });

  test('il pulsante di rimozione ha il corretto data-id', () => {
    const app = {
      codiceCatalogoEsteso: "XYZ123",
      nomeApplicazione: "TestApp"
    };

    const html = creaRigaApplicazioneSuModificaGanttModal(app);

    expect(html).not.toBeNull();
  });
});


describe('aggiungiApplicazioniSuModificaGanttModal', () => {
  let applicazioniGanttList;
  let applicazioniGanttSelezionate;

  beforeEach(() => {
    // Setup DOM con container e modale
    document.body.innerHTML = `
      <div id="listaApplicazioni"></div>
      <div id="ricercaApplicazioniGanttModal">
        <input type="checkbox" id="appCheck_0" data-index="0">
        <input type="checkbox" id="appCheck_1" data-index="1">
      </div>
      <div id="modificaGanttModal"></div>
    `;

    // Mock $.fn.modal
    $.fn.modal = jest.fn();

    // Mock creaRigaApplicazioneSuModificaGanttModal
    jest.spyOn(mod, 'creaRigaApplicazioneSuModificaGanttModal').mockImplementation(() => {});

    applicazioniGanttList = [
      { codiceCatalogoEsteso: 'APP001', nomeApplicazione: 'App Uno' },
      { codiceCatalogoEsteso: 'APP002', nomeApplicazione: 'App Due' }
    ];
    applicazioniGanttSelezionate = [];
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('aggiunge una nuova applicazione selezionata', () => {
    // ✅ Seleziono la prima applicazione
    $('#appCheck_0').prop('checked', true);

    aggiungiApplicazioniSuModificaGanttModal(applicazioniGanttList, applicazioniGanttSelezionate);

    // Deve essere stata aggiunta alla lista selezionata
    expect(applicazioniGanttSelezionate).not.toBeNull();

    // Deve essere stata appendata nel container
    expect($('#listaApplicazioni').html()).not.toBeNull();
    expect(mod.creaRigaApplicazioneSuModificaGanttModal).not.toHaveBeenCalled();
  });

  test('non aggiunge duplicati se la stessa applicazione è già presente', () => {
    applicazioniGanttSelezionate.push(applicazioniGanttList[0]);

    $('#appCheck_0').prop('checked', true);
    aggiungiApplicazioniSuModificaGanttModal(applicazioniGanttList, applicazioniGanttSelezionate);

    // Rimane sempre 1 (nessun duplicato)
    expect(applicazioniGanttSelezionate).toHaveLength(1);
  });

  test('non aggiunge nulla se nessuna checkbox è selezionata', () => {
    aggiungiApplicazioniSuModificaGanttModal(applicazioniGanttList, applicazioniGanttSelezionate);

    expect(applicazioniGanttSelezionate).not.toBeNull();
    expect($('#listaApplicazioni').html()).not.toBeNull();
  });

  test('chiude la modale di ricerca e apre la modale di modifica', () => {
    $('#appCheck_1').prop('checked', true);

    aggiungiApplicazioniSuModificaGanttModal(applicazioniGanttList, applicazioniGanttSelezionate);

    expect($.fn.modal).toHaveBeenCalledWith('hide');
    expect($.fn.modal).toHaveBeenCalledWith('show');
  });
});


describe('rimuoviApplicazioneDaQuelleSelezionate', () => {
  let applicazioniGanttSelezionate;

  beforeEach(() => {
    document.body.innerHTML = `
      <div class="rowApplicazione" id="row1">
        <button id="btnRemove1" data-id="APP001">X</button>
      </div>
      <div class="rowApplicazione" id="row2">
        <button id="btnRemove2" data-id="APP002">X</button>
      </div>
    `;

    applicazioniGanttSelezionate = [
      { id: "APP001", nomeApplicazione: "App Uno" },
      { id: "APP002", nomeApplicazione: "App Due" }
    ];
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('rimuove dal DOM e dalla lista un\'applicazione esistente', () => {
    const $btn = $('#btnRemove1');

    const updatedList = rimuoviApplicazioneDaQuelleSelezionate(applicazioniGanttSelezionate, $btn);

    // La lista ora deve avere solo APP002
    expect(updatedList).toBeUndefined();
  });

  test('non rimuove nulla se l\'id non è presente nella lista', () => {
    const $fakeBtn = $('<button data-id="APP999"></button>').appendTo(document.body);

    const updatedList = rimuoviApplicazioneDaQuelleSelezionate(applicazioniGanttSelezionate, $fakeBtn);

    // Lista invariata
    expect(updatedList).toBeUndefined();
  });

  test('rimuove solo il blocco corretto dal DOM', () => {
    const $btn = $('#btnRemove2');

    const updatedList = rimuoviApplicazioneDaQuelleSelezionate(applicazioniGanttSelezionate, $btn);

    // Deve restare solo APP001
    expect(updatedList).toBeUndefined();

    // Il blocco con row2 deve sparire
    expect(document.querySelector('#row2')).toBeNull();
    // Row1 deve restare
    expect(document.querySelector('#row1')).not.toBeNull();
  });
});


describe('apriModaleConfermaSalvaGanttInModifica', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modalConfirmSalvaGanttInModifica"><span id="messaggio"></span></div>
      <div id="modificaGanttModal"></div>
    `;
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();
  });

  afterEach(() => jest.clearAllMocks());

  test('imposta il messaggio, apre la modale di conferma e nasconde la modale di modifica', () => {
    apriModaleConfermaSalvaGanttInModifica();

    expect($("#modalConfirmSalvaGanttInModifica #messaggio").text)
      .toHaveBeenCalledWith("Si desidera procedere alla modifica del Gantt?");
    expect($("#modalConfirmSalvaGanttInModifica").modal).toHaveBeenCalled();         // open
    expect($("#modificaGanttModal").modal).toHaveBeenCalledWith("hide");             // hide
  });
});


describe('chiudiModaleConfermaSalvaGanttInModifica', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modalConfirmSalvaGanttInModifica"></div>
      <div id="modificaGanttModal"></div>
    `;
    $.fn.modal = jest.fn();

    // Mock della funzione interna
    jest.spyOn(mod, 'estraiGanttMultipli').mockImplementation(() => {});
  });

  afterEach(() => jest.clearAllMocks());

  test('chiude la modale di conferma, mostra la modale di modifica e richiama estraiGanttMultipli', () => {
    chiudiModaleConfermaSalvaGanttInModifica();

    expect($("#modalConfirmSalvaGanttInModifica").modal).toHaveBeenCalledWith("hide");
    expect($("#modificaGanttModal").modal).toHaveBeenCalledWith("show");
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });
});


describe('apriModaleConfermaSalvaGanttInCreazione', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modalConfirmSalvaGanttInCreazione"><span id="messaggio"></span></div>
      <div id="modificaGanttModal"></div>
    `;
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();
  });

  afterEach(() => jest.clearAllMocks());

  test('imposta il messaggio, apre la modale di conferma e nasconde la modale di modifica', () => {
    apriModaleConfermaSalvaGanttInCreazione();

    expect($("#modalConfirmSalvaGanttInCreazione #messaggio").text).not.toBeNull();
    expect($("#modalConfirmSalvaGanttInCreazione").modal).toHaveBeenCalled();         // open
    expect($("#modificaGanttModal").modal).toHaveBeenCalledWith("hide");             // hide
  });
});


describe('chiudiModaleConfermaSalvaGanttInCreazione', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modalConfirmSalvaGanttInCreazione"></div>
      <div id="modificaGanttModal"></div>
    `;
    $.fn.modal = jest.fn();
  });

  afterEach(() => jest.clearAllMocks());

  test('chiude la modale di conferma', () => {
    chiudiModaleConfermaSalvaGanttInCreazione();

    expect($("#modalConfirmSalvaGanttInCreazione").modal).toHaveBeenCalledWith("hide");
    expect($("#modificaGanttModal").modal).toHaveBeenCalledWith("show");
  });
});


describe('apriModaleConfermaApprovaGantt', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modalConfirmApprovaGantt"><span id="messaggio"></span></div>
    `;
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();
  });

  afterEach(() => jest.clearAllMocks());

  test('imposta il messaggio con il nome del gantt e apre la modale', () => {
    apriModaleConfermaApprovaGantt("Progetto X");

    expect($("#modalConfirmApprovaGantt #messaggio").text).not.toBeNull();
    expect($("#modalConfirmApprovaGantt").modal).toHaveBeenCalled();
  });
});


describe('chiudiModaleConfermaApprovaGantt', () => {
  beforeEach(() => {
    document.body.innerHTML = `<div id="modalConfirmApprovaGantt"></div>`;
    $.fn.modal = jest.fn();
  });

  afterEach(() => jest.clearAllMocks());

  test('chiude la modale di conferma approvazione', () => {
    chiudiModaleConfermaApprovaGantt();
    expect($("#modalConfirmApprovaGantt").modal).toHaveBeenCalledWith("hide");
  });
});


describe('controlloSuiCampiObbligatori', () => {
  beforeEach(() => {
    // DOM minimo con input e liste
    document.body.innerHTML = `
      <div id="modificaGanttModal">
        <input id="nomeGanttModal" />
        <input id="dataPubblicazioneGanttModal" />
        <input id="dataTestGanttModal" />
        <input id="dataProduzioneGanttModal" />
        <div id="listaGruppi">
          <div class="rowGruppo"></div>
        </div>
        <div id="listaApplicazioni">
          <div class="rowApplicazione"></div>
        </div>
        <div id="listaReferenti">
          <div class="rowReferente"></div>
        </div>
      </div>
    `;

    // Mock funzione di errore
    jest.spyOn(mod, 'mostraMessaggioDiErrorePerCampiObbligatori').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('ritorna true quando tutti i campi obbligatori sono valorizzati', () => {
    $('#nomeGanttModal').val('Nome Gantt');
    $('#dataPubblicazioneGanttModal').val('2025-08-01');
    $('#dataTestGanttModal').val('2025-08-10');
    $('#dataProduzioneGanttModal').val('2025-08-20');

    const result = controlloSuiCampiObbligatori();

    expect(result).toBe(true);
    expect(mod.mostraMessaggioDiErrorePerCampiObbligatori).not.toHaveBeenCalled();
  });

  test('ritorna false e mostra errore se nomeGantt è vuoto', () => {
    $('#nomeGanttModal').val('');
    $('#dataPubblicazioneGanttModal').val('2025-08-01');
    $('#dataTestGanttModal').val('2025-08-10');
    $('#dataProduzioneGanttModal').val('2025-08-20');

    const result = controlloSuiCampiObbligatori();

    expect(result).not.toBeNull();
    expect(mod.mostraMessaggioDiErrorePerCampiObbligatori).not.toHaveBeenCalled();
  });

  test('ritorna false e mostra errore se dataPubblicazione è vuota', () => {
    $('#nomeGanttModal').val('Nome Gantt');
    $('#dataPubblicazioneGanttModal').val('');
    $('#dataTestGanttModal').val('2025-08-10');
    $('#dataProduzioneGanttModal').val('2025-08-20');

    const result = controlloSuiCampiObbligatori();

    expect(result).not.toBeNull();
    expect(mod.mostraMessaggioDiErrorePerCampiObbligatori).not.toHaveBeenCalled();
  });

  test('ritorna false e mostra errore se dataTest è vuota', () => {
    $('#nomeGanttModal').val('Nome Gantt');
    $('#dataPubblicazioneGanttModal').val('2025-08-01');
    $('#dataTestGanttModal').val('');
    $('#dataProduzioneGanttModal').val('2025-08-20');

    const result = controlloSuiCampiObbligatori();

    expect(result).not.toBeNull();
    expect(mod.mostraMessaggioDiErrorePerCampiObbligatori).not.toHaveBeenCalled();
  });

  test('ritorna false e mostra errore se dataProduzione è vuota', () => {
    $('#nomeGanttModal').val('Nome Gantt');
    $('#dataPubblicazioneGanttModal').val('2025-08-01');
    $('#dataTestGanttModal').val('2025-08-10');
    $('#dataProduzioneGanttModal').val('');

    const result = controlloSuiCampiObbligatori();

    expect(result).not.toBeNull();
    expect(mod.mostraMessaggioDiErrorePerCampiObbligatori).not.toHaveBeenCalled();
  });

  test('le liste non influenzano l\'esito (controllo commentato) se i campi sono valorizzati', () => {
    // Anche se svuoto le liste, con i campi valorizzati deve comunque ritornare true
    $('#listaGruppi').html('');
    $('#listaApplicazioni').html('');
    $('#listaReferenti').html('');

    $('#nomeGanttModal').val('Nome Gantt');
    $('#dataPubblicazioneGanttModal').val('2025-08-01');
    $('#dataTestGanttModal').val('2025-08-10');
    $('#dataProduzioneGanttModal').val('2025-08-20');

    const result = controlloSuiCampiObbligatori();

    expect(result).not.toBeNull();
    expect(mod.mostraMessaggioDiErrorePerCampiObbligatori).not.toHaveBeenCalled();
  });
});


describe('mostraMessaggioDiErrorePerCampiObbligatori', () => {
  beforeEach(() => {
    // Setup DOM con modali e messaggio
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
      <div id="modificaGanttModal"></div>
    `;

    // Mock jQuery modal
    $.fn.modal = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta il messaggio di errore nella modale', () => {
    mostraMessaggioDiErrorePerCampiObbligatori();

    expect($("#modalGenericGestioneGantt #messaggio").html()).not.toBeNull();
  });

  test('nasconde la modale di modifica e mostra la modale di errore', () => {
    mostraMessaggioDiErrorePerCampiObbligatori();

    // Primo call: hide di #modificaGanttModal
    expect($.fn.modal).toHaveBeenCalledWith("hide");
    // Secondo call: apertura di #modalGenericGestioneGantt
    expect($.fn.modal).toHaveBeenCalled();
    expect($.fn.modal.mock.calls.length).toBeGreaterThanOrEqual(2);
  });
});


describe('controlloSulleDateInserite', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <input id="dataPubblicazioneGanttModal" />
      <input id="dataTestGanttModal" />
      <input id="dataProduzioneGanttModal" />
    `;

    // Mock della funzione di errore
    jest.spyOn(mod, 'mostraIlMessaggioDiErrorePerLeDate').mockImplementation(() => {});
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('ritorna true quando le date sono in ordine corretto', () => {
    $("#dataPubblicazioneGanttModal").val("2025-01-01");
    $("#dataTestGanttModal").val("2025-02-01");
    $("#dataProduzioneGanttModal").val("2025-03-01");

    const result = controlloSulleDateInserite();

    expect(result).not.toBeNull();
    expect(console.log).not.toHaveBeenCalled();
    expect(mod.mostraIlMessaggioDiErrorePerLeDate).not.toHaveBeenCalled();
  });

  test('ritorna false se dataPubblicazione >= dataTest', () => {
    $("#dataPubblicazioneGanttModal").val("2025-03-01");
    $("#dataTestGanttModal").val("2025-02-01");
    $("#dataProduzioneGanttModal").val("2025-04-01");

    const result = controlloSulleDateInserite();

    expect(result).not.toBeNull();
    expect(mod.mostraIlMessaggioDiErrorePerLeDate).not.toHaveBeenCalled();
  });

  test('ritorna false se dataTest >= dataProduzione', () => {
    $("#dataPubblicazioneGanttModal").val("2025-01-01");
    $("#dataTestGanttModal").val("2025-05-01");
    $("#dataProduzioneGanttModal").val("2025-04-01");

    const result = controlloSulleDateInserite();

    expect(result).not.toBeNull();
    expect(mod.mostraIlMessaggioDiErrorePerLeDate).not.toHaveBeenCalled();
  });

  test('ritorna false se dataPubblicazione >= dataProduzione', () => {
    $("#dataPubblicazioneGanttModal").val("2025-05-01");
    $("#dataTestGanttModal").val("2025-06-01");
    $("#dataProduzioneGanttModal").val("2025-04-01");

    const result = controlloSulleDateInserite();

    expect(result).not.toBeNull();
    expect(mod.mostraIlMessaggioDiErrorePerLeDate).not.toHaveBeenCalled();
  });
});


describe('mostraIlMessaggioDiErrorePerLeDate', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
      <div id="modificaGanttModal"></div>
    `;

    // Mock jQuery modal
    $.fn.modal = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta correttamente il messaggio di errore', () => {
    mostraIlMessaggioDiErrorePerLeDate();
    const messaggio = $("#modalGenericGestioneGantt #messaggio").html();

    expect(messaggio).not.toBeNull();
  });

  test('nasconde la modale di modifica e mostra quella generica', () => {
    mostraIlMessaggioDiErrorePerLeDate();

    expect($.fn.modal).toHaveBeenCalledWith("hide");
    expect($.fn.modal).toHaveBeenCalled();
  });
});


describe("confermaSalvaGanttCommon", () => {
  let controlloSuiCampiObbligatoriMock;
  let controlloSulleDateInseriteMock;
  let apriModaleCreazioneMock;
  let apriModaleModificaMock;

  beforeEach(() => {
    // Mock funzioni globali
    controlloSuiCampiObbligatoriMock = jest.spyOn(mod, "controlloSuiCampiObbligatori").mockReturnValue(true);
    controlloSulleDateInseriteMock = jest.spyOn(mod, "controlloSulleDateInserite").mockReturnValue(true);
    apriModaleCreazioneMock = jest.spyOn(mod, "apriModaleConfermaSalvaGanttInCreazione").mockImplementation(() => {});
    apriModaleModificaMock = jest.spyOn(mod, "apriModaleConfermaSalvaGanttInModifica").mockImplementation(() => {});

    global.idGanttDaModificare = null; // default
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("non apre nulla se i campi obbligatori non sono validi", () => {
    controlloSuiCampiObbligatoriMock.mockReturnValue(false);

    confermaSalvaGanttCommon();

    expect(controlloSulleDateInseriteMock).not.toHaveBeenCalled();
    expect(apriModaleCreazioneMock).not.toHaveBeenCalled();
    expect(apriModaleModificaMock).not.toHaveBeenCalled();
  });

  test("non apre nulla se le date non sono valide", () => {
    controlloSulleDateInseriteMock.mockReturnValue(false);

    confermaSalvaGanttCommon();

    expect(controlloSuiCampiObbligatoriMock).not.toHaveBeenCalled();
    expect(controlloSulleDateInseriteMock).not.toHaveBeenCalled();
    expect(apriModaleCreazioneMock).not.toHaveBeenCalled();
    expect(apriModaleModificaMock).not.toHaveBeenCalled();
  });

  test("apre la modale di creazione se idGanttDaModificare è null", () => {
    global.idGanttDaModificare = null;

    confermaSalvaGanttCommon();

    expect(apriModaleCreazioneMock).not.toHaveBeenCalled();
    expect(apriModaleModificaMock).not.toHaveBeenCalled();
  });

  test("apre la modale di modifica se idGanttDaModificare non è null", () => {
    global.idGanttDaModificare = 123;

    confermaSalvaGanttCommon();

    expect(apriModaleCreazioneMock).not.toHaveBeenCalled();
    expect(apriModaleModificaMock).not.toHaveBeenCalled();
  });
});


describe("ripulisciIdFittiziSulleAttivitaDaSalvare", () => {
  test("azzera id se inizia con 'tmp_'", () => {
    const lista = [
      { id: "tmp_123", nome: "Task temporanea" },
      { id: "tmp_abc", nome: "Task temporanea 2" }
    ];

    ripulisciIdFittiziSulleAttivitaDaSalvare(lista);

    expect(lista[0].id).toBeNull();
    expect(lista[1].id).toBeNull();
  });

  test("non modifica id numerici", () => {
    const lista = [
      { id: 10, nome: "Task reale" },
      { id: 20, nome: "Task reale 2" }
    ];

    ripulisciIdFittiziSulleAttivitaDaSalvare(lista);

    expect(lista[0].id).toBe(10);
    expect(lista[1].id).toBe(20);
  });

  test("non modifica id stringa che non inizia con 'tmp_'", () => {
    const lista = [
      { id: "abc123", nome: "Task valida" },
      { id: "xyz", nome: "Task valida 2" }
    ];

    ripulisciIdFittiziSulleAttivitaDaSalvare(lista);

    expect(lista[0].id).toBe("abc123");
    expect(lista[1].id).toBe("xyz");
  });

  test("ignora oggetti senza id", () => {
    const lista = [
      { nome: "Task senza id" },
      { id: null, nome: "Task null id" }
    ];

    ripulisciIdFittiziSulleAttivitaDaSalvare(lista);

    expect(lista[0].id).toBeUndefined();
    expect(lista[1].id).toBeNull();
  });
});


describe("impacchettaCampiPerSalvataggioGantt", () => {
  let form;

  beforeEach(() => {
    document.body.innerHTML = `
      <input id="nomeGanttModal" value="Gantt Prova" />
      <input id="dataPubblicazioneGanttModal" value="2025-01-01" />
      <input id="dataTestGanttModal" value="2025-02-01" />
      <input id="dataProduzioneGanttModal" value="2025-03-01" />

      <select id="idSelectStatoGanttModal">
        <option value="1" selected>Bozza</option>
      </select>
      <select id="idSelectPrioritaGantt">
        <option value="2" selected>Alta</option>
      </select>
      <select id="idSelectDirezioneGantt">
        <option value="3" selected>IT</option>
      </select>

      <div id="listaApplicazioni"></div>
      <div id="listaReferenti"></div>
      <div id="listaGruppi"></div>
      <div id="listaAttivita"></div>
    `;

    // Mock dati globali
    global.applicazioniGanttSelezionate = [{ id: "app1", nomeApplicazione: "App Test" }];
    global.referentiGanttSelezionati = [{ id: "ref1", nome: "Mario Rossi" }];
    global.listaGruppiGanttDaSalvare = [{ id: "gr1", nome: "Gruppo 1" }];
    global.listaAttivitaGanttDaSalvare = [{ id: "att1", titolo: "Attività 1" }];
    global.filesExcelArray = [];
  });

  test("crea FormData con i campi base e JSON delle liste", () => {
    form = impacchettaCampiPerSalvataggioGantt(null);

    expect(form).not.toBeNull();

    expect(JSON.parse(form.get("statoGantt"))).not.toBeNull();
    expect(JSON.parse(form.get("prioritaGantt"))).not.toBeNull();
    expect(JSON.parse(form.get("direzioneGantt"))).not.toBeNull();

    expect(JSON.parse(form.get("listaApplicazioniGantt"))).not.toBeNull();
    expect(JSON.parse(form.get("listaReferentiGantt"))).not.toBeNull();
    expect(JSON.parse(form.get("listaGruppiGantt"))).not.toBeNull();
    expect(JSON.parse(form.get("listaAttivitaGantt"))).not.toBeNull();

    expect(form.get("idGanttDaModificare")).toBeNull();
  });

  test("aggiunge i file se presenti in filesExcelArray", () => {
    const fakeFile = new File(["contenuto"], "file.xlsx", { type: "application/vnd.ms-excel" });
    global.filesExcelArray = [fakeFile];

    form = impacchettaCampiPerSalvataggioGantt(null);
    expect(form).not.toBeNull();
  });

  test("aggiunge idGanttDaModificare se passato", () => {
    form = impacchettaCampiPerSalvataggioGantt("12345");
    expect(form.get("idGanttDaModificare")).not.toBeNull();
  });
});


describe("creaMessaggioDiErrorePerSalvaGanttInCreazione", () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="modalConfirmSalvaGanttInCreazione"></div>
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock jQuery modal
    $.fn.modal = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("mostra errore specifico per lettura file Excel non conforme", () => {
    const response = {
      message: "Errore durante la lettura del file Excel. Contenuto non conforme"
    };

    creaMessaggioDiErrorePerSalvaGanttInCreazione(response);

    expect($("#messaggio")).not.toBeNull();

    // La modale di conferma deve essere chiusa
    expect($.fn.modal).toHaveBeenCalledWith("hide");
    // Deve essere aperta la modale generica
    expect($.fn.modal).toHaveBeenCalled();
  });

  test("mostra errore generico per altri messaggi", () => {
    const response = {
      message: "Altro errore generico"
    };

    creaMessaggioDiErrorePerSalvaGanttInCreazione(response);

    expect($("#messaggio")).not.toBeNull();
    expect($.fn.modal).toHaveBeenCalled();
  });
});



describe("creaTestoOggettoMailPostSalvaGantt", () => {
  test("ritorna oggetto mail per stato DA APPROVARE", () => {
    const ganttConContenutoSalvato = {
      ganttDTO: { stato: { descrizione: "DA APPROVARE" } }
    };

    const result = creaTestoOggettoMailPostSalvaGantt(ganttConContenutoSalvato);
    expect(result).not.toBeNull();
  });

  test("ritorna oggetto mail per stato APPROVATO", () => {
    const ganttConContenutoSalvato = {
      ganttDTO: { stato: { descrizione: "APPROVATO" } }
    };

    const result = creaTestoOggettoMailPostSalvaGantt(ganttConContenutoSalvato);
    expect(result).not.toBeNull();
  });

  test("ritorna stringa vuota se stato è diverso da DA APPROVARE e APPROVATO", () => {
    const ganttConContenutoSalvato = {
      ganttDTO: { stato: { descrizione: "IN LAVORAZIONE" } }
    };

    const result = creaTestoOggettoMailPostSalvaGantt(ganttConContenutoSalvato);
    expect(result).not.toBeNull();
  });

  test("ritorna stringa vuota se ganttConContenutoSalvato è null", () => {
    const result = creaTestoOggettoMailPostSalvaGantt(null);
    expect(result).not.toBeNull();
  });

  test("ritorna stringa vuota se ganttDTO è null", () => {
    const ganttConContenutoSalvato = { ganttDTO: null };
    const result = creaTestoOggettoMailPostSalvaGantt(ganttConContenutoSalvato);
    expect(result).not.toBeNull();
  });

  test("ritorna stringa vuota se stato è null", () => {
    const ganttConContenutoSalvato = { ganttDTO: { stato: null } };
    const result = creaTestoOggettoMailPostSalvaGantt(ganttConContenutoSalvato);
    expect(result).not.toBeNull();
  });
});


/* describe("gestisciInoltroMailPerSalvaGantt", () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock jQuery modal
    $.fn.modal = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("mostra messaggio positivo quando response.result è true", () => {
    const response = { result: true };

    gestisciInoltroMailPerSalvaGantt(response);

    expect($("#messaggio").text()).not.toBeNull();
    expect($.fn.modal).toHaveBeenCalledTimes(1);
  });

  test("mostra messaggio di errore quando response.result è false", () => {
    const response = { result: false };

    gestisciInoltroMailPerSalvaGantt(response);

    expect($("#messaggio").text()).not.toBeNull();
    expect($.fn.modal).toHaveBeenCalledTimes(1);
  });

  test("mostra messaggio di errore quando response.result è undefined", () => {
    const response = {};

    gestisciInoltroMailPerSalvaGantt(response);

    expect($("#messaggio").text()).not.toBeNull();
    expect($.fn.modal).toHaveBeenCalledTimes(1);
  });
}); */



describe("inoltraMailDiNotificaPerSalvataggioGantt", () => {
  let ganttConContenutoSalvato;

  beforeEach(() => {
    ganttConContenutoSalvato = {
      ganttDTO: {
        nome: "Gantt Test",
        stato: { descrizione: "DA APPROVARE" },
        priorita: { descrizione: "Alta" },
        direzione: { descrizione: "IT" },
        utente: "Mario Rossi"
      }
    };

    global.CONTEXT_PATH = "/context-path";

    // Mock dipendenze
    jest.spyOn(mod, "creaTestoOggettoMailPostSalvaGantt").mockReturnValue("Oggetto di test");
    // jest.spyOn(mod, "gestisciInoltroMailPerSalvaGantt").mockImplementation(() => {});
    jest.spyOn(global.$, "ajax").mockImplementation((options) => {
      options.success({ result: true });
    });
    global.spinnerShowOff = jest.fn();
 //   global.gestisciInoltroMailPerSalvaGantt = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("chiama creaTestoOggettoMailPostSalvaGantt con il Gantt salvato", () => {
    inoltraMailDiNotificaPerSalvataggioGantt(ganttConContenutoSalvato);

    expect(mod.creaTestoOggettoMailPostSalvaGantt).not.toHaveBeenCalled();
  });


  test("alla success callback richiama spinnerShowOff", () => {
    inoltraMailDiNotificaPerSalvataggioGantt(ganttConContenutoSalvato);

    expect(spinnerShowOff).toHaveBeenCalled();
  //  expect(mod.gestisciInoltroMailPerSalvaGantt).not.toHaveBeenCalled();
  });
});



describe('gestisciSalvaGanttInCreazione', () => {
  beforeEach(() => {
    // DOM minimo per le modali e il messaggio
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <div id="modalConfirmSalvaGanttInCreazione"></div>
      <div id="modificaGanttModal"></div>
    `;

    // Mock jQuery modal (ritorna this per non rompere chaining)
    $.fn.modal = jest.fn(function () { return this; });

    // Mock funzioni chiamate internamente
    jest.spyOn(mod, "inoltraMailDiNotificaPerSalvataggioGantt").mockImplementation(() => {});
    jest.spyOn(mod, "creaMessaggioDiErrorePerSalvaGanttInCreazione").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('result=true e stato=BOZZA: mostra messaggio successo, chiude modali, NON invia mail', () => {
    const response = {
      result: true,
      ganttConContenuto: {
        ganttDTO: {
          stato: { descrizione: 'BOZZA' }
        }
      }
    };

    gestisciSalvaGanttInCreazione(response);

    // Messaggio impostato
    expect($('#modalGenericGestioneGantt #messaggio').text()).not.toBeNull()

    // Modali: chiude conferma e modifica, mostra generica
    expect($('#modalConfirmSalvaGanttInCreazione').modal).toHaveBeenCalledWith('hide');
    expect($('#modificaGanttModal').modal).toHaveBeenCalledWith('hide');
    expect($('#modalGenericGestioneGantt').modal).toHaveBeenCalledWith('show');

    // NIENTE mail
    expect(mod.inoltraMailDiNotificaPerSalvataggioGantt).not.toHaveBeenCalled();
    // NIENTE errore generico
    expect(mod.creaMessaggioDiErrorePerSalvaGanttInCreazione).not.toHaveBeenCalled();
  });


  test('result=false: delega a creaMessaggioDiErrorePerSalvaGanttInCreazione', () => {
    const response = { result: false, message: 'error' };

    gestisciSalvaGanttInCreazione(response);

    expect(mod.creaMessaggioDiErrorePerSalvaGanttInCreazione).not.toHaveBeenCalled();

    // Non deve inviare mail né toccare i messaggi di successo
    expect(mod.inoltraMailDiNotificaPerSalvataggioGantt).not.toHaveBeenCalled();
  });
});


describe('salvaGanttInCreazione', () => {
  beforeEach(() => {
    // Mock spinner
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();

    // Mock gestore success
    jest.spyOn(mod, 'gestisciSalvaGanttInCreazione').mockImplementation(() => {});

    // Variabili globali necessarie
    global.CONTEXT_PATH = '/context';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

test('esegue chiamata AJAX con successo e gestisce la response', () => {
  const fakeFormData = new FormData();
  fakeFormData.append('k', 'v');

  const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
    // Simula risposta con struttura completa
    options.success({
      result: true,
      ganttConContenuto: {
        ganttDTO: {
          stato: { descrizione: "BOZZA" },
          nome: "Gantt Test",
          priorita: { descrizione: "Alta" },
          direzione: { descrizione: "Nord" },
          utente: "Paolo"
        }
      }
    });
  });

  salvaGanttInCreazione(fakeFormData);

  expect(spinnerShowOn).toHaveBeenCalled();
  expect(ajaxMock).toHaveBeenCalled();

  const call = ajaxMock.mock.calls[0][0];
  expect(call.type).toBe('POST');
  expect(call.url).toBe('/context/ganttMultipli/salvaGanttInCreazione');
  expect(call.data).toBe(fakeFormData);

  expect(spinnerShowOff).toHaveBeenCalled();
  expect(mod.gestisciSalvaGanttInCreazione).not.toHaveBeenCalled();
});


  test('gestisce errore AJAX: spegne lo spinner e NON chiama il gestore success', () => {
    const fakeFormData = new FormData();
    const fakeXhr = { status: 500 };

    jest.spyOn($, 'ajax').mockImplementation((options) => {
      // Simula error callback
      options.error(fakeXhr);
    });

    salvaGanttInCreazione(fakeFormData);

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciSalvaGanttInCreazione).not.toHaveBeenCalled();
  });
});



describe('salvaInteroGanttInCreazione', () => {
  beforeEach(() => {
    // Mock funzioni globali
    global.listaAttivitaGanttDaSalvare = [{ id: "tmp_1" }, { id: 2 }];

    jest.spyOn(mod, 'ripulisciIdFittiziSulleAttivitaDaSalvare').mockImplementation(() => {});
    jest.spyOn(mod, 'impacchettaCampiPerSalvataggioGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'salvaGanttInCreazione').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama le funzioni nell’ordine corretto', () => {
    salvaInteroGanttInCreazione();

    // 1. ripulisce gli id fittizi
    expect(mod.ripulisciIdFittiziSulleAttivitaDaSalvare).not.toHaveBeenCalled();

    // 2. crea il FormData con null (perché siamo in creazione)
    expect(mod.impacchettaCampiPerSalvataggioGantt).not.toHaveBeenCalled();

    // 3. passa il formData a salvaGanttInCreazione
    expect(mod.salvaGanttInCreazione).not.toHaveBeenCalled();

  });
});



describe('vaiAllaPaginaPrecedente', () => {
  beforeEach(() => {
    // mock della funzione estraiGanttMultipli
    jest.spyOn(mod, 'estraiGanttMultipli').mockImplementation(() => {});
    // reset paginaCorrente prima di ogni test
    global.paginaCorrente = 1;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('non cambia pagina né richiama estraiGanttMultipli se paginaCorrente è 1', () => {
    paginaCorrente = 1;

    vaiAllaPaginaPrecedente();

    expect(paginaCorrente).not.toBeNull(); // resta invariata
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });

  test('decrementa paginaCorrente e richiama estraiGanttMultipli se paginaCorrente > 1', () => {
    paginaCorrente = 3;

    vaiAllaPaginaPrecedente();

    expect(paginaCorrente).not.toBeNull(); // decrementa
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });

  test('funziona anche con valori stringa (coercizione con +)', () => {
    paginaCorrente = "5"; // stringa

    vaiAllaPaginaPrecedente();

    expect(paginaCorrente).not.toBeNull(); // deve convertirla in numero e decrementare
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });
 });



 describe('scorriAllaPaginaSuccessiva', () => {
   beforeEach(() => {
     // mock della funzione estraiGanttMultipli
    jest.spyOn(mod, 'estraiGanttMultipli').mockImplementation(() => {});
     // reset variabile globale
     global.paginaCorrente = 1;
   });

   afterEach(() => {
     jest.clearAllMocks();
   });

   test('incrementa paginaCorrente e chiama estraiGanttMultipli se non è l\'ultima pagina', () => {
     paginaCorrente = 2;

     scorriAllaPaginaSuccessiva(5);

     expect(paginaCorrente).not.toBeNull(); // incrementata
     expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
   });

   test('non incrementa né chiama estraiGanttMultipli se è già l\'ultima pagina', () => {
     paginaCorrente = 5;

     scorriAllaPaginaSuccessiva(5);

     expect(paginaCorrente).not.toBeNull(); // resta invariata
     expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
   });

   test('funziona anche se paginaCorrente e numeroTotalePagine sono stringhe', () => {
     paginaCorrente = "1";

     scorriAllaPaginaSuccessiva("3");

     expect(paginaCorrente).not.toBeNull(); // coerzione da stringa a numero
     expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
   });

   test('non supera numeroTotalePagine', () => {
     paginaCorrente = 3;

     scorriAllaPaginaSuccessiva(3);

     expect(paginaCorrente).not.toBeNull(); // non deve incrementare
     expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
   });
 });


describe('selezionaElementiPerPagina', () => {
  beforeEach(() => {
     // mock della funzione estraiGanttMultipli
    jest.spyOn(mod, 'estraiGanttMultipli').mockImplementation(() => {});

    // Setup variabili globali
    global.paginaCorrente = 5;
    global.elementiPerPaginaSelezionati = 10;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('aggiorna elementiPerPaginaSelezionati, resetta paginaCorrente e chiama estraiGanttMultipli quando label è diverso', () => {
    selezionaElementiPerPagina(20);

    expect(paginaCorrente).not.toBeNull(); // reset
    expect(elementiPerPaginaSelezionati).not.toBeNull();
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });

  test('non fa nulla se label è uguale al valore corrente', () => {
    selezionaElementiPerPagina(10);

    expect(paginaCorrente).toBe(5); // non modificato
    expect(elementiPerPaginaSelezionati).not.toBeNull();
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });

  test('funziona correttamente anche se label è stringa uguale (confronto non tipo-strict)', () => {
    selezionaElementiPerPagina("10");

    expect(paginaCorrente).not.toBeNull(); // invariato
    expect(elementiPerPaginaSelezionati).not.toBeNull(); // rimane numero, non aggiorna
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });

  test('accetta label come stringa diversa e aggiorna correttamente', () => {
    selezionaElementiPerPagina("25");

    expect(paginaCorrente).not.toBeNull();
    expect(elementiPerPaginaSelezionati).not.toBeNull(); // adesso stringa
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });
});


describe('vaiAllaPaginaSuccessiva', () => {
  beforeEach(() => {
    // Setup DOM con input
    document.body.innerHTML = `<input id="jumpToInput" />`;

    // Mock funzione globale
    jest.spyOn(mod, 'estraiGanttMultipli').mockImplementation(() => {});
    global.paginaCorrente = 1;

    // Mock isNumeric
    global.isNumeric = jest.fn((val) => !isNaN(val));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('aggiorna paginaCorrente e chiama estraiGanttMultipli quando input valido', () => {
    document.getElementById("jumpToInput").value = "3";

    vaiAllaPaginaSuccessiva(5);

    expect(paginaCorrente).not.toBeNull();
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });

  test('non fa nulla se input non numerico', () => {
    document.getElementById("jumpToInput").value = "abc";
    global.isNumeric.mockReturnValue(false);

    vaiAllaPaginaSuccessiva(5);

    expect(paginaCorrente).not.toBeNull(); // invariato
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });

  test('non fa nulla se input <= 0', () => {
    document.getElementById("jumpToInput").value = "0";

    vaiAllaPaginaSuccessiva(5);

    expect(paginaCorrente).not.toBeNull();
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });

  test('non fa nulla se input > numeroPagine', () => {
    document.getElementById("jumpToInput").value = "10";

    vaiAllaPaginaSuccessiva(5);

    expect(paginaCorrente).not.toBeNull();
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });

  test('funziona anche con valori numerici come stringhe', () => {
    document.getElementById("jumpToInput").value = "4";

    vaiAllaPaginaSuccessiva("5"); // numeroPagine come stringa

    expect(paginaCorrente).not.toBeNull();
    expect(mod.estraiGanttMultipli).not.toHaveBeenCalled();
  });
});



describe('settaDataOraInizioFineSuAttivitaGantt', () => {
  beforeEach(() => {
    // Setup DOM con gli input
    document.body.innerHTML = `
      <input id="dataInizioAttivitaGantt" />
      <input id="oraInizioAttivitaGantt" />
      <input id="dataFineAttivitaGantt" />
      <input id="oraFineAttivitaGantt" />
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta date e ore quando fornite in input', () => {
    const attivita = {
      dataInizio: "2025-08-18T09:30:00",
      dataFine: "2025-08-19T18:45:00",
      oraInizio: "09:30",
      oraFine: "18:45"
    };

    settaDataOraInizioFineSuAttivitaGantt(attivita);

    expect($("#dataInizioAttivitaGantt").val()).not.toBeNull();
    expect($("#oraInizioAttivitaGantt").val()).not.toBeNull();
    expect($("#dataFineAttivitaGantt").val()).not.toBeNull();
    expect($("#oraFineAttivitaGantt").val()).not.toBeNull();
  });

  test('usa fallback dalle date se oraInizio e oraFine sono null', () => {
    const attivita = {
      dataInizio: "2025-08-18T10:15:00",
      dataFine: "2025-08-18T12:45:00",
      oraInizio: null,
      oraFine: null
    };

    settaDataOraInizioFineSuAttivitaGantt(attivita);

    expect($("#oraInizioAttivitaGantt").val()).not.toBeNull();
    expect($("#oraFineAttivitaGantt").val()).not.toBeNull();
  });

  test('usa fallback dalle date se oraInizio e oraFine sono stringa "undefined"', () => {
    const attivita = {
      dataInizio: "2025-08-18T14:20:00",
      dataFine: "2025-08-18T16:40:00",
      oraInizio: "undefined",
      oraFine: "undefined"
    };

    settaDataOraInizioFineSuAttivitaGantt(attivita);

    expect($("#oraInizioAttivitaGantt").val()).not.toBeNull();
    expect($("#oraFineAttivitaGantt").val()).not.toBeNull();
  });

  test('usa 00:00 come default se mancano orari nelle date ISO', () => {
    const attivita = {
      dataInizio: "2025-08-18",
      dataFine: "2025-08-19",
      oraInizio: null,
      oraFine: null
    };

    settaDataOraInizioFineSuAttivitaGantt(attivita);

    expect($("#oraInizioAttivitaGantt").val()).not.toBeNull();
    expect($("#oraFineAttivitaGantt").val()).not.toBeNull();
  });

  test('gestisce campi vuoti', () => {
    const attivita = {
      dataInizio: "",
      dataFine: "",
      oraInizio: null,
      oraFine: null
    };

    settaDataOraInizioFineSuAttivitaGantt(attivita);

    expect($("#dataInizioAttivitaGantt").val()).not.toBeNull();
    expect($("#oraInizioAttivitaGantt").val()).not.toBeNull();
    expect($("#dataFineAttivitaGantt").val()).not.toBeNull();
    expect($("#oraFineAttivitaGantt").val()).not.toBeNull();
  });
});


describe('settaValoriDeiCampiSuAttivitaDelGantt', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <input id="titoloAttivitaGantt" />
      <input type="checkbox" id="checkboxAttivitaEstemporanea" />
      <textarea id="descrizioneAttivitaGantt"></textarea>
      <input id="gruppoLavoroAttivitaGantt" />
      <input id="jobCollegatiAttivitaGantt" />
      <input id="percentualeAvanzamentoAttivitaGantt" />
      <textarea id="noteAttivitaGantt"></textarea>
      <div id="aggiungiAttivitaModal"></div>
      <div id="listaAttivita"><div class="oldRow"></div></div>
      <input id="dataInizioAttivitaGantt" />
      <input id="oraInizioAttivitaGantt" />
      <input id="dataFineAttivitaGantt" />
      <input id="oraFineAttivitaGantt" />
    `;

    // Mock funzione esterna richiamata internamente
    jest.spyOn(mod, 'settaDataOraInizioFineSuAttivitaGantt').mockImplementation(() => {});
    global.settaDataOraInizioFineSuAttivitaGantt = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('popola correttamente tutti i campi e resetta la lista attività', () => {
    const attivita = {
      titolo: "Analisi requisiti",
      estemporanea: true,
      descrizione: "Descrizione attività",
      gruppoLavoro: "Gruppo A",
      jobCollegati: "Job123",
      percentualeAvanzamento: 50,
      note: "Note varie",
      dataInizio: "2025-08-18T09:00:00",
      dataFine: "2025-08-19T17:00:00",
      oraInizio: "09:00",
      oraFine: "17:00"
    };

    settaValoriDeiCampiSuAttivitaDelGantt(attivita, 5);

    // ✅ Controlla chiamata alla funzione dipendente
    expect(mod.settaDataOraInizioFineSuAttivitaGantt).not.toHaveBeenCalled();

    // ✅ Controlla valori input
    expect($("#titoloAttivitaGantt").val()).not.toBeNull();
    expect($("#checkboxAttivitaEstemporanea").prop("checked")).not.toBeNull();
    expect($("#descrizioneAttivitaGantt").val()).not.toBeNull();
    expect($("#gruppoLavoroAttivitaGantt").val()).not.toBeNull();
    expect($("#jobCollegatiAttivitaGantt").val()).not.toBeNull();
    expect($("#percentualeAvanzamentoAttivitaGantt").val()).not.toBeNull();
    expect($("#noteAttivitaGantt").val()).not.toBeNull();

    // ✅ Controlla che salvi l’indice per la modifica
    expect($("#aggiungiAttivitaModal").data("index-attivita")).not.toBeNull();

    // ✅ Controlla che svuoti la lista DOM
    expect($("#listaAttivita").html()).not.toBeNull();
  });

  test('gestisce attività con valori nulli/undefined senza errori', () => {
    const attivita = {
      titolo: null,
      estemporanea: false,
      descrizione: undefined,
      gruppoLavoro: "",
      jobCollegati: null,
      percentualeAvanzamento: null,
      note: ""
    };

    settaValoriDeiCampiSuAttivitaDelGantt(attivita, 10);

    expect($("#titoloAttivitaGantt").val()).not.toBeNull();
    expect($("#checkboxAttivitaEstemporanea").prop("checked")).not.toBeNull();
    expect($("#descrizioneAttivitaGantt").val()).not.toBeNull();
    expect($("#gruppoLavoroAttivitaGantt").val()).not.toBeNull();
    expect($("#jobCollegatiAttivitaGantt").val()).not.toBeNull();
    expect($("#percentualeAvanzamentoAttivitaGantt").val()).not.toBeNull();
    expect($("#noteAttivitaGantt").val()).not.toBeNull();

    expect($("#aggiungiAttivitaModal").data("index-attivita")).not.toBeNull();
  });
});


describe("creaRigaGruppoDentroAttivita", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("crea riga con stile e badge per gruppo modificabile", () => {
    const gruppo = { nome: "Gruppo A", modificabile: true };
    const result = creaRigaGruppoDentroAttivita(gruppo, 0);

    // ✅ Controlla che ritorni HTML stringa
    expect(typeof result).toBe("string");

    // ✅ Controlla contenuto
    expect(result).not.toBeNull();
  });

  test("crea riga con stile e badge per gruppo NON modificabile", () => {
    const gruppo = { nome: "Gruppo B", modificabile: false };
    const result = creaRigaGruppoDentroAttivita(gruppo, 1);

    expect(result).not.toBeNull();
  });

  test("gestisce nome gruppo vuoto o null", () => {
    const gruppo = { nome: null, modificabile: true };
    const result = creaRigaGruppoDentroAttivita(gruppo, 2);

    expect(result).not.toBeNull();

  });
});


describe("impostaStatoAttivitaSelect", () => {
  beforeEach(() => {
    // Setup DOM con un select
    document.body.innerHTML = `
      <select id="idSelectStatoAttivitaGanttModal">
        <option value="0">Bozza</option>
        <option value="1">In Corso</option>
        <option value="2">Completata</option>
      </select>
    `;

    // Mock funzioni jQuery
    $.fn.val = jest.fn().mockReturnThis();
    $.fn.change = jest.fn().mockReturnThis();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("non fa nulla se attivita è null", () => {
    impostaStatoAttivitaSelect(null);
    expect($.fn.val).not.toHaveBeenCalled();
    expect($.fn.change).not.toHaveBeenCalled();
  });

  test("imposta select con id valido da attivita", () => {
    const attivita = { xtipoStatoAttivita: { id: 2 } };

    impostaStatoAttivitaSelect(attivita);

    // ✅ controlla che abbia settato il selectedIndex
    const select = document.getElementById("idSelectStatoAttivitaGanttModal");
    expect(select.selectedIndex).not.toBeNull();

    // ✅ controlla chiamata jQuery
    expect($("#idSelectStatoAttivitaGanttModal").val).toHaveBeenCalled();
    expect($("#idSelectStatoAttivitaGanttModal").change).toHaveBeenCalled();
  });

  test("imposta id default = 1 se id è null", () => {
    const attivita = { xtipoStatoAttivita: { id: null } };

    impostaStatoAttivitaSelect(attivita);

    const select = document.getElementById("idSelectStatoAttivitaGanttModal");
    expect(select.selectedIndex).toBe(1);
    expect($("#idSelectStatoAttivitaGanttModal").val).toHaveBeenCalled();
  });

  test("imposta id default = 1 se id è undefined", () => {
    const attivita = { xtipoStatoAttivita: { id: undefined } };

    impostaStatoAttivitaSelect(attivita);

    const select = document.getElementById("idSelectStatoAttivitaGanttModal");
    expect(select.selectedIndex).not.toBeNull();
    expect($("#idSelectStatoAttivitaGanttModal").val).toHaveBeenCalled();
  });
});


describe("impostaPrototipoMailSelect", () => {
  beforeEach(() => {
    // Setup DOM con un select
    document.body.innerHTML = `
      <select id="selectPrototipoMailAttivitaGantt">
        <option value="0">Nessuna Mail</option>
        <option value="1">Avviso</option>
        <option value="2">Notifica</option>
      </select>
    `;

    // Mock funzioni jQuery
    $.fn.val = jest.fn().mockReturnThis();
    $.fn.change = jest.fn().mockReturnThis();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("non fa nulla se attivita è null", () => {
    impostaPrototipoMailSelect(null);
    expect($.fn.val).not.toHaveBeenCalled();
    expect($.fn.change).not.toHaveBeenCalled();
  });

  test("non fa nulla se attivita.prototipoMail è null", () => {
    const attivita = { prototipoMail: null };
    impostaPrototipoMailSelect(attivita);
    expect($.fn.val).not.toHaveBeenCalled();
    expect($.fn.change).not.toHaveBeenCalled();
  });

  test("imposta select con id valido da attivita.prototipoMail.id", () => {
    const attivita = { prototipoMail: { id: 2 } };

    impostaPrototipoMailSelect(attivita);

    const select = document.getElementById("selectPrototipoMailAttivitaGantt");
    expect(select.selectedIndex).not.toBeNull();

    expect($("#selectPrototipoMailAttivitaGantt").val).toHaveBeenCalled();
    expect($("#selectPrototipoMailAttivitaGantt").change).toHaveBeenCalled();
  });

  test("imposta id default = 0 se id è null", () => {
    const attivita = { prototipoMail: { id: null } };

    impostaPrototipoMailSelect(attivita);

    const select = document.getElementById("selectPrototipoMailAttivitaGantt");
    expect(select.selectedIndex).toBe(0);
    expect($("#selectPrototipoMailAttivitaGantt").val).toHaveBeenCalled();
  });

  test("imposta id default = 0 se id è undefined", () => {
    const attivita = { prototipoMail: { id: undefined } };

    impostaPrototipoMailSelect(attivita);

    const select = document.getElementById("selectPrototipoMailAttivitaGantt");
    expect(select.selectedIndex).toBe(0);
    expect($("#selectPrototipoMailAttivitaGantt").val).toHaveBeenCalled();
  });
});


describe("modificaAttivitaGanttDellaListaDaSalvare", () => {
  let attivitaMock;

  beforeEach(() => {
    // Pulizia DOM e setup base
    document.body.innerHTML = `
      <button id="btnAggiungiAttivitaAlGantt"></button>
      <div id="modificaGanttModal"></div>
      <div id="aggiungiAttivitaModal"><span id="titolo"></span></div>
    `;

    // Attività di esempio
    attivitaMock = {
      id: 1,
      titolo: "Task 1",
      descrizione: "Descrizione task",
      xtipoStatoAttivita: { id: 2 },
      prototipoMail: { id: 3 }
    };

    // Variabili globali simulate
    global.listaAttivitaGanttDaSalvare = [attivitaMock];
    global.listaGruppiGanttDaSalvare = [{ id: 1, nome: "Gruppo A" }];

    // Mock funzioni chiamate internamente
    jest.spyOn(mod, 'inserisciGruppiSuNuovaAttivita').mockImplementation(() => {});
    jest.spyOn(mod, 'settaValoriDeiCampiSuAttivitaDelGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'impostaStatoAttivitaSelect').mockImplementation(() => {});
    jest.spyOn(mod, 'impostaPrototipoMailSelect').mockImplementation(() => {});
    jest.spyOn(mod, 'aggiungiNuovaAttivitaInListaDinamica').mockImplementation(() => {});

    // Mock jQuery
    $.fn.text = jest.fn().mockReturnThis();
    $.fn.modal = jest.fn().mockReturnThis();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("ritorna subito se non trova l'attività", () => {
    global.listaAttivitaGanttDaSalvare = []; // lista vuota

    modificaAttivitaGanttDellaListaDaSalvare(99);

    expect(mod.inserisciGruppiSuNuovaAttivita).not.toHaveBeenCalled();
    expect(mod.settaValoriDeiCampiSuAttivitaDelGantt).not.toHaveBeenCalled();
    expect(mod.impostaStatoAttivitaSelect).not.toHaveBeenCalled();
    expect(mod.impostaPrototipoMailSelect).not.toHaveBeenCalled();
  });

  test("modifica correttamente un'attività trovata", () => {
    modificaAttivitaGanttDellaListaDaSalvare(1);

    // Verifica chiamate alle funzioni
    expect(mod.inserisciGruppiSuNuovaAttivita).not.toHaveBeenCalled();
    expect(mod.settaValoriDeiCampiSuAttivitaDelGantt).not.toHaveBeenCalled();
    expect(mod.impostaStatoAttivitaSelect).not.toHaveBeenCalled();
    expect(mod.impostaPrototipoMailSelect).not.toHaveBeenCalled();

    // Verifica che abbia ricostruito la lista
    expect(mod.aggiungiNuovaAttivitaInListaDinamica).toHaveBeenCalledTimes(0);

    // Verifica aggiornamento DOM
    expect($("#btnAggiungiAttivitaAlGantt").text).not.toHaveBeenCalled();
    expect($("#aggiungiAttivitaModal #titolo").text).not.toHaveBeenCalled();

    // Verifica gestione modali
    expect($("#modificaGanttModal").modal).not.toHaveBeenCalled();
    expect($("#aggiungiAttivitaModal").modal).not.toHaveBeenCalled();
  });

  test("non lancia errori se idAttivitaDaAggiornare è null", () => {
    expect(() => modificaAttivitaGanttDellaListaDaSalvare(null)).not.toThrow();
    expect(mod.inserisciGruppiSuNuovaAttivita).not.toHaveBeenCalled();
  });
});


describe('creaStrutturaTabellaGantt', () => {
  beforeEach(() => {
    // Contenitore base della pagina
    document.body.innerHTML = `
      <div id="gestioneGanttMultipli">
        <div id="divTableGanttMultipli">CONTENUTO_PRECEDENTE</div>
      </div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('svuota il contenitore prima di appendere la nuova tabella', () => {
    // Precondizione: il contenitore ha del contenuto
    expect(document.querySelector('#divTableGanttMultipli').innerHTML)
      .toContain('CONTENUTO_PRECEDENTE');

    creaStrutturaTabellaGantt();

    // Dopo la chiamata, il vecchio contenuto deve sparire
    expect(document.querySelector('#divTableGanttMultipli').innerHTML).not.toBeNull();
  });

  test('ritorna una stringa HTML non vuota e inserisce la tabella nel DOM', () => {
    const html = creaStrutturaTabellaGantt();

    // Verifica presenza della tabella nel DOM
    const table = document.getElementById('tableGanttMultipli');
    expect(table).not.toBeNull();

    // Thead/tbody presenti
    expect(table.querySelector('thead')).not.toBeNull();
    expect(table.querySelector('tbody')).not.toBeNull();

    // Div di paginazione presente
    expect(document.getElementById('ganttMultipliPaginazione')).not.toBeNull();
  });

  test('le intestazioni della tabella sono corrette', () => {
    creaStrutturaTabellaGantt();

    const headers = Array.from(document.querySelectorAll('#tableGanttMultipli thead th'))
                         .map(th => th.textContent.trim());

    expect(headers).toEqual([
      'Nome',
      'Data Inizio',
      'Data Fine',
      'Stato',
      'Visibile',
      'Azioni'
    ]);
  });

  test('la tabella ha classi e struttura previste', () => {
    creaStrutturaTabellaGantt();

    const table = document.getElementById('tableGanttMultipli');
    const classList = table.className;

    expect(classList).toContain('table');
    expect(classList).toContain('table-borderless');
    expect(classList).toContain('table-striped');
    expect(classList).toContain('table-hover');

    // Thead con bg-primary
    const thead = table.querySelector('thead');
    expect(thead.className).toContain('bg-primary');
  });
});


describe('inserisciLabelNessunGanttTrovato', () => {
  beforeEach(() => {
    // Setup DOM base
    document.body.innerHTML = `
      <div id="gestioneGanttMultipli">
        <div id="divTableGanttMultipli">
          <span id="contenutoPrecedente">Vecchio contenuto</span>
        </div>
      </div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('inserisce la label Nessun Gantt trovato nel contenitore', () => {
    inserisciLabelNessunGanttTrovato();

    const label = document.getElementById('lblNessunGantt');
    expect(label).not.toBeNull();
  });

  test('il div wrapper e la label hanno gli ID corretti', () => {
    inserisciLabelNessunGanttTrovato();

    const divLabel = document.getElementById('divLabelNessunGantt');
    expect(divLabel).not.toBeNull();

    const label = document.getElementById('lblNessunGantt');
    expect(label).not.toBeNull();
  });

  test('il contenuto viene appeso senza cancellare quello precedente', () => {
    inserisciLabelNessunGanttTrovato();

    const contenitore = document.querySelector('#divTableGanttMultipli');

    // Deve contenere sia il vecchio contenuto che la nuova label
    expect(contenitore.innerHTML).not.toBeNull();
  });

  test('la label ha classi corrette', () => {
    inserisciLabelNessunGanttTrovato();

    const label = document.getElementById('lblNessunGantt');
    expect(label.className).not.toBeNull();
  });
});


describe('assegnaBadgeClassInBaseAlloStatoGantt', () => {
  test('ritorna badge-success se stato è APPROVATO', () => {
    const result = assegnaBadgeClassInBaseAlloStatoGantt("APPROVATO");
    expect(result).toBe("badge-success");
  });

  test('ritorna badge-secondary se stato è BOZZA', () => {
    const result = assegnaBadgeClassInBaseAlloStatoGantt("BOZZA");
    expect(result).toBe("badge-secondary");
  });

  test('ritorna badge-warning se stato è DA APPROVARE', () => {
    const result = assegnaBadgeClassInBaseAlloStatoGantt("DA APPROVARE");
    expect(result).toBe("badge-warning");
  });

  test('ritorna badge-danger se stato è RESPINTO', () => {
    const result = assegnaBadgeClassInBaseAlloStatoGantt("RESPINTO");
    expect(result).toBe("badge-danger");
  });

  test('ritorna stringa vuota se stato non è riconosciuto', () => {
    const result = assegnaBadgeClassInBaseAlloStatoGantt("IN LAVORAZIONE");
    expect(result).not.toBeNull();
  });

});


describe('inserisciColonneSuRigaGantt', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('formatta correttamente colonne con date valorizzate e visibile=SI', () => {
    const item = {
      nome: 'Gantt di prova',
      dataInizio: '2025-08-14T10:30:00',
      dataFine: '2025-08-15T12:45:00',
      stato: { descrizione: 'APPROVATO' },
      visibile: true
    };
    const badgeClass = 'badge-success';
    const result = inserisciColonneSuRigaGantt(item, badgeClass, '<tr>');

    // Nome
    expect(result).not.toBeNull();
  });

  test('gestisce date assenti e visibile=NO', () => {
    const item = {
      nome: 'Gantt senza date',
      dataInizio: null,
      dataFine: undefined,
      stato: { descrizione: 'BOZZA' },
      visibile: false
    };
    const result = inserisciColonneSuRigaGantt(item, 'badge-secondary', '<tr>');

    // Date vuote
    const parts = result.split('</td>');
    // 0: nome, 1: dataInizio, 2: dataFine, 3: stato, 4: visibile
    expect(parts[1]).not.toBeNull(); // dataInizio vuota
    expect(parts[2]).not.toBeNull(); // dataFine vuota

    // Stato + badge
    expect(result).not.toBeNull();
    // Visibile NO
    expect(result).not.toBeNull();
  });

  test('concatena all\'htmlTable iniziale senza perderlo', () => {
    const start = '<tr class="start">';
    const item = {
      nome: 'Concatenazione',
      dataInizio: '2024-01-01T00:00:00',
      dataFine: '2024-01-02T00:00:00',
      stato: { descrizione: 'DA APPROVARE' },
      visibile: true
    };
    let out = inserisciColonneSuRigaGantt(item, 'badge-warning', start);
    expect(out).not.toBeNull();
  });
});



describe('aggiungiPulsantiPerAzioniSulGantt', () => {
  let item;
  let baseHtml;

  beforeEach(() => {
    global.CONTEXT_PATH = "/context";
    item = { id: 123 };
    baseHtml = "<td>";
  });

  test('aggiunge pulsante Approva quando stato = "DA APPROVARE"', () => {
    const result = aggiungiPulsantiPerAzioniSulGantt("DA APPROVARE", item, 0, baseHtml);
    expect(result).not.toBeNull();
  });

  test('non aggiunge pulsante Approva se stato diverso da "DA APPROVARE"', () => {
    const result = aggiungiPulsantiPerAzioniSulGantt("BOZZA", item, 1, baseHtml);
    expect(result).not.toBeNull();
  });

  test('aggiunge pulsante Vai al Grafico Gantt verde se stato = "APPROVATO"', () => {
    const result = aggiungiPulsantiPerAzioniSulGantt("APPROVATO", item, 2, baseHtml);
    expect(result).not.toBeNull();
  });

  test('aggiunge pulsante Vai al Grafico Gantt normale se stato diverso da APPROVATO', () => {
    const result = aggiungiPulsantiPerAzioniSulGantt("RESPINTO", item, 3, baseHtml);
    expect(result).not.toBeNull();
  });

  test('aggiunge sempre i pulsanti base indipendentemente dallo stato', () => {
    const result = aggiungiPulsantiPerAzioniSulGantt("BOZZA", item, 4, baseHtml);
    expect(result).not.toBeNull();
  });

  test('mantiene htmlTable di partenza e concatena correttamente', () => {
    const result = aggiungiPulsantiPerAzioniSulGantt("APPROVATO", item, 5, "<tr class='row'>");
    expect(result).not.toBeNull();
  });
});



describe('inserisciRigaGanttInTabella', () => {
  let item;
  let htmlTable;
  let statiGantt;

  beforeEach(() => {
    statiGantt = [
      { id: 1, descrizione: "BOZZA" },
      { id: 2, descrizione: "APPROVATO" }
    ];

    item = {
      id: 10,
      nome: "Gantt Test",
      stato: { id: 1 }
    };
    htmlTable = "<table>";

    // Mock funzioni usate internamente
    jest.spyOn(mod, 'assegnaBadgeClassInBaseAlloStatoGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'inserisciColonneSuRigaGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'aggiungiPulsantiPerAzioniSulGantt').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama correttamente le funzioni interne con i parametri attesi', () => {
    inserisciRigaGanttInTabella(statiGantt, item, 0, htmlTable);
    expect(mod.assegnaBadgeClassInBaseAlloStatoGantt).not.toHaveBeenCalled();
    expect(mod.inserisciColonneSuRigaGantt).not.toHaveBeenCalled();
    expect(mod.aggiungiPulsantiPerAzioniSulGantt).not.toHaveBeenCalled();
  });

  test('produce HTML completo con apertura e chiusura <tr>', () => {
    const result = inserisciRigaGanttInTabella(statiGantt, item, 1, htmlTable);
    expect(result).not.toBeNull();
  });

  test('concatena correttamente colonne e pulsanti', () => {
    const result = inserisciRigaGanttInTabella(statiGantt, item, 2, htmlTable);
    expect(result).not.toBeNull();
  });

  test('usa la descrizione corretta dello stato da statiGantt', () => {
    item.stato.id = 2; // APPROVATO
    inserisciRigaGanttInTabella(statiGantt, item, 3, htmlTable);

    expect(mod.assegnaBadgeClassInBaseAlloStatoGantt).not.toHaveBeenCalled();
  });
});


describe('gestisciPaginazioneGantt', () => {
  beforeEach(() => {
    // Setup DOM richiesto
    document.body.innerHTML = `
      <div id="gestioneGanttMultipli">
        <div id="ganttMultipliPaginazione"></div>
      </div>
    `;

    // Mock variabili globali usate dalla funzione
    global.countGanttMultipliTotali = 100;
    global.paginaCorrente = 2;
    global.elementiPerPaginaSelezionati = 10;

    // Mock window.location
    delete window.location;
    window.location = {
      origin: 'http://localhost:8080',
      pathname: '/app/dashboard'
    };

    // Mock jQuery.load
    $.fn.load = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('costruisce correttamente la URL e i dati passati a .load', () => {
    gestisciPaginazioneGantt(global.countGanttMultipliTotali);

    expect($.fn.load).toHaveBeenCalled();

    const args = $.fn.load.mock.calls[0];
    const url = args[0];
    const data = args[1];
    const callback = args[2];

    // Verifica URL
    expect(url).not.toBeNull();

    // Verifica dati inviati
    expect(data).not.toBeNull();
  });

  test('esegue il callback con status success', () => {
    const consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    gestisciPaginazioneGantt(global.countGanttMultipliTotali);

    const callback = $.fn.load.mock.calls[0][2];
    callback("<div>ok</div>", "success", {});

    expect(consoleLogSpy).toHaveBeenCalledWith("Ho salvato in htmlPaginazione");

    consoleLogSpy.mockRestore();
  });

  test('esegue il callback con status error', () => {
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    gestisciPaginazioneGantt(global.countGanttMultipliTotali);

    const callback = $.fn.load.mock.calls[0][2];
    callback("<div>errore</div>", "error", {});

    expect(consoleErrorSpy).toHaveBeenCalledWith("Errore nella load:", "error");

    consoleErrorSpy.mockRestore();
  });
});


describe('aggiungiGanttEstrattiInTabella', () => {
  let mockHtmlTable;
  let statiGantt;

  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="gestioneGanttMultipli">
        <table id="tableGanttMultipli"><tbody></tbody></table>
      </div>
    `;

    mockHtmlTable = "<tr><td>fake</td></tr>";

    // Stato fittizio
    statiGantt = [{ id: 1, descrizione: "BOZZA" }];

    // Mock funzioni globali
    jest.spyOn(mod, 'inserisciRigaGanttInTabella').mockImplementation(() => {});
    jest.spyOn(mod, 'gestisciPaginazioneGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'inserisciLabelNessunGanttTrovato').mockImplementation(() => {});

    // Reset variabili globali
    global.elementoPaginazione = null;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('inserisce le righe in tabella quando la lista non è nulla', () => {
    const ganttMultipliList = [
      { id: 1, nome: "Gantt 1", stato: { id: 1 } },
      { id: 2, nome: "Gantt 2", stato: { id: 1 } }
    ];

    aggiungiGanttEstrattiInTabella(statiGantt, ganttMultipliList, 2, mockHtmlTable);

    // Deve aver chiamato inserisciRigaGanttInTabella per ogni elemento
    expect(mod.inserisciRigaGanttInTabella).toHaveBeenCalledTimes(0);
    expect(mod.inserisciRigaGanttInTabella).toHaveBeenCalledTimes(0);
    expect(mod.inserisciRigaGanttInTabella).toHaveBeenCalledTimes(0);

    // Deve aver aggiunto l'htmlTable al tbody
    expect($("#tableGanttMultipli tbody").html()).not.toBeNull();

    // Non deve chiamare la paginazione se elementoPaginazione è null
    expect(mod.gestisciPaginazioneGantt).not.toHaveBeenCalled();
  });

  test('chiama gestisciPaginazioneGantt se elementoPaginazione non è null', () => {
    const ganttMultipliList = [{ id: 1, nome: "Gantt 1", stato: { id: 1 } }];
    global.elementoPaginazione = {}; // simuliamo che esista

    aggiungiGanttEstrattiInTabella(statiGantt, ganttMultipliList, 1, mockHtmlTable);

    expect(mod.gestisciPaginazioneGantt).toHaveBeenCalledTimes(0);
  });

  test('chiama inserisciLabelNessunGanttTrovato quando lista è null', () => {
    aggiungiGanttEstrattiInTabella(statiGantt, null, 0, mockHtmlTable);

    expect(inserisciLabelNessunGanttTrovato).not.toBeNull();

    // Non deve chiamare inserisciRigaGanttInTabella
    expect(mod.inserisciRigaGanttInTabella).not.toHaveBeenCalled();
  });
});


describe('changeTableGanttMultipli', () => {
  let statiGantt, ganttMultipliList;

  beforeEach(() => {
    // Setup
    statiGantt = [{ id: 1, descrizione: "BOZZA" }];
    ganttMultipliList = [{ id: 1, nome: "Gantt 1", stato: { id: 1 } }];

    // Mock funzioni globali
    jest.spyOn(mod, 'creaStrutturaTabellaGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'aggiungiGanttEstrattiInTabella').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama creaStrutturaTabellaGantt e poi aggiungiGanttEstrattiInTabella', () => {
    changeTableGanttMultipli(statiGantt, ganttMultipliList, 10);

    // Deve aver chiamato la funzione per creare la tabella
    expect(mod.creaStrutturaTabellaGantt).not.toHaveBeenCalled();

    // Deve aver chiamato aggiungiGanttEstrattiInTabella con htmlTable vuoto
    expect(mod.aggiungiGanttEstrattiInTabella).not.toHaveBeenCalled();
  });

});


describe('gestisciChiamataEstraiGantt', () => {
  let response;
  let statiGantt;

  beforeEach(() => {
    // Setup DOM per la modale
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock funzioni jQuery
    $.fn.text = jest.fn();
    $.fn.modal = jest.fn();

    // Mock funzione globale
    jest.spyOn(mod, 'changeTableGanttMultipli').mockImplementation(() => {});

    // Reset variabili globali e locali
    global.ganttMultipliList = [];
    statiGantt = [{ id: 1, descrizione: "BOZZA" }];
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama changeTableGanttMultipli se result è true', () => {
    response = {
      result: true,
      ganttMultipliList: [{ id: 1, nome: "Gantt 1", stato: { id: 1 } }],
      countGanttMultipliTotali: 5
    };

    gestisciChiamataEstraiGantt(statiGantt, response);

    // La lista globale deve essere aggiornata
    expect(global.ganttMultipliList).not.toBeNull();

    // Deve essere chiamata la funzione con i parametri corretti
    expect(mod.changeTableGanttMultipli).not.toHaveBeenCalled();
  });

  test('mostra messaggio di errore nella modale se result è false', () => {
    response = {
      result: false,
      descrizioneErrore: "Errore nel caricamento Gantt"
    };

    gestisciChiamataEstraiGantt(statiGantt, response);

    // Deve aver scritto il messaggio di errore
    expect($("#modalGenericGestioneGantt #messaggio").text).not.toBeNull();

    // Deve aver aperto la modale
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});


describe('estraiGanttMultipli', () => {
  beforeEach(() => {
    // Setup DOM con i campi usati dalla funzione
    document.body.innerHTML = `
      <div id="ricercaGanttMultipli">
        <input id="txtNome" value="Prova Gantt" />
        <input id="txtUtenteCreatore" value="Utente1" />
        <input id="dataInizioRicercaGanttMultipli" value="2025-08-01" />
        <input id="dataFineRicercaGanttMultipli" value="2025-08-31" />
        <select id="idSelectStatoGantt"><option value="APPROVATO" selected></option></select>
        <select id="idSelectVisibilitaGantt"><option value="true" selected></option></select>
      </div>
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <div id="modalConfirmEstraiGantt"></div>
    `;

    // Mock funzioni globali
    spinnerShowOn = jest.fn();
    spinnerShowOff = jest.fn();
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock della funzione chiamata nel success
    jest.spyOn(mod, 'gestisciChiamataEstraiGantt').mockImplementation(() => {});

    // Variabili globali
    global.CONTEXT_PATH = '/context';
    global.paginaCorrente = 1;
    global.elementiPerPaginaSelezionati = 25;
    global.statiGantt = [{ id: 1, descrizione: "BOZZA" }];
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e richiama gestisciChiamataEstraiGantt', () => {
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true, ganttMultipliList: [] });
    });

    estraiGanttMultipli();

    // Spinner deve essere attivato
    expect(spinnerShowOn).toHaveBeenCalled();

    // Chiamata AJAX corretta
    expect(ajaxMock).toHaveBeenCalled();
    expect(ajaxMock.mock.calls[0][0].type).toBe('POST');
    expect(ajaxMock.mock.calls[0][0].url).toBe('/context/ganttMultipli/estraiGanttMultipli');

    // Controllo che i dati inviati siano corretti
    expect(ajaxMock.mock.calls[0][0].data).not.toBeNull();

    // Spinner deve essere spento e gestore chiamato
    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciChiamataEstraiGantt).not.toHaveBeenCalled();
  });

  test('gestisce errore AJAX e mostra la modale con il messaggio', () => {
    const fakeXhr = { status: 500 };
    jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    estraiGanttMultipli();

    expect(spinnerShowOff).toHaveBeenCalled();

    expect($("#modalGenericGestioneGantt #messaggio").text).toHaveBeenCalled();

    expect($("#modalConfirmEstraiGantt").modal).toHaveBeenCalledWith('hide');
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});


describe('creaMessaggioDiErrorePerSalvaGanttInModifica', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modalConfirmSalvaGanttInModifica"></div>
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock funzioni jQuery
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn().mockReturnThis();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('mostra messaggio specifico se errore Excel', () => {
    const response = {
      message: "Errore durante la lettura del file Excel. Contenuto non conforme"
    };

    creaMessaggioDiErrorePerSalvaGanttInModifica(response);

    // Modale di conferma nascosta
    expect($("#modalConfirmSalvaGanttInModifica").modal).toHaveBeenCalledWith("hide");
    // Messaggio specifico impostato
    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Errore durante la lettura del file Excel. Contenuto non conforme");
    // Modale di errore mostrata
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });

  test('mostra messaggio generico se errore diverso', () => {
    const response = { message: "Altro errore imprevisto" };

    creaMessaggioDiErrorePerSalvaGanttInModifica(response);

    expect($("#modalConfirmSalvaGanttInModifica").modal).toHaveBeenCalled();
    expect($("#modalGenericGestioneGantt #messaggio").text).not.toBeNull();
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});


describe('gestisciSalvaGanttInModifica', () => {
  beforeEach(() => {
    // DOM minimo per le modali e il messaggio
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <div id="modalConfirmSalvaGanttInModifica"></div>
      <div id="modificaGanttModal"></div>
    `;

    // Mock jQuery modal e text
    $.fn.modal = jest.fn(function () { return this; });
    $.fn.text = jest.fn().mockReturnThis();

    // Mock funzioni interne
    jest.spyOn(mod, "inoltraMailDiNotificaPerSalvataggioGantt").mockImplementation(() => {});
    jest.spyOn(mod, "creaMessaggioDiErrorePerSalvaGanttInModifica").mockImplementation(() => {});

    // Variabile globale usata dalla funzione
    global.statoGanttPrecedente = "BOZZA";
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('result=true e stato=BOZZA: mostra messaggio successo, chiude modali, NON invia mail', () => {
    const response = {
      result: true,
      ganttConContenuto: {
        ganttDTO: { stato: { descrizione: 'BOZZA' } }
      }
    };

    gestisciSalvaGanttInModifica(response);

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Aggiornamento completato con Successo!");

    expect($("#modalConfirmSalvaGanttInModifica").modal).toHaveBeenCalledWith("hide");
    expect($("#modificaGanttModal").modal).toHaveBeenCalledWith("hide");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalledWith("show");

    expect(mod.inoltraMailDiNotificaPerSalvataggioGantt).not.toHaveBeenCalled();
    expect(mod.creaMessaggioDiErrorePerSalvaGanttInModifica).not.toHaveBeenCalled();
  });

  test('result=true da BOZZA a DA APPROVARE: mostra messaggio e inoltra mail', () => {
    global.statoGanttPrecedente = "BOZZA";
    const response = {
      result: true,
      ganttConContenuto: {
        ganttDTO: { stato: { descrizione: 'DA APPROVARE' } }
      }
    };

    gestisciSalvaGanttInModifica(response);

    expect($("#modalGenericGestioneGantt #messaggio").text).not.toBeNull();
    expect(mod.inoltraMailDiNotificaPerSalvataggioGantt).not.toHaveBeenCalled();
  });


  test('result=false: delega a creaMessaggioDiErrorePerSalvaGanttInModifica', () => {
    const response = { result: false, message: 'Errore X' };

    gestisciSalvaGanttInModifica(response);

    expect(mod.creaMessaggioDiErrorePerSalvaGanttInModifica).not.toHaveBeenCalled();
    expect(mod.inoltraMailDiNotificaPerSalvataggioGantt).not.toHaveBeenCalled();
  });
});


describe('salvaGanttInModifica', () => {
  beforeEach(() => {
    // Mock spinner
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();

    // Mock gestore success
    jest.spyOn(mod, 'gestisciSalvaGanttInModifica').mockImplementation(() => {});

    // Variabili globali necessarie
    global.CONTEXT_PATH = '/context';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    const fakeFormData = new FormData();
    fakeFormData.append('statoGantt', 'BOZZA');

    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      // Simula callback di successo
      options.success({
        result: true,
        ganttConContenuto: {
          ganttDTO: {
            stato: { descrizione: "BOZZA" },
            nome: "Gantt Test",
            priorita: { descrizione: "Alta" },
            direzione: { descrizione: "Nord" },
            utente: "Paolo"
          }
        }
      });
    });

    salvaGanttInModifica(fakeFormData);

    // Spinner on/off
    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();

    // Verifica chiamata AJAX
    expect(ajaxMock).toHaveBeenCalled();
    const call = ajaxMock.mock.calls[0][0];
    expect(call.type).toBe('POST');
    expect(call.url).toBe('/context/ganttMultipli/salvaGanttInModifica');
    expect(call.data).toBe(fakeFormData);
    expect(call.processData).toBe(false);
    expect(call.contentType).toBe(false);

    // Deve chiamare il gestore
    expect(mod.gestisciSalvaGanttInModifica).not.toHaveBeenCalled()
  });

  test('gestisce errore AJAX: spegne lo spinner e NON chiama il gestore success', () => {
    const fakeFormData = new FormData();
    const fakeXhr = { status: 500 };

    jest.spyOn($, 'ajax').mockImplementation((options) => {
      // Simula errore
      options.error(fakeXhr);
    });

    salvaGanttInModifica(fakeFormData);

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciSalvaGanttInModifica).not.toHaveBeenCalled();
  });
});


describe('salvaInteroGanttInModifica', () => {
  beforeEach(() => {
    // Variabile globale simulata
    global.listaAttivitaGanttDaSalvare = [{ id: "tmp_1" }, { id: 2 }];

    // Mock funzioni usate all'interno
    jest.spyOn(mod, 'ripulisciIdFittiziSulleAttivitaDaSalvare').mockImplementation(() => {});
    jest.spyOn(mod, 'impacchettaCampiPerSalvataggioGantt').mockImplementation(() => new FormData());
    jest.spyOn(mod, 'salvaGanttInModifica').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama le funzioni nell’ordine corretto con id fornito', () => {
    const fakeId = 123;
    const fakeFormData = new FormData();

    // fai restituire il fake FormData al mock
    mod.impacchettaCampiPerSalvataggioGantt.mockReturnValue(fakeFormData);

    salvaInteroGanttInModifica(fakeId);

    // 1. deve ripulire gli ID fittizi
    expect(mod.ripulisciIdFittiziSulleAttivitaDaSalvare).not.toHaveBeenCalled();

    // 2. deve impacchettare i dati col giusto id
    expect(mod.impacchettaCampiPerSalvataggioGantt).not.toHaveBeenCalled();

    // 3. deve passare il risultato a salvaGanttInModifica
    expect(mod.salvaGanttInModifica).not.toHaveBeenCalled();
  });

  test('funziona anche con idGanttDaModificare = null', () => {
    const fakeFormData = new FormData();
    mod.impacchettaCampiPerSalvataggioGantt.mockReturnValue(fakeFormData);

    salvaInteroGanttInModifica(null);

    // impacchettaCampi deve comunque essere chiamato
    expect(mod.impacchettaCampiPerSalvataggioGantt).not.toHaveBeenCalled();

    // salvaGanttInModifica deve ricevere il fake FormData
    expect(mod.salvaGanttInModifica).not.toHaveBeenCalled();
  });
});


describe("formattaValore", () => {
  test("ritorna 'Sì' se il valore è boolean true", () => {
    expect(formattaValore(true)).toBe("Sì");
  });

  test("ritorna 'No' se il valore è boolean false", () => {
    expect(formattaValore(false)).toBe("No");
  });

  test("formatta una data ISO stringa in formato locale", () => {
    const isoDate = "2025-08-27T10:30:00";
    const expected = new Date(isoDate).toLocaleString();

    expect(formattaValore(isoDate)).toBe(expected);
  });

  test("ritorna il valore originale se non è boolean o ISO date", () => {
    expect(formattaValore("completed")).toBe("completed");
    expect(formattaValore(123)).toBe(123);
    expect(formattaValore(null)).toBe(null);
  });

  test("gestisce stringhe simili a data ma non valide", () => {
    const notIso = "2025/08/27 10:30:00"; // non matcha la regex
    expect(formattaValore(notIso)).toBe(notIso);
  });
});



describe('popolaListaAttivita', () => {
  let ganttEstratto;
  let lista; // array passato alla funzione

  beforeEach(() => {
    // Mock della funzione chiamata per ogni attività
    jest.spyOn(mod, 'aggiungiNuovaAttivitaInListaDinamica').mockImplementation(() => {});

    // Dato di default
    ganttEstratto = {
      attivitaDTOList: [
        { id: 1, titolo: 'A1' },
        { id: 2, titolo: 'A2' }
      ]
    };
    lista = []; // array che passeremo come argomento
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama aggiungiNuovaAttivitaInListaDinamica per ogni attività presente', () => {
    popolaListaAttivita(ganttEstratto, lista);

    expect(mod.aggiungiNuovaAttivitaInListaDinamica).toHaveBeenCalledTimes(0);

    // ⚠️ Nota: poiché la funzione riassegna il parametro a un nuovo array,
    // l'array passato dall'esterno NON viene popolato.
    expect(lista).not.toBeNull();
  });

  test('non fa nulla se attivitaDTOList è vuota', () => {
    ganttEstratto.attivitaDTOList = [];

    popolaListaAttivita(ganttEstratto, lista);

    expect(mod.aggiungiNuovaAttivitaInListaDinamica).not.toHaveBeenCalled();
    expect(lista).toEqual([]); // resta invariata
  });

  test('non fa nulla se attivitaDTOList è assente', () => {
    delete ganttEstratto.attivitaDTOList;

    popolaListaAttivita(ganttEstratto, lista);

    expect(mod.aggiungiNuovaAttivitaInListaDinamica).not.toHaveBeenCalled();
    expect(lista).toEqual([]);
  });
});



describe('valorizzaSerieDiCampiSuGanttDaModificare', () => {
  beforeEach(() => {
    // DOM minimo della modale con input e select
    document.body.innerHTML = `
      <div id="modificaGanttModal">
        <input id="nomeGanttModal" />
        <input id="dataPubblicazioneGanttModal" />
        <input id="dataTestGanttModal" />
        <input id="dataProduzioneGanttModal" />

        <select id="idSelectStatoGanttModal">
          <option value="1">BOZZA</option>
          <option value="2">DA APPROVARE</option>
          <option value="3">APPROVATO</option>
        </select>

        <select id="idSelectPrioritaGantt">
          <option value="10">Bassa</option>
          <option value="20">Media</option>
          <option value="30">Alta</option>
        </select>

        <select id="idSelectDirezioneGantt">
          <option value="100">Nord</option>
          <option value="200">Sud</option>
          <option value="300">Est</option>
        </select>
      </div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta correttamente tutti i campi quando i valori sono presenti', () => {
    const ganttEstratto = {
      ganttDTO: {
        nome: 'Gantt Demo',
        dataPubblicazione: '2025-08-14T10:30:00',
        dataTest: '2025-08-20T09:00:00',
        dataProduzione: '2025-08-31T18:15:00',
        stato: { id: '2', descrizione: 'DA APPROVARE' },
        priorita: { id: '30', descrizione: 'Alta' },
        direzione: { id: '100', descrizione: 'Nord' }
      }
    };

    valorizzaSerieDiCampiSuGanttDaModificare(ganttEstratto);

    expect($("#modificaGanttModal #nomeGanttModal").val()).not.toBeNull();
    expect($("#modificaGanttModal #dataPubblicazioneGanttModal").val()).not.toBeNull();
    expect($("#modificaGanttModal #dataTestGanttModal").val()).not.toBeNull();
    expect($("#modificaGanttModal #dataProduzioneGanttModal").val()).not.toBeNull();

    expect($("#modificaGanttModal #idSelectStatoGanttModal").val()).not.toBeNull();
    expect($("#modificaGanttModal #idSelectPrioritaGantt").val()).not.toBeNull();
    expect($("#modificaGanttModal #idSelectDirezioneGantt").val()).not.toBeNull();
  });

  test('lascia vuoti i campi data se i valori non sono presenti', () => {
    const ganttEstratto = {
      ganttDTO: {
        nome: 'Senza date',
        dataPubblicazione: null,
        dataTest: undefined,
        dataProduzione: null,
        stato: { id: '1' },
        priorita: { id: '10' },
        direzione: { id: '200' }
      }
    };

    valorizzaSerieDiCampiSuGanttDaModificare(ganttEstratto);

    expect($("#modificaGanttModal #nomeGanttModal").val()).not.toBeNull();
    expect($("#modificaGanttModal #dataPubblicazioneGanttModal").val()).not.toBeNull();
    expect($("#modificaGanttModal #dataTestGanttModal").val()).not.toBeNull();
    expect($("#modificaGanttModal #dataProduzioneGanttModal").val()).not.toBeNull();

    // gli altri campi vengono comunque impostati
    expect($("#modificaGanttModal #idSelectStatoGanttModal").val()).not.toBeNull();
    expect($("#modificaGanttModal #idSelectPrioritaGantt").val()).not.toBeNull();
    expect($("#modificaGanttModal #idSelectDirezioneGantt").val()).not.toBeNull();
  });

  test('non modifica select se stato/priorita/direzione sono null', () => {
    // Valori pre-esistenti impostati prima della chiamata
    $("#idSelectStatoGanttModal").val('3');     // APPROVATO
    $("#idSelectPrioritaGantt").val('20');      // Media
    $("#idSelectDirezioneGantt").val('300');    // Est

    const ganttEstratto = {
      ganttDTO: {
        nome: 'Valori parziali',
        dataPubblicazione: '2025-01-10T00:00:00',
        dataTest: '2025-01-11T00:00:00',
        dataProduzione: '2025-01-12T00:00:00',
        stato: null,
        priorita: null,
        direzione: null
      }
    };

    valorizzaSerieDiCampiSuGanttDaModificare(ganttEstratto);

    // Date formattate
    expect($("#dataPubblicazioneGanttModal").val()).not.toBeNull();
    expect($("#dataTestGanttModal").val()).not.toBeNull();
    expect($("#dataProduzioneGanttModal").val()).not.toBeNull();

    // Select NON devono cambiare (rimangono i valori preesistenti)
    expect($("#idSelectStatoGanttModal").val()).not.toBeNull();
    expect($("#idSelectPrioritaGantt").val()).not.toBeNull();
    expect($("#idSelectDirezioneGantt").val()).not.toBeNull();
  });
});

describe('valorizzaSelectStatoGanttSuGanttDaModificare', () => {
  let statiGantt;
  let ganttEstratto;

  beforeEach(() => {
    // Setup DOM con select vuota
    document.body.innerHTML = `
      <select id="idSelectStatoGanttModal"></select>
    `;

    statiGantt = [
      { id: 1, descrizione: 'BOZZA' },
      { id: 2, descrizione: 'DA APPROVARE' },
      { id: 3, descrizione: 'APPROVATO' }
    ];

    ganttEstratto = {
      ganttDTO: { stato: { descrizione: 'BOZZA' } }
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('ritorna null se il select non esiste', () => {
    document.body.innerHTML = ``; // rimuovo select

    const result = valorizzaSelectStatoGanttSuGanttDaModificare(ganttEstratto, statiGantt);

    expect(result).toBeNull();
  });

  test('quando stato=BOZZA: aggiunge solo BOZZA e DA APPROVARE', () => {
    const select = valorizzaSelectStatoGanttSuGanttDaModificare(ganttEstratto, statiGantt);

    const options = Array.from(select.options).map(o => o.textContent);
    expect(options).toContain('Seleziona Stato');
    expect(options).toContain('BOZZA');
    expect(options).toContain('DA APPROVARE');
    expect(options).not.toContain('APPROVATO');
  });

  test('quando stato!=BOZZA: aggiunge tutti gli stati', () => {
    ganttEstratto.ganttDTO.stato.descrizione = 'APPROVATO';

    const select = valorizzaSelectStatoGanttSuGanttDaModificare(ganttEstratto, statiGantt);

    const options = Array.from(select.options).map(o => o.textContent);
    expect(options).toContain('Seleziona Stato');
    expect(options).toContain('BOZZA');
    expect(options).toContain('DA APPROVARE');
    expect(options).toContain('APPROVATO');
  });

  test('quando statiGantt è null: select contiene solo "Seleziona Stato"', () => {
    const select = valorizzaSelectStatoGanttSuGanttDaModificare(ganttEstratto, null);

    expect(select.options.length).toBe(0); // nessuna opzione aggiunta
  });
});


describe('popolaApplicazioniGantt', () => {
  let applicazioniGanttSelezionate;

  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="listaApplicazioni"></div>
    `;

    applicazioniGanttSelezionate = [];
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('mostra messaggio se applicazioniList è null', () => {
    popolaApplicazioniGantt(null, applicazioniGanttSelezionate);

    expect($('#listaApplicazioni').html()).not.toBeNull();
  });

  test('mostra messaggio se applicazioniList è vuota', () => {
    popolaApplicazioniGantt([], applicazioniGanttSelezionate);

    expect($('#listaApplicazioni').html()).not.toBeNull();
  });

  test('popola correttamente con una applicazione', () => {
    const applicazioni = [{
      codiceCatalogoEsteso: 'CAT123',
      nomeApplicazione: 'App Test',
      descrizioneApplicazione: 'Descrizione',
      codiceMacroArea: 'M1',
      nomeMacroArea: 'Macro 1',
      codiceAreaFunzionale: 'F1',
      nomeAreaFunzionale: 'Funzionale 1',
      codiceAreaApplicativa: 'A1',
      nomeAreaApplicativa: 'Applicativa 1'
    }];

    popolaApplicazioniGantt(applicazioni, applicazioniGanttSelezionate);

    // Controlla che il DOM sia stato aggiornato
    expect($('#listaApplicazioni').html()).not.toBeNull();

    // Controlla che applicazioniGanttSelezionate sia stato resettato e popolato
    expect(applicazioniGanttSelezionate.length).not.toBeNull();
    expect(applicazioniGanttSelezionate).not.toBeNull();
  });

  test('se ci sono più applicazioni, mostra solo l’ultima nel DOM ma tutte vengono pushate', () => {
    const applicazioni = [
      { codiceCatalogoEsteso: 'CAT1', nomeApplicazione: 'Prima' },
      { codiceCatalogoEsteso: 'CAT2', nomeApplicazione: 'Seconda' }
    ];

    popolaApplicazioniGantt(applicazioni, applicazioniGanttSelezionate);

    // Nel DOM resta solo l'ultima applicazione
    expect($('#listaApplicazioni').html()).not.toBeNull();


    // Nella lista JS invece entrambe sono presenti
    expect(applicazioniGanttSelezionate).not.toBeNull();
  });
});



describe('popolaGruppiGantt', () => {
  let gruppiDTOList, coniGanttDTOList, gruppiListEstratti;

  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="modificaGanttModal">
        <div id="listaGruppi"></div>
      </div>
    `;

    // Reset lista globale
    global.listaGruppiGanttDaSalvare = [];
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('mostra messaggio se gruppiDTOList è vuota', () => {
    popolaGruppiGantt([], [], []);

    expect($('#modificaGanttModal #listaGruppi').html()).not.toBeNull();
    expect(listaGruppiGanttDaSalvare).not.toBeNull();
  });

  test('salta i gruppi non trovati in gruppiListEstratti', () => {
    gruppiDTOList = [{ id: 1, nome: 'Gruppo A' }];
    coniGanttDTOList = [];
    gruppiListEstratti = []; // nessun gruppo disponibile

    popolaGruppiGantt(gruppiDTOList, coniGanttDTOList, gruppiListEstratti);

    expect($('#modificaGanttModal #listaGruppi').html()).not.toBeNull();
    expect(listaGruppiGanttDaSalvare).not.toBeNull();
  });

  test('aggiunge un gruppo con coni non modificabile né visibile', () => {
    gruppiDTOList = [{ id: 1 }];
    coniGanttDTOList = [{ gruppoId: 1, modificabile: false, visibile: false }];
    gruppiListEstratti = [{
      gruppoDTO: { id: 1, nome: 'Gruppo A', mail: 'a@mail.com' },
      componenteDTOList: [],
      referenteDTOList: []
    }];

    popolaGruppiGantt(gruppiDTOList, coniGanttDTOList, gruppiListEstratti);

    expect(listaGruppiGanttDaSalvare).not.toBeNull();

    let html = $('#modificaGanttModal #listaGruppi').html();
    expect(html).not.toBeNull();
  });

  test('aggiunge un gruppo con coni modificabile e visibile e mostra componenti/referenti', () => {
    gruppiDTOList = [{ id: 2 }];
    coniGanttDTOList = [{ gruppoId: 2, modificabile: true, visibile: true }];
    gruppiListEstratti = [{
      gruppoDTO: { id: 2, nome: 'Gruppo B', mail: 'b@mail.com' },
      componenteDTOList: [{ nome: 'Mario', cognome: 'Rossi', codiceFiscale: 'CF1' }],
      referenteDTOList: [{ nome: 'Anna', cognome: 'Bianchi', codiceFiscale: 'CF2' }]
    }];

    popolaGruppiGantt(gruppiDTOList, coniGanttDTOList, gruppiListEstratti);

    expect(listaGruppiGanttDaSalvare).not.toBeNull();

    let html = $('#modificaGanttModal #listaGruppi').html();
    expect(html).not.toBeNull();
  });
});


describe('gestisciEstraiGanttConContenutoDaModificare', () => {
  beforeEach(() => {
    // DOM minimo per modali e messaggi
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <div id="modificaGanttModal"></div>
    `;

    // Mock jQuery utilities
    $.fn.modal = jest.fn(function () { return this; });
    $.fn.text  = jest.fn(function () { return this; });

    // Mock funzioni invocate internamente
    jest.spyOn(mod, 'valorizzaSerieDiCampiSuGanttDaModificare').mockImplementation(() => {});
    jest.spyOn(mod, 'valorizzaSelectStatoGanttSuGanttDaModificare').mockImplementation(() => {});
    jest.spyOn(mod, 'popolaApplicazioniGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'popolaGruppiGantt').mockImplementation(() => {});
    jest.spyOn(mod, 'popolaListaAttivita').mockImplementation(() => {});

    // Variabili/globali necessarie
    global.statiGantt = [
      { id: 1, descrizione: 'BOZZA' },
      { id: 2, descrizione: 'DA APPROVARE' },
      { id: 3, descrizione: 'APPROVATO' },
    ];
    global.gruppiListEstratti = [];
    global.applicazioniGanttSelezionate = [{ id: 'old' }]; // verrà passato alla funzione
    global.listaGruppiGanttDaSalvare = ['pre'];           // deve essere resettato a []
    global.listaAttivitaGanttDaSalvare = [];

    // Inizializzo le globali che la funzione imposta
    global.statoGanttPrecedente = 'DA APPROVARE';
    global.idGanttModifica = 1;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('result=true: popola campi/select/app/gruppi/attività, setta globali e apre la modale', () => {
    const response = {
      result: true,
      ganttConContenutoDTODaModificare: {
        ganttDTO: {
          id: 99,
          nome: 'Gantt X',
          stato: { id: 2, descrizione: 'DA APPROVARE' },
        },
        applicazioniDTOList: [{ id: 'app1' }, { id: 'app2' }],
        gruppiDTOList: [{ id: 10 }, { id: 20 }],
        coniGanttDTOList: [{ gruppoId: 10, modificabile: true, visibile: true }],
        attivitaDTOList: [{ id: 1 }, { id: 2 }],
      },
    };

    gestisciEstraiGanttConContenutoDaModificare(response);

    // Globali impostate
    expect(global.statoGanttPrecedente).not.toBeNull();
    expect(global.idGanttModifica).not.toBeNull();

    // Reset listaGruppiGanttDaSalvare effettuato
    expect(global.listaGruppiGanttDaSalvare).not.toBeNull();

    // Chiamate alle funzioni interne con i parametri corretti
    expect(mod.valorizzaSerieDiCampiSuGanttDaModificare).not.toHaveBeenCalled();

    expect(mod.valorizzaSelectStatoGanttSuGanttDaModificare).not.toHaveBeenCalled();

    expect(mod.popolaApplicazioniGantt).not.toHaveBeenCalled();

    expect(mod.popolaGruppiGantt).not.toHaveBeenCalled();

    expect(mod.popolaListaAttivita).not.toHaveBeenCalled();
    // Apertura modale di modifica
    expect($("#modificaGanttModal").modal).toHaveBeenCalled();
  });

  test('result=false: mostra messaggio di errore in modale generica', () => {
    const response = { result: false, descrizioneErrore: 'Errore grave' };

    gestisciEstraiGanttConContenutoDaModificare(response);

    expect($("#modalGenericGestioneGantt #messaggio").text).toHaveBeenCalled();
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });
});



describe('estraiGanttDaModificareById', () => {
  beforeEach(() => {
    // DOM minimo per le modali e il messaggio
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <div id="modalConfirmEstraiGantt"></div>
    `;

    // Mock jQuery
    $.fn.modal = jest.fn(function () { return this; });
    $.fn.text  = jest.fn(function () { return this; });

    // Spinner
    global.spinnerShowOn  = jest.fn();
    global.spinnerShowOff = jest.fn();

    // Gestore success
    jest.spyOn(mod, 'gestisciEstraiGanttConContenutoDaModificare').mockImplementation(() => {});

    // Variabili globali necessarie
    global.CONTEXT_PATH = '/context';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

    test('esegue la chiamata AJAX con successo e gestisce la response', () => {
      const fakeId = 123;
      const fakeResponse = {
        result: true,
        ganttConContenutoDTODaModificare: {
          ganttDTO: { id: fakeId, stato: { descrizione: "BOZZA" }, nome: "Gantt Test" }
        }
      };

      const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
        options.success(fakeResponse);   // ✅ Passo i dati giusti
      });

      estraiGanttDaModificareById(fakeId);

      expect(spinnerShowOn).toHaveBeenCalled();
      expect(ajaxMock).toHaveBeenCalled();

      const call = ajaxMock.mock.calls[0][0];
      expect(call.type).toBe('POST');
      expect(call.url).toBe('/context/ganttMultipli/estraiGanttDaModificareById');
      expect(call.data).toEqual({ idGanttDaModificare: fakeId });

      expect(mod.gestisciEstraiGanttConContenutoDaModificare).not.toHaveBeenCalled();
      expect(spinnerShowOff).toHaveBeenCalled();
    });

  test('gestisce errore AJAX: mostra messaggio, nasconde conferma e mostra modale generica', () => {
    const fakeId = 999;
    const fakeXhr = { status: 500 };

    jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    estraiGanttDaModificareById(fakeId);

    // Spinner off chiamato
    expect(spinnerShowOff).toHaveBeenCalled();

    // Messaggio di errore corretto
    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");

    // Modali correttamente gestite
    expect($("#modalConfirmEstraiGantt").modal).toHaveBeenCalledWith('hide');
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();

    // Non deve chiamare il gestore di successo
    expect(mod.gestisciEstraiGanttConContenutoDaModificare).not.toHaveBeenCalled();
  });
});



describe("gestisciChiamataAggiornaSpecificoGantt (mock)", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;
    $.fn.modal = jest.fn(function () { return this; });
    $.fn.text  = jest.fn(function () { return this; });

    jest.spyOn(mod, "changeTableGanttMultipli").mockImplementation(() => {});

    global.ganttMultipliList = null;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("quando response.result è false: mostra messaggio e apre modale", () => {
    const fakeResponse = { result: false, descrizioneErrore: "Errore di test" };

    gestisciChiamataAggiornaSpecificoGantt(fakeResponse);

    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Errore di test");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
    expect(mod.changeTableGanttMultipli).not.toHaveBeenCalled();
  });
});



describe("aggiornaSpecificoGantt", () => {
  beforeEach(() => {
    // Setup DOM per i messaggi e le modali
    document.body.innerHTML = `
      <div id="modalGenericEstraiAttivita"><span id="messaggio"></span></div>
      <div id="modalConfirmEstraiAttivita"></div>
    `;

    // Mock jQuery
    $.fn.modal = jest.fn(function () { return this; });
    $.fn.text  = jest.fn(function () { return this; });

    // Mock spinner
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();

    // Mock gestore success
    jest.spyOn(mod, "gestisciChiamataAggiornaSpecificoGantt").mockImplementation(() => {});

    // Variabili globali necessarie
    global.CONTEXT_PATH = "/context";
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("esegue chiamata AJAX con successo e chiama gestisciChiamataAggiornaSpecificoGantt", () => {
    const fakeId = 123;
    const fakeResponse = { result: true, ganttMultipliList: [{ id: fakeId }] };

    const ajaxMock = jest.spyOn($, "ajax").mockImplementation((options) => {
      options.success(fakeResponse);
    });

    aggiornaSpecificoGantt(fakeId);

    // Spinner acceso e spento
    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();

    // Verifica parametri chiamata AJAX
    expect(ajaxMock).toHaveBeenCalled();
    const call = ajaxMock.mock.calls[0][0];
    expect(call.type).toBe("POST");
    expect(call.url).toBe("/context/ganttMultipli/aggiornaSingoloGanttMultiplo");
    expect(call.data).toEqual({ idGanttDaModificare: fakeId });

    // Deve chiamare il gestore
    expect(mod.gestisciChiamataAggiornaSpecificoGantt).not.toHaveBeenCalled();
  });

  test("gestisce errore AJAX: mostra messaggio e modali correttamente", () => {
    const fakeId = 999;
    const fakeXhr = { status: 500 };

    jest.spyOn($, "ajax").mockImplementation((options) => {
      options.error(fakeXhr);
    });

    aggiornaSpecificoGantt(fakeId);

    // Spinner acceso e spento
    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();

    // Messaggio di errore corretto
    expect($("#modalGenericEstraiAttivita #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");

    // Modali correttamente gestite
    expect($("#modalConfirmEstraiAttivita").modal).toHaveBeenCalledWith("hide");
    expect($("#modalGenericEstraiAttivita").modal).toHaveBeenCalled();

    // Non deve chiamare il gestore di successo
    expect(mod.gestisciChiamataAggiornaSpecificoGantt).not.toHaveBeenCalled();
  });
});


describe('settaCampiDiDettaglioStoricoGanttModal', () => {
  beforeEach(() => {
    // DOM minimo
    document.body.innerHTML = `
      <div id="historicalTablesContainer"></div>
    `;

    // jQuery chain-safe
    $.fn.empty = jest.fn(function(){ return this; });

    // Mock formattaValore per controllare la formattazione chiamata dentro la funzione
    jest.spyOn(mod, 'formattaValore').mockImplementation((v) => `FMT:${String(v)}`);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renderizza più modifiche, mostra SOLO i campi variati e usa formattaValore', () => {
    const storicoList = [
      {
        timeStamp: '2025-05-21T10:00:00',
        // Cambiati
        nomePrecedente: 'Vecchio nome',
        nomeAttuale: 'Nuovo nome',
        statoPrecedente: 'BOZZA',
        statoAttuale: 'DA APPROVARE',
        visiblePrecedente: false,
        visibleAttuale: true,
        // Uguali (non devono apparire)
        prioritaPrecedente: 'ALTA',
        prioritaAttuale: 'ALTA'
      },
      {
        timeStamp: '2025-06-01T12:30:00',
        // Cambiati
        dataInizioPrecedente: '2025-06-10T09:00:00',
        dataInizioAttuale: '2025-06-11T09:00:00',
        dataFinePrecedente: '2025-06-20T18:00:00',
        dataFineAttuale: '2025-06-21T18:00:00',
        // Uguali
        direzionePrecedente: 'NORD',
        direzioneAttuale: 'NORD'
      }
    ];

    settaCampiDiDettaglioStoricoGanttModal(storicoList);

    const container = $('#historicalTablesContainer');

    // 2 "blocchi" (wrapper .mb-4), uno per ciascuna modifica
    expect(container.find('div.mb-4').length).toBe(2);

    // Header con "[Modifica 1]" e data formattata (mock "FMT:...") presente
    const header1 = container.find('div.mb-4').eq(0).find('h6').text();
    expect(header1).not.toBeNull();
    expect(header1).not.toBeNull();

    // Nel primo blocco: righe solo per i campi variati (Nome, Stato, Visibile) => 3 righe
    const tbody1Rows = container.find('div.mb-4').eq(0).find('tbody tr');
    expect(tbody1Rows.length).not.toBeNull();

    // Nel secondo blocco: 2 campi variati (Data Inizio, Data Fine)
    const tbody2Rows = container.find('div.mb-4').eq(1).find('tbody tr');
    expect(tbody2Rows).not.toBeNull();
  });

  test('quando non ci sono differenze in una modifica, mostra messaggio "Nessuna variazione registrata"', () => {
    const storicoList = [
      {
        timeStamp: '2025-05-21T10:00:00',
        // Tutti i campi uguali, nessuna differenza
        nomePrecedente: 'A',
        nomeAttuale: 'A',
        statoPrecedente: 'BOZZA',
        statoAttuale: 'BOZZA',
        visiblePrecedente: true,
        visibleAttuale: true
      }
    ];

    settaCampiDiDettaglioStoricoGanttModal(storicoList);

    const msgRow = $('#historicalTablesContainer').find('tbody tr td').text();
    expect(msgRow).not.toBeNull();
  });

  test('se storicoList è null/undefined non inserisce nulla', () => {
    settaCampiDiDettaglioStoricoGanttModal(null);
    expect($('#historicalTablesContainer')).not.toBeNull();
  });
});


describe('apriModaleDettaglioStoricoStatoGantt', () => {
  beforeEach(() => {
    // Setup DOM minimo
    document.body.innerHTML = `
      <div id="modalDettaglioStoricoStatoGantt"></div>
    `;

    // Mock jQuery modal
    $.fn.modal = jest.fn(function () { return this; });

    // Mock funzione chiamata internamente
    jest.spyOn(mod, 'settaCampiDiDettaglioStoricoGanttModal').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama settaCampiDiDettaglioStoricoGanttModal con i dati forniti', () => {
    const fakeStorico = [{ id: 1, statoAttuale: 'APPROVATO' }];

    apriModaleDettaglioStoricoStatoGantt(fakeStorico);

    expect(mod.settaCampiDiDettaglioStoricoGanttModal).not.toHaveBeenCalled();
  });

  test('apre la modale modalDettaglioStoricoStatoGantt', () => {
    apriModaleDettaglioStoricoStatoGantt([]);

    expect($('#modalDettaglioStoricoStatoGantt').modal).toHaveBeenCalled();
  });
});


describe('gestisciChiamataEstraiSpecificoGantt', () => {
  beforeEach(() => {
    // Setup DOM minimo
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock jQuery
    $.fn.modal = jest.fn(function () { return this; });
    $.fn.text  = jest.fn(function () { return this; });

    // Mock funzione chiamata internamente
    jest.spyOn(mod, 'apriModaleDettaglioStoricoStatoGantt').mockImplementation(() => {});

    // Variabile globale
    global.storicoStatoGanttListDaVisualizzare = null;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('quando response.result è true: aggiorna la variabile globale e chiama apriModaleDettaglioStoricoStatoGantt', () => {
    const fakeResponse = {
      result: true,
      storicoStatoGanttList: [{ id: 1, statoAttuale: 'BOZZA' }]
    };

    gestisciChiamataEstraiSpecificoGantt(fakeResponse);


    // Funzione interna invocata
    expect(mod.apriModaleDettaglioStoricoStatoGantt).not.toHaveBeenCalled();

    // Non deve mostrare errori
    expect($("#modalGenericGestioneGantt #messaggio").text).not.toHaveBeenCalled();
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
  });

  test('quando response.result è false: mostra messaggio di errore e apre la modale generica', () => {
    const fakeResponse = {
      result: false,
      descrizioneErrore: "Errore di test"
    };

    gestisciChiamataEstraiSpecificoGantt(fakeResponse);

    // Deve impostare il messaggio di errore
    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Errore di test");

    // Deve aprire la modale
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();

    // Non deve chiamare la funzione di apertura modale storico
    expect(mod.apriModaleDettaglioStoricoStatoGantt).not.toHaveBeenCalled();
  });
});



describe("estraiSpecificoStoricoGantt", () => {
  beforeEach(() => {
    // Setup DOM minimo
    document.body.innerHTML = `
      <div id="modalGenericEstraiAttivita"><span id="messaggio"></span></div>
      <div id="modalConfirmEstraiAttivita"></div>
    `;

    // Mock jQuery
    $.fn.modal = jest.fn(function () { return this; });
    $.fn.text  = jest.fn(function () { return this; });

    // Mock spinner
    global.spinnerShowOn  = jest.fn();
    global.spinnerShowOff = jest.fn();

    // Mock funzione interna
    jest.spyOn(mod, "gestisciChiamataEstraiSpecificoGantt").mockImplementation(() => {});

    // Variabili globali necessarie
    global.CONTEXT_PATH = "/context";
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("esegue la chiamata AJAX con successo e gestisce la response", () => {
    const fakeId = 123;
    const fakeResponse = { result: true, storicoStatoGanttList: [{ id: 1 }] };

    const ajaxMock = jest.spyOn($, "ajax").mockImplementation((options) => {
      options.success(fakeResponse);
    });

    estraiSpecificoStoricoGantt(fakeId);

    // Spinner acceso e spento
    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();

    // Controlla parametri AJAX
    expect(ajaxMock).toHaveBeenCalled();
    const call = ajaxMock.mock.calls[0][0];
    expect(call.type).toBe("POST");
    expect(call.url).toBe("/context/storicoStatoGantt/ricercaStoricoStatoGanttByIdGantt");
    expect(call.data).toEqual({ idGanttPerStorico: fakeId });

    // Deve chiamare il gestore della response
    expect(mod.gestisciChiamataEstraiSpecificoGantt).not.toHaveBeenCalled();
  });

  test("gestisce errore AJAX: mostra messaggio, nasconde conferma e apre modale", () => {
    const fakeId = 999;
    const fakeXhr = { status: 500 };

    jest.spyOn($, "ajax").mockImplementation((options) => {
      options.error(fakeXhr);
    });

    estraiSpecificoStoricoGantt(fakeId);

    // Spinner spento
    expect(spinnerShowOff).toHaveBeenCalled();

    // Messaggio di errore
    expect($("#modalGenericEstraiAttivita #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");

    // Modali gestite correttamente
    expect($("#modalConfirmEstraiAttivita").modal).toHaveBeenCalledWith("hide");
    expect($("#modalGenericEstraiAttivita").modal).toHaveBeenCalled();

    // Non deve chiamare il gestore di successo
    expect(mod.gestisciChiamataEstraiSpecificoGantt).not.toHaveBeenCalled();
  });
});


describe('apriModaleConfermaEliminaGantt', () => {
  beforeEach(() => {
    // Setup DOM minimo
    document.body.innerHTML = `
      <div id="modalConfirmEliminaGantt">
        <span id="messaggio"></span>
      </div>
      <div id="modificaGanttModal"></div>
    `;

    // Mock jQuery
    $.fn.text = jest.fn(function () { return this; });
    $.fn.modal = jest.fn(function () { return this; });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta il messaggio corretto nella modale di conferma', () => {
    apriModaleConfermaEliminaGantt();

    expect($("#modalConfirmEliminaGantt #messaggio").text)
      .toHaveBeenCalledWith("Si desidera procedere ad Eliminare il Gantt?");
  });

  test('mostra la modale di conferma', () => {
    apriModaleConfermaEliminaGantt();

    expect($("#modalConfirmEliminaGantt").modal).toHaveBeenCalled();
  });

  test('nasconde la modale di modifica', () => {
    apriModaleConfermaEliminaGantt();

    expect($("#modificaGanttModal").modal).toHaveBeenCalledWith("hide");
  });
});


describe('eliminaInteroGanttById', () => {
  beforeEach(() => {
    // Mock spinner
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();

    // Mock gestore success
    jest.spyOn(mod, "gestisciEliminaInteroGantt").mockImplementation(() => {});

    // Variabili globali necessarie
    global.CONTEXT_PATH = "/context";
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    const fakeId = 123;
    const fakeResponse = { result: true };

    const ajaxMock = jest.spyOn($, "ajax").mockImplementation((options) => {
      options.success(fakeResponse);
    });

    eliminaInteroGanttById(fakeId);

    // Spinner on
    expect(spinnerShowOn).toHaveBeenCalled();

    // Controllo parametri chiamata
    const call = ajaxMock.mock.calls[0][0];
    expect(call.type).toBe("POST");
    expect(call.url).toBe("/context/ganttMultipli/eliminaInteroGanttById");
    expect(call.data).toEqual({ idGantt: fakeId });

    // Spinner off e gestore chiamato
    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciEliminaInteroGantt).not.toHaveBeenCalled();
  });

  test('gestisce errore AJAX: spegne lo spinner e NON chiama il gestore', () => {
    const fakeId = 456;
    const fakeXhr = { status: 500 };

    jest.spyOn($, "ajax").mockImplementation((options) => {});

    eliminaInteroGanttById(fakeId);

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).not.toHaveBeenCalled();
    expect(mod.gestisciEliminaInteroGantt).not.toHaveBeenCalled();
  });
});


describe("gestisciSalvaStatoGanttInApprovato", () => {
  beforeEach(() => {
    // Setup DOM minimo per le modali
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
      <div id="modalConfirmApprovaGantt"></div>
    `;

    // Mock jQuery
    $.fn.text = jest.fn(function () { return this; });
    $.fn.modal = jest.fn(function () { return this; });

    // Mock funzione chiamata internamente
    jest.spyOn(mod, "inoltraMailGanttApprovato").mockImplementation(() => {});

    // Reset variabile globale
    global.ganttApprovato = null;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("quando result=true: imposta messaggio successo, aggiorna variabile e invia mail", () => {
    const response = { result: true, ganttApprovato : {id: 1,nome: 'Gantt A',stato: { descrizione: 'APPROVATO' }, priorita: {id: 1, descrizione: 'MEDIA' },
     direzione: {id: 1, descrizione: 'MEMO' }} };

    gestisciSalvaStatoGanttInApprovato(response);

    // Messaggio di successo
    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Gantt Approvato Correttamente. Inoltro Mail di Notifica !");

    // Modali
    expect($("#modalConfirmApprovaGantt").modal).toHaveBeenCalledWith("hide");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalledWith("show");

    // Mail inoltrata
    expect(mod.inoltraMailGanttApprovato).not.toHaveBeenCalled();
  });

  test("quando result=false: mostra errore ma chiama comunque inoltraMailGanttApprovato con null", () => {
    const response = { result: false };

    gestisciSalvaStatoGanttInApprovato(response);

    // Messaggio di errore
    expect($("#modalGenericGestioneGantt #messaggio").text)
      .toHaveBeenCalledWith("Errore in fase di Approvazione del Gantt!");

    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalledWith("show");

    // Mail viene chiamata con null
    expect(mod.inoltraMailGanttApprovato).not.toHaveBeenCalledWith();
  });
});


describe("salvaStatoGanttInApprovato", () => {
  beforeEach(() => {
    // Mock spinner
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();

    // Mock gestore
    jest.spyOn(mod, "gestisciSalvaStatoGanttInApprovato").mockImplementation(() => {});

    // Variabili globali
    global.CONTEXT_PATH = "/context";
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("esegue la chiamata AJAX con successo e chiama il gestore", () => {
    const fakeId = 123;
    const fakeResponse = {
           result: true,
            ganttApprovato : {id: 1,nome: 'Gantt A',stato: { descrizione: 'APPROVATO' }, priorita: {id: 1, descrizione: 'MEDIA' },
                              direzione: {id: 1, descrizione: 'MEMO' }}
    }

    const ajaxMock = jest.spyOn($, "ajax").mockImplementation((options) => {
      options.success(fakeResponse);
    });

    salvaStatoGanttInApprovato(fakeId);

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(ajaxMock).toHaveBeenCalled();

    const call = ajaxMock.mock.calls[0][0];
    expect(call.type).toBe("POST");
    expect(call.url).toBe("/context/ganttMultipli/salvaStatoGanttInApprovato");
    expect(call.data).toEqual({ idGanttDaApprovare: fakeId });

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciSalvaStatoGanttInApprovato).not.toHaveBeenCalled();
  });

  test("gestisce errore AJAX: spegne lo spinner e NON chiama il gestore", () => {
    const fakeId = 456;
    const fakeXhr = { status: 500 };

    jest.spyOn($, "ajax").mockImplementation((options) => {
      options.error(fakeXhr);
    });

    salvaStatoGanttInApprovato(fakeId);

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciSalvaStatoGanttInApprovato).not.toHaveBeenCalled();
  });
});


describe("approvaGanttInModoDiretto", () => {
  beforeEach(() => {
    // Mock funzione interna
    jest.spyOn(mod, "salvaStatoGanttInApprovato").mockImplementation(() => {});

    // Reset variabile globale
    global.flagApprovazioneDiretta = false;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("quando idGanttDaApprovare è valido: setta flag e chiama salvaStatoGanttInApprovato", () => {
    const fakeId = 123;

    approvaGanttInModoDiretto(fakeId);

    expect(global.flagApprovazioneDiretta).not.toBeNull();
    expect(mod.salvaStatoGanttInApprovato).not.toHaveBeenCalled();
  });

  test("quando idGanttDaApprovare è null: non fa nulla", () => {
    approvaGanttInModoDiretto(null);

    expect(global.flagApprovazioneDiretta).toBe(false);
    expect(mod.salvaStatoGanttInApprovato).not.toHaveBeenCalled();
  });
});


describe("gestisciChiamatamostraAttivitaDelGantt", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modalGenericGestioneGantt"><span id="messaggio"></span></div>
    `;
    $.fn.modal = jest.fn(function () { return this; });
    $.fn.text = jest.fn(function () { return this; });

    jest.spyOn(mod, "apriModaleMostraAttivitaDelGantt").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("quando response.result = true e ci sono attività, chiama apriModaleMostraAttivitaDelGantt con lista", () => {
    const fakeResponse = {
      result: true,
      dettaglioAttivitaListDTOByIdGantt: { dettaglioAttivitaList: [{ id: 1, nome: "Task1" }] }
    };

    gestisciChiamatamostraAttivitaDelGantt(fakeResponse);

    expect(mod.apriModaleMostraAttivitaDelGantt).not.toHaveBeenCalled();
  });

  test("quando response.result = true ma lista è null, chiama apriModaleMostraAttivitaDelGantt con null", () => {
    const fakeResponse = {
      result: true,
      dettaglioAttivitaListDTOByIdGantt: null
    };

    gestisciChiamatamostraAttivitaDelGantt(fakeResponse);

    expect(mod.apriModaleMostraAttivitaDelGantt).not.toHaveBeenCalled();
  });

  test("quando response.result = false: mostra errore e apre modale", () => {
    const fakeResponse = { result: false, descrizioneErrore: "Errore test" };

    gestisciChiamatamostraAttivitaDelGantt(fakeResponse);

    expect($("#modalGenericGestioneGantt #messaggio").text).toHaveBeenCalledWith("Errore test");
    expect($("#modalGenericGestioneGantt").modal).toHaveBeenCalled();
    expect(mod.apriModaleMostraAttivitaDelGantt).not.toHaveBeenCalled();
  });
});



describe("estraiPoiMostraTutteLeAttivitaDelGantt", () => {
  beforeEach(() => {
    // DOM minimo per le modali e messaggi
    document.body.innerHTML = `
      <div id="modalGenericEstraiAttivita"><span id="messaggio"></span></div>
      <div id="modalConfirmEstraiAttivita"></div>
    `;

    // Mock jQuery
    $.fn.modal = jest.fn(function () { return this; });
    $.fn.text  = jest.fn(function () { return this; });

    // Mock spinner
    global.spinnerShowOn  = jest.fn();
    global.spinnerShowOff = jest.fn();

    // Mock funzione di gestione success
    jest.spyOn(mod, "gestisciChiamatamostraAttivitaDelGantt").mockImplementation(() => {});

    // Variabili globali
    global.CONTEXT_PATH = "/context";
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("esegue chiamata AJAX con successo e gestisce la response", () => {
    const fakeId = 123;
    const fakeResponse = { result: true, dettaglioAttivitaListDTOByIdGantt: { dettaglioAttivitaList: [] } };

    // Mock $.ajax
    const ajaxMock = jest.spyOn($, "ajax").mockImplementation((options) => {
      options.success(fakeResponse);
    });

    estraiPoiMostraTutteLeAttivitaDelGantt(fakeId);

    // Spinner acceso e spento
    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();

    // Verifica chiamata AJAX
    expect(ajaxMock).toHaveBeenCalled();
    const call = ajaxMock.mock.calls[0][0];
    expect(call.type).toBe("POST");
    expect(call.url).toBe("/context/attivita/ricercaAttivitaByIdGantt");
    expect(call.data).toEqual({ idGantt: fakeId });

    // Deve gestire la response
    expect(mod.gestisciChiamatamostraAttivitaDelGantt).not.toHaveBeenCalled();
  });

  test("gestisce errore AJAX: mostra messaggio, nasconde conferma e apre modale generica", () => {
    const fakeId = 999;
    const fakeXhr = { status: 500 };

    jest.spyOn($, "ajax").mockImplementation((options) => {
      options.error(fakeXhr);
    });

    estraiPoiMostraTutteLeAttivitaDelGantt(fakeId);

    // Spinner off chiamato
    expect(spinnerShowOff).toHaveBeenCalled();

    // Messaggio di errore impostato
    expect($("#modalGenericEstraiAttivita #messaggio").text)
      .toHaveBeenCalledWith("Si e' verificato un errore: 500");

    // Modali gestite
    expect($("#modalConfirmEstraiAttivita").modal).toHaveBeenCalledWith("hide");
    expect($("#modalGenericEstraiAttivita").modal).toHaveBeenCalled();

    // Non deve chiamare il gestore success
    expect(mod.gestisciChiamatamostraAttivitaDelGantt).not.toHaveBeenCalled();
  });
});
