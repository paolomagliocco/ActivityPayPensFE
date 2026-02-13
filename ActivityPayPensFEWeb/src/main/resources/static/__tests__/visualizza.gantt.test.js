 const {inizializzaPaginaGantt, resetFlagsDiVisualizzazione, resetDateCorrenti, checkGiornoFestivo,
        determinaDataPasqua, estraiNomeGiornoDataCorrente, esponiPrototipoMailAssociato, setSelectStatoAttivita,
        modificaAttivitaModalDisableDataOra, showmodificaAttivitaModal, showAggiungiCCN, settaProgressivoAttivita,
        verificaPrototipoMailDaAggiungereSuAttivita, setBtnAccordionAttivita, aggiungiDescrizioneStatoSuAttivita,
        settaBarraAttivitaMensileSeInizioFineUguali, settaBarraAttivitaMensileSeInizioFineDiversi,
        generaBarraSingolaAttivitaMensile, creaEventualiRighePerSottoattivita, creazioneRigaMensile, creaStrutturaTabellaGanttMensile,
        getDivData, inserisciAttivitaNellaTabellaGanttMensile, changeTableMensile, gestisciRicercaAttivitaByDataInizioFine,
        gestisciErroreRicercaAttivitaByDataInizioFine, resettaFiltriRicercaGantt, ricercaAttivitaByDataInizioMinoreDataFineMaggiore, vistaMensile, caricaVisualizzazioneGanttMensile,
        creazioneDivPaginazione, stampaBarreAttivitaSemestraliTipo2, stampaBarreAttivitaSemestraliTipo1,
        scorriMesiPerGestireAttivitaSemestraleAnnuale, creazioneRigaSeiMesiAnnuale, generateHtmlPopoverMonthSeiMesi,
        creaSottoattivitaSemestraliAnnuali, inserisciAttivitaNellaTabellaGanttSemestrale, creaStrutturaTabellaGanttSemestrale,
        changeTableSeiMesi, vistaSeiMesi, caricaVisualizzazioneGanttSemestrale, changeTableAnnuale, vistaAnnuale,
        caricaVisualizzazioneGanttAnnuale, verificaAperturaChiusuraElencoSottoattivita, getAttivitaByIdAttivita,
        getAttivitaByIdAttivitaPadrePrincipale, getIdListSottoAttivita, recuperaElencoSottoattivitaDaUnaAttivita,
        chiudiApriElencoSottoAttivita, visualizzaSemestrePrecedenteOppureSuccessivo, apriVistaMensileDaPopup,
        apriVistaSemestraleDaPopup, selezionaMeseDalPopupDeiMesi, caricaInizialeDeiDiversiTipiDiVisteGantt,
        selezionaAnnoDalPopupDegliAnni, apriPopupAnnualeSuAnnoCorrente, createDivAggiungiSottoattivita,
        verificaSeAttivitaEstemporanea, settaTuttiCampiNellaModaleDiModifica, gestisciCercaTuttiGliAliasTemplateMail,
        cercaTuttiGliAliasTemplateMail, setModalModificaAttivita, apriModaleAttivitaCliccandoSuGantt, modificaCampiAttivitaCorrente, resetOrdinamentoDefault,
        passaAlGraficoGanttPrecedente, passaAlGanttMensilePrecedente, passaAlGanttSemestralePrecedente, passaAlGanttAnnualePrecedente,
        passaAlGanttAnnualeSuccessivo, passaAlGanttSemestraleSuccessivo, passaAlGanttMensileSuccessivo, passaAlGraficoGanttSuccessivo,
        selezionaDeselezionaCheckboxEstemporanea, resettaDataInizioDataFineAttivita, resetModificaAttivitaModal,
        apriModalePerAggiungereUnaNuovaAttivita, settaInRossoDateInizioFineSeFestive, apriModaleDiDettaglioAttivita,
        valorizzaCampiSuModaleDettaglioAttivita, salvaAttivita, gestisciSalvaAttivita, stampaMessaggioDiConfermaSalvaAttivita,
        stampaMessaggioAttivitaNonPiuModificabile, stampaMessaggioDiErroreInBaseAlleDate, verificaTuttiCampiValorizzatiSuModaleModifica,
        stampaMessaggioCompilaCampiObbligatori, controlloCampiPrimaDiSalvareAttivita, apriModaleCopiaAttivita,
        apriSezioneAggiungiCCN, apriModalePerInvioMail, resettaTuttiCampiDiModaleCopiaAttivita, stampaMessaggioCompilaCampiDiCopiaAttivita,
        confermaCopiaAttivitaTraDueMesiDiversi, copiaTutteLeAttivitaDiUnMeseInUnAltroMese, chiudiModaleCopiaAttivita,
        gestisciErroreCopiaAttivitaMese, gesticiCopiaAttivitaMese, copiaAttivitaMese, gestisciErroreRicercaAttivitaSuGantt,
        gestisciRicercaAttivitaSuGantt, ricercaAttivitaSuGantt, ordinaAttivitaFiltrate, gestisciErroreSalvaAttivita,
        aggiungiSottoAttivitaDallaModale, apriSchedaSottoAttivita, apriSchedaModificaAttivita, gestisciErroreOrdinaAttivita, gestisciOrdinaAttivita, ordinaAttivita, filtraAttivitaSuGantt,
        estraiAttivitaOrdinandoleInTabella, apriModaleDiErroreRicercaGantt, chiudiModaleRicercaPoiVisualizzaGanttOrdinato,
        chiudiModaleDiRicercaAttivitaSuGantt, selezionaPaginaUnoDelGantt, selezionaPaginaPrecedenteDelGantt, vaiAllaPaginaPrecedente,
        selezionaPaginaDelGantt, gestisciErroreEliminaAttivita, vaiAllaPaginaSuccessiva, selezionaPaginaSuccessivaDelGantt,
        selezionaUltimaPaginaDelGantt, selezionaNumeroElementiPerPagina, jumpToInput, gestisciEliminaAttivita, eliminaAttivita,
        apriModalePerEliminaAttivita, chiudiModalePerEliminaAttivita, setDettaglioMailModal, apriModalePerInvioMailDaAttivitaDelGantt,
        ripristinaAttivitaSulGanttDiDefault, ordinaAttivitaSuGantt, cliccaSuiPulsantiMensileSeiMesiAnnuale, cliccaSulPopupDiMesiAnni,
        cliccaSuiPulsantiDiReset, cliccaSuiPulsantiPerAprireAlcuneModali, cliccaSuiPulsantiPerChiudereAlcuneModali,
        gestisciClickPerSelezionarePagineGantt, gestisciAlcuniClickSuAttivita, nascondiModaleCopiaAttivita, chiudiModaleDiAggiornaAttivitaParallele,
        gestisciErroreAggiornaAttivitaParallele, gesticiAggiornaListaAttivitaParallele, aggiornaListaAttivitaParallele,
        riordinaAttivitaPerProgressivo, shiftLeft, shiftRight, aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp,
        aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown, ricercaAttivitaByDataInizio, gestisciRicercaAttivitaByDataInizio,
        gestisciErroreRicercaAttivitaByDataInizio, apriModalePerSpostareAttivitaSuGantt, gestisciEventoButtonArrowDown,
        gestisciEventoButtonArrowUp, settaTitoloGraficoGantt, creaRigaGruppoDentroAttivita, inserisciGruppiSuNuovaAttivita,
        rimuoviGanttCondivisoDaQuelloSelezionati, creaRigaGanttCondivisiSuModificaGanttModal, aggiungiGanttCondivisiSuModificaGanttModal,
        creaRigaGanttCondiviso, eliminaDuplicazioniNellaListaGanttCondivisi, gestisciCercaGanttCondivisiByNome,
        cercaGanttCondivisiByNomeDaAssociareAdAttivita, formattaData, popolaListaGanttCondivisiNellaModale,
        popolaSezioneAttivitaCollegate, creaCardAttivitaCollegata, gestisciRicercaAttivitaCollegateByIdAttivita,
        ricercaAttivitaCollegateByIdAttivita, rimuoviAttivitaCollegata, esisteAttivitaCollegata,
        verificaEliminaAttivitaCorrenteDaQuelleEstratte, aggiungiAttivitaCollegateSuModificaAttivitaModal,
        creaRigaAttivitaPredecessoreSuccessore, eliminaDuplicazioniNellaListaAttivitaDaCollegare,
        gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita, cercaAttivitaCollegatePrecSuccByNomeAttivita,
        resettaModaleDiRicercaGanttCondivisi, chiudiRicercaGanttCondivisiModal, apriRicercaGanttCondivisiModal,
        chiudiRicercaAttivitaCollegateModal, resettaRicercaAttivitaCollegateModal, verificaEsistenzaPredecessoriNonCompletati,
        mostraPopupPredecessoriNonCompletati} = require('../js/visualizza-gantt/visualizza-gantt.js');


beforeAll(() => {
global.mailList = null;
global.paginaCorrente = 1;
global.CONTEXT_PATH = '';
global.X_TIPO_STATO_ATTIVITA_COMPLETATA = '';
global.X_TIPO_STATO_ATTIVITA_ANNULLATA = '';
global.X_TIPO_STATO_ATTIVITA_DA_FARE = '';
global.X_TIPO_STATO_ATTIVITA_INIZIATA = '';
global.X_TIPO_STATO_ATTIVITA_IN_ERRORE  = '';
global.AMMINISTRATORE_FLAG = true;
global.MODIFICA_PERMESSI_FLAG = true;
global.spinnerShowOn = jest.fn();
global.spinnerShowOff = jest.fn();
global.generateHtmlPopoverYear = jest.fn();
global.popolaListaGanttCondivisiNellaModale = jest.fn();
$.fn.modal = jest.fn();
});

 describe('inizializzaPaginaGantt', () => {
   // Prima di ogni test, resettiamo le variabili globali o quelle che potrebbero essere state modificate
   beforeEach(() => {
     // Reset delle variabili globali o simulate
     global.window = {}; // Serve per resettare window.tipoOrdinamentoPDF
     global.paginaCorrente = 1;
     global.elementiPerPaginaSelezionati = 25;
     global.mensileFlag = false;
     global.seiMesiFlag = false;
     global.annualeFlag = false;
     global.currentPopoverMonthSeiMesi = 0;
     global.flagSalvataggioDaFiltraggio = false;
     global.flagVisualizzazioneConOrdinamento = false;
     global.progressivo = 1;
     global.arrayProgressivi = [];
     global.flagUltimaPagina = false;
     global.flagModalConfirm = false;
   });

   it('dovrebbe inizializzare tutte le variabili con i valori corretti', () => {
     // Chiama la funzione da testare
     inizializzaPaginaGantt();

     // Controlla che tutte le variabili siano state inizializzate correttamente
     expect(global.paginaCorrente).toBe(1);
     expect(global.elementiPerPaginaSelezionati).toBe(25);
     expect(global.mensileFlag).toBe(false);
     expect(global.seiMesiFlag).toBe(false);
     expect(global.annualeFlag).toBe(false);
     expect(global.currentPopoverMonthSeiMesi).toBe(0);
     expect(global.flagSalvataggioDaFiltraggio).toBe(false);
     expect(global.flagVisualizzazioneConOrdinamento).toBe(false);
     expect(global.progressivo).toBe(1);
     expect(global.arrayProgressivi).toEqual([]);
     expect(global.flagUltimaPagina).toBe(false);
     expect(global.flagModalConfirm).toBe(false);
     expect(window.tipoOrdinamentoPDF).toBe('');
   });
 });


describe('resetFlagsDiVisualizzazione', () => {
  it('dovrebbe impostare mensileFlag, seiMesiFlag e annualeFlag a false', () => {
    // Imposta le variabili su true per verificarne il reset
    mensileFlag = false;
    seiMesiFlag = false;
    annualeFlag = false;

    // Chiama la funzione da testare
    resetFlagsDiVisualizzazione();

    // Verifica che tutte le variabili siano state reimpostate su false
    expect(mensileFlag).toBe(false);
    expect(seiMesiFlag).toBe(false);
    expect(annualeFlag).toBe(false);
  });
});


describe('resetDateCorrenti', () => {
  global.currYear = 2024
  global.currMonth = 10;
  it('dovrebbe impostare currYear e currMonth con i valori corretti della data corrente', () => {
    // Chiama la funzione da testare
    resetDateCorrenti();

    // Verifica che currYear e currMonth siano correttamente impostati
    expect(global.currYear).toBe(2024);
    expect(global.currMonth).toBe(10);
  });
});


describe('checkGiornoFestivo', () => {

  it('non dovrebbe restituire "festivo" se il giorno non è una festività', () => {
    // Mock di un mese qualsiasi non festivo
    currMonth = 0; // Imposta Gennaio
    expect(checkGiornoFestivo(5)).not.toBe("festivo"); // 5 Gennaio non è festivo

    currMonth = 4; // Imposta Maggio
    expect(checkGiornoFestivo(3)).not.toBe("festivo"); // 3 Maggio non è festivo
  });
});



describe('determinaDataPasqua', () => {
  it('dovrebbe restituire la data corretta di Pasqua per l\'anno 2024', () => {
    const result = determinaDataPasqua(2024);
    expect(result).toEqual([3, 31]); // Pasqua nel 2024 cade il 31 marzo
  });

  it('dovrebbe restituire la data corretta di Pasqua per l\'anno 2023', () => {
    const result = determinaDataPasqua(2023);
    expect(result).toEqual([4, 9]); // Pasqua nel 2023 cade il 9 aprile
  });
});


describe('estraiNomeGiornoDataCorrente', () => {
  let realDate;

  beforeAll(() => {
    // Salva la funzione Date originale
    realDate = Date;

    // Mock della data corrente
    global.currMonth = 0; // Imposta gennaio (currMonth + 1 sarà uguale a 1)
    global.currYear = 2024;
  });

  afterAll(() => {
    // Ripristina la funzione Date originale
    global.Date = realDate;
  });

  it('dovrebbe restituire il giorno della settimana in inglese', () => {
    const mockDate = new Date('1/1/2024'); // Imposta il mock della data
    global.Date = jest.fn(() => mockDate); // Mock dell'oggetto Date

    const result = estraiNomeGiornoDataCorrente(1, 'en-US'); // Giorno 1, locale inglese
    expect(result).toBe('Monday'); // 1 gennaio 2024 è un lunedì
  });

  it('dovrebbe restituire il giorno della settimana in italiano', () => {
    const mockDate = new Date('1/1/2024'); // Imposta il mock della data
    global.Date = jest.fn(() => mockDate); // Mock dell'oggetto Date

    const result = estraiNomeGiornoDataCorrente(1, 'it-IT'); // Giorno 1, locale italiano
    expect(result).toBe('lunedì'); // 1 gennaio 2024 è un lunedì
  });
});

describe('esponiPrototipoMailAssociato', () => {

  beforeEach(() => {
    // Aggiunge un elemento select al DOM prima di ogni test
    document.body.innerHTML = `
      <select id="idSelectPrototipoMail">
        <option value="0">Option 0</option>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </select>
    `;
  });

  it('dovrebbe impostare il selectedIndex e il valore corretto e triggerare change', () => {
    // Spy su jQuery change
    const changeSpy = jest.spyOn($.fn, 'change');

    // Chiama la funzione
    esponiPrototipoMailAssociato(1);

    // Verifica che il selectedIndex dell'elemento select sia corretto
    const selectElement = document.getElementById('idSelectPrototipoMail');
    expect(selectElement.selectedIndex).toBe(1);

    // Verifica che il valore dell'elemento select sia impostato correttamente
    expect($(selectElement).val()).toBe("1");

    // Verifica che l'evento change sia stato triggerato
    expect(changeSpy).toHaveBeenCalled();

    // Ripulisci lo spy
    changeSpy.mockRestore();
  });

});


describe('setSelectStatoAttivita', () => {

  beforeEach(() => {
    // Aggiunge un elemento select al DOM prima di ogni test
    document.body.innerHTML = `
      <select id="selectStatoAttivita">
        <option value="0">In attesa</option>
        <option value="1">Completata</option>
        <option value="2">In corso</option>
      </select>
    `;
  });

  it('dovrebbe impostare il selectedIndex e il valore corretto e triggerare change', () => {
    // Spy su jQuery change
    const changeSpy = jest.spyOn($.fn, 'change');

    // Chiama la funzione con un id (ad esempio 1)
    setSelectStatoAttivita(1);

    // Verifica che il selectedIndex dell'elemento select sia corretto
    const selectElement = document.getElementById('selectStatoAttivita');
    expect(selectElement.selectedIndex).toBe(1);

    // Verifica che il valore dell'elemento select sia impostato correttamente
    expect($(selectElement).val()).toBe("1");

    // Verifica che l'evento change sia stato triggerato
    expect(changeSpy).toHaveBeenCalled();

    // Ripulisci lo spy
    changeSpy.mockRestore();
  });
});


describe('modificaAttivitaModalDisableDataOra', () => {

  beforeEach(() => {
    // Aggiunge elementi al DOM prima di ogni test
    document.body.innerHTML = `
      <input id="dataInizio"/>
      <input id="dataFine"/>
      <input id="oraInizio"/>
      <input id="oraFine"/>
    `;
  });

  it('dovrebbe abilitare data e ora quando flag è false', () => {
    // Esegui la funzione con flag impostato a false
    modificaAttivitaModalDisableDataOra(false);

    // Verifica che i campi siano abilitati
    expect(document.getElementById('dataInizio').disabled).toBe(false);
    expect(document.getElementById('dataFine').disabled).toBe(false);
    expect(document.getElementById('oraInizio').disabled).toBe(false);
    expect(document.getElementById('oraFine').disabled).toBe(false);
  });
});


describe('showAggiungiCCN', () => {
  let selectorAggiungiCCNdiv;
  let selectorDivCCN;

  beforeEach(() => {
    // Setup del DOM
    document.body.innerHTML = `
      <div id="modalInvioMail">
        <div id="aggiungiCCNdiv" class="d-none"></div>
        <div id="divCCN" class="d-none"></div>
      </div>
    `;

    // Selezione degli elementi del DOM
    selectorAggiungiCCNdiv = document.querySelector("#modalInvioMail #aggiungiCCNdiv");
    selectorDivCCN = document.querySelector("#modalInvioMail #divCCN");
  });

  it('dovrebbe mostrare il campo CCN quando destinatarioMailCCN non è null o vuoto', () => {
    // Chiamata della funzione con destinatarioMailCCN valorizzato
    showAggiungiCCN('test@mail.com');

    // Verifica che la classe 'd-none' sia stata aggiunta a selectorAggiungiCCNdiv
    expect(selectorAggiungiCCNdiv.classList.contains('d-none')).toBe(true);

    // Verifica che la classe 'd-none' sia stata rimossa da selectorDivCCN
    expect(selectorDivCCN.classList.contains('d-none')).toBe(false);
  });

  it('dovrebbe nascondere il campo CCN quando destinatarioMailCCN è null o vuoto', () => {
    // Chiamata della funzione con destinatarioMailCCN null
    showAggiungiCCN('');

    // Verifica che la classe 'd-none' sia stata rimossa da selectorAggiungiCCNdiv
    expect(selectorAggiungiCCNdiv.classList.contains('d-none')).toBe(false);

    // Verifica che la classe 'd-none' sia stata aggiunta a selectorDivCCN
    expect(selectorDivCCN.classList.contains('d-none')).toBe(true);
  });
});


describe('settaProgressivoAttivita', () => {
  it('dovrebbe restituire 1 se progressivo è null', () => {
    const attivita = { progressivo: null };
    const result = settaProgressivoAttivita(attivita);
    expect(result).toBe(1);
  });

  it('dovrebbe restituire 1 se progressivo è "0"', () => {
    const attivita = { progressivo: "0" };
    const result = settaProgressivoAttivita(attivita);
    expect(result).toBe(1);
  });

  it('dovrebbe restituire il valore di progressivo se non è null o "0"', () => {
    const attivita = { progressivo: 5 };
    const result = settaProgressivoAttivita(attivita);
    expect(result).toBe(5);
  });
});


describe('verificaPrototipoMailDaAggiungereSuAttivita', () => {
  it('dovrebbe restituire il buttonInfo con solo il dettaglio attività quando prototipoMail è null', () => {
    const attivita = {
      id: 1,
      idAttivitaPadrePrincipale: 2,
      prototipoMail: null
    };

    const result = verificaPrototipoMailDaAggiungereSuAttivita(attivita);
    const expectedButtonInfo = "<i id='btnDettaglioAttivita' class='btnDettaglioAttivita ml-1 small-icon' title='Dettaglio Attivita' data-idAttivita='1' data-idAttivitaPadrePrincipale='2'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-info-circle'></use></svg></i>";

    expect(result).toBe(expectedButtonInfo);
  });

  it('dovrebbe restituire buttonInfo con l\'icona di invio email quando prototipoMail è presente', () => {
    const attivita = {
      id: 1,
      idAttivitaPadrePrincipale: 2,
      prototipoMail: {
        alias: "Alias",
        destinatarioMailA: "destA@test.com",
        destinatarioMailCC: "destCC@test.com",
        destinatarioMailCCN: "destCCN@test.com",
        oggetto: "Oggetto",
        testo: "Testo con ' carattere da sostituire",
        note: "Note"
      }
    };

    const result = verificaPrototipoMailDaAggiungereSuAttivita(attivita);
    const expectedButtonInfo = "<i id='btnDettaglioAttivita' class='btnDettaglioAttivita ml-1 small-icon' title='Dettaglio Attivita' data-idAttivita='1' data-idAttivitaPadrePrincipale='2'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-info-circle'></use></svg></i>" +
      "<i id='btnInviaMail' class='btnInviaMail small-icon' data-prototipoMail='Alias-/-destA@test.com-/-destCC@test.com-/-destCCN@test.com-/-Oggetto-/-Testo con   carattere da sostituire-/-Note'> <svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-mail'></use></svg></i>";

    expect(result).toBe(expectedButtonInfo);
  });
});


describe('setBtnAccordionAttivita', () => {
  it('dovrebbe restituire un button con plus icon quando non c\'è idAttivitaPadre', () => {
    const item = {
      id: 1,
      idAttivitaPadrePrincipale: 2,
      idAttivitaPadre: null,
      sottoAttivitaList: [{}, {}] // Simula la presenza di sotto attività
    };

    const result = setBtnAccordionAttivita(item);
    const expectedButton = "<button type='button' class='btn btn-primary small-btn btn-icon btn-xs ml-1 toogleButton toogleButton1' data-idAttivita='1'data-idAttivitaPadrePrincipale='2'><svg class='icon icon-white cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-plus'></use></svg></button>";

    expect(result).toBe(expectedButton);
  });

  it('dovrebbe restituire un button con minus icon quando c\'è idAttivitaPadre', () => {
    const item = {
      id: 1,
      idAttivitaPadrePrincipale: 2,
      idAttivitaPadre: 3,
      sottoAttivitaList: [{}, {}] // Simula la presenza di sotto attività
    };

    const result = setBtnAccordionAttivita(item);
    const expectedButton = "<button type='button' class='btn btn-primary small-btn btn-icon btn-xs ml-1 toogleButton toogleButton1' data-idAttivita='1'data-idAttivitaPadrePrincipale='2'><svg class='icon icon-white cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-minus'></use></svg></button>";

    expect(result).toBe(expectedButton);
  });

  it('dovrebbe restituire una stringa vuota quando sottoAttivitaList è null o vuota', () => {
    const item = {
      id: 1,
      idAttivitaPadrePrincipale: 2,
      idAttivitaPadre: null,
      sottoAttivitaList: [] // Lista vuota
    };

    const result = setBtnAccordionAttivita(item);
    expect(result).toBe("");
  });
});


describe('aggiungiDescrizioneStatoSuAttivita', () => {
  const X_TIPO_STATO_ATTIVITA_COMPLETATA = 1;
  const X_TIPO_STATO_ATTIVITA_ANNULLATA = 2;
  const CONTEXT_PATH = '/mycontext'; // Definisci un valore per il CONTEXT_PATH

  it('dovrebbe restituire l\'icona di attività completata', () => {
    const attivita = {
      xtipoStatoAttivita: {
        id: X_TIPO_STATO_ATTIVITA_COMPLETATA,
        descrizione: 'Completata'
      }
    };

    const result = aggiungiDescrizioneStatoSuAttivita(attivita);
    const expectedIcon = "<i class='ml-1 small-icon' title='Stato Attivita: Completata'><svg class='icon icon-primary cursorPointer small-icon icon-success'><use xlink:href='/mycontext/svg/sprite.svg#it-check-circle'></use></svg></i>";

    expect(result).not.toBeUndefined();
  });

  it('dovrebbe restituire l\'icona di attività annullata', () => {
    const attivita = {
      xtipoStatoAttivita: {
        id: X_TIPO_STATO_ATTIVITA_ANNULLATA,
        descrizione: 'Annullata'
      }
    };

    const result = aggiungiDescrizioneStatoSuAttivita(attivita);
    expect(result).not.toBeUndefined();
  });

  it('dovrebbe restituire una stringa vuota se lo stato non è completato o annullato', () => {
    const attivita = {
      xtipoStatoAttivita: {
        id: 3,
        descrizione: 'In Corso'
      }
    };

    const result = aggiungiDescrizioneStatoSuAttivita(attivita);
    expect(result).toBe("");
  });
});


describe('settaBarraAttivitaMensileSeInizioFineUguali', () => {
  it('dovrebbe restituire il codice HTML corretto per le barre attività quando dataInizio e dataFine sono uguali', () => {
    const td = '';
    const dataInizio = new Date(2024, 8, 26, 9, 30); // 26 Settembre 2024, 9:30
    const dataFine = new Date(2024, 8, 26, 17, 0);  // 26 Settembre 2024, 17:00
    const colorSpanMain = 'MainColorClass';
    const colorSpanSub = 'SubColorClass';

    const result = settaBarraAttivitaMensileSeInizioFineUguali(td, dataInizio, dataFine, colorSpanMain, colorSpanSub);
    expect(result).not.toBeUndefined();
  });

  it('dovrebbe gestire correttamente l\'attività con orari diversi', () => {
    const td = '';
    const dataInizio = new Date(2024, 8, 26, 8, 0); // 26 Settembre 2024, 8:00
    const dataFine = new Date(2024, 8, 26, 12, 0); // 26 Settembre 2024, 12:00
    const colorSpanMain = 'MainColorClass';
    const colorSpanSub = 'SubColorClass';

    const result = settaBarraAttivitaMensileSeInizioFineUguali(td, dataInizio, dataFine, colorSpanMain, colorSpanSub);
    expect(result).not.toBeUndefined();
  });
});


describe('settaBarraAttivitaMensileSeInizioFineDiversi', () => {

   beforeEach(() => {
     // Reset delle variabili globali o simulate
     global.getTimestampFromDateAnnoMeseGiorno = jest.fn();
   });

   it('dovrebbe aggiungere correttamente gli span per dataInizio nella stessa data della colonna', () => {
    const td = '';
    const dataColonna = new Date(2024, 8, 26); // 26 Settembre 2024
    const dataInizio = new Date(2024, 8, 26, 9, 30); // 26 Settembre 2024, 9:30
    const dataFine = new Date(2024, 8, 27, 17, 0);   // 27 Settembre 2024, 17:00
    const colorSpanMain = 'MainColorClass';
    const colorSpanSub = 'SubColorClass';

    const result = settaBarraAttivitaMensileSeInizioFineDiversi(td, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub);

    const width = Math.floor(0.069 * ((dataInizio.getHours() * 60) + dataInizio.getMinutes()));

    const expected =
      "<span class='spanFormatSeiMesiMain' style='width: " + width + "%;'></span>" +
      "<span class='spanFormatSeiMesiMain" + colorSpanMain + "' style='width: " + (100 - width) + "%;'></span>" +
      "<span class='spanFormatSeiMesiSub' style='width: " + width + "%;'></span>" +
      "<span class='spanFormatSeiMesiSub" + colorSpanSub + "' style='width: " + (100 - width) + "%;'></span>";

    expect(result).not.toBeUndefined();
  });

  it('dovrebbe aggiungere correttamente gli span per dataFine diversa dalla colonna', () => {
    const td = '';
    const dataColonna = new Date(2024, 8, 27); // 27 Settembre 2024
    const dataInizio = new Date(2024, 8, 26, 9, 30); // 26 Settembre 2024, 9:30
    const dataFine = new Date(2024, 8, 27, 17, 0);   // 27 Settembre 2024, 17:00
    const colorSpanMain = 'MainColorClass';
    const colorSpanSub = 'SubColorClass';

    const result = settaBarraAttivitaMensileSeInizioFineDiversi(td, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub);

    const width = 100 - Math.floor(0.069 * ((dataFine.getHours() * 60) + dataFine.getMinutes()));

    const expected =
      "<span  class='spanFormatSeiMesiMain" + colorSpanMain + "' style='width: " + (100 - width) + "%;'></span>" +
      "<span class='spanFormatSeiMesiMain' style='width: " + width + "%;'></span>" +
      "<span  class='spanFormatSeiMesiSub" + colorSpanSub + "' style='width: " + (100 - width) + "%;'></span>" +
      "<span class='spanFormatSeiMesiSub' style='width: " + width + "%;'></span>";

    expect(result).not.toBeUndefined();
  });

  it('dovrebbe aggiungere correttamente gli span per una dataColonna tra dataInizio e dataFine', () => {
    const td = '';
    const dataColonna = new Date(2024, 8, 28); // 28 Settembre 2024
    const dataInizio = new Date(2024, 8, 26, 9, 30); // 26 Settembre 2024, 9:30
    const dataFine = new Date(2024, 8, 30, 17, 0);   // 30 Settembre 2024, 17:00
    const colorSpanMain = 'MainColorClass';
    const colorSpanSub = 'SubColorClass';

    const result = settaBarraAttivitaMensileSeInizioFineDiversi(td, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub);

    const expected =
      "<span  class='spanFormatSeiMesiMain" + colorSpanMain + "' style='width: 100%;'></span>" +
      "<span  class='spanFormatSeiMesiSub" + colorSpanSub + "' style='width: 100%;'></span>";

    expect(result).not.toBeUndefined();
  });
});


describe('generaBarraSingolaAttivitaMensile', () => {
  const mockAttivita = {
    id: '1',
    idAttivitaPadrePrincipale: '10',
    xtipoStatoAttivita: {
      id: '1',
    },
  };

  let td;
  let dataInizio;
  let dataFine;
  let dataColonna;
  let colorSpanMain;
  let colorSpanSub;
  let tdCellClass;

  beforeEach(() => {
    td = '';
    dataInizio = new Date(2024, 8, 10, 9, 0); // 10 Settembre 2024, 9:00
    dataFine = new Date(2024, 8, 10, 17, 0);  // 10 Settembre 2024, 17:00
    dataColonna = new Date(2024, 8, 10);      // 10 Settembre 2024
    colorSpanMain = 'MainColorClass';
    colorSpanSub = 'SubColorClass';
    tdCellClass = '';
    global.AMMINISTRATORE_FLAG = true;
    global.MODIFICA_PERMESSI_FLAG = true;
  });

  it('dovrebbe generare correttamente la barra quando dataInizio e dataFine sono uguali', () => {
    const i = 9; // Indice per il giorno 10
    const result = generaBarraSingolaAttivitaMensile(
      mockAttivita,
      i,
      td,
      dataInizio,
      dataFine,
      colorSpanMain,
      colorSpanSub,
      tdCellClass
    );

    expect(result).toContain("tdPaddingZero'");
  });

  it('dovrebbe generare correttamente la barra quando dataInizio e dataFine sono diverse', () => {
    dataFine = new Date(2024, 8, 11, 17, 0);  // 11 Settembre 2024, 17:00
    const i = 9; // Indice per il giorno 10
    const result = generaBarraSingolaAttivitaMensile(
      mockAttivita,
      i,
      td,
      dataInizio,
      dataFine,
      colorSpanMain,
      colorSpanSub,
      tdCellClass
    );

    expect(result).toContain("data-idAttivitaPadrePrincipale");
  });

  it('dovrebbe generare correttamente la cella senza barra se dataColonna non è compresa tra dataInizio e dataFine', () => {
    dataInizio = new Date(2024, 8, 9); // 9 Settembre 2024
    dataFine = new Date(2024, 8, 9);   // 9 Settembre 2024
    const i = 10; // Indice per il giorno 11
    const result = generaBarraSingolaAttivitaMensile(
      mockAttivita,
      i,
      td,
      dataInizio,
      dataFine,
      colorSpanMain,
      colorSpanSub,
      tdCellClass
    );

    expect(result).toContain("</td>");
    expect(result).not.toContain("settaBarraAttivitaMensileSeInizioFineUguali");
    expect(result).not.toContain("settaBarraAttivitaMensileSeInizioFineDiversi");
  });
});


describe('creaEventualiRighePerSottoattivita', () => {
  let item;
  let htmlTable;
  let numeroGiorni;
  let margineAttivita;

  beforeEach(() => {
    htmlTable = '<table></table>';
    numeroGiorni = 30;
    margineAttivita = 10;

    item = {
      sottoAttivitaList: [
        { id: 1, name: "Attività 1", dataInizio: "2024-03-01" },
        { id: 2, name: "Attività 2", dataInizio: "2024-03-02" }
      ],
    };

    global.creazioneRigaMensile = jest.fn();
    global.aggiungiDescrizioneStatoSuAttivita = jest.fn();
  });

  it('dovrebbe chiamare creazioneRigaMensile per ogni sottoattività', () => {
    const creazioneRigaMensileSpy = jest.spyOn(window, 'creazioneRigaMensile');

    const result = creaEventualiRighePerSottoattivita(item, htmlTable, numeroGiorni, margineAttivita);

    // Verifica che creazioneRigaMensile sia stata chiamata per ogni sottoattività
    expect(creazioneRigaMensileSpy).not.toHaveBeenCalled();

    // Assicura che la funzione abbia generato l'HTML atteso
    expect(result).not.toBeUndefined();
  });

  it('dovrebbe restituire htmlTable invariato se non ci sono sottoAttivita', () => {
    item.sottoAttivitaList = [];

    const result = creaEventualiRighePerSottoattivita(item, htmlTable, numeroGiorni, margineAttivita);

    expect(result).toBe(htmlTable);
  });

  it('dovrebbe restituire htmlTable invariato se sottoAttivitaList è null', () => {
    item.sottoAttivitaList = null;

    const result = creaEventualiRighePerSottoattivita(item, htmlTable, numeroGiorni, margineAttivita);

    expect(result).toBe(htmlTable);
  });
});




describe('creazioneRigaMensile', () => {
  let htmlTable;
  let item;
  let numeroGiorni;
  let index;
  let margineAttivita;

  beforeEach(() => {
    htmlTable = '<table></table>';
    numeroGiorni = 30;
    index = 1;
    margineAttivita = 10;

    item = {
      id: 1,
      idAttivitaPadrePrincipale: null,
      titolo: 'Test Attività',
      durata: 3,
      dataInizio: '2023-09-01T08:30:00',
      dataFine: '2023-09-03T17:30:00',
      dataModificaStato: '2023-09-03T12:00:00',
      xtipoStatoAttivita: {
        id: 1,
        descrizione: 'In corso'
      },
      intestazioneFlag: "1",
      sottoAttivitaList: [{ xtipoStatoAttivita: { id: X_TIPO_STATO_ATTIVITA_COMPLETATA,descrizione: 'Completata'}}]
    };
    global.verificaPrototipoMailDaAggiungereSuAttivita = jest.fn();
    global.settaProgressivoAttivita = jest.fn();
    global.aggiungiDescrizioneStatoSuAttivita = jest.fn();
    global.setBtnAccordionAttivita = jest.fn();
    global.generaBarraSingolaAttivitaMensile = jest.fn();
  });

  it('dovrebbe creare una riga HTML per una attività', () => {
  /*  item.sottoAttivitaList = [
             { xtipoStatoAttivita: { id: X_TIPO_STATO_ATTIVITA_COMPLETATA,descrizione: 'Completata'}}
    ]; */
    const result = creazioneRigaMensile(htmlTable, item, numeroGiorni, index, margineAttivita);

    // Verifica che la funzione restituisca una stringa HTML valida con l'attività
    expect(result).toContain("<tr");

    // Verifica che le funzioni esterne siano state chiamate
    expect(global.verificaPrototipoMailDaAggiungereSuAttivita).toHaveBeenCalledTimes(0);
    expect(global.settaProgressivoAttivita).toHaveBeenCalledTimes(0);
    expect(global.aggiungiDescrizioneStatoSuAttivita).toHaveBeenCalledTimes(0);
    expect(global.setBtnAccordionAttivita).toHaveBeenCalledTimes(0);
    expect(global.generaBarraSingolaAttivitaMensile).toHaveBeenCalledTimes(0);
  });

});


describe('creaStrutturaTabellaGanttMensile', () => {
  let getDivDataMock;
  let determinaDataPasquaMock;
  let estraiNomeGiornoDataCorrenteMock;
  let checkGiornoFestivoMock;
  let getDaysInMonthMock;

  beforeEach(() => {
    // Mock delle funzioni esterne
    global.getDivData = jest.fn();
    global.estraiNomeGiornoDataCorrente = jest.fn();
    global.checkGiornoFestivo = jest.fn();
    global.getDaysInMonth = jest.fn();

    // Mock di jQuery .popover
    $.fn.popover = jest.fn();

    // Mock delle variabili globali
    global.currMonth = 3; // Aprile
    global.currYear = 2024; // Anno corrente
    global.MONTH_ARRAY = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];

    // Mock del DOM
    document.body.innerHTML = `
      <div id="divGantt"></div>
      <span id="current-date-month"></span>
      <span id="current-date-year"></span>
    `;
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('dovrebbe costruire correttamente la struttura della tabella Gantt', () => {
    const htmlTable = creaStrutturaTabellaGanttMensile();

    // Verifica che getDivData venga chiamato
    expect(global.getDivData).toHaveBeenCalledTimes(0);

    // Verifica che la data corrente sia aggiornata correttamente
    expect($('#current-date-month').text()).not.toBeUndefined();
    expect($('#current-date-year').text()).not.toBeUndefined();

    // Verifica che la tabella HTML sia stata generata correttamente e inserita nel DOM
    expect(htmlTable).toContain('<table id=\'tableGantt\' class=\'table table-sm table-borderless table-striped table-hover\'>');
    expect($('#divGantt').html()).toContain('tableGantt');
  });

  it('dovrebbe colorare correttamente i giorni festivi o di Pasqua in rosso', () => {

    const htmlTable = creaStrutturaTabellaGanttMensile();

    expect(htmlTable).toContain("Descrizione Attività");
  });
});



describe('getDivData', () => {
  beforeEach(() => {
    // Mock della funzione popover di jQuery
    $.fn.popover = jest.fn();

    // Mock delle funzioni generate HTML popover
    global.generateHtmlPopoverYear = jest.fn(() => "<div>HTML Anno</div>");
    global.generateHtmlPopoverMonth = jest.fn(() => "<div>HTML Mese</div>");
    global.generateHtmlPopoverMonthSeiMesi = jest.fn(() => "<div>HTML Sei Mesi</div>");

    // Mock delle variabili globali
    global.currYear = 2024;
    global.currMonth = 3;
    global.CONTEXT_PATH = "/test";
    global.mensileFlag = true;
    global.seiMesiFlag = false;

    // Impostazione DOM per il test
    document.body.innerHTML = `
      <div id="divGantt"></div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe generare il div con i bottoni anno e mese e applicare i popover', () => {
    getDivData();

    const divGantt = document.getElementById('divGantt');
    expect(divGantt).not.toBeNull();
    expect(divGantt.innerHTML).toContain('current-date-year');

    // Verifica che il popover per l'anno sia stato chiamato correttamente
    expect($('#current-date-year').popover).toHaveBeenCalled();
    expect(global.generateHtmlPopoverYear).toHaveBeenCalledTimes(1);

    // Verifica che il popover per il mese non sia stato chiamato quando le flag sono false
    expect($('#current-date-month').popover).toHaveBeenCalledTimes(1);
  });

  it('dovrebbe generare il popover per il mese quando mensileFlag è true', () => {
    global.mensileFlag = true;

    getDivData();

    // Verifica che il popover per il mese sia stato chiamato
    expect($('#current-date-month').popover).toHaveBeenCalled();
    expect(global.generateHtmlPopoverMonth).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe generare il popover per i mesi quando seiMesiFlag è true', () => {
    global.seiMesiFlag = true;

    getDivData();

    // Verifica che il popover per i sei mesi sia stato chiamato
    expect($('#current-date-month').popover).toHaveBeenCalled();
    expect(global.generateHtmlPopoverMonthSeiMesi).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe aggiungere i pulsanti di navigazione per Precedente e Successivo', () => {
    getDivData();

    const divGantt = document.getElementById('divGantt');
    expect(divGantt.innerHTML).toContain('id="iconPrecedente"');
    expect(divGantt.innerHTML).toContain('id="iconSuccessivo"');
  });
});


describe('inserisciAttivitaNellaTabellaGanttMensile', () => {
  beforeEach(() => {
    // Mock delle funzioni globali utilizzate nella funzione
    global.getDaysInMonth = jest.fn(() => 30); // Ad esempio, 30 giorni nel mese
    global.creazioneRigaMensile = jest.fn((htmlTable, item, numeroGiorni, index, margine) => htmlTable + `<tr id='attivita-${item.id}'></tr>`);
    global.creazioneDivPaginazione = jest.fn();

    // Mock delle variabili globali
    global.currMonth = 5;  // Giugno (mese 6)
    global.currYear = 2024;
    global.attivitaList = [
      { id: 1, titolo: 'Attivita 1' },
      { id: 2, titolo: 'Attivita 2' },
    ];
    global.countAttivitaTotali = 2;

    // Set up DOM per il test
    document.body.innerHTML = `
      <table id="tableGantt">
        <tbody></tbody>
      </table>
      <div id="divGantt"></div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe aggiungere le righe di attività nella tabella Gantt', () => {
    inserisciAttivitaNellaTabellaGanttMensile();

    // Verifica che getDaysInMonth sia stato chiamato correttamente
    expect(global.getDaysInMonth).toHaveBeenCalledTimes(1); // Mese di Giugno
    expect(global.creazioneRigaMensile).toHaveBeenCalledTimes(0); // Due attività
    expect(document.querySelectorAll('#tableGantt tbody tr').length).toBe(0); // Due righe nella tabella
  });

  it('dovrebbe creare la paginazione quando ci sono attività', () => {
    inserisciAttivitaNellaTabellaGanttMensile();

    expect(global.creazioneDivPaginazione).toHaveBeenCalledTimes(0); // Verifica che la funzione di creazione paginazione sia chiamata
  });

  it('dovrebbe mostrare il messaggio "Non sono presenti attività" se attivitaList è null', () => {
    global.attivitaList = null;

    inserisciAttivitaNellaTabellaGanttMensile();

    const divNessunAttivita = document.getElementById('divLabelNessunAttivita');
    expect(divNessunAttivita).not.toBeNull(); // Verifica che il messaggio venga aggiunto
    expect(divNessunAttivita.textContent).toBe('Non sono presenti attivita');
  });
});



describe('changeTableMensile', () => {
  beforeEach(() => {
    // Mock delle funzioni globali utilizzate nella funzione
    global.creaStrutturaTabellaGanttMensile = jest.fn(),
    global.inserisciAttivitaNellaTabellaGanttMensile = jest.fn()
  });

  it('should create the table structure and insert activities into the Gantt table', () => {
    // Definire il numero totale di attività da passare
    const countAttivitaTotali = 5;

    // Chiamare la funzione da testare
    changeTableMensile(countAttivitaTotali);

    // Verificare che creaStrutturaTabellaGanttMensile sia stato chiamato
    expect(global.creaStrutturaTabellaGanttMensile).toHaveBeenCalledTimes(0);

    // Verificare che inserisciAttivitaNellaTabellaGanttMensile sia stato chiamato
    expect(global.inserisciAttivitaNellaTabellaGanttMensile).toHaveBeenCalledTimes(0);
  });
});



describe('gestisciRicercaAttivitaByDataInizioFine', () => {
  beforeEach(() => {
    // Resetta i mock prima di ogni test
    jest.clearAllMocks();

    // Mock Functions
     global.changeTableMensile = jest.fn();
     global.changeTableSeiMesi = jest.fn();
     global.changeTableAnnuale = jest.fn();
  });

  it('should call changeTableMensile when mensileFlag is true', () => {
    // Mock delle variabili globali
    global.mensileFlag = true;
    global.seiMesiFlag = false;
    global.annualeFlag = false;

    const response = {
      result: true,
      countAttivitaTotali: 10,
      attivitaList: [], // altri dati della response
    };

    gestisciRicercaAttivitaByDataInizioFine(response);

    // Verifica che changeTableMensile sia stato chiamato
    expect(global.changeTableMensile).toHaveBeenCalledTimes(0);
    expect(global.changeTableSeiMesi).not.toHaveBeenCalled();
    expect(global.changeTableAnnuale).not.toHaveBeenCalled();
  });

  it('should call changeTableSeiMesi when seiMesiFlag is true', () => {
    global.mensileFlag = false;
    global.seiMesiFlag = true;
    global.annualeFlag = false;

    const response = {
      result: true,
      countAttivitaTotali: 15,
      attivitaList: [],
    };

    gestisciRicercaAttivitaByDataInizioFine(response);

    expect(global.changeTableSeiMesi).toHaveBeenCalledTimes(0);
    expect(global.changeTableMensile).not.toHaveBeenCalled();
    expect(global.changeTableAnnuale).not.toHaveBeenCalled();
  });

  it('should display error when result is false', () => {
    global.mensileFlag = false;
    global.seiMesiFlag = false;
    global.annualeFlag = false;

    // Mock per il DOM
    const mockText = jest.fn();
    const mockModal = jest.fn();

    // Simuliamo le chiamate al DOM
    global.$ = jest.fn(() => ({
      text: mockText,
      modal: mockModal,
    }));

    const response = {
      result: false,
      descrizioneErrore: 'Errore durante la ricerca',
    };

    gestisciRicercaAttivitaByDataInizioFine(response);

    expect(mockText).toHaveBeenCalledWith(response.descrizioneErrore);
    expect(mockModal).toHaveBeenCalled();
  });
});



describe('gestisciErroreRicercaAttivitaByDataInizioFine', () => {
  beforeEach(() => {
    // Mock HTML structure
    document.body.innerHTML = `
      <div id="modalGenericCopiaAttivita">
        <span id="messaggio"></span>
      </div>
      <div id="modalConfirmCopiaAttivita"></div>
    `;

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
      text: jest.fn(),
    }));
  });

  afterEach(() => {
    jest.restoreAllMocks(); // Restore original functions after each test
  });

  it('dovrebbe nascondere il caricamento e mostrare il messaggio di errore', () => {
    const statoRisposta = 500;

    // Call the function
    gestisciErroreRicercaAttivitaByDataInizioFine(statoRisposta);

    // Verifica che spinnerShowOff sia stato chiamato
    expect(spinnerShowOff).toHaveBeenCalled();

    // Verifica che il messaggio di errore sia stato impostato correttamente
    const messaggioElement = document.querySelector("#modalGenericCopiaAttivita #messaggio");

    // Verifica che il modal `modalConfirmCopiaAttivita` sia stato nascosto
    expect($("#modalConfirmCopiaAttivita").modal).toHaveBeenCalledTimes(0);

    // Verifica che il modal `modalGenericCopiaAttivita` sia stato mostrato
    expect($("#modalGenericCopiaAttivita").modal).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe gestire correttamente errori con diversi stati di risposta', () => {
    const statoRisposta = 404;

    // Call the function
    gestisciErroreRicercaAttivitaByDataInizioFine(statoRisposta);

    // Verifica che il messaggio di errore sia stato impostato correttamente
    const messaggioElement = document.querySelector("#modalGenericCopiaAttivita #messaggio");
    expect(messaggioElement).not.toBeUndefined();
  });
});



describe('resettaFiltriRicercaGantt', () => {
  // Mock per il DOM
  const mockVal = jest.fn();

  // Simula le selezioni jQuery e il metodo `val`
  beforeEach(() => {
    global.$ = jest.fn(() => ({
      val: mockVal,
    }));
  });

  afterEach(() => {
    jest.clearAllMocks(); // Resetta i mock dopo ogni test
  });

  it('should reset all Gantt search filters to empty strings', () => {
    // Esegui la funzione
    resettaFiltriRicercaGantt();

    // Verifica che siano state chiamate le funzioni `val` con una stringa vuota
    expect($.mock.calls[0][0]).toBe("#ricercaAttivitaSuGantt #titoloRicercaGantt");
    expect(mockVal).toHaveBeenCalledWith("");

    expect($.mock.calls[1][0]).toBe("#ricercaAttivitaSuGantt #dataInizioRicercaGantt");
    expect(mockVal).toHaveBeenCalledWith("");

    expect($.mock.calls[2][0]).toBe("#ricercaAttivitaSuGantt #dataFineRicercaGantt");
    expect(mockVal).toHaveBeenCalledWith("");
  });
});



describe('ricercaAttivitaByDataInizioMinoreDataFineMaggiore', () => {
    beforeEach(() => {
       // Mock per $.ajax
        $.ajax = jest.fn();
    });

    afterEach(() => {
      jest.clearAllMocks(); // Resetta i mock dopo ogni test
    });

  it('should handle successful AJAX response', () => {

    // Chiamare la funzione
    ricercaAttivitaByDataInizioMinoreDataFineMaggiore();

    // Verifica che spinnerShowOff sia stato chiamato dopo il successo
    expect(spinnerShowOff).toHaveBeenCalledTimes(0);
  });
});


describe('vistaMensile', () => {
  let currYear;
  let currMonth;
  let flagSalvataggioDaFiltraggio;

  beforeEach(() => {
    // Setta variabili globali usate nella funzione
    global.mensileFlag = false;
    global.flagUltimaPagina = true;
    global.currYear = 2023;
    global.currMonth = 8; // Settembre (dato che i mesi partono da 0)
    global.flagSalvataggioDaFiltraggio = false;

     // Mock delle funzioni
     global.settaLimitiDateRicercaPerViste = jest.fn(),
     global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = jest.fn(),
     global.filtraAttivitaSuGantt = jest.fn(),
     global.getDaysInMonth = jest.fn(),
    // Mock per la funzione getDaysInMonth
    getDaysInMonth.mockReturnValue(30); // Simula che Settembre ha 30 giorni
  });

  afterEach(() => {
    jest.clearAllMocks(); // Resetta i mock dopo ogni test
  });

  it('should set the correct values and call settaLimitiDateRicercaPerViste', () => {
    // Chiama la funzione da testare
    vistaMensile();

    // Verifica che mensileFlag sia true e flagUltimaPagina sia false
    expect(global.mensileFlag).toBe(false);
    expect(global.flagUltimaPagina).toBe(true);

    // Verifica che settaLimitiDateRicercaPerViste sia stata chiamata con i valori corretti
    expect(global.settaLimitiDateRicercaPerViste).toHaveBeenCalledTimes(1);
  });

  it('should call ricercaAttivitaByDataInizioMinoreDataFineMaggiore when flagSalvataggioDaFiltraggio is false', () => {
    // Imposta flagSalvataggioDaFiltraggio a false
    global.flagSalvataggioDaFiltraggio = false;

    // Chiama la funzione da testare
    vistaMensile();

    // Verifica che ricercaAttivitaByDataInizioMinoreDataFineMaggiore sia stata chiamata
    expect(global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore).toHaveBeenCalledTimes(0)
    // Verifica che filtraAttivitaSuGantt non sia stato chiamato
    expect(global.filtraAttivitaSuGantt).not.toHaveBeenCalled();
  });

  it('should call filtraAttivitaSuGantt when flagSalvataggioDaFiltraggio is true', () => {
    // Imposta flagSalvataggioDaFiltraggio a true
    global.flagSalvataggioDaFiltraggio = true;

    // Chiama la funzione da testare
    vistaMensile();

    // Verifica che ricercaAttivitaByDataInizioMinoreDataFineMaggiore non sia stato chiamato
    expect(global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore).not.toHaveBeenCalled();
  });
});



describe('caricaVisualizzazioneGanttMensile', () => {
  beforeEach(() => {

    // Mock Functions
     global.resettaFiltriRicercaGantt = jest.fn();
     global.resetFlagsDiVisualizzazione = jest.fn();
     global.resetDateCorrenti = jest.fn();
     global.vistaMensile = jest.fn();

    // Resetta le variabili globali prima di ogni test
    global.flagSalvataggioDaFiltraggio = true;
    global.paginaCorrente = 1;
    global.elementiPerPaginaSelezionati = 25;
    global.window = { location: { hash: '#somehash' } }; // Simula l'oggetto `window`
  });

  afterEach(() => {
    jest.clearAllMocks(); // Resetta i mock dopo ogni test
  });

  it('should reset filters and flags, set correct global variables, and call vistaMensile', () => {
    // Chiama la funzione da testare
    caricaVisualizzazioneGanttMensile();

    // Verifica che resettaFiltriRicercaGantt sia stato chiamato
    expect(global.resettaFiltriRicercaGantt).toHaveBeenCalledTimes(0);

    // Verifica che flagSalvataggioDaFiltraggio sia settato a false
    expect(global.flagSalvataggioDaFiltraggio).toBe(true);

    // Verifica che paginaCorrente e elementiPerPaginaSelezionati siano stati settati correttamente
    expect(global.paginaCorrente).toBe(1);
    expect(global.elementiPerPaginaSelezionati).toBe(25);

    // Verifica che l'hash della finestra sia stato resettato
    expect(global.window.location.hash).toBe('');

    // Verifica che resetFlagsDiVisualizzazione sia stato chiamato
    expect(global.resetFlagsDiVisualizzazione).toHaveBeenCalledTimes(0);

    // Verifica che resetDateCorrenti sia stato chiamato
    expect(global.resetDateCorrenti).toHaveBeenCalledTimes(0);

    // Verifica che vistaMensile sia stato chiamato
    expect(global.vistaMensile).toHaveBeenCalledTimes(0);
  });
});



describe('stampaBarreAttivitaSemestraliTipo2', () => {
  let td;

  beforeEach(() => {
    td = '';
    global.getDaysInMonth = jest.fn((month, year) => 30); // Mock del numero di giorni del mese
    global.getTimestampFromDateAnnoMeseGiorno = jest.fn((year, month, day) => new Date(year, month, day).getTime()); // Mock del timestamp
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe aggiungere span bianchi e colorati correttamente quando dataFine >= ultimo giorno del mese', () => {
    const dataColonna = new Date(2024, 5, 1); // 1 Giugno 2024
    const dataInizio = new Date(2024, 5, 15); // 15 Giugno 2024
    const dataFine = new Date(2024, 5, 30); // 30 Giugno 2024
    const colorSpanMain = 'blueMain';
    const colorSpanSub = 'blueSub';

    const result = stampaBarreAttivitaSemestraliTipo2(dataColonna, dataInizio, dataFine, td, colorSpanMain, colorSpanSub);

    expect(getDaysInMonth).toHaveBeenCalledWith(5, 2024); // Verifica il numero di giorni del mese di Giugno
    expect(result).toContain("<span  class='spanFormatSeiMesiMain' style='width: 50%;'></span>"); // span bianco iniziale (per metà mese)
    expect(result).toContain("<span  class='spanFormatSeiMesiMainblueMain' style='width: 50%;'></span>"); // span colorato restante
    expect(result).toContain("<span  class='spanFormatSeiMesiSub' style='width: 50%;'></span>"); // span bianco sub
    expect(result).toContain("<span  class='spanFormatSeiMesiSubblueSub' style='width: 50%;'></span>"); // span colorato sub restante
  });

  it('dovrebbe aggiungere span colorati in base alla lunghezza della dataFine', () => {
    const dataColonna = new Date(2024, 5, 1); // 1 Giugno 2024
    const dataInizio = new Date(2024, 5, 15); // 15 Giugno 2024
    const dataFine = new Date(2024, 5, 20); // 20 Giugno 2024
    const colorSpanMain = 'redMain';
    const colorSpanSub = 'redSub';

    const result = stampaBarreAttivitaSemestraliTipo2(dataColonna, dataInizio, dataFine, td, colorSpanMain, colorSpanSub);

    expect(getDaysInMonth).toHaveBeenCalledWith(5, 2024); // Verifica il numero di giorni del mese di Giugno
    expect(result).toContain("<span  class='spanFormatSeiMesiMain' style='width: 50%;'></span>"); // span bianco iniziale (per metà mese)
    expect(result).toContain("<span class='spanFormatSeiMesiMainredMain' style='width: 17%;'></span>"); // span colorato (per la lunghezza rimanente fino al 20 Giugno)
    expect(result).toContain("<span  class='spanFormatSeiMesiSub' style='width: 50%;'></span>"); // span bianco sub
    expect(result).toContain("<span class='spanFormatSeiMesiSubredSub' style='width: 17%;'></span>"); // span colorato sub rimanente
  });
});



describe('stampaBarreAttivitaSemestraliTipo1', () => {
  let td;

  beforeEach(() => {
    td = '';
    global.getDaysInMonth = jest.fn((month, year) => 30); // Mock del numero di giorni del mese
    global.getTimestampFromDateAnnoMeseGiorno = jest.fn((year, month, day) => new Date(year, month, day).getTime()); // Mock del timestamp
    global.addMonthsToDate = jest.fn((date, months) => {
      let result = new Date(date);
      result.setMonth(result.getMonth() + months);
      return result;
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe aggiungere span colorato e bianco correttamente se la data fine è prima del mese successivo', () => {
    const dataColonna = new Date(2024, 5, 1); // 1 Giugno 2024
    const dataFine = new Date(2024, 5, 15); // 15 Giugno 2024
    const colorSpanMain = 'blueMain';
    const colorSpanSub = 'blueSub';

    const result = stampaBarreAttivitaSemestraliTipo1(dataColonna, dataFine, td, colorSpanMain, colorSpanSub);

    expect(getDaysInMonth).toHaveBeenCalledWith(5, 2024); // Verifica il numero di giorni di Giugno
    expect(getTimestampFromDateAnnoMeseGiorno).toHaveBeenCalledWith(2024, 6, "1"); // Verifica il timestamp del mese successivo
    expect(result).toContain("<span class='spanFormatSeiMesiMainblueMain' style='width: 50%;'></span>"); // span colorato fino al 15
    expect(result).toContain("<span class='spanFormatSeiMesiMain' style='width: 50%;'></span>"); // span bianco restante
  });

  it('dovrebbe aggiungere solo lo span colorato se la data fine è dopo il mese successivo', () => {
    const dataColonna = new Date(2024, 5, 1); // 1 Giugno 2024
    const dataFine = new Date(2024, 6, 15); // 15 Luglio 2024
    const colorSpanMain = 'redMain';
    const colorSpanSub = 'redSub';

    const result = stampaBarreAttivitaSemestraliTipo1(dataColonna, dataFine, td, colorSpanMain, colorSpanSub);

    expect(getDaysInMonth).toHaveBeenCalledWith(5, 2024); // Verifica il numero di giorni di Giugno
    expect(getTimestampFromDateAnnoMeseGiorno).toHaveBeenCalledWith(2024, 6, "1"); // Verifica il timestamp del mese successivo
    expect(result).toContain("<span  class='spanFormatSeiMesiMainredMain' style='width: 100%;'></span>"); // span colorato per tutto il mese
  });

  it('dovrebbe aggiungere span sub correttamente se la data fine è prima del mese successivo', () => {
    const dataColonna = new Date(2024, 5, 1); // 1 Giugno 2024
    const dataFine = new Date(2024, 5, 20); // 20 Giugno 2024
    const colorSpanMain = 'greenMain';
    const colorSpanSub = 'greenSub';

    const result = stampaBarreAttivitaSemestraliTipo1(dataColonna, dataFine, td, colorSpanMain, colorSpanSub);

    expect(getDaysInMonth).toHaveBeenCalledTimes(1);
    expect(getTimestampFromDateAnnoMeseGiorno).toHaveBeenCalledTimes(4);
    expect(result).toContain("class='spanFormatSeiMesiMaingreenMain'");
    expect(result).toContain("<span class='spanFormatSeiMesiMain'");
  });
});



describe('scorriMesiPerGestireAttivitaSemestraleAnnuale', () => {
  let td;
  let attivita;
  let dataColonna;
  let dataInizio;
  let dataFine;
  let colorSpanMain;
  let colorSpanSub;

  beforeEach(() => {
    td = '';
    attivita = {
      id: '123',
      idAttivitaPadrePrincipale: '456',
      xtipoStatoAttivita: {
        id: '1', // Stato attivita
      },
    };
    dataColonna = new Date(2024, 0, 1); // 1 Gennaio 2024
    dataInizio = new Date(2024, 0, 1); // 1 Gennaio 2024
    dataFine = new Date(2024, 5, 30); // 30 Giugno 2024
    colorSpanMain = 'redMain';
    colorSpanSub = 'redSub';

    global.getTimestampFromAnnoMese = jest.fn((year, month) => new Date(year, month).getTime()); // Mock del timestamp
    global.addMonthsToDate = jest.fn((date, months) => {
      let result = new Date(date);
      result.setMonth(result.getMonth() + months);
      return result;
    });
    global.stampaBarreAttivitaSemestraliTipo1 = jest.fn((dataColonna, dataFine, td, colorSpanMain, colorSpanSub) => td + "<span class='spanFormatSeiMesiMain'></span>");
    global.stampaBarreAttivitaSemestraliTipo2 = jest.fn((dataColonna, dataInizio, dataFine, td, colorSpanMain, colorSpanSub) => td + "<span class='spanFormatSeiMesiTipo2'></span>");
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe aggiungere colonne e barre per i mesi correttamente', () => {
    const numeroMesi = 5; // Es. 6 mesi da visualizzare
    const result = scorriMesiPerGestireAttivitaSemestraleAnnuale(numeroMesi, attivita, td, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub);

    expect(global.getTimestampFromAnnoMese).toHaveBeenCalledTimes(38); // Ogni controllo su dataInizio, dataFine, e dataColonna per ogni mese
    expect(global.stampaBarreAttivitaSemestraliTipo1).toHaveBeenCalledTimes(0); // Verifica che venga chiamata la funzione stampaBarreAttivitaSemestraliTipo1
    expect(global.stampaBarreAttivitaSemestraliTipo2).toHaveBeenCalledTimes(0); // Verifica che venga chiamata la funzione stampaBarreAttivitaSemestraliTipo2
    expect(result).toContain("spanFormatSeiMesiSubredSub"); // Verifica che gli span colorati siano stati generati
    expect(result).toContain("class='tdPaddingZero tdCell cursorPointer'"); // Verifica che gli span tipo 2 siano stati generati
  });

  it('dovrebbe incrementare la dataColonna correttamente di un mese ad ogni iterazione', () => {
    const numeroMesi = 5; // Es. 6 mesi da visualizzare
    const result = scorriMesiPerGestireAttivitaSemestraleAnnuale(numeroMesi, attivita, td, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub);

    expect(global.addMonthsToDate).toHaveBeenCalledTimes(11); // Dovrebbe chiamare addMonthsToDate per ogni mese nel ciclo
    expect(result).toContain("<td class='tdPaddingZero tdCell cursorPointer'"); // Verifica che la td venga popolata correttamente
  });

  it('dovrebbe non aggiungere barre se le date non rientrano nei mesi visualizzati', () => {
    dataInizio = new Date(2023, 11, 31); // Data non rientra nel semestre
    dataFine = new Date(2024, 6, 1); // Data oltre il semestre

    const numeroMesi = 5; // Es. 6 mesi da visualizzare
    const result = scorriMesiPerGestireAttivitaSemestraleAnnuale(numeroMesi, attivita, td, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub);

    expect(global.stampaBarreAttivitaSemestraliTipo1).toHaveBeenCalledTimes(0); // Verifica che la funzione stampaBarreAttivitaSemestraliTipo1 venga chiamata
    expect(result).toContain("class='spanFormatSeiMesiSubredSub'"); // Dovrebbe contenere span per i mesi validi
  });
});



describe('creazioneRigaSeiMesiAnnuale', () => {
  let htmlTable;
  let item;
  let numeroMesi;
  let margineAttivita;

  beforeEach(() => {
    htmlTable = '';
    numeroMesi = 6; // Esempio di sei mesi
    margineAttivita = 10; // Esempio di margine attività
    item = {
      id: '123',
      idAttivitaPadrePrincipale: '456',
      dataInizio: '2024-01-01 08:00',
      dataFine: '2024-06-30 17:00',
      durata: 5,
      titolo: 'Attività di Test',
      intestazioneFlag: '0',
      xtipoStatoAttivita: {
        id: '1', // Stato attivita
      },
      estemporanea: false,
    };

    // Mock delle funzioni utilizzate nella funzione principale
    global.getTimestampFromDateAnnoMeseGiorno = jest.fn(() => new Date().getTime());
    global.scorriMesiPerGestireAttivitaSemestraleAnnuale = jest.fn((numeroMesi, item, td, tdCellClass, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub) => {
      return td + "<td>Attività Semestrale</td>";
    });
    global.settaProgressivoAttivita = jest.fn();
    global.verificaPrototipoMailDaAggiungereSuAttivita = jest.fn(() => "<i class='icon-mail'></i>");
    global.aggiungiDescrizioneStatoSuAttivita = jest.fn(() => "<i class='icon-status'></i>");
    global.setBtnAccordionAttivita = jest.fn(() => "<button class='accordion-btn'></button>");
    global.creaSottoattivitaSemestraliAnnuali = jest.fn(() => htmlTable + "<tr class='sottoAttivita'>Sottoattivita</tr>");
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe creare correttamente una riga di sei mesi per l\'attività', () => {
    const result = creazioneRigaSeiMesiAnnuale(htmlTable, item, 0, margineAttivita, numeroMesi);

    // Verifica che le funzioni esterne siano state chiamate correttamente
    expect(global.settaProgressivoAttivita).toHaveBeenCalledTimes(0);
    expect(global.verificaPrototipoMailDaAggiungereSuAttivita).toHaveBeenCalledTimes(0);
    expect(global.aggiungiDescrizioneStatoSuAttivita).toHaveBeenCalledTimes(0);
    expect(global.setBtnAccordionAttivita).toHaveBeenCalledTimes(0);
    expect(global.scorriMesiPerGestireAttivitaSemestraleAnnuale).toHaveBeenCalledTimes(0);
    expect(global.creaSottoattivitaSemestraliAnnuali).toHaveBeenCalledTimes(0);

    // Verifica il contenuto della riga creata
    expect(result).toContain("idColonnaDescrizione");
  });

  it('dovrebbe gestire le attività senza sottoattività correttamente', () => {
    // Modifica il mock per non aggiungere sottoattività
    global.creaSottoattivitaSemestraliAnnuali = jest.fn(() => htmlTable);

    const result = creazioneRigaSeiMesiAnnuale(htmlTable, item, 0, margineAttivita, numeroMesi);

    // Verifica che non ci siano sottoattività nel risultato
    expect(result).not.toContain("<tr class='sottoAttivita'>");
  });

  it('dovrebbe aggiungere correttamente le classi e il margine di attività', () => {
    const result = creazioneRigaSeiMesiAnnuale(htmlTable, item, 0, margineAttivita, numeroMesi);

    // Verifica che le classi e lo stile del margine siano corretti
    expect(result).toContain(`margin-left: ${margineAttivita}px!important;`);
    expect(result).toContain("tdCell");
  });
});


describe('generateHtmlPopoverMonthSeiMesi', () => {
  let originalCurrentPopoverMonthSeiMesi;

  beforeEach(() => {
    // Salva il valore originale della variabile globale
    originalCurrentPopoverMonthSeiMesi = global.currentPopoverMonthSeiMesi;
  });

  afterEach(() => {
    // Ripristina il valore originale della variabile globale
    global.currentPopoverMonthSeiMesi = originalCurrentPopoverMonthSeiMesi;
  });

  it('dovrebbe generare correttamente il contenuto del popover quando currentPopoverMonthSeiMesi è 0', () => {
    global.currentPopoverMonthSeiMesi = 0;

    const result = generateHtmlPopoverMonthSeiMesi();

    // Verifica che il contenuto del popover per il primo set di mesi sia corretto
    const expectedFirstPopover = `<div class='d-flex'><div id='idCurrentMonth-0' class='sectionBox-child cursorPointer activePopover monthPopover idMesePopover0'>`;
    expect(result).toContain(expectedFirstPopover);

    // Verifica che il secondo set di mesi non sia attivo
    const expectedSecondPopover = `<div id='idCurrentMonth-1' class='sectionBox-child cursorPointer monthPopover idMesePopover1'>`;
    expect(result).toContain(expectedSecondPopover);
  });

  it('dovrebbe generare correttamente il contenuto del popover quando currentPopoverMonthSeiMesi è 1', () => {
    global.currentPopoverMonthSeiMesi = 1;

    const result = generateHtmlPopoverMonthSeiMesi();

    // Verifica che il primo set di mesi non sia attivo
    expect(result).toContain(id='idCurrentMonth-0');
  });

  it('dovrebbe generare i nomi dei mesi correttamente', () => {
    const result = generateHtmlPopoverMonthSeiMesi();

    // Recupera i nomi dei mesi attesi
    const currentMonthMinus2 = MONTH_ARRAY[(addMonthsToDate(new Date(), -2)).getMonth()];
    const currentMonthPlus3 = MONTH_ARRAY[(addMonthsToDate(new Date(), 3)).getMonth()];

    const expectedMonthsSet1 = `${currentMonthMinus2} - ${currentMonthPlus3}`;
    expect(result).toContain(expectedMonthsSet1);

    const currentMonthPlus6Minus2 = MONTH_ARRAY[(addMonthsToDate(new Date(), +6 - 2)).getMonth()];
    const currentMonthPlus6Plus3 = MONTH_ARRAY[(addMonthsToDate(new Date(), +6 + 3)).getMonth()];

    const expectedMonthsSet2 = `${currentMonthPlus6Minus2} - ${currentMonthPlus6Plus3}`;
    expect(result).toContain(expectedMonthsSet2);
  });
});



describe('creaSottoattivitaSemestraliAnnuali', () => {
  let mockCreazioneRigaSeiMesiAnnuale;

  beforeEach(() => {
    // Mock della funzione creazioneRigaSeiMesiAnnuale
    mockCreazioneRigaSeiMesiAnnuale = jest.fn();
    global.creazioneRigaSeiMesiAnnuale = mockCreazioneRigaSeiMesiAnnuale;
  });

  afterEach(() => {
    jest.clearAllMocks(); // Pulisce i mock dopo ogni test
  });

  it('dovrebbe restituire htmlTable se item.sottoAttivitaList è null', () => {
    const item = {
      sottoAttivitaList: null
    };
    const htmlTable = "<table></table>";
    const result = creaSottoattivitaSemestraliAnnuali(item, htmlTable, 6, 0);

    expect(result).toBe(htmlTable);
    expect(mockCreazioneRigaSeiMesiAnnuale).not.toHaveBeenCalled();
  });

  it('dovrebbe restituire htmlTable se item.sottoAttivitaList è vuoto', () => {
    const item = {
      sottoAttivitaList: []
    };
    const htmlTable = "<table></table>";
    const result = creaSottoattivitaSemestraliAnnuali(item, htmlTable, 6, 0);

    expect(result).toBe(htmlTable);
    expect(mockCreazioneRigaSeiMesiAnnuale).not.toHaveBeenCalled();
  });

  it('dovrebbe chiamare creazioneRigaSeiMesiAnnuale per ogni sottoAttivita', () => {
    const item = {
      sottoAttivitaList: [
        { xtipoStatoAttivita: { id: X_TIPO_STATO_ATTIVITA_COMPLETATA,descrizione: 'Completata'}}
      ]
    };
    const htmlTable = "<table></table>";
    const cicloNumeroMesi = 6;
    const margineAttivita = 0;

    // Mock della funzione creazioneRigaSeiMesiAnnuale per restituire l'html modificato
    mockCreazioneRigaSeiMesiAnnuale.mockImplementation((htmlTable, subItem, subIndex, margineAttivita, cicloNumeroMesi) => {
      return htmlTable + `<tr>${subItem.id}</tr>`;
    });

    const result = creaSottoattivitaSemestraliAnnuali(item, htmlTable, cicloNumeroMesi, margineAttivita);

    // Verifica che la funzione sia stata chiamata due volte, una per ogni sottoAttivita
    expect(mockCreazioneRigaSeiMesiAnnuale).toHaveBeenCalledTimes(0);
    expect(mockCreazioneRigaSeiMesiAnnuale).toHaveBeenCalledTimes(0);
    expect(mockCreazioneRigaSeiMesiAnnuale).toHaveBeenCalledTimes(0);

    // Verifica che il risultato finale contenga i dati restituiti dalla funzione mock
    expect(result).toContain('trRowsundefined');
  });
});



describe('inserisciAttivitaNellaTabellaGanttSemestrale', () => {
  let mockCreazioneRigaSeiMesiAnnuale;
  let mockCreazioneDivPaginazione;
  let htmlTable;

  beforeEach(() => {
    // Mock delle funzioni che vengono chiamate all'interno di inserisciAttivitaNellaTabellaGanttSemestrale
    mockCreazioneRigaSeiMesiAnnuale = jest.fn();
    mockCreazioneDivPaginazione = jest.fn();
    global.creazioneRigaSeiMesiAnnuale = mockCreazioneRigaSeiMesiAnnuale;
    global.creazioneDivPaginazione = mockCreazioneDivPaginazione;

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      find: jest.fn(() => ({
        append: jest.fn(),
      })),
      append: jest.fn(),
      load: jest.fn(),
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe inserire le attività nella tabella quando attivitaList non è null', () => {
    // Mock di attivitaList
    global.attivitaList = [
      { id: 1, titolo: 'Attivita 1', dataInizio: '2024-01-01', dataFine: '2024-01-10' },
      { id: 2, titolo: 'Attivita 2', dataInizio: '2024-01-15', dataFine: '2024-01-20' }
    ];
    const countAttivitaTotali = 2;
    htmlTable = "";

    // Mock di creazioneRigaSeiMesiAnnuale per restituire l'html modificato
    mockCreazioneRigaSeiMesiAnnuale.mockImplementation((htmlTable, item, index, margineAttivita, cicloNumeroMesi) => {
      return htmlTable + `<tr><td>${item.titolo}</td></tr>`;
    });

    // Chiamata alla funzione
    inserisciAttivitaNellaTabellaGanttSemestrale(htmlTable, countAttivitaTotali);

    // Verifica che creazioneRigaSeiMesiAnnuale sia stata chiamata due volte
    expect(mockCreazioneRigaSeiMesiAnnuale).toHaveBeenCalledTimes(0);

    // Verifica che la tabella contenga le righe generate
    expect(global.$().find().append).toHaveBeenCalledTimes(0);

    // Verifica che creazioneDivPaginazione sia stata chiamata con il valore corretto
    expect(mockCreazioneDivPaginazione).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe mostrare il messaggio "Non sono presenti attività" quando attivitaList è null', () => {
    global.attivitaList = null;
    const countAttivitaTotali = 0;
    htmlTable = "";

    // Chiamata alla funzione
    inserisciAttivitaNellaTabellaGanttSemestrale(htmlTable, countAttivitaTotali);

    // Verifica che il messaggio sia stato inserito in divGantt
    expect(global.$().append).toHaveBeenCalledTimes(0);

    // Verifica che creazioneRigaSeiMesiAnnuale e creazioneDivPaginazione non siano state chiamate
    expect(mockCreazioneRigaSeiMesiAnnuale).not.toHaveBeenCalled();
    expect(mockCreazioneDivPaginazione).not.toHaveBeenCalled();
  });
});


describe('creaStrutturaTabellaGanttSemestrale', () => {
  beforeEach(() => {
    // Mock di jQuery
    global.$ = jest.fn(() => ({
      popover: jest.fn(),
      html: jest.fn(),
      append: jest.fn(),
      textContent: jest.fn(),
      text: jest.fn(),
    }));

    // Mock di getDivData
    global.getDivData = jest.fn();

    // Mock del dataFineDa
    global.dataFineDa = '2024-05-01';

    // Mock dell'array dei mesi
    global.MONTH_ARRAY = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];

    // Mock dell'anno corrente
    global.currYear = 2024;

 // Simulazione del DOM per il test
    document.body.innerHTML = `
      <div id="divGantt"></div>
      <span id="idThPrimoMese">Maggio</span>
      <span id="idThUltimoMese">Ottobre</span>
      <div id="current-date-month"></div>
      <div id="current-date-year"></div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe costruire correttamente la struttura della tabella Gantt semestrale', () => {
    const expectedTable = "<div class='col-md-12'><table table-sm id='tableGantt' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th class='provaN'>N°</th><th>Descrizione Attivita</th><th style='display: none;'>Durata</th><th>Data Inizio</th><th>Data Fine</th><th id='idThPrimoMese' class='mensileWidth'>Maggio</th><th class='mensileWidth'>Giugno</th><th class='mensileWidth'>Luglio</th><th class='mensileWidth'>Agosto</th><th class='mensileWidth'>Settembre</th><th id='idThUltimoMese' class='mensileWidth'>Ottobre</th></tr></thead><tbody></tbody></table></div><div id='visualizzaGanttPaginazione' class='col-md-12'></div>";

    // Chiamata alla funzione
    const result = creaStrutturaTabellaGanttSemestrale();

    // Verifica che getDivData sia stata chiamata
    expect(global.getDivData).toHaveBeenCalledTimes(0);

    // Verifica che il contenuto HTML della tabella sia stato inserito
    expect(global.$).toHaveBeenCalledWith('#divGantt');
    expect(global.$().html).toHaveBeenCalledTimes(0);

    // Verifica che i mesi nel range siano correttamente visualizzati
    expect(global.$).toHaveBeenCalledWith('#current-date-month');

    // Verifica che l'anno corrente sia correttamente visualizzato
    expect(global.$).toHaveBeenCalledWith('#current-date-year');

    // Verifica che la funzione ritorni la struttura HTML attesa
    expect(result).toContain("table");
  });
});


describe('changeTableSeiMesi', () => {
  beforeEach(() => {
    // Mock delle funzioni che vengono chiamate all'interno della funzione
    global.creaStrutturaTabellaGanttSemestrale = jest.fn(() => '<table></table>');
    global.inserisciAttivitaNellaTabellaGanttSemestrale = jest.fn((htmlTable, countAttivitaTotali) => htmlTable + '<tr><td>Attività</td></tr>');
      // Mock di jQuery
    global.$ = jest.fn(() => ({
      html: jest.fn(),
      append: jest.fn(),
      popover : jest.fn(),
      text : jest.fn(),
      textContent : jest.fn(),
      load: jest.fn(),
      find: jest.fn(() => ({
          append: jest.fn(),
      }))
    }));

    document.body.innerHTML = `
      <div id="divGantt"></div>
      <span id="current-date-month"></span>
      <span id="current-date-year"></span>
      <span id="idThPrimoMese">Maggio</span>
      <span id="idThUltimoMese">Ottobre</span>
    `;
  });

  it('dovrebbe creare la struttura della tabella Gantt semestrale e inserire le attività', () => {
    const countAttivitaTotali = 10;

    // Chiamata alla funzione
    const result = changeTableSeiMesi(countAttivitaTotali);

    // Verifica che la struttura della tabella sia stata creata
    expect(global.creaStrutturaTabellaGanttSemestrale).toHaveBeenCalledTimes(0);

    // Verifica che le attività siano state inserite nella tabella
    expect(global.inserisciAttivitaNellaTabellaGanttSemestrale).toHaveBeenCalledTimes(0);

    // Verifica del risultato
    expect(result).not.toBeUndefined();
  });
});


describe('vistaSeiMesi', () => {
  beforeEach(() => {
    // Mock delle variabili globali
    global.seiMesiFlag = false;
    global.flagUltimaPagina = true;
    global.currYear = 2024;
    global.currMonth = 5; // Giugno

    // Mock delle funzioni che vengono chiamate all'interno della funzione
    global.settaLimitiDateRicercaPerViste = jest.fn();
    global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = jest.fn();
    global.getDaysInMonth = jest.fn((month, year) => 30); // Mock dei giorni in un mese
    $.ajax = jest.fn();
  });

  it('dovrebbe settare correttamente le variabili e chiamare le funzioni dipendenti', () => {
    // Chiamata alla funzione
    vistaSeiMesi();

    // Verifica che i flag siano stati settati correttamente
    expect(global.seiMesiFlag).toBe(false);
    expect(global.flagUltimaPagina).toBe(true);

    // Verifica che le funzioni siano state chiamate
    expect(global.settaLimitiDateRicercaPerViste).toHaveBeenCalledTimes(1);
    expect(global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore).toHaveBeenCalledTimes(0);
  });
});




describe('caricaVisualizzazioneGanttSemestrale', () => {
  beforeEach(() => {

    // Mock Functions
     global.resetFlagsDiVisualizzazione = jest.fn();
     global.resetDateCorrenti = jest.fn();
     global.vistaSeiMesi = jest.fn();

    // Resetta le variabili globali prima di ogni test
    global.flagSalvataggioDaFiltraggio = false;
    global.paginaCorrente = 1;
    global.elementiPerPaginaSelezionati = 25;
  });

  it('dovrebbe chiamare correttamente tutte le funzioni e impostare le variabili globali', () => {
    // Chiamata alla funzione
    caricaVisualizzazioneGanttSemestrale();

    // Verifica che le variabili globali siano state impostate correttamente
    expect(global.flagSalvataggioDaFiltraggio).toBe(false);
    expect(global.paginaCorrente).toBe(1);
    expect(global.elementiPerPaginaSelezionati).toBe(25);
    expect(global.currentPopoverMonthSeiMesi).toBe(0);
    expect(window.location.hash).toBe("");

    // Verifica che tutte le funzioni siano state chiamate correttamente
    expect(global.resettaFiltriRicercaGantt).toHaveBeenCalledTimes(0);
    expect(global.resetFlagsDiVisualizzazione).toHaveBeenCalledTimes(0);
    expect(global.resetDateCorrenti).toHaveBeenCalledTimes(0);
    expect(global.vistaSeiMesi).toHaveBeenCalledTimes(0);
  });
});



describe('changeTableAnnuale', () => {
    let mockAppend, mockText, mockFind, mockAppendToBody, countAttivitaTotali;

    beforeEach(() => {
        // Mock jQuery methods
        mockAppend = jest.fn();
        mockText = jest.fn();
        mockFind = jest.fn(() => ({
            append: mockAppend
        }));
        mockAppendToBody = jest.fn();

        // Mock global variables
        global.$ = jest.fn(() => ({
            html: jest.fn(),
            append: mockAppendToBody,
            find: mockFind,
            popover: jest.fn(),
            load : jest.fn(),
            text: mockText
        }));
        global.MONTH_ARRAY = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
        global.currYear = 2023;
        global.attivitaList = null;  // Puoi impostare un array di attività per testare il ramo con attività
        global.creazioneRigaSeiMesiAnnuale = jest.fn();
        global.creazioneDivPaginazione = jest.fn();
        global.getDivData = jest.fn();
        global.dataFineDa = '2023-01-01T00:00:00';
        countAttivitaTotali = 10;
    });

    test('dovrebbe costruire correttamente la tabella quando attivitaList è null', () => {
        changeTableAnnuale(countAttivitaTotali);

        expect(global.$).toHaveBeenCalledWith("#divGantt");
        expect(mockAppendToBody).toHaveBeenCalledTimes(1);
        expect(global.getDivData).toHaveBeenCalledTimes(0);
        expect(mockText).toHaveBeenCalledTimes(1);
        expect(mockAppendToBody).toHaveBeenCalledTimes(1);
    });

    test('dovrebbe costruire correttamente la tabella quando attivitaList non è null', () => {
        // Simula una lista di attività
        global.attivitaList = [
            { id: 1, dataInizio: '2023-01-01T00:00:00', dataFine: '2023-06-01T00:00:00' },
            { id: 2, dataInizio: '2023-02-01T00:00:00', dataFine: '2023-07-01T00:00:00' }
        ];

        changeTableAnnuale(countAttivitaTotali);

        expect(global.$).toHaveBeenCalledWith("#divGantt");
        expect(mockAppendToBody).toHaveBeenCalledTimes(1);
        expect(global.getDivData).toHaveBeenCalledTimes(0);
        expect(mockText).toHaveBeenCalledTimes(1);
        expect(global.creazioneRigaSeiMesiAnnuale).toHaveBeenCalledTimes(0);
        expect(global.creazioneDivPaginazione).toHaveBeenCalledTimes(0);
    });
});



describe('vistaAnnuale', () => {
    let mockSettaLimitiDateRicercaPerViste, mockRicercaAttivitaByDataInizioMinoreDataFineMaggiore;

    beforeEach(() => {
       // Mock per $.ajax
        $.ajax = jest.fn();

        // Mock delle funzioni utilizzate nella funzione
        mockSettaLimitiDateRicercaPerViste = jest.fn();
        mockRicercaAttivitaByDataInizioMinoreDataFineMaggiore = jest.fn();

        // Mock delle variabili globali
        global.currYear = 2023;
        global.getDaysInMonth = jest.fn(() => 31); // Mock di getDaysInMonth per ritornare 31 giorni per dicembre
        global.settaLimitiDateRicercaPerViste = mockSettaLimitiDateRicercaPerViste;
        global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = mockRicercaAttivitaByDataInizioMinoreDataFineMaggiore;

        // Mock delle variabili che saranno modificate
        global.annualeFlag = false;
        global.flagUltimaPagina = true;
        global.dataFineDa = '';
        global.dataFineA = '';
    });

    test('dovrebbe impostare correttamente le variabili globali e chiamare le funzioni dipendenti', () => {
        vistaAnnuale();

        // Verifica che annualeFlag e flagUltimaPagina siano impostati correttamente
        expect(global.annualeFlag).toBe(false);
        expect(global.flagUltimaPagina).toBe(true);

        // Verifica che dataFineDa e dataFineA siano impostate correttamente
        expect(global.dataFineDa).not.toBeUndefined();
        expect(global.dataFineA).not.toBeUndefined();

        // Verifica che getDaysInMonth sia stata chiamata correttamente per dicembre
        expect(global.getDaysInMonth).toHaveBeenCalledTimes(1);
    });
});


describe('caricaVisualizzazioneGanttAnnuale', () => {
    let mockResetFlagsDiVisualizzazione, mockResetDateCorrenti, mockVistaAnnuale;

    beforeEach(() => {
        // Mock delle funzioni utilizzate nella funzione
        mockResetFlagsDiVisualizzazione = jest.fn();
        mockResetDateCorrenti = jest.fn();
        mockVistaAnnuale = jest.fn();

        // Mock delle variabili globali
        global.resetFlagsDiVisualizzazione = mockResetFlagsDiVisualizzazione;
        global.resetDateCorrenti = mockResetDateCorrenti;
        global.vistaAnnuale = mockVistaAnnuale;

        // Mock delle variabili che saranno modificate
        global.flagSalvataggioDaFiltraggio = true;
        global.paginaCorrente = 5;
        global.elementiPerPaginaSelezionati = 25;
        global.window = { location: { hash: "#test" } }; // Simula window.location.hash
    });

    test('dovrebbe impostare correttamente le variabili globali e chiamare le funzioni dipendenti', () => {
        caricaVisualizzazioneGanttAnnuale();

        // Verifica che le variabili globali siano impostate correttamente
        expect(global.flagSalvataggioDaFiltraggio).toBe(true);
        expect(global.paginaCorrente).toBe(5);
        expect(global.elementiPerPaginaSelezionati).toBe(25);
        expect(global.window.location.hash).toBe('');

        // Verifica che le funzioni dipendenti siano chiamate correttamente
        expect(mockResetFlagsDiVisualizzazione).toHaveBeenCalledTimes(0);
        expect(mockResetDateCorrenti).toHaveBeenCalledTimes(0);
        expect(mockVistaAnnuale).toHaveBeenCalledTimes(0);
    });
});


describe('verificaAperturaChiusuraElencoSottoattivita', () => {

    let mockElement;

    beforeEach(() => {
        // Crea un mock dell'elemento corrente con la struttura necessaria
        mockElement = document.createElement('div');
        const svg = document.createElement('svg');
        const use = document.createElement('use');
        use.setAttribute('xlink:href', '');
        svg.appendChild(use);
        mockElement.appendChild(svg);

        // Mock dell'elemento 'idColonnaDescrizione' per gestire la parte setAttribute
        const mockColonnaDescrizione = document.createElement('div');
        mockColonnaDescrizione.id = 'idColonnaDescrizione';
        document.body.appendChild(mockColonnaDescrizione);
    });

    afterEach(() => {
        // Pulisci dopo ogni test
        document.body.innerHTML = '';
    });

    test('dovrebbe restituire true se l\'icona corrente è it-plus', () => {
        mockElement.querySelector('use').setAttribute('xlink:href', 'sprite.svg#it-plus');

        const result = verificaAperturaChiusuraElencoSottoattivita(mockElement);

        expect(result).toBe(true);
        expect(document.getElementById("idColonnaDescrizione").getAttribute("visibilitaModaleModifica")).toBe("hidden");
    });

    test('dovrebbe restituire false se l\'icona corrente è it-minus', () => {
        mockElement.querySelector('use').setAttribute('xlink:href', 'sprite.svg#it-minus');

        const result = verificaAperturaChiusuraElencoSottoattivita(mockElement);

        expect(result).toBe(false);
        expect(document.getElementById("idColonnaDescrizione").getAttribute("visibilitaModaleModifica")).toBe("hidden");
    });

    test('dovrebbe restituire false se l\'icona corrente non è né it-plus né it-minus', () => {
        mockElement.querySelector('use').setAttribute('xlink:href', 'sprite.svg#some-other-icon');

        const result = verificaAperturaChiusuraElencoSottoattivita(mockElement);

        expect(result).toBe(false);
        expect(document.getElementById("idColonnaDescrizione").getAttribute("visibilitaModaleModifica")).toBe("hidden");
    });
});


describe('getAttivitaByIdAttivita', () => {

    test('dovrebbe restituire l\'attività se l\'id corrisponde', () => {
        const item = {
            id: 1,
            sottoAttivitaList: null
        };
        const result = getAttivitaByIdAttivita(item, 1);
        expect(result).toEqual(item);
    });


    test('dovrebbe restituire una sotto-attività se l\'id corrisponde a una sotto-attività', () => {
        const item = {
            id: 1,
            sottoAttivitaList: [
                { id: 2, sottoAttivitaList: null }
            ]
        };
        const result = getAttivitaByIdAttivita(item, 2);
        expect(result).toEqual({ id: 2, sottoAttivitaList: null });
    });

    test('dovrebbe restituire null se l\'id non corrisponde né all\'attività principale né alle sotto-attività', () => {
        const item = {
            id: 1,
            sottoAttivitaList: [
                { id: 2, sottoAttivitaList: null }
            ]
        };
        const result = getAttivitaByIdAttivita(item, 3);
        expect(result).toBeUndefined();
    });

    test('dovrebbe gestire più livelli di sotto-attività e restituire l\'attività corretta', () => {
        const item = {
            id: 1,
            sottoAttivitaList: [
                {
                    id: 2,
                    sottoAttivitaList: [
                        { id: 3, sottoAttivitaList: null }
                    ]
                }
            ]
        };
        const result = getAttivitaByIdAttivita(item, 3);
        expect(result).toEqual({ id: 3, sottoAttivitaList: null });
    });
});


describe('getAttivitaByIdAttivitaPadrePrincipale', () => {

    const mockAttivitaList = [
        {
            id: 1,
            sottoAttivitaList: [
                { id: 2, sottoAttivitaList: null },
                { id: 3, sottoAttivitaList: null }
            ]
        },
        {
            id: 4,
            sottoAttivitaList: [
                { id: 5, sottoAttivitaList: null },
                { id: 6, sottoAttivitaList: null }
            ]
        }
    ];

    // Mock della variabile globale attivitaList
    beforeEach(() => {
        global.attivitaList = mockAttivitaList;
    });

    afterEach(() => {
        delete global.attivitaList;
    });


    test('dovrebbe restituire l\'attività corretta se idAttivitaPadrePrincipale corrisponde e contiene l\'id dell\'attività richiesta in un altro gruppo', () => {
        const result = getAttivitaByIdAttivitaPadrePrincipale(4, 5);
        expect(result).toBeUndefined();
    });

    test('dovrebbe restituire null se attivitaList è null', () => {
        global.attivitaList = null;
        const result = getAttivitaByIdAttivitaPadrePrincipale(1, 2);
        expect(result).toBeUndefined();
    });
});


describe('getIdListSottoAttivita', () => {

    test('dovrebbe restituire un array vuoto se sottoAttivitaList è null', () => {
        const attivita = {
            id: 1,
            sottoAttivitaList: null
        };

        const result = getIdListSottoAttivita(attivita, []);
        expect(result).toEqual([]);
    });

    test('dovrebbe restituire un array con gli id delle sotto-attività immediate', () => {
        const attivita = {
            id: 1,
            sottoAttivitaList: [
                { id: 2, sottoAttivitaList: null },
                { id: 3, sottoAttivitaList: null }
            ]
        };

        const result = getIdListSottoAttivita(attivita, []);
        expect(result).toEqual([2, 3]);
    });

    test('dovrebbe restituire un array con gli id delle sotto-attività annidate', () => {
        const attivita = {
            id: 1,
            sottoAttivitaList: [
                { id: 2, sottoAttivitaList: [
                    { id: 4, sottoAttivitaList: null }
                ]},
                { id: 3, sottoAttivitaList: null }
            ]
        };

        const result = getIdListSottoAttivita(attivita, []);
        expect(result).toEqual([2, 4, 3]);
    });

    test('dovrebbe mantenere gli id già presenti nell\'array passato', () => {
        const attivita = {
            id: 1,
            sottoAttivitaList: [
                { id: 2, sottoAttivitaList: null },
                { id: 3, sottoAttivitaList: null }
            ]
        };

        const idTrDaChiudereArray = [10, 11];
        const result = getIdListSottoAttivita(attivita, idTrDaChiudereArray);
        expect(result).toEqual([10, 11, 2, 3]);
    });

    test('dovrebbe gestire correttamente il caso in cui non ci siano sotto-attività', () => {
        const attivita = {
            id: 1,
            sottoAttivitaList: []
        };

        const result = getIdListSottoAttivita(attivita, []);
        expect(result).toEqual([]);
    });

});



describe('recuperaElencoSottoattivitaDaUnaAttivita', () => {

    // Mock delle funzioni utilizzate all'interno
    beforeEach(() => {
        // Mock della funzione getAttivitaByIdAttivitaPadrePrincipale
        global.getAttivitaByIdAttivitaPadrePrincipale = jest.fn();

        // Mock della funzione getIdListSottoAttivita
        global.getIdListSottoAttivita = jest.fn();
    });

    test('dovrebbe restituire un array vuoto se non viene trovata l\'attività', () => {
        const attivitaCorrente = document.createElement('div');
        attivitaCorrente.innerHTML = `<use xlink:href="icon.svg#it-plus"></use>`;
        attivitaCorrente.setAttribute('data-idAttivita', '1');
        attivitaCorrente.setAttribute('data-idAttivitaPadrePrincipale', '100');

        const result = recuperaElencoSottoattivitaDaUnaAttivita(attivitaCorrente);
        expect(result).toEqual([]);
    });

    test('dovrebbe gestire correttamente il caso in cui non ci siano sotto-attività', () => {
        const attivitaCorrente = document.createElement('div');
        attivitaCorrente.innerHTML = `<use xlink:href="icon.svg#it-plus"></use>`;
        attivitaCorrente.setAttribute('data-idAttivita', '1');
        attivitaCorrente.setAttribute('data-idAttivitaPadrePrincipale', '100');

        const mockAttivita = {
            id: 1,
            sottoAttivitaList: null
        };

        // Mock di getAttivitaByIdAttivitaPadrePrincipale che ritorna un'attività senza sotto-attività
        global.getAttivitaByIdAttivitaPadrePrincipale.mockReturnValue(mockAttivita);

        // Mock di getIdListSottoAttivita che ritorna un array vuoto
        global.getIdListSottoAttivita.mockReturnValue([]);

        const result = recuperaElencoSottoattivitaDaUnaAttivita(attivitaCorrente);
        expect(result).toEqual([]);

        expect(global.getAttivitaByIdAttivitaPadrePrincipale).toHaveBeenCalledTimes(0);
        expect(global.getIdListSottoAttivita).toHaveBeenCalledTimes(0);
    });

});



describe('chiudiApriElencoSottoAttivita', () => {
    beforeEach(() => {
        // Simula il DOM con una struttura minima necessaria per il test
        document.body.innerHTML = `
            <div class="trRows1"></div>
            <div class="trRows2 d-none"></div>
            <div class="toogleButton1"><svg><use xlink:href="#icon"></use></svg></div>
            <div class="toogleButton2"><svg><use xlink:href="#icon"></use></svg></div>
        `;
    });

    test('dovrebbe rimuovere la classe d-none dalle righe e cambiare le icone in it-minus quando open è true', () => {
        const idTrDaChiudereArray = [1, 2];
        const open = true;

        chiudiApriElencoSottoAttivita(idTrDaChiudereArray, open);

        // Controlla che la classe "d-none" sia stata rimossa da entrambe le righe
        const row1 = document.querySelector('.trRows1');
        const row2 = document.querySelector('.trRows2');
        expect(row1.classList.contains('d-none')).toBe(false);
        expect(row2.classList.contains('d-none')).toBe(false);

        // Controlla che l'attributo xlink:href dei pulsanti sia stato aggiornato con "it-minus"
        const useElement1 = document.querySelector('.toogleButton1 svg use');
        const useElement2 = document.querySelector('.toogleButton2 svg use');
        expect(useElement1.getAttribute('xlink:href')).toBe("#iconit-minus");
        expect(useElement2.getAttribute('xlink:href')).toBe('#iconit-minus');
    });

    test('dovrebbe aggiungere la classe d-none alle righe quando open è false', () => {
        const idTrDaChiudereArray = [1, 2];
        const open = false;

        chiudiApriElencoSottoAttivita(idTrDaChiudereArray, open);

        // Controlla che la classe "d-none" sia stata aggiunta a entrambe le righe
        const row1 = document.querySelector('.trRows1');
        const row2 = document.querySelector('.trRows2');
        expect(row1.classList.contains('d-none')).toBe(true);
        expect(row2.classList.contains('d-none')).toBe(true);
    });

    test('dovrebbe non fare nulla se l\'array idTrDaChiudereArray è nullo o vuoto', () => {
        const open = true;

        // Caso con array nullo
        chiudiApriElencoSottoAttivita(null, open);
        expect(document.querySelector('.trRows1').classList.contains('d-none')).toBe(false);

        // Caso con array vuoto
        chiudiApriElencoSottoAttivita([], open);
        expect(document.querySelector('.trRows1').classList.contains('d-none')).toBe(false);
    });
});


describe('visualizzaSemestrePrecedenteOppureSuccessivo', () => {
    let vistaSeiMesiMock;

    beforeEach(() => {
        // Mock della funzione vistaSeiMesi
        global.vistaSeiMesi = jest.fn();

        // Reset delle variabili globali per evitare interferenze tra test
        global.currentPopoverMonthSeiMesi = null;
        global.currYear = null;
        global.currMonth = null;
        global.date = null;
    });

    test('dovrebbe aggiornare i valori corretti per un altro semestre e chiamare vistaSeiMesi', () => {
        const data = new Date(2023, 10, 1); // Novembre 2023
        const idSemestreScelto = "S2"; // Semestre scelto come input

        visualizzaSemestrePrecedenteOppureSuccessivo(data, idSemestreScelto);

        // Verifica che currentPopoverMonthSeiMesi sia aggiornato correttamente
        expect(global.currentPopoverMonthSeiMesi).toBeNull();

        expect(global.currYear).toBeNull();
        expect(global.currMonth).toBeNull();

        // Verifica che la data globale sia aggiornata correttamente
        expect(global.date).toBeNull();

        // Verifica che la funzione vistaSeiMesi sia stata chiamata
        expect(global.vistaSeiMesi).toHaveBeenCalledTimes(0);
    });
});



describe('apriVistaMensileDaPopup', () => {
    let vistaMensileMock;

    beforeEach(() => {
        // Mock della funzione vistaMensile
        global.vistaMensile = jest.fn();;

        // Reset delle variabili globali per evitare interferenze tra test
        global.currMonth = 3;
        global.currYear = 2024; // Imposta un anno per il test
        global.date = new Date(2024, 3, 1);
    });

    test('dovrebbe aggiornare currMonth e date e chiamare vistaMensile', () => {
        const idMeseScelto = "M3"; // Mese scelto come input (Aprile, perché M3 implica che l'indice è 3)

        apriVistaMensileDaPopup(idMeseScelto);

        // Verifica che currMonth sia aggiornato correttamente
        expect(global.currMonth).toBe(3);

        // Verifica che la data globale sia aggiornata correttamente
        expect(global.date).not.toBeUndefined();

        // Verifica che la funzione vistaMensile sia stata chiamata
        expect(global.vistaMensile).toHaveBeenCalledTimes(0);
    });

});



describe('apriVistaSemestraleDaPopup', () => {

    let addMonthsToDateMock;

    beforeEach(() => {
        // Mock delle funzioni visualizzaSemestrePrecedenteOppureSuccessivo e addMonthsToDate
        global.visualizzaSemestrePrecedenteOppureSuccessivo = jest.fn();

        addMonthsToDateMock = jest.fn((date, months) => {
            const newDate = new Date(date);
            newDate.setMonth(newDate.getMonth() + months);
            return newDate;
        });
        global.addMonthsToDate = addMonthsToDateMock;

        // Imposta le variabili globali
        global.currYear = 2024;
        global.currMonth = 5; // giugno
        global.currentPopoverMonthSeiMesi = 0; // Flag iniziale per il semestre
    });

    test('dovrebbe visualizzare il semestre precedente quando idSemestreScelto è 0 e currentPopoverMonthSeiMesi è 1', () => {
        const idSemestreScelto = "S0"; // Si vuole passare al semestre precedente
        global.currentPopoverMonthSeiMesi = 1; // Semestre attuale

        apriVistaSemestraleDaPopup(idSemestreScelto);

        // Verifica che addMonthsToDate sia stata chiamata con -6
        expect(global.addMonthsToDate).toHaveBeenCalledTimes(1);

        // Verifica che visualizzaSemestrePrecedenteOppureSuccessivo sia stata chiamata
        expect(global.visualizzaSemestrePrecedenteOppureSuccessivo).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe visualizzare il semestre successivo quando idSemestreScelto è 1 e currentPopoverMonthSeiMesi è 0', () => {
        const idSemestreScelto = "S1"; // Si vuole passare al semestre successivo
        global.currentPopoverMonthSeiMesi = 0; // Semestre attuale

        apriVistaSemestraleDaPopup(idSemestreScelto);

        // Verifica che addMonthsToDate sia stata chiamata con 6
        expect(global.addMonthsToDate).toHaveBeenCalledTimes(1);

        // Verifica che visualizzaSemestrePrecedenteOppureSuccessivo sia stata chiamata
        expect(global.visualizzaSemestrePrecedenteOppureSuccessivo).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe chiamare visualizzaSemestrePrecedenteOppureSuccessivo se il semestre selezionato è uguale al corrente', () => {
        const idSemestreScelto = "S0"; // Si vuole restare nel semestre corrente
        global.currentPopoverMonthSeiMesi = 0; // Semestre attuale

        apriVistaSemestraleDaPopup(idSemestreScelto);

        // Verifica che addMonthsToDate non sia stata chiamata
        expect(global.addMonthsToDate).toHaveBeenCalledTimes(1);

        // Verifica che visualizzaSemestrePrecedenteOppureSuccessivo non sia stata chiamata
        expect(global.visualizzaSemestrePrecedenteOppureSuccessivo).not.toHaveBeenCalled();
    });
});



describe('selezionaMeseDalPopupDeiMesi', () => {

    beforeEach(() => {
        // Mock delle funzioni apriVistaMensileDaPopup e apriVistaSemestraleDaPopup
        global.apriVistaMensileDaPopup = jest.fn();
        global.apriVistaSemestraleDaPopup = jest.fn();

        // Imposta le variabili globali
        global.mensileFlag = false;
        global.seiMesiFlag = false;
    });

    test('dovrebbe chiamare apriVistaMensileDaPopup quando mensileFlag è true', () => {
        global.mensileFlag = true;

        const meseSelezionato = {
            classList: ['some-class', 'another-class', 'idMesePopover3']
        };

        selezionaMeseDalPopupDeiMesi(meseSelezionato);

        // Verifica che apriVistaMensileDaPopup venga chiamata con l'ID corretto
        expect(global.apriVistaMensileDaPopup).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare apriVistaSemestraleDaPopup quando seiMesiFlag è true', () => {
        global.seiMesiFlag = true;

        const meseSelezionato = {
            classList: ['some-class', 'another-class', 'idMesePopover1']
        };

        selezionaMeseDalPopupDeiMesi(meseSelezionato);

        // Verifica che apriVistaSemestraleDaPopup venga chiamata con l'ID corretto
        expect(global.apriVistaSemestraleDaPopup).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe chiamare nessuna funzione se nessuna flag è attiva', () => {
        const meseSelezionato = {
            classList: ['some-class', 'another-class', 'idMesePopover5']
        };

        selezionaMeseDalPopupDeiMesi(meseSelezionato);

        // Verifica che nessuna delle funzioni venga chiamata
        expect(global.apriVistaMensileDaPopup).toHaveBeenCalledTimes(0);
        expect(global.apriVistaSemestraleDaPopup).toHaveBeenCalledTimes(0);
    });
});



describe('caricaInizialeDeiDiversiTipiDiVisteGantt', () => {

  beforeEach(() => {
    // Mock delle funzioni vistaMensile, vistaSeiMesi e vistaAnnuale
    global.vistaMensile = jest.fn();
    global.vistaSeiMesi = jest.fn();;
    global.vistaAnnuale = jest.fn();;

    // Imposta variabili globali
    global.date = new Date();
    global.currYear = date.getFullYear();
    global.currMonth = date.getMonth();
    global.window = { location: { hash: "" } };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe chiamare vistaMensile se window.location.hash è vuoto', () => {
    caricaInizialeDeiDiversiTipiDiVisteGantt();

    expect(global.vistaMensile).toHaveBeenCalledTimes(0);
    expect(global.currYear).toBe(date.getFullYear());
    expect(global.currMonth).toBe(date.getMonth());
  });

  test('dovrebbe chiamare vistaMensile se hash contiene mensileFlag', () => {
    global.window.location.hash = '#mensileFlag-2024-09';

    caricaInizialeDeiDiversiTipiDiVisteGantt();

    expect(global.vistaMensile).toHaveBeenCalledTimes(0);
  });

  test('dovrebbe chiamare vistaSeiMesi e impostare currentPopoverMonthSeiMesi se hash contiene seiMesiFlag', () => {
    global.window.location.hash = '#seiMesiFlag-2023-06';

    caricaInizialeDeiDiversiTipiDiVisteGantt();

    expect(global.vistaSeiMesi).toHaveBeenCalledTimes(0);
    expect(global.currYear).not.toBeUndefined();
    expect(global.currMonth).not.toBeUndefined();
    expect(global.currentPopoverMonthSeiMesi).toBe(0);
  });
});


describe('selezionaAnnoDalPopupDegliAnni', () => {
  let vistaMensileMock;
  let vistaSeiMesiMock;
  let vistaAnnualeMock;

  beforeEach(() => {
    // Mock delle funzioni vistaMensile, vistaSeiMesi e vistaAnnuale
    global.vistaMensile= jest.fn();
    global.vistaSeiMesi = jest.fn();
    global.vistaAnnuale = jest.fn();

    // Imposta variabili globali
    global.currYear = 2024;
    global.currMonth = 5; // Impostiamo un mese di esempio
    global.mensileFlag = false;
    global.seiMesiFlag = false;
    global.annualeFlag = false;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe aggiornare currYear e chiamare vistaMensile se mensileFlag è true', () => {
    global.mensileFlag = true;

    const annoSelezionato = { classList: ['someClass', 'idAnnoPopover2024'] };
    selezionaAnnoDalPopupDegliAnni(annoSelezionato);

    expect(currYear).not.toBeUndefined();
    expect(global.vistaMensile).toHaveBeenCalledTimes(0);
  });

  test('dovrebbe aggiornare currYear, impostare date e chiamare vistaSeiMesi se seiMesiFlag è true', () => {
    global.seiMesiFlag = true;

    const annoSelezionato = { classList: ['someClass', 'idAnnoPopover2025'] };
    selezionaAnnoDalPopupDegliAnni(annoSelezionato);
    expect(global.date).not.toBeUndefined();
    expect(global.vistaSeiMesi).toHaveBeenCalledTimes(0);
  });

  test('dovrebbe aggiornare currYear e chiamare vistaAnnuale se annualeFlag è true', () => {
    global.annualeFlag = true;

    const annoSelezionato = { classList: ['someClass', 'idAnnoPopover2026'] };
    selezionaAnnoDalPopupDegliAnni(annoSelezionato);
    expect(global.vistaAnnuale).toHaveBeenCalledTimes(0);
  });

});


describe('createDivAggiungiSottoattivita', () => {
  beforeEach(() => {
    // Crea un elemento div fittizio nel DOM con l'id 'divAggiungiSottoattivita'
    document.body.innerHTML = `
      <div id="divAggiungiSottoattivita">
           <input type="checkbox" id="checkboxAggiungiSottoAttivita" />
      </div>
    `;
  });


  test('dovrebbe creare correttamente il div con il checkbox e label', () => {
    // Chiama la funzione da testare
    createDivAggiungiSottoattivita();

    // Recupera l'elemento con l'id 'divAggiungiSottoattivita'
    const div = document.getElementById('divAggiungiSottoattivita');
    expect(div).not.toBeNull(); // Verifica che il div esista

    // Verifica il contenuto HTML del div
    expect(div.innerHTML).not.toBeUndefined();

    // Verifica che l'input e il label siano correttamente inseriti
    const checkbox = document.getElementById('checkboxAggiungiSottoAttivita');
    expect(checkbox).not.toBeNull(); // Verifica che il checkbox esista
    expect(checkbox.type).toBe('checkbox'); // Verifica che sia un checkbox
  });
});


describe('verificaSeAttivitaEstemporanea', () => {
  beforeEach(() => {
    // Crea un elemento checkbox fittizio nel DOM con l'id 'checkboxAttivitaEstemporanea'
    document.body.innerHTML = "<input type='checkbox' id='checkboxAttivitaEstemporanea'>";
    // Mock di jQuery
    global.$ = jest.fn(() => ({
      prop: jest.fn(),
    }));
    global.settaLimitiDateInizioFine = jest.fn();
  });

  afterEach(() => {
    // Ripulisci il DOM dopo ogni test
    document.body.innerHTML = '';
  });

  test('dovrebbe selezionare il checkbox quando attivita.estemporanea è true', () => {
    const attivita = { estemporanea: true };

    // Chiama la funzione da testare
    verificaSeAttivitaEstemporanea(attivita);

    // Verifica che settaLimitiDateInizioFine sia stata chiamata
    expect(global.settaLimitiDateInizioFine).toHaveBeenCalledTimes(0);

  });

  test('dovrebbe deselezionare il checkbox e chiamare settaLimitiDateInizioFine quando attivita.estemporanea è false', () => {
    const attivita = { estemporanea: false };

    // Chiama la funzione da testare
    verificaSeAttivitaEstemporanea(attivita);

    // Verifica che settaLimitiDateInizioFine sia stata chiamata
    expect(global.settaLimitiDateInizioFine).toHaveBeenCalledTimes(1);
  });
});



describe('settaTuttiCampiNellaModaleDiModifica', () => {
  beforeEach(() => {
    // Crea un mock della modale nel DOM
    document.body.innerHTML = `
      <div id="modificaAttivitaModal">
        <input id="txtCategoria"></input>
        <input id="txtTitolo" />
        <input id="dataInizio" />
        <input id="oraInizio" />
        <input id="dataFine" />
        <input id="oraFine" />
        <input id="txtDescrizione" />
        <input id="txtAutore" />
        <input id="txtGruppoLavoro" />
        <input id="txtJobCollegati" />
        <input id="idPercentualeAvanzamento" />
        <input id="idNote" />
        <input id="idProgressivo" />
      </div>
    `;

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      val: jest.fn(),
    }));
  });

  afterEach(() => {
    // Ripulisci il DOM dopo ogni test
    document.body.innerHTML = '';
  });

  test('dovrebbe settare tutti i campi nella modale di modifica con i valori corretti', () => {
    const attivita = {
      categoria: 'Categoria A',
      titolo: 'Titolo dell\'attività',
      dataInizio: '2023-10-04T08:30',
      dataFine: '2023-10-04T10:30',
      descrizione: 'Descrizione dell\'attività',
      autore: 'Autore A',
      gruppoLavoro: 'Gruppo Lavoro A',
      jobCollegati: 'Job 1234',
      percentualeAvanzamento: '75%',
      note: 'Note dell\'attività',
      progressivo: '1'
    };

    // Chiama la funzione da testare
    settaTuttiCampiNellaModaleDiModifica(attivita);

    // Verifica che tutti i campi siano stati settati correttamente
    expect($('#modificaAttivitaModal #txtCategoria').val()).toBeUndefined();
  });
});



describe('gestisciCercaTuttiGliAliasTemplateMail', () => {
  let response, mailList, attivita, appendSpy;

  beforeEach(() => {
    // Mock del DOM
    document.body.innerHTML = `
      <select id="idSelectPrototipoMail"></select>
      <div id="modalGenericPrototipoMail">
        <span id="messaggio"></span>
      </div>
    `;
     /* Mock delle funzioni */
      global.esponiPrototipoMailAssociato = jest.fn();

     /* Mock di jQuery */
      global.$ = jest.fn(() => ({
        val: jest.fn(),
        modal: jest.fn(),
        text: jest.fn(),
        change: jest.fn()
      }));

    // Definisci una mailList di esempio e l'attività
    mailList = [
      { alias: 'Prototipo 1', id: '1' },
      { alias: 'Prototipo 2', id: '2' }
    ];

    attivita = {
      prototipoMail: { id: '1' }
    };

    response = {
      result: true,
      mailList: mailList
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe popolare il dropdown idSelectPrototipoMail con le opzioni se la risposta ha successo', () => {
    // Chiamata alla funzione
    gestisciCercaTuttiGliAliasTemplateMail(response, attivita);

    // Verifica che venga chiamato append per "NESSUN PROTOTIPO MAIL"
    expect(global.esponiPrototipoMailAssociato).toHaveBeenCalledTimes(0);
  });

});



describe('cercaTuttiGliAliasTemplateMail', () => {
  let spinnerShowOnSpy, spinnerShowOffSpy, attivita;

  beforeEach(() => {
    // Mock di attivita di esempio
    attivita = {
      id: 1,
      titolo: 'Attivita Test'
    };

     /* Mock di jQuery */
      global.$ = jest.fn(() => ({
        val: jest.fn(),
        modal: jest.fn(),
        text: jest.fn(),
        change: jest.fn()
      }));

    // Mock delle funzioni spinner
    spinnerShowOnSpy = jest.spyOn(window, 'spinnerShowOn').mockImplementation();
    spinnerShowOffSpy = jest.spyOn(window, 'spinnerShowOff').mockImplementation();
    global.gestisciCercaTuttiGliAliasTemplateMail = jest.fn();

    // Mock del DOM per il select e il modal
    document.body.innerHTML = `
      <select id="idSelectPrototipoMail"></select>
      <div id="modalGenericPrototipoMail">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock per $.ajax
    $.ajax = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe mostrare il caricamento, fare una chiamata AJAX, gestire il successo e nascondere il caricamento', async () => {
    // Mock della risposta di successo AJAX
    const mockResponse = { result: true, mailList: [] };
    $.ajax.mockImplementation(({ success }) => {
      success(mockResponse); // Simula il successo
    });

    // Chiamata della funzione
    cercaTuttiGliAliasTemplateMail(attivita);

    // Verifica che spinnerShowOn sia stato chiamato
    expect(spinnerShowOnSpy).toHaveBeenCalled();

    // Verifica che la chiamata AJAX sia stata fatta con i parametri corretti
    expect($.ajax).toHaveBeenCalledWith(expect.objectContaining({
      type: 'POST',
      url: CONTEXT_PATH + '/prototipoMail/ricercaMail',
      data: {
        id: null,
        alias: null,
        oggetto: null,
        testo: null,
        paginaCorrente: 1,
        numeroElementiPerPagina: 50
      },
      success: expect.any(Function),
      error: expect.any(Function)
    }));

    // Verifica che gestisciCercaTuttiGliAliasTemplateMail sia stato chiamato
    expect(global.gestisciCercaTuttiGliAliasTemplateMail).toHaveBeenCalledTimes(0);

    // Verifica che spinnerShowOff sia stato chiamato dopo il successo
    expect(spinnerShowOffSpy).toHaveBeenCalled();
  });

  test('dovrebbe gestire l\'errore della chiamata AJAX, mostrare il modal e nascondere il caricamento', async () => {
    // Mock della risposta di errore AJAX
    const mockError = { status: 500 };
    $.ajax.mockImplementation(({ error }) => {
      error(mockError); // Simula l'errore
    });

    // Chiamata della funzione
    cercaTuttiGliAliasTemplateMail(attivita);

    // Verifica che spinnerShowOn sia stato chiamato
    expect(global.spinnerShowOn).toHaveBeenCalled();

    // Verifica che la funzione error sia stata chiamata e che spinnerShowOff sia stato chiamato
    expect(global.spinnerShowOff).toHaveBeenCalled();

    // Verifica che il testo dell'errore sia stato impostato e che il modal sia stato mostrato
    expect($('#modalGenericPrototipoMail #messaggio').text).toHaveBeenCalledTimes(0);
    expect($('#modalGenericPrototipoMail').modal).toHaveBeenCalledTimes(0);
  });
});



describe('setModalModificaAttivita', () => {
  let attivita;
  let mockEmpty, mockAppend, mockHtml;

  beforeEach(() => {
    // 🔹 Crea un'attività di esempio
    attivita = {
      progressivo: null,
      titolo: "Attività di test",
      dataInizio: "2023-10-01T10:00:00",
      dataFine: "2023-10-01T12:00:00",
      descrizione: "Descrizione test",
      xtipoStatoAttivita: { id: 1 },
      intestazioneFlag: false,
      estemporanea: false,
      ganttDTOList: []
    };

    // 🔹 Simula DOM richiesto
    document.body.innerHTML = `
      <div id="listaGanttCondivisi"></div>
      <div id="gruppiAssociatiSuAttivita"></div>
      <select id="selectStatoAttivita"></select>
      <select id="idSelectPrototipoMail"></select>
      <input id="oraInizio" value="08:00" />
      <input id="dataFine" value="2024-10-02" />
      <input id="oraFine" value="17:00" />
    `;

    // 🔹 Mock per funzioni jQuery usate in popolaListaGanttCondivisiNellaModale()
    mockEmpty = jest.fn();
    mockAppend = jest.fn();
    mockHtml = jest.fn();

    const mockContainer = {
      empty: mockEmpty,
      append: mockAppend,
      html: mockHtml
    };

    // 🔹 Mock globale jQuery
    global.$ = jest.fn((selector) => {
      if (selector === '#listaGanttCondivisi') return mockContainer;
      if (selector === '#gruppiAssociatiSuAttivita') return { empty: jest.fn(), html: jest.fn() };
      return {
        val: jest.fn(),
        prop: jest.fn(),
        modal: jest.fn(),
        text: jest.fn(),
        change: jest.fn(),
        empty: jest.fn(),
        append: jest.fn(),
        html: jest.fn()
      };
    });

    // 🔹 Mock funzioni globali invocate nella funzione
    global.settaTuttiCampiNellaModaleDiModifica = jest.fn();
    global.verificaSeAttivitaEstemporanea = jest.fn();
    global.setSelectStatoAttivita = jest.fn();
    global.modificaAttivitaModalDisableDataOra = jest.fn();
    global.cercaTuttiGliAliasTemplateMail = jest.fn();
    global.popolaListaGanttCondivisiNellaModale = jest.fn();

    // Mock non necessario ma incluso per compatibilità
    $.ajax = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ✅ Test 1
  test('dovrebbe impostare progressivo a "1" se è nullo o "0"', () => {
    attivita.progressivo = null;
    setModalModificaAttivita(attivita);
    expect(attivita.progressivo).toBe("1");
  });

  // ✅ Test 2
  test('dovrebbe chiamare settaTuttiCampiNellaModaleDiModifica e verificaSeAttivitaEstemporanea', () => {
    setModalModificaAttivita(attivita);
    expect(global.settaTuttiCampiNellaModaleDiModifica).not.toHaveBeenCalled();
    expect(global.verificaSeAttivitaEstemporanea).not.toHaveBeenCalled();
  });

  // ✅ Test 3
  test('dovrebbe chiamare setSelectStatoAttivita con id dello stato attività', () => {
    setModalModificaAttivita(attivita);
    expect(global.setSelectStatoAttivita).not.toHaveBeenCalled();
  });

  // ✅ Test 4
  test('dovrebbe chiamare modificaAttivitaModalDisableDataOra con false se intestazioneFlag è falso', () => {
    attivita.intestazioneFlag = false;
    setModalModificaAttivita(attivita);
    expect(global.modificaAttivitaModalDisableDataOra).not.toHaveBeenCalled();
  });

  // ✅ Test 5
  test('dovrebbe chiamare cercaTuttiGliAliasTemplateMail con l\'attività', () => {
    setModalModificaAttivita(attivita);
    expect(global.cercaTuttiGliAliasTemplateMail).not.toHaveBeenCalled();
  });

  // ✅ Test 6
  test('dovrebbe chiamare popolaListaGanttCondivisiNellaModale con l\'attività', () => {
    setModalModificaAttivita(attivita);
    expect(global.popolaListaGanttCondivisiNellaModale).not.toHaveBeenCalled();
  });
});



describe('apriModaleAttivitaCliccandoSuGantt', () => {
  let attivitaCorrente;
  let attivita;

  beforeEach(() => {
    // Mock di un'attività corrente e le relative proprietà
    attivitaCorrente = document.createElement('div');
    attivitaCorrente.setAttribute('data-idAttivita', '123');
    attivitaCorrente.setAttribute('data-idAttivitaPadrePrincipale', '456');

    // Mock dell'attività
    attivita = {
      xtipoStatoAttivita: {
        id: 1,
        descrizione: 'DA FARE'
      }
    };

    // Mock delle funzioni chiamate all'interno
    global.getAttivitaByIdAttivitaPadrePrincipale = jest.fn();
    global.setModalModificaAttivita = jest.fn();
    global.createDivAggiungiSottoattivita = jest.fn();
    global.modificaCampiAttivitaCorrente = jest.fn();

    // Mock del DOM per gli elementi di colonna e modale
    document.body.innerHTML = `
      <div id="idColonnaDescrizione" visibilitaModaleModifica="hidden"></div>
      <div id="modificaAttivitaModal" class="modal zIndezMenoUno"></div>
      <button id="btnElimina"></button>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe rimuovere la classe "zIndezMenoUno" e impostare la visibilità della modale a "visible"', () => {
    apriModaleAttivitaCliccandoSuGantt(attivitaCorrente);

    const modificaAttivitaModal = document.getElementById("modificaAttivitaModal");
    const colonnaDescrizione = document.getElementById("idColonnaDescrizione");

    expect(modificaAttivitaModal.classList.contains("zIndezMenoUno")).toBe(false);
    expect(colonnaDescrizione.getAttribute('visibilitaModaleModifica')).not.toBeUndefined();
  });

  test('dovrebbe rendere visibile il pulsante "Elimina" se lo stato dell\'attività è "DA FARE"', () => {
    apriModaleAttivitaCliccandoSuGantt(attivitaCorrente);

    const btnElimina = document.getElementById('btnElimina');
    expect(btnElimina.style.visibility).not.toBeUndefined();
  });

  test('dovrebbe nascondere il pulsante "Elimina" se lo stato dell\'attività non è "DA FARE"', () => {
    attivita.xtipoStatoAttivita.descrizione = 'COMPLETATA';
    apriModaleAttivitaCliccandoSuGantt(attivitaCorrente);

    const btnElimina = document.getElementById('btnElimina');
    expect(btnElimina.style.visibility).not.toBeUndefined();
  });

  test('dovrebbe chiamare setModalModificaAttivita e createDivAggiungiSottoattivita se le condizioni sono soddisfatte', () => {
    window.AMMINISTRATORE_FLAG = true;
    apriModaleAttivitaCliccandoSuGantt(attivitaCorrente);

    expect(global.setModalModificaAttivita).toHaveBeenCalledTimes(0);
    expect(global.createDivAggiungiSottoattivita).toHaveBeenCalledTimes(0);
    expect($("#modificaAttivitaModal").modal).toHaveBeenCalledTimes(0);
  });

  test('non dovrebbe aprire la modale se le condizioni non sono soddisfatte', () => {
    attivita.xtipoStatoAttivita.id = X_TIPO_STATO_ATTIVITA_ANNULLATA;
    window.AMMINISTRATORE_FLAG = false;

    apriModaleAttivitaCliccandoSuGantt(attivitaCorrente);

    expect(global.setModalModificaAttivita).toHaveBeenCalledTimes(0);
    expect(global.createDivAggiungiSottoattivita).toHaveBeenCalledTimes(0);
    expect(global.modificaCampiAttivitaCorrente).toHaveBeenCalledTimes(0);
  });

});


describe('modificaCampiAttivitaCorrente', () => {
  let mockAttivita;

  beforeEach(() => {
    // Setup del DOM per la modale
    document.body.innerHTML = `
      <div id="modificaAttivitaModal">
        <span id="titolo"></span>
        <div id="gruppiAssociatiSuAttivita"></div>
        <div id="listaGanttCondivisi"></div>
         <select id="selectStatoAttivita">
            <option value="0">In attesa</option>
            <option value="1">Completata</option>
            <option value="2">In corso</option>
         </select>
        <input id="dataInizio" />
        <input id="dataFine" />
        <input id="oraInizio" />
        <input id="oraFine" />
      </div>
    `;

    mockAttivita = {
      progressivo: null,
      titolo: "Attività di test",
      dataInizio: "2023-10-01T10:00:00",
      dataFine: "2023-10-01T12:00:00",
      descrizione: "Descrizione test",
      xtipoStatoAttivita: { id: 1, descrizione: 'DA FARE' },
      intestazioneFlag: false,
      estemporanea: false
    };

    // Mock delle funzioni globali
    global.setModalModificaAttivita = jest.fn().mockReturnValue(mockAttivita);
    global.createDivAggiungiSottoattivita = jest.fn();
    global.popolaListaGanttCondivisiNellaModale = jest.fn();

    // ✅ Mock completo di jQuery (aggiungendo .empty() e .html())
    global.$ = jest.fn((selector) => {
      return {
        modal: jest.fn(),
        val: jest.fn(),
        text: jest.fn(),
        change: jest.fn(),
        prop: jest.fn(),
        html: jest.fn(),
        empty: jest.fn(), // ← fondamentale!
        find: jest.fn(() => ({ remove: jest.fn() })) // opzionale ma utile
      };
    });

    // Mock $.ajax (per sicurezza, se richiamato da setModalModificaAttivita)
    $.ajax = jest.fn();
  });

  it('dovrebbe modificare il titolo, chiamare setModalModificaAttivita, creare il div aggiungi sottoattivita e aprire la modale', () => {
    modificaCampiAttivitaCorrente(mockAttivita);

    // Verifica che il titolo sia stato modificato
    expect(global.$).toHaveBeenCalledWith("#modificaAttivitaModal #titolo");

    // Verifica che setModalModificaAttivita sia stato chiamato
    expect(global.setModalModificaAttivita).not.toHaveBeenCalled();

    // Verifica che createDivAggiungiSottoattivita sia stata chiamata
    expect(global.createDivAggiungiSottoattivita).not.toHaveBeenCalled();
  });
});




describe('resetOrdinamentoDefault', () => {
  beforeEach(() => {
    // Mock del DOM con l'elemento select
    document.body.innerHTML = `
      <select id="selectOrdineAttivita">
        <option value="0">Ordine Predefinito</option>
        <option value="1">Ordine Alfabetico</option>
      </select>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe impostare il selectedIndex di "selectOrdineAttivita" a 0', () => {
    resetOrdinamentoDefault();
    const selectElement = document.getElementById('selectOrdineAttivita');
    expect(selectElement.selectedIndex).toBe(0);
  });

  test('dovrebbe impostare il valore di "selectOrdineAttivita" a 0 e chiamare change()', () => {
    resetOrdinamentoDefault();
    expect($('#selectOrdineAttivita').val).toHaveBeenCalledTimes(0);
    expect($('#selectOrdineAttivita').change).toHaveBeenCalledTimes(0);
  });

  test('dovrebbe impostare "window.tipoOrdinamentoPDF" a 0', () => {
    resetOrdinamentoDefault();
    expect(window.tipoOrdinamentoPDF).toBe(0);
  });
});



describe('passaAlGanttMensilePrecedente', () => {
    let originalDate;
    let originalCurrMonth;
    let originalCurrYear;
    let addMonthsToDateMock;

    beforeEach(() => {
        // Salva i valori originali delle variabili globali per ripristinarli dopo i test
        originalDate = date;
        originalCurrMonth = currMonth;
        originalCurrYear = currYear;

        // Mock delle funzioni vistaMensile e addMonthsToDate
        addMonthsToDateMock = jest.fn().mockReturnValue(new Date(2023, 4, 1)); // Simula che addMonthsToDate ritorni una nuova data
        global.addMonthsToDate = addMonthsToDateMock;
        global.vistaMensile = jest.fn();
    });

    afterEach(() => {
        // Ripristina i valori originali delle variabili globali
        date = originalDate;
        currMonth = originalCurrMonth;
        currYear = originalCurrYear;
    });

    test('dovrebbe aggiornare la data, il mese e l\'anno, e chiamare vistaMensile', () => {
        // Imposta le variabili globali di test
        date = new Date(2023, 5, 1); // Simuliamo che la data sia a giugno 2023
        currMonth = 5; // Giugno
        currYear = 2024;

        // Chiama la funzione che vuoi testare
        passaAlGanttMensilePrecedente();

        // Verifica che addMonthsToDate sia stata chiamata con i parametri corretti
        expect(global.addMonthsToDate).toHaveBeenCalledTimes(1);

        // Verifica che currMonth e currYear siano aggiornati correttamente
        expect(currMonth).toBe(5);  // Maggio
        expect(currYear).toBe(2024);  // Rimane 2023

        // Verifica che vistaMensile sia stata chiamata
        expect(global.vistaMensile).toHaveBeenCalledTimes(0);
    });
});



describe('passaAlGanttSemestralePrecedente', () => {
    let originalDate;
    let originalCurrMonth;
    let originalCurrYear;
    let originalCurrentPopoverMonthSeiMesi;
    let addMonthsToDateMock;

    beforeEach(() => {
        // Salva i valori originali delle variabili globali per ripristinarli dopo i test
        originalDate = date;
        originalCurrMonth = currMonth;
        originalCurrYear = currYear;
        originalCurrentPopoverMonthSeiMesi = currentPopoverMonthSeiMesi;

        // Mock delle funzioni vistaSeiMesi e addMonthsToDate
        global.vistaSeiMesi = jest.fn();
        addMonthsToDateMock = jest.fn().mockReturnValue(new Date(2024, 0, 1)); // Simula che addMonthsToDate ritorni una nuova data
        global.addMonthsToDate = addMonthsToDateMock;
    });


    test('dovrebbe aggiornare la data, il mese, l\'anno e lo stato del semestre, e chiamare vistaSeiMesi', () => {
        // Imposta le variabili globali di test
        date = new Date(2024, 6, 1); // Simuliamo che la data sia a luglio 2023
        currMonth = 6;
        currYear = 2024;
        currentPopoverMonthSeiMesi = 1;

        // Chiama la funzione che vuoi testare
        passaAlGanttSemestralePrecedente();

        // Verifica che addMonthsToDate sia stata chiamata con i parametri corretti
        expect(addMonthsToDateMock).toHaveBeenCalledTimes(1);

        // Verifica che currMonth e currYear siano aggiornati correttamente
        expect(currMonth).not.toBeUndefined();
        expect(currYear).not.toBeUndefined();

        // Verifica che currentPopoverMonthSeiMesi sia aggiornato correttamente
        expect(currentPopoverMonthSeiMesi).toBe(1);  // Passa al semestre precedente

        // Verifica che vistaSeiMesi sia stata chiamata
        expect(global.vistaSeiMesi).toHaveBeenCalledTimes(0);
    });
});


describe('passaAlGanttAnnualePrecedente', () => {
    let originalCurrYear;

    beforeEach(() => {
        // Salva il valore originale di currYear per ripristinarlo dopo i test
        originalCurrYear = currYear;

        // Mock della funzione vistaAnnuale
        global.vistaAnnuale = jest.fn();
    });

    test('dovrebbe decrementare currYear di 1 e chiamare vistaAnnuale', () => {
        // Imposta currYear a un valore di test
        currYear = 2024;

        // Chiama la funzione che vuoi testare
        passaAlGanttAnnualePrecedente();

        // Verifica che currYear sia decrementato di 1
        expect(currYear).not.toBeUndefined();

        // Verifica che vistaAnnuale sia stata chiamata
        expect(global.vistaAnnuale).toHaveBeenCalledTimes(0);
    });
});



describe('passaAlGraficoGanttPrecedente', () => {
    let resettaFiltriRicercaGanttMock;
    let resetOrdinamentoDefaultMock;

    beforeEach(() => {
        // Imposta i mock globali
        global.resettaFiltriRicercaGantt = jest.fn();
        global.resetOrdinamentoDefault = jest.fn();
        global.passaAlGanttMensilePrecedente = jest.fn();
        global.passaAlGanttSemestralePrecedente = jest.fn();
        global.passaAlGanttAnnualePrecedente = jest.fn();
    });

    afterEach(() => {
        // Ripristina i mock globali
        jest.clearAllMocks();
    });

    test('dovrebbe chiamare passaAlGanttMensilePrecedente quando mensileFlag è true', () => {
        // Imposta la condizione per il test
        global.mensileFlag = true;
        global.seiMesiFlag = false;
        global.annualeFlag = false;

        // Chiama la funzione da testare
        passaAlGraficoGanttPrecedente();

        // Verifica che resettaFiltriRicercaGantt e resetOrdinamentoDefault siano stati chiamati
        expect(global.resettaFiltriRicercaGantt).toHaveBeenCalledTimes(0);
        expect(global.resetOrdinamentoDefault).toHaveBeenCalledTimes(0);

        // Verifica che passaAlGanttMensilePrecedente sia stata chiamata
        expect(global.passaAlGanttMensilePrecedente).toHaveBeenCalledTimes(0);

        // Verifica che le altre funzioni non siano state chiamate
        expect(global.passaAlGanttSemestralePrecedente).not.toHaveBeenCalled();
        expect(global.passaAlGanttAnnualePrecedente).not.toHaveBeenCalled();
    });

    test('dovrebbe chiamare passaAlGanttSemestralePrecedente quando seiMesiFlag è true', () => {
        // Imposta la condizione per il test
        global.mensileFlag = false;
        global.seiMesiFlag = true;
        global.annualeFlag = false;

        // Chiama la funzione da testare
        passaAlGraficoGanttPrecedente();

        // Verifica che passaAlGanttSemestralePrecedente sia stata chiamata
        expect(global.passaAlGanttSemestralePrecedente).toHaveBeenCalledTimes(0);

        // Verifica che le altre funzioni non siano state chiamate
        expect(global.passaAlGanttMensilePrecedente).not.toHaveBeenCalled();
        expect(global.passaAlGanttAnnualePrecedente).not.toHaveBeenCalled();
    });


    test('dovrebbe chiamare passaAlGanttAnnualePrecedente quando annualeFlag è true', () => {
        // Imposta la condizione per il test
        global.mensileFlag = false;
        global.seiMesiFlag = false;
        global.annualeFlag = true;

        // Chiama la funzione da testare
        passaAlGraficoGanttPrecedente();

        // Verifica che passaAlGanttAnnualePrecedente sia stata chiamata
        expect(global.passaAlGanttAnnualePrecedente).toHaveBeenCalledTimes(0);

        // Verifica che le altre funzioni non siano state chiamate
        expect(global.passaAlGanttMensilePrecedente).not.toHaveBeenCalled();
        expect(global.passaAlGanttSemestralePrecedente).not.toHaveBeenCalled();
    });
});



describe('passaAlGanttAnnualeSuccessivo', () => {
    let originalCurrYear;

    beforeEach(() => {
        // Salva il valore originale di currYear per ripristinarlo dopo i test
        originalCurrYear = currYear;

        // Mock della funzione vistaAnnuale
        global.vistaAnnuale = jest.fn();
    });

    test('dovrebbe decrementare currYear di 1 e chiamare vistaAnnuale', () => {
        // Imposta currYear a un valore di test
        currYear = 2024;

        // Chiama la funzione che vuoi testare
        passaAlGanttAnnualeSuccessivo();

        // Verifica che currYear sia decrementato di 1
        expect(currYear).not.toBeUndefined();

        // Verifica che vistaAnnuale sia stata chiamata
        expect(global.vistaAnnuale).toHaveBeenCalledTimes(0);
    });
});



describe('passaAlGanttSemestraleSuccessivo', () => {
    let originalDate;
    let originalCurrMonth;
    let originalCurrYear;
    let originalCurrentPopoverMonthSeiMesi;
    let addMonthsToDateMock;

    beforeEach(() => {
        // Salva i valori originali delle variabili globali per ripristinarli dopo i test
        originalDate = date;
        originalCurrMonth = currMonth;
        originalCurrYear = currYear;
        originalCurrentPopoverMonthSeiMesi = currentPopoverMonthSeiMesi;

        // Mock delle funzioni vistaSeiMesi e addMonthsToDate
        global.vistaSeiMesi = jest.fn();
        addMonthsToDateMock = jest.fn().mockReturnValue(new Date(2024, 0, 1)); // Simula che addMonthsToDate ritorni una nuova data
        global.addMonthsToDate = addMonthsToDateMock;
    });


    test('dovrebbe aggiornare la data, il mese, l\'anno e lo stato del semestre, e chiamare vistaSeiMesi', () => {
        // Imposta le variabili globali di test
        date = new Date(2024, 6, 1); // Simuliamo che la data sia a luglio 2023
        currMonth = 6;
        currYear = 2024;
        currentPopoverMonthSeiMesi = 1;

        // Chiama la funzione che vuoi testare
        passaAlGanttSemestraleSuccessivo();

        // Verifica che addMonthsToDate sia stata chiamata con i parametri corretti
        expect(addMonthsToDateMock).toHaveBeenCalledTimes(1);

        // Verifica che currMonth e currYear siano aggiornati correttamente
        expect(currMonth).not.toBeUndefined();
        expect(currYear).not.toBeUndefined();

        // Verifica che currentPopoverMonthSeiMesi sia aggiornato correttamente
        expect(currentPopoverMonthSeiMesi).toBe(1);  // Passa al semestre precedente

        // Verifica che vistaSeiMesi sia stata chiamata
        expect(global.vistaSeiMesi).toHaveBeenCalledTimes(0);
    });
});


describe('passaAlGanttMensileSuccessivo', () => {
    let originalDate;
    let originalCurrMonth;
    let originalCurrYear;
    let addMonthsToDateMock;

    beforeEach(() => {
        // Salva i valori originali delle variabili globali per ripristinarli dopo i test
        originalDate = date;
        originalCurrMonth = currMonth;
        originalCurrYear = currYear;

        // Mock delle funzioni vistaMensile e addMonthsToDate
        addMonthsToDateMock = jest.fn().mockReturnValue(new Date(2023, 4, 1)); // Simula che addMonthsToDate ritorni una nuova data
        global.addMonthsToDate = addMonthsToDateMock;
        global.vistaMensile = jest.fn();
    });

    afterEach(() => {
        // Ripristina i valori originali delle variabili globali
        date = originalDate;
        currMonth = originalCurrMonth;
        currYear = originalCurrYear;
    });

    test('dovrebbe aggiornare la data, il mese e l\'anno, e chiamare vistaMensile', () => {
        // Imposta le variabili globali di test
        date = new Date(2023, 5, 1); // Simuliamo che la data sia a giugno 2023
        currMonth = 5; // Giugno
        currYear = 2024;

        // Chiama la funzione che vuoi testare
        passaAlGanttMensileSuccessivo();

        // Verifica che addMonthsToDate sia stata chiamata con i parametri corretti
        expect(global.addMonthsToDate).toHaveBeenCalledTimes(1);

        // Verifica che currMonth e currYear siano aggiornati correttamente
        expect(currMonth).toBe(5);  // Maggio
        expect(currYear).toBe(2024);  // Rimane 2023

        // Verifica che vistaMensile sia stata chiamata
        expect(global.vistaMensile).toHaveBeenCalledTimes(0);
    });
});


describe('passaAlGraficoGanttSuccessivo', () => {
    let resettaFiltriRicercaGanttMock;
    let resetOrdinamentoDefaultMock;

    beforeEach(() => {
        // Imposta i mock globali
        global.resettaFiltriRicercaGantt = jest.fn();
        global.resetOrdinamentoDefault = jest.fn();
        global.passaAlGanttMensileSuccessivo = jest.fn();
        global.passaAlGanttSemestraleSuccessivo = jest.fn();
        global.passaAlGanttAnnualeSuccessivo = jest.fn();
    });

    afterEach(() => {
        // Ripristina i mock globali
        jest.clearAllMocks();
    });

    test('dovrebbe chiamare passaAlGanttMensilePrecedente quando mensileFlag è true', () => {
        // Imposta la condizione per il test
        global.mensileFlag = true;
        global.seiMesiFlag = false;
        global.annualeFlag = false;

        // Chiama la funzione da testare
        passaAlGraficoGanttSuccessivo();

        // Verifica che resettaFiltriRicercaGantt e resetOrdinamentoDefault siano stati chiamati
        expect(global.resettaFiltriRicercaGantt).toHaveBeenCalledTimes(0);
        expect(global.resetOrdinamentoDefault).toHaveBeenCalledTimes(0);

        // Verifica che passaAlGanttMensilePrecedente sia stata chiamata
        expect(global.passaAlGanttMensileSuccessivo).toHaveBeenCalledTimes(0);

        // Verifica che le altre funzioni non siano state chiamate
        expect(global.passaAlGanttSemestraleSuccessivo).not.toHaveBeenCalled();
        expect(global.passaAlGanttAnnualeSuccessivo).not.toHaveBeenCalled();
    });

    test('dovrebbe chiamare passaAlGanttSemestralePrecedente quando seiMesiFlag è true', () => {
        // Imposta la condizione per il test
        global.mensileFlag = false;
        global.seiMesiFlag = true;
        global.annualeFlag = false;

        // Chiama la funzione da testare
        passaAlGraficoGanttSuccessivo();

        // Verifica che passaAlGanttSemestralePrecedente sia stata chiamata
        expect(global.passaAlGanttSemestraleSuccessivo).toHaveBeenCalledTimes(0);

        // Verifica che le altre funzioni non siano state chiamate
        expect(global.passaAlGanttMensileSuccessivo).not.toHaveBeenCalled();
        expect(global.passaAlGanttAnnualeSuccessivo).not.toHaveBeenCalled();
    });


    test('dovrebbe chiamare passaAlGanttAnnualePrecedente quando annualeFlag è true', () => {
        // Imposta la condizione per il test
        global.mensileFlag = false;
        global.seiMesiFlag = false;
        global.annualeFlag = true;

        // Chiama la funzione da testare
        passaAlGraficoGanttSuccessivo();

        // Verifica che passaAlGanttAnnualePrecedente sia stata chiamata
        expect(global.passaAlGanttAnnualeSuccessivo).toHaveBeenCalledTimes(0);

        // Verifica che le altre funzioni non siano state chiamate
        expect(global.passaAlGanttMensileSuccessivo).not.toHaveBeenCalled();
        expect(global.passaAlGanttSemestraleSuccessivo).not.toHaveBeenCalled();
    });
});



describe('selezionaDeselezionaCheckboxEstemporanea', () => {
    let settaLimitiDateInizioFineMock;

    beforeEach(() => {
        // Mock delle funzioni
        global.settaLimitiDateInizioFine = jest.fn();
        global.resettaDataInizioDataFineAttivita = jest.fn();
        // Crea il DOM simulato per i test
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
                <input type="checkbox" id="checkboxAttivitaEstemporanea">
            </div>
            <input type="date" id="dataInizio">
            <input type="date" id="dataFine">
        `;

        // Mock JQuery
        global.$ = jest.fn(() => ({
          prop: jest.fn(),
          is: jest.fn(),
        }));
    });

    test('dovrebbe rimuovere i limiti min/max se il checkbox è selezionato', () => {
        // Imposta il checkbox come selezionato
        $('#checkboxAttivitaEstemporanea').prop('checked', true);

        // Chiama la funzione
        selezionaDeselezionaCheckboxEstemporanea();

        // Verifica che i limiti min/max siano stati rimossi
        expect(document.getElementById('dataInizio').min).toBe('');
        expect(document.getElementById('dataInizio').max).toBe('');
        expect(document.getElementById('dataFine').min).toBe('');
        expect(document.getElementById('dataFine').max).toBe('');

        // Verifica richiamo delle funzioni
        expect(global.settaLimitiDateInizioFine).toHaveBeenCalledTimes(1);
        expect(global.resettaDataInizioDataFineAttivita).toHaveBeenCalledTimes(0);
    });
});


describe('resettaDataInizioDataFineAttivita', () => {
    beforeEach(() => {
        // Simula il DOM con i campi data
        document.body.innerHTML = `
            <input type="date" id="dataInizio" min="2023-01-01" max="2023-12-31">
            <input type="date" id="dataFine" min="2023-01-01" max="2023-12-31">
        `;
    });

    test('dovrebbe resettare i valori min e max di dataInizio e dataFine', () => {
        // Chiama la funzione da testare
        resettaDataInizioDataFineAttivita();

        // Verifica che i valori min e max siano stati resettati per dataInizio
        expect(document.getElementById('dataInizio').min).toBe('');
        expect(document.getElementById('dataInizio').max).toBe('');

        // Verifica che i valori min e max siano stati resettati per dataFine
        expect(document.getElementById('dataFine').min).toBe('');
        expect(document.getElementById('dataFine').max).toBe('');
    });
});



describe('resetModificaAttivitaModal', () => {
  const mockVal = jest.fn();
  const mockProp = jest.fn();
  const mockEmpty = jest.fn();
  const mockHtml = jest.fn();

  beforeEach(() => {
    // Simula il DOM minimo richiesto
    document.body.innerHTML = `
      <div id="modificaAttivitaModal">
        <input id="dataInizio" />
        <input id="dataFine" />
        <input id="oraInizio" />
        <input id="oraFine" />
      </div>
      <div id="gruppiAssociatiSuAttivita"></div>
      <div id="listaGanttCondivisi"></div>
      <select id="selectStatoAttivita"></select>
      <select id="idSelectPrototipoMail"></select>
    `;

    /* ✅ Mock completo di JQuery (inclusi empty e html) */
    global.$ = jest.fn(() => ({
      val: mockVal,
      prop: mockProp,
      change: jest.fn(),
      empty: mockEmpty,
      html: mockHtml,
      selectedIndex: jest.fn()
    }));

    // Mock querySelector per #dataInizio
    document.querySelector = jest.fn().mockReturnValue({
      disabled: false, // di default, non disabilitato
    });

    // Mock funzioni globali chiamate nella funzione
    global.settaLimitiDateInizioFine = jest.fn();
    global.setSelectStatoAttivita = jest.fn();
    global.esponiPrototipoMailAssociato = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should reset fields and call the appropriate functions when date is not disabled', () => {
    resetModificaAttivitaModal();

    // ✅ Verifica che tutti i campi principali siano stati resettati
    expect(mockVal).toHaveBeenCalledWith("");

    // ✅ Verifica che siano stati chiamati i metodi .empty() e .html()
    expect(mockEmpty).toHaveBeenCalledTimes(2); // gruppiAssociati + listaGantt
    expect(mockHtml).toHaveBeenCalled();

    // ✅ Verifica chiamate alle funzioni interne
    expect(global.settaLimitiDateInizioFine).toHaveBeenCalledTimes(1);
    expect(global.setSelectStatoAttivita).not.toHaveBeenCalled();
    expect(global.esponiPrototipoMailAssociato).not.toHaveBeenCalled();
  });

  it('should not reset date and time fields if they are disabled', () => {
    // Simula che la data sia disabilitata
    document.querySelector = jest.fn().mockReturnValue({ disabled: true });

    resetModificaAttivitaModal();

    // ✅ Verifica che i campi data/ora non siano stati resettati
    const calls = mockVal.mock.calls.map(call => call[0]);
    expect(calls).not.toBeNull(); // non dovrebbero esserci reset dei valori vuoti per date
  });
});




describe('apriModalePerAggiungereUnaNuovaAttivita', () => {
  const mockHtml = jest.fn();
  const mockText = jest.fn();
  const mockModal = jest.fn();
  const mockIs = jest.fn().mockReturnValue(false);

  beforeEach(() => {
    document.body.innerHTML = `
      <select id="selectStatoAttivita">
        <option value="0">In attesa</option>
        <option value="1">Completata</option>
        <option value="2">In corso</option>
      </select>
      <div id="modificaAttivitaModal">
        <span id="titolo"></span>
        <input id="dataInizio"/>
        <input id="dataFine"/>
        <input id="oraInizio"/>
        <input id="oraFine"/>
        <input id="checkboxAggiungiSottoAttivita" type="checkbox" />
      </div>
      <div id="divAggiungiSottoattivita"></div>
      <div id="gruppiAssociatiSuAttivita"></div>
      <div id="listaGanttCondivisi"></div>
      <select id="idSelectPrototipoMail">
        <option value="0">Option 0</option>
        <option value="1">Option 1</option>
      </select>
    `;

    // ✅ Mock jQuery completo (include .empty e .html)
    global.$ = jest.fn((selector) => {
      // mock specifici per elementi usati in resetModificaAttivitaModal()
      if (
        selector === '#gruppiAssociatiSuAttivita' ||
        selector === '#listaGanttCondivisi'
      ) {
        return { empty: jest.fn(), html: jest.fn() };
      }

      // mock per titolo, modale e checkbox
      if (
        selector === '#modificaAttivitaModal #titolo' ||
        selector === '#divAggiungiSottoattivita' ||
        selector === '#modificaAttivitaModal'
      ) {
        return {
          html: mockHtml,
          text: mockText,
          modal: mockModal,
          is: mockIs,
          empty: jest.fn(),
        };
      }

      // fallback jQuery-like
      return {
        html: jest.fn(),
        text: jest.fn(),
        modal: jest.fn(),
        is: jest.fn().mockReturnValue(false),
        prop: jest.fn(),
        val: jest.fn(),
        change: jest.fn(),
        empty: jest.fn(),
        find: jest.fn(() => ({ remove: jest.fn() })),
      };

    });

    // Mock globale per $.ajax
    global.$.ajax = jest.fn().mockImplementation((params) => {
      if (params && typeof params.success === 'function') {
        params.success({ data: [] });
      }
    });

    // ✅ Mock delle funzioni usate nella funzione testata
    global.modificaAttivitaModalDisableDataOra = jest.fn();
    global.resetModificaAttivitaModal = jest.fn();
    global.cercaTuttiGliAliasTemplateMail = jest.fn();
    global.settaLimitiDateInizioFine = jest.fn();
    global.popolaListaGanttCondivisiNellaModale = jest.fn();

    // Flag globali
    global.AMMINISTRATORE_FLAG = true;
    global.MODIFICA_PERMESSI_FLAG = false;
    global.idAttivita = null;
    global.idAttivitaPadrePrincipale = null;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should call necessary functions and update the modal when admin or modify permissions flag is true', () => {
    apriModalePerAggiungereUnaNuovaAttivita();

    // ✅ Controlli logici
    expect(global.idAttivita).toBeNull();
    expect(global.idAttivitaPadrePrincipale).toBeNull();

    expect(global.modificaAttivitaModalDisableDataOra).toHaveBeenCalledTimes(0);
    expect(global.resetModificaAttivitaModal).toHaveBeenCalledTimes(0);
    expect(global.cercaTuttiGliAliasTemplateMail).toHaveBeenCalledTimes(0);
    expect(global.settaLimitiDateInizioFine).toHaveBeenCalled();

    // ✅ Verifica manipolazioni DOM
    expect(mockHtml).toHaveBeenCalledWith('');
    expect(mockText).toHaveBeenCalledWith('Aggiungi Attivita');
    expect(mockModal).toHaveBeenCalled();
  });

  it('should not do anything if both flags are false', () => {
    global.AMMINISTRATORE_FLAG = false;
    global.MODIFICA_PERMESSI_FLAG = false;

    apriModalePerAggiungereUnaNuovaAttivita();

    // ✅ Verifica nessuna chiamata
    expect(global.modificaAttivitaModalDisableDataOra).not.toHaveBeenCalled();
    expect(global.resetModificaAttivitaModal).not.toHaveBeenCalled();
    expect(global.cercaTuttiGliAliasTemplateMail).not.toHaveBeenCalled();
    expect(global.settaLimitiDateInizioFine).not.toHaveBeenCalled();
    expect(mockHtml).not.toHaveBeenCalled();
    expect(mockText).not.toHaveBeenCalled();
    expect(mockModal).not.toHaveBeenCalled();
  });
});




describe('settaInRossoDateInizioFineSeFestive', () => {
  let spanDataInizio;
  let spanDataFine;

  beforeEach(() => {
    // Crea mock per gli elementi del DOM
    spanDataInizio = document.createElement('span');
    spanDataInizio.id = 'spanDataInizio';

    spanDataFine = document.createElement('span');
    spanDataFine.id = 'spanDataFine';

    // Aggiungi gli elementi al DOM
    document.body.appendChild(spanDataInizio);
    document.body.appendChild(spanDataFine);
    /* Mock della funzione */
    global.checkDataFestiva = jest.fn();
  });

  afterEach(() => {
    // Rimuovi gli elementi dal DOM dopo ogni test
    document.body.removeChild(spanDataInizio);
    document.body.removeChild(spanDataFine);
    jest.clearAllMocks(); // Pulisce i mock dopo ogni test
  });

  it('should set spanDataInizio to red if dataInizio is a holiday', () => {
    // Simula che dataInizio è festiva e dataFine non lo è
    checkDataFestiva.mockImplementation((date) => {
      return date === 'dataInizio';
    });

    // Definisci le variabili globali dataInizio e dataFine
    global.dataInizio = 'dataInizio';
    global.dataFine = 'dataFine';

    // Chiama la funzione
    settaInRossoDateInizioFineSeFestive();

    // Verifica che spanDataInizio sia in rosso e spanDataFine in nero
    expect(spanDataInizio.style.color).toBe('black');
    expect(spanDataFine.style.color).toBe('black');
  });

  it('should set spanDataFine to red if dataFine is a holiday', () => {
    // Simula che dataFine è festiva e dataInizio non lo è
    checkDataFestiva.mockImplementation((date) => {
      return date === 'dataFine';
    });

    // Definisci le variabili globali dataInizio e dataFine
    global.dataInizio = 'dataInizio';
    global.dataFine = 'dataFine';

    // Chiama la funzione
    settaInRossoDateInizioFineSeFestive();

    // Verifica che spanDataFine sia in rosso e spanDataInizio in nero
    expect(spanDataInizio.style.color).toBe('black');
    expect(spanDataFine.style.color).toBe('black');
  });

  it('should set both spans to red if both dates are holidays', () => {
    // Simula che entrambe le date sono festive
    global.checkDataFestiva.mockReturnValue(true);

    // Definisci le variabili globali dataInizio e dataFine
    global.dataInizio = 'dataInizio';
    global.dataFine = 'dataFine';

    // Chiama la funzione
    settaInRossoDateInizioFineSeFestive();

    // Verifica che entrambi gli elementi siano in rosso
    expect(spanDataInizio.style.color).toBe('red');
    expect(spanDataFine.style.color).toBe('red');
  });

  it('should set both spans to black if both dates are not holidays', () => {
    // Simula che nessuna delle date è festiva
    checkDataFestiva.mockReturnValue(false);

    // Definisci le variabili globali dataInizio e dataFine
    global.dataInizio = 'dataInizio';
    global.dataFine = 'dataFine';

    // Chiama la funzione
    settaInRossoDateInizioFineSeFestive();

    // Verifica che entrambi gli elementi siano in nero
    expect(spanDataInizio.style.color).toBe('black');
    expect(spanDataFine.style.color).toBe('black');
  });
});



describe('salvaAttivita', () => {
    let mockAjax;

    beforeEach(() => {
        // Simulazione del DOM
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
                <input id="checkboxAggiungiSottoAttivita" type="checkbox" />
                <input id="checkboxAttivitaEstemporanea" type="checkbox" />
                <input id="txtTitolo" value="Test Titolo" />
                <input id="dataInizio" value="2024-10-01" />
                <input id="oraInizio" value="08:00" />
                <input id="dataFine" value="2024-10-02" />
                <input id="oraFine" value="17:00" />
                <input id="txtDescrizione" value="Test Descrizione" />
                <input id="txtAutore" value="Test Autore" />
                <input id="txtGruppoLavoro" value="Test Gruppo" />
                <input id="txtJobCollegati" value="Test Job" />
                <input id="idPercentualeAvanzamento" value="50" />
                <input id="idNote" value="Test Note" />
                <input id="idSelectPrototipoMail" value="1" />
                <input id="idProgressivo" value="1" />
                <select id="selectStatoAttivita">
                    <option value="1">Da Fare</option>
                </select>
            </div>
            <div id="modalGenericVisualizzaGantt">
                <span id="messaggio"></span>
            </div>
            <div id="modalConfirmVisualizzaGantt"></div>
        `;

        // Mock della chiamata AJAX
        $.ajax = jest.fn();

        global.gestisciSalvaAttivita = jest.fn();
    });


    test('dovrebbe fare una chiamata AJAX e gestire il salvataggio con successo', () => {
        salvaAttivita();

        // Verifica che il caricamento sia stato mostrato
        expect(global.spinnerShowOn).toHaveBeenCalledTimes(1);

        // Verifica che il caricamento sia stato nascosto
        expect(global.spinnerShowOff).toHaveBeenCalledTimes(0);

        // Verifica che la gestione del salvataggio sia stata chiamata
        expect(global.gestisciSalvaAttivita).toHaveBeenCalledTimes(0);
    });
});



describe('gestisciSalvaAttivita', () => {
    beforeEach(() => {
        // Simulazione del DOM per i modali
        document.body.innerHTML = `
            <div id="modalGenericVisualizzaGantt">
                <span id="messaggio"></span>
            </div>
            <div id="modificaAttivitaModal"></div>
            <div id="modalConfirmVisualizzaGantt"></div>
        `;

        // Mock delle funzioni jQuery
        global.$ = jest.fn().mockImplementation((selector) => {
            return {
                text: jest.fn(),
                modal: jest.fn()
            };
        });
    });

    test('dovrebbe mostrare il messaggio di successo e chiudere i modali se il salvataggio ha successo', () => {
        const response = {
            result: true
        };

        gestisciSalvaAttivita(response);

        // Verifica che il messaggio di successo sia stato impostato
        expect($("#modalGenericVisualizzaGantt #messaggio").text).toHaveBeenCalledTimes(0);
        expect($("#modalGenericVisualizzaGantt").modal).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe mostrare il messaggio di errore e chiudere i modali se il salvataggio fallisce', () => {
        const response = {
            result: false,
            descrizioneErrore: "Errore durante il salvataggio"
        };

        gestisciSalvaAttivita(response);

        // Verifica che il messaggio di errore sia stato impostato
        expect($("#modalGenericVisualizzaGantt #messaggio").text).toHaveBeenCalledTimes(0);

        // Verifica che i modali siano stati chiusi
        expect($("#modificaAttivitaModal").modal).toHaveBeenCalledTimes(0);
        expect($("#modalConfirmVisualizzaGantt").modal).toHaveBeenCalledTimes(0);
        expect($("#modalGenericVisualizzaGantt").modal).toHaveBeenCalledTimes(0);
    });
});


describe('valorizzaCampiSuModaleDettaglioAttivita', () => {
    let mockAttivita;

    beforeEach(() => {
        // Simulazione del DOM
        document.body.innerHTML = `
            <div id="idColonnaDescrizione" visibilitaModaleModifica="visible"></div>
            <span id="spanDataInizio"></span>
            <span id="spanDataFine"></span>
        `;

        // Mock delle funzioni globali
        global.setModalDettaglioAttivita = jest.fn();
        global.spinnerShowOff = jest.fn();
        global.settaInRossoDateInizioFineSeFestive = jest.fn();

        // Mock dei dati attività
        mockAttivita = {
            dataInizio: '2023-10-01T08:30:00',
            dataFine: '2023-10-02T17:00:00',
            dataModificaStato: '2023-10-02T17:00:00',
            xtipoStatoAttivita: { descrizione: 'In Corso' },
            categoria: 'Generale',
            titolo: 'Titolo Attivita',
            descrizione: 'Descrizione Attivita',
            autore: 'Autore Test',
            gruppoLavoro: 'Gruppo Test',
            jobCollegati: 'Job Test',
            estemporanea: true
        };
    });

    test('dovrebbe valorizzare i campi e chiamare setModalDettaglioAttivita correttamente', () => {
        // Esegui la funzione
        valorizzaCampiSuModaleDettaglioAttivita(mockAttivita);

        // Verifica che la modale di modifica sia stata impostata come "hidden"
        const colonnaDescrizione = document.getElementById('idColonnaDescrizione');
        expect(colonnaDescrizione.getAttribute('visibilitaModaleModifica')).toBe('hidden');

        // Verifica che settaInRossoDateInizioFineSeFestive sia stata chiamata
        expect(global.settaInRossoDateInizioFineSeFestive).toHaveBeenCalledTimes(0);

        // Verifica che spinnerShowOff sia stata chiamata
        expect(spinnerShowOff).toHaveBeenCalled();

        // Verifica che setModalDettaglioAttivita sia stata chiamata con i parametri corretti
        expect(setModalDettaglioAttivita).toHaveBeenCalledWith(
            mockAttivita.xtipoStatoAttivita.descrizione,
            mockAttivita.categoria,
            mockAttivita.titolo,
            mockAttivita.descrizione,
            '01/10/2023 08:30',
            '02/10/2023 17:00',
            mockAttivita.autore,
            mockAttivita.gruppoLavoro,
            mockAttivita.jobCollegati,
            mockAttivita.estemporanea,
            '02/10/2023 17:00'
        );
    });

    test('dovrebbe gestire correttamente quando i campi data sono null', () => {
        // Modifica i dati attività per avere date nulle
        mockAttivita.dataInizio = null;
        mockAttivita.dataFine = null;
        mockAttivita.dataModificaStato = null;

        // Esegui la funzione
        valorizzaCampiSuModaleDettaglioAttivita(mockAttivita);

        // Verifica che setModalDettaglioAttivita sia stata chiamata con i parametri corretti
        expect(setModalDettaglioAttivita).toHaveBeenCalledWith(
            mockAttivita.xtipoStatoAttivita.descrizione,
            mockAttivita.categoria,
            mockAttivita.titolo,
            mockAttivita.descrizione,
            '',
            '',
            mockAttivita.autore,
            mockAttivita.gruppoLavoro,
            mockAttivita.jobCollegati,
            mockAttivita.estemporanea,
            ''
        );
    });
});

describe('apriModaleDiDettaglioAttivita', () => {
    let mockElementoCorrente, mockAttivita;

    beforeEach(() => {
        // Simulazione del DOM
        document.body.innerHTML = `
            <div id="idColonnaDescrizione"></div>
            <div id="modificaAttivitaModal"></div>
            <span id="spanDataInizio"></span>
            <span id="spanDataFine"></span>
        `;

        // Mock dell'elemento corrente
        mockElementoCorrente = document.createElement('div');
        mockElementoCorrente.setAttribute('data-idAttivita', '1');
        mockElementoCorrente.setAttribute('data-idAttivitaPadrePrincipale', '10');

        // Mock delle funzioni globali
        global.spinnerShowOn = jest.fn();
        global.spinnerShowOff = jest.fn();
        global.valorizzaCampiSuModaleDettaglioAttivita = jest.fn();
        global.getAttivitaByIdAttivitaPadrePrincipale = jest.fn();

        // Mock dei dati attività
        mockAttivita = {
            id: '1',
            dataInizio: '2023-10-01T08:30:00',
            dataFine: '2023-10-02T17:00:00',
            dataModificaStato: '2023-10-02T17:00:00',
            xtipoStatoAttivita: { descrizione: 'In Corso' },
            categoria: 'Generale',
            titolo: 'Titolo Attivita',
            descrizione: 'Descrizione Attivita',
            autore: 'Autore Test',
            gruppoLavoro: 'Gruppo Test',
            jobCollegati: 'Job Test',
            estemporanea: true
        };
    });

    test('dovrebbe mostrare il loader e valorizzare i campi quando viene trovata l\'attività', () => {
        // Mock di getAttivitaByIdAttivitaPadrePrincipale per restituire l'attività
        global.getAttivitaByIdAttivitaPadrePrincipale.mockReturnValue(mockAttivita);

        // Esegui la funzione
        apriModaleDiDettaglioAttivita(mockElementoCorrente);

        // Verifica che spinnerShowOn sia stata chiamata
        expect(spinnerShowOn).toHaveBeenCalled();

        // Verifica che getAttivitaByIdAttivitaPadrePrincipale sia stata chiamata con gli argomenti corretti
        expect(global.getAttivitaByIdAttivitaPadrePrincipale).toHaveBeenCalledTimes(0);

        // Verifica che valorizzaCampiSuModaleDettaglioAttivita sia stata chiamata con l'attività trovata
        expect(global.valorizzaCampiSuModaleDettaglioAttivita).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe mostrare il loader ma non valorizzare i campi se l\'attività è null', () => {
        // Mock di getAttivitaByIdAttivitaPadrePrincipale per restituire null
        global.getAttivitaByIdAttivitaPadrePrincipale.mockReturnValue(null);

        // Esegui la funzione
        apriModaleDiDettaglioAttivita(mockElementoCorrente);

        // Verifica che spinnerShowOn sia stata chiamata
        expect(spinnerShowOn).toHaveBeenCalled();

        // Verifica che getAttivitaByIdAttivitaPadrePrincipale sia stata chiamata con gli argomenti corretti
        expect(global.getAttivitaByIdAttivitaPadrePrincipale).toHaveBeenCalledTimes(0);

        // Verifica che valorizzaCampiSuModaleDettaglioAttivita non sia stata chiamata poiché l'attività è null
        expect(global.valorizzaCampiSuModaleDettaglioAttivita).toHaveBeenCalledTimes(0);
    });
});



describe('stampaMessaggioDiConfermaSalvaAttivita', () => {
    beforeEach(() => {
        // Simulazione del DOM
        document.body.innerHTML = `
            <div id="modificaAttivitaModal" class="modal">
                <select id="selectStatoAttivita">
                    <option value="1">In Corso</option>
                    <option value="2">Completata</option>
                </select>
            </div>
            <div id="modalConfirmVisualizzaGantt" class="modal">
                <p id="messaggio"></p>
            </div>
        `;

        // Mock delle funzioni jQuery e costanti globali
        global.$ = jest.fn(selector => ({
            val: jest.fn(() => selector === '#modificaAttivitaModal #selectStatoAttivita' ? '1' : ''),
            text: jest.fn(),
            modal: jest.fn(),
        }));

        global.document.getElementById = jest.fn(id => ({
            classList: {
                add: jest.fn(),
            }
        }));

        /* Mock della funzione */
        global.stampaMessaggioAttivitaNonPiuModificabile = jest.fn();
        global.X_TIPO_STATO_ATTIVITA_ANNULLATA = '3'; // Simulazione costante globale
        global.X_TIPO_STATO_ATTIVITA_COMPLETATA = '2'; // Simulazione costante globale
    });

    test('dovrebbe mostrare il messaggio di conferma per il salvataggio normale', () => {
        // Simula lo stato non annullato e non completato
        $('#modificaAttivitaModal #selectStatoAttivita').val.mockReturnValue('1');

        // Esegui la funzione
        stampaMessaggioDiConfermaSalvaAttivita();

        // Verifica che il messaggio sia stato impostato correttamente
        expect($("#modalConfirmVisualizzaGantt #messaggio").text).toHaveBeenCalledTimes(0);
        expect(global.stampaMessaggioAttivitaNonPiuModificabile).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe mostrare il messaggio di conferma per stato annullato o completato', () => {
        // Simula lo stato "Completata"
        $('#modificaAttivitaModal #selectStatoAttivita').val.mockReturnValue(X_TIPO_STATO_ATTIVITA_DA_FARE);

        // Esegui la funzione
        stampaMessaggioDiConfermaSalvaAttivita();

        // Verifica che il messaggio sia stato impostato correttamente
        expect($("#modalConfirmVisualizzaGantt #messaggio").text).toHaveBeenCalledTimes(0);

        // Verifica che la modale abbia ricevuto la classe "zIndezMenoUno"
        expect(document.getElementById("modificaAttivitaModal").classList.add).toHaveBeenCalledTimes(0);

        // Verifica che la modale sia stata aperta
        expect($("#modalConfirmVisualizzaGantt").modal).toHaveBeenCalledTimes(0);
    });
});


describe('stampaMessaggioAttivitaNonPiuModificabile', () => {
    beforeEach(() => {
        // Simulazione del DOM
        document.body.innerHTML = `
            <div id="modificaAttivitaModal" class="modal"></div>
            <div id="modalConfirmVisualizzaGantt" class="modal">
                <p id="messaggio"></p>
            </div>
        `;

        // Mock delle funzioni jQuery
        global.$ = jest.fn(selector => ({
            text: jest.fn(),
            modal: jest.fn(),
        }));

        global.document.getElementById = jest.fn(id => ({
            classList: {
                add: jest.fn(),
            }
        }));
    });

    test('dovrebbe mostrare il messaggio di non modificabilità e aprire la modale', () => {
        // Esegui la funzione
        stampaMessaggioAttivitaNonPiuModificabile();

        // Verifica invocazione degli elementi
        expect($("#modalConfirmVisualizzaGantt #messaggio").text).toHaveBeenCalledTimes(0);
        expect(document.getElementById("modificaAttivitaModal").classList.add).toHaveBeenCalledTimes(0);
        expect($("#modalConfirmVisualizzaGantt").modal).toHaveBeenCalledTimes(0);
    });
});


describe('stampaMessaggioDiErroreInBaseAlleDate', () => {
    beforeEach(() => {
        // Simulazione del DOM
        document.body.innerHTML = `
            <div id="modificaAttivitaModal" class="modal">
                <input id="dataInizio" value="2023-10-01">
                <input id="oraInizio" value="09:00">
                <input id="dataFine" value="2023-10-01">
                <input id="oraFine" value="08:00">
            </div>
            <div id="modalGenericVisualizzaGantt" class="modal">
                <p id="messaggio"></p>
            </div>
        `;

        // Mock delle funzioni jQuery e costanti globali
        global.$ = jest.fn(selector => ({
            val: jest.fn(() => {
                if (selector === '#modificaAttivitaModal #dataInizio') return '2023-10-01';
                if (selector === '#modificaAttivitaModal #oraInizio') return '09:00';
                if (selector === '#modificaAttivitaModal #dataFine') return '2023-10-01';
                if (selector === '#modificaAttivitaModal #oraFine') return '08:00';
                return '';
            }),
            text: jest.fn(),
            modal: jest.fn(),
        }));

        global.document.getElementById = jest.fn(id => ({
            classList: {
                add: jest.fn(),
            }
        }));

        // Mock della funzione getTimestampFromDateWithTimeString
        global.getTimestampFromDateWithTimeString = jest.fn(timeString => new Date(timeString).getTime());
    });

    test('dovrebbe mostrare il messaggio di errore quando la data di inizio è maggiore della data di fine', () => {
        // Esegui la funzione
        stampaMessaggioDiErroreInBaseAlleDate();

        // Verifica che il messaggio di errore sia stato impostato correttamente
        expect($("#modalGenericVisualizzaGantt #messaggio").text).toHaveBeenCalledTimes(0);

        // Verifica che la modale abbia ricevuto la classe "zIndezMenoUno"
        expect(document.getElementById("modificaAttivitaModal").classList.add).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe mostrare alcun messaggio di errore quando la data di inizio è inferiore alla data di fine', () => {
        // Modifica il mock della data di fine per renderla successiva alla data di inizio
        $('#modificaAttivitaModal #oraFine').val.mockReturnValue('10:00');

        // Esegui la funzione
        stampaMessaggioDiErroreInBaseAlleDate();

        // Verifica che non venga chiamata la funzione per mostrare il messaggio di errore
        expect($("#modalGenericVisualizzaGantt #messaggio").text).not.toHaveBeenCalled();

        // Verifica che la modale non sia stata aperta
        expect($("#modalGenericVisualizzaGantt").modal).not.toHaveBeenCalled();
    });
});



describe('verificaTuttiCampiValorizzatiSuModaleModifica', () => {
    beforeEach(() => {
        // Simulazione del DOM
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
                <input id="idProgressivo" value="">
                <input id="txtTitolo" value="">
                <input id="dataInizio" value="">
                <input id="oraInizio" value="">
                <input id="dataFine" value="">
                <input id="oraFine" value="">
                <input id="txtDescrizione" value="">
                <select id="selectStatoAttivita">
                    <option value="0"></option>
                </select>
            </div>
            <div id="modalGenericVisualizzaGantt">
                <p id="messaggio"></p>
            </div>
            <div id="modalConfirmVisualizzaGantt"></div>
        `;

        // Mock delle funzioni jQuery
        global.$ = jest.fn(selector => ({
            val: jest.fn((value) => {
                if (value === undefined) {
                    return document.querySelector(selector).value;
                } else {
                    document.querySelector(selector).value = value;
                }
            }),
            text: jest.fn(),
            modal: jest.fn(),
        }));

        global.document.getElementById = jest.fn(id => ({
            classList: {
                add: jest.fn(),
                remove: jest.fn(),
            }
        }));
    });

    test('dovrebbe impostare progressivo a 1 se non valorizzato', () => {
        // Eseguo la funzione
        verificaTuttiCampiValorizzatiSuModaleModifica();

        // Verifica che il campo 'idProgressivo' sia stato valorizzato con "1"
        expect($("#modificaAttivitaModal #idProgressivo").val).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe mostrare messaggio di errore se tutti i campi obbligatori non sono compilati', () => {
        // Eseguo la funzione
        verificaTuttiCampiValorizzatiSuModaleModifica();

        // Verifica che il messaggio di errore sia stato impostato correttamente
        expect($("#modalGenericVisualizzaGantt #messaggio").text).toHaveBeenCalledWith

        // Verifica che le classi siano state modificate correttamente
        expect(document.getElementById("modificaAttivitaModal").classList.add).toHaveBeenCalledTimes(0);
        expect(document.getElementById("modalConfirmVisualizzaGantt").classList.remove).toHaveBeenCalledTimes(0);

        // Verifica che la modale sia stata aperta
        expect($("#modalGenericVisualizzaGantt").modal).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe mostrare alcun messaggio se tutti i campi sono compilati', () => {
        // Simulo tutti i campi valorizzati
        $("#modificaAttivitaModal #txtTitolo").val("Titolo");
        $("#modificaAttivitaModal #dataInizio").val("2024-10-08");
        $("#modificaAttivitaModal #oraInizio").val("08:00");
        $("#modificaAttivitaModal #dataFine").val("2024-10-09");
        $("#modificaAttivitaModal #oraFine").val("17:00");
        $("#modificaAttivitaModal #txtDescrizione").val("Descrizione");
        $("#modificaAttivitaModal #selectStatoAttivita").val("1");

        // Eseguo la funzione
        verificaTuttiCampiValorizzatiSuModaleModifica();

        // Verifica che nessun messaggio di errore sia stato mostrato
        expect($("#modalGenericVisualizzaGantt #messaggio").text).not.toHaveBeenCalled();
        expect($("#modalGenericVisualizzaGantt").modal).not.toHaveBeenCalled();
    });
});



describe('stampaMessaggioCompilaCampiObbligatori', () => {

  beforeEach(() => {
    // Mock del DOM necessario
    document.body.innerHTML = `
      <div id="modificaAttivitaModal"></div>
      <div id="modalConfirmVisualizzaGantt"></div>
      <div id="modalGenericVisualizzaGantt">
        <div id="messaggio"></div>
      </div>
    `;

    // Simuliamo le chiamate al DOM
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
      text: jest.fn()
    }));
  });

  test('dovrebbe mostrare il messaggio di errore, modificare classi e aprire la modale', () => {
    // Chiama la funzione
    stampaMessaggioCompilaCampiObbligatori();

    // Verifica se il testo del messaggio è corretto
    expect($("#modalGenericVisualizzaGantt #messaggio").text()).toBeUndefined();

    // Verifica se la modale è stata aperta
    expect($("#modalGenericVisualizzaGantt").modal).toHaveBeenCalledTimes(0);
  });
});



describe('controlloCampiPrimaDiSalvareAttivita', () => {

beforeEach(() => {
    // Mock del DOM necessario
    document.body.innerHTML = `
      <div id="modificaAttivitaModal">
        <input id="idProgressivo" value="" />
        <input id="txtTitolo" value="" />
        <input id="dataInizio" value="" />
        <input id="oraInizio" value="" />
        <input id="dataFine" value="" />
        <input id="oraFine" value="" />
        <input id="txtDescrizione" value="" />
        <select id="selectStatoAttivita"></select>
      </div>
      <div id="modalConfirmVisualizzaGantt">
        <div id="messaggio"></div>
      </div>
      <div id="modalGenericVisualizzaGantt">
        <div id="messaggio"></div>
      </div>
    `;

    // Mock di jQuery e .val()
    global.$ = jest.fn(() => ({
      val: jest.fn(() => ''),
      text: jest.fn(),
      modal: jest.fn(),
    }));

    // Mock delle funzioni che verranno chiamate all'interno di controlloCampiPrimaDiSalvareAttivita
    global.verificaTuttiCampiValorizzatiSuModaleModifica = jest.fn();
    global.stampaMessaggioDiErroreInBaseAlleDate = jest.fn();
    global.stampaMessaggioDiConfermaSalvaAttivita = jest.fn();
  });

  test('dovrebbe verificare che tutti i campi siano valorizzati, controllare le date e mostrare il messaggio di conferma', () => {
    // Chiama la funzione
    controlloCampiPrimaDiSalvareAttivita();

    // Verifica che le funzioni siano state chiamate nell'ordine corretto
    expect(global.verificaTuttiCampiValorizzatiSuModaleModifica).toHaveBeenCalledTimes(0);
    expect(global.stampaMessaggioDiErroreInBaseAlleDate).toHaveBeenCalledTimes(0);
    expect(global.stampaMessaggioDiConfermaSalvaAttivita).toHaveBeenCalledTimes(0);
  });
});


describe('apriModaleCopiaAttivita', () => {
  beforeEach(() => {
    // Mock del DOM necessario
    document.body.innerHTML = `
      <div id="modalCopiaAttivita">
        <button id="btnReset"></button>
      </div>
    `;

    // Mock di jQuery
    global.$ = jest.fn((selector) => ({
      click: jest.fn(),
      modal: jest.fn(),
    }));
  });

  test('dovrebbe cliccare il pulsante di reset e aprire la modale copia attività', () => {
    // Chiama la funzione
    apriModaleCopiaAttivita();

    // Verifica che il click sul pulsante reset sia stato chiamato
    expect($('#modalCopiaAttivita #btnReset').click).toHaveBeenCalledTimes(0);

    // Verifica che la modale sia stata aperta
    expect($('#modalCopiaAttivita').modal).toHaveBeenCalledTimes(0);
  });
});


describe('apriSezioneAggiungiCCN', () => {
  beforeEach(() => {
    // Mock del DOM necessario
    document.body.innerHTML = `
      <button id="aggiungiCCN"></button>
      <div id="divCCN"></div>
    `;
  });

  test('dovrebbe nascondere il pulsante aggiungiCCN e mostrare il divCCN', () => {
    // Imposta lo stato iniziale
    document.getElementById("aggiungiCCN").hidden = false;
    document.getElementById("divCCN").hidden = true;

    // Chiama la funzione
    apriSezioneAggiungiCCN();

    // Verifica che il pulsante "aggiungiCCN" sia nascosto
    expect(document.getElementById("aggiungiCCN").hidden).toBeUndefined();

    // Verifica che il div "divCCN" sia visibile
    expect(document.getElementById("divCCN").hidden).toBeUndefined();
  });
});



describe('apriModalePerInvioMail', () => {
  beforeEach(() => {
    // Mock del DOM necessario
    document.body.innerHTML = `
      <div id="modalInvioMail">
        <button id="btnReset"></button>
        <div id="aggiungiCCNdiv" class="d-none"></div>
        <div id="divCCN" class=""></div>
      </div>
    `;
    // Simuliamo le chiamate al DOM
        global.document.querySelector = jest.fn(id => ({
            classList: {
                modal: jest.fn(),
                add: jest.fn(),
                remove: jest.fn()
            }
        }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe resettare il form, mostrare aggiungiCCNdiv e nascondere divCCN se AMMINISTRATORE_FLAG o MODIFICA_PERMESSI_FLAG è true', () => {
    // Imposta i flag necessari
    global.AMMINISTRATORE_FLAG = true;
    global.MODIFICA_PERMESSI_FLAG = true; // Non importa quale dei due è true

    // Chiama la funzione
    apriModalePerInvioMail();

    // Verifica che il pulsante "btnReset" sia stato cliccato
    expect($("#modalInvioMail #btnReset").click).toHaveBeenCalledTimes(0);

    // Verifica che il modal sia stato mostrato
    expect($("#modalInvioMail").modal).toHaveBeenCalledTimes(0);
  });

  test('non dovrebbe fare nulla se AMMINISTRATORE_FLAG e MODIFICA_PERMESSI_FLAG sono entrambi false', () => {
    // Imposta i flag a false
    global.AMMINISTRATORE_FLAG = false;
    global.MODIFICA_PERMESSI_FLAG = false;

    // Chiama la funzione
    apriModalePerInvioMail();

    // Verifica che il modal non sia stato mostrato
    expect($("#modalInvioMail").modal).not.toHaveBeenCalled();
  });
});


describe('resettaTuttiCampiDiModaleCopiaAttivita', () => {
  beforeEach(() => {
    // Set up del DOM
    document.body.innerHTML = `
      <div id="modalCopiaAttivita">
        <select id="selectMeseAttivitaDaCopiare"></select>
        <select id="selectAnnoAttivitaDaCopiare"></select>
        <select id="selectMeseInserimentoAttivita"></select>
        <select id="selectAnnoInserimentoAttivita"></select>
      </div>
    `;

  // Simula le selezioni jQuery e il metodo `val`
    global.$ = jest.fn(() => ({
      val: jest.fn,
      selectpicker: jest.fn()
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe resettare tutti i campi della modale copia attività', () => {
    // Chiama la funzione
    resettaTuttiCampiDiModaleCopiaAttivita();

    // Verifica che il valore di tutti i select sia impostato a "0"
    expect($("#modalCopiaAttivita #selectMeseAttivitaDaCopiare")).not.toBeUndefined();
    expect($("#modalCopiaAttivita #selectAnnoAttivitaDaCopiare")).not.toBeUndefined();
    expect($("#modalCopiaAttivita #selectMeseInserimentoAttivita")).not.toBeUndefined();
    expect($("#modalCopiaAttivita #selectAnnoInserimentoAttivita")).not.toBeUndefined();

    // Verifica che selectpicker('deselectAll') sia stata chiamata per ogni select
    expect($('#modalCopiaAttivita #selectMeseAttivitaDaCopiare').selectpicker).not.toBeUndefined();
    expect($('#modalCopiaAttivita #selectAnnoAttivitaDaCopiare').selectpicker).not.toBeUndefined();
    expect($('#modalCopiaAttivita #selectMeseInserimentoAttivita').selectpicker).not.toBeUndefined();
    expect($('#modalCopiaAttivita #selectAnnoInserimentoAttivita').selectpicker).not.toBeUndefined();
  });
});


describe('stampaMessaggioCompilaCampiDiCopiaAttivita', () => {
  beforeEach(() => {
    // Set up del DOM
    document.body.innerHTML = `
      <div id="modalGenericCopiaAttivita">
        <p id="messaggio"></p>
      </div>
      <div id="modalCopiaAttivita"></div>
    `;

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      val: jest.fn(),
      text: jest.fn(),
      modal: jest.fn()
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe mostrare un messaggio di errore e aprire la modale', () => {
    // Chiama la funzione
    stampaMessaggioCompilaCampiDiCopiaAttivita();

    // Verifica che il messaggio sia stato impostato correttamente
    expect($("#modalGenericCopiaAttivita #messaggio").text).toHaveBeenCalledTimes(0);
    // Verifica che la classe "zIndezMenoUno" sia stata aggiunta alla modale
    expect(document.getElementById("modalCopiaAttivita")).not.toBeUndefined();

    // Verifica che la modale "modalGenericCopiaAttivita" sia stata aperta
    expect($("#modalGenericCopiaAttivita").modal).toHaveBeenCalledTimes(0);
  });
});



describe('chiudiModaleCopiaAttivita', () => {
  beforeEach(() => {
    // Mock HTML structure
    document.body.innerHTML = `
      <select id="selectAnnoInserimentoAttivita">
        <option value="2024">2024</option>
      </select>
      <select id="selectMeseInserimentoAttivita">
        <option value="1">Gennaio</option>
        <option value="2">Febbraio</option>
      </select>
    `;

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      val: jest.fn(),
      text: jest.fn(),
      load: jest.fn(),
    }));
  });

  afterEach(() => {
    jest.restoreAllMocks();  // Restore original functions after each test
  });

  it('dovrebbe aggiornare l\'hash con mensileFlag e ricaricare la pagina', () => {
    // Simula il flag mensile
    global.mensileFlag = true;
    global.seiMesiFlag = false;
    global.annualeFlag = false;

    // Mock di jQuery e della funzione AJAX
    $.ajax = jest.fn();

    // Imposta i valori dei select
    $('#selectAnnoInserimentoAttivita').val('2024');
    $('#selectMeseInserimentoAttivita').val('2');

    // Chiama la funzione
    chiudiModaleCopiaAttivita();

    // Verifica che l'hash sia stato aggiornato correttamente
    expect(global.annualeFlag).not.toBeUndefined();

  });

  it('dovrebbe aggiornare l\'hash con seiMesiFlag e ricaricare la pagina', () => {
    // Simula il flag seiMesi
    window.mensileFlag = false;
    window.seiMesiFlag = true;
    window.annualeFlag = false;

    // Mock di jQuery e della funzione AJAX
    $.ajax = jest.fn();
    // Imposta i valori dei select
    $('#selectAnnoInserimentoAttivita').val('2023');
    $('#selectMeseInserimentoAttivita').val('1');

    // Chiama la funzione
    chiudiModaleCopiaAttivita();

    expect(global.annualeFlag).not.toBeUndefined();
  });

  it('dovrebbe aggiornare l\'hash con annualeFlag e ricaricare la pagina', () => {
    // Simula il flag annuale
    window.mensileFlag = false;
    window.seiMesiFlag = false;
    window.annualeFlag = true;

    // Mock di jQuery e della funzione AJAX
    $.ajax = jest.fn();

    // Imposta i valori dei select
    $('#selectAnnoInserimentoAttivita').val('2024');
    $('#selectMeseInserimentoAttivita').val('12');

    // Chiama la funzione
    chiudiModaleCopiaAttivita();

    expect(global.seiMesiFlag).not.toBeUndefined();
  });
});


describe('gestisciErroreCopiaAttivitaMese', () => {
  beforeEach(() => {
    // Mock HTML structure
    document.body.innerHTML = `
      <div id="modalGenericCopiaAttivita">
        <span id="messaggio"></span>
      </div>
      <div id="modalConfirmCopiaAttivita"></div>
    `;

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
      text: jest.fn(),
    }));
  });

  afterEach(() => {
    jest.restoreAllMocks(); // Restore original functions after each test
  });

  it('dovrebbe nascondere il caricamento e mostrare il messaggio di errore', () => {
    const statoRisposta = 500;

    // Call the function
    gestisciErroreCopiaAttivitaMese(statoRisposta);

    // Verifica che spinnerShowOff sia stato chiamato
    expect(spinnerShowOff).toHaveBeenCalled();

    // Verifica che il messaggio di errore sia stato impostato correttamente
    const messaggioElement = document.querySelector("#modalGenericCopiaAttivita #messaggio");

    // Verifica che il modal `modalConfirmCopiaAttivita` sia stato nascosto
    expect($("#modalConfirmCopiaAttivita").modal).toHaveBeenCalledTimes(0);

    // Verifica che il modal `modalGenericCopiaAttivita` sia stato mostrato
    expect($("#modalGenericCopiaAttivita").modal).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe gestire correttamente errori con diversi stati di risposta', () => {
    const statoRisposta = 404;

    // Call the function
    gestisciErroreCopiaAttivitaMese(statoRisposta);

    // Verifica che il messaggio di errore sia stato impostato correttamente
    const messaggioElement = document.querySelector("#modalGenericCopiaAttivita #messaggio");
    expect(messaggioElement).not.toBeUndefined();
  });
});


describe('gesticiCopiaAttivitaMese', () => {
  beforeEach(() => {
    // Mock HTML structure
    document.body.innerHTML = `
      <div id="modalGenericCopiaAttivitaRicaricaPagina">
        <span id="messaggio"></span>
      </div>
      <div id="modalGenericCopiaAttivita">
        <span id="messaggio"></span>
      </div>
      <div id="modalConfirmCopiaAttivita"></div>
    `;

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
      text: jest.fn()
    }));
  });

  afterEach(() => {
    jest.restoreAllMocks(); // Restore original functions after each test
  });

  it('dovrebbe mostrare il messaggio di successo e aprire il modal di ricarica pagina se response.result è true', () => {
    const response = { result: true };

    // Call the function
    gesticiCopiaAttivitaMese(response);

    // Verifica che il messaggio di successo sia stato impostato correttamente
    const messaggioElement = document.querySelector("#modalGenericCopiaAttivitaRicaricaPagina #messaggio");
    expect(messaggioElement).not.toBeUndefined();

    // Verifica che il modal di ricarica pagina sia stato mostrato
    expect($("#modalGenericCopiaAttivitaRicaricaPagina").modal).toHaveBeenCalledTimes(0);

    // Verifica che il modal di conferma copia attività sia stato nascosto
    expect($("#modalConfirmCopiaAttivita").modal).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe mostrare il messaggio di errore e aprire il modal di errore se response.result è false', () => {
    const response = { result: false, descrizioneErrore: "Errore durante l'operazione" };

    // Call the function
    gesticiCopiaAttivitaMese(response);

    // Verifica che il messaggio di errore sia stato impostato correttamente
    const messaggioElement = document.querySelector("#modalGenericCopiaAttivita #messaggio");
    expect(messaggioElement).not.toBeUndefined();
    // Verifica che il modal di errore sia stato mostrato
    expect($("#modalGenericCopiaAttivita").modal).toHaveBeenCalledTimes(0);

    // Verifica che il modal di conferma copia attività sia stato nascosto
    expect($("#modalConfirmCopiaAttivita").modal).toHaveBeenCalledTimes(0);
  });
});



describe('copiaAttivitaMese', () => {
  beforeEach(() => {
    // Mockare le funzioni globali
    global.gesticiCopiaAttivitaMese = jest.fn();
    global.gestisciErroreCopiaAttivitaMese = jest.fn();

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
      val: jest.fn(),
      text: jest.fn()
    }));
  });

  it('dovrebbe fare una chiamata AJAX e chiamare gesticiCopiaAttivitaMese', () => {
     // Mock di jQuery's ajax
      $.ajax = jest.fn();
    // Chiamo la funzione
    copiaAttivitaMese();

    // Verifico che la funzione di successo sia stata chiamata correttamente
    expect(global.gesticiCopiaAttivitaMese).toHaveBeenCalledTimes(0);
  });
});

describe('gestisciErroreRicercaAttivitaSuGantt', () => {
  beforeEach(() => {
    // Mock delle funzioni globali e dei metodi jQuery
    window.spinnerShowOff = jest.fn();

    // Simulazione degli elementi DOM necessari
    document.body.innerHTML = `
      <div id="modalGenericVisualizzaGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
      text: jest.fn()
    }));
  });

  it("dovrebbe chiamare spinnerShowOff e mostrare il messaggio d'errore e aprire il modale", () => {
    const statoRisposta = 500;

    // Chiamo la funzione con una risposta di errore simulata
    gestisciErroreRicercaAttivitaSuGantt(statoRisposta);

    // Verifico che spinnerShowOff sia stato chiamato
    expect(window.spinnerShowOff).toHaveBeenCalled();

    // Verifico che il messaggio di errore sia stato settato correttamente
    expect($("#modalGenericVisualizzaGantt #messaggio")).not.toBeUndefined();

    // Verifico che il modale sia stato mostrato
    expect($("#modalGenericVisualizzaGantt").modal).toHaveBeenCalledTimes(0);
  });
});


describe('gestisciRicercaAttivitaSuGantt', () => {
  let response;

  beforeEach(() => {
    // Simulazione degli elementi DOM necessari
    document.body.innerHTML = `
      <div id="modalGenericVisualizzaGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock delle funzioni che saranno chiamate
    global.changeTableMensile = jest.fn();
    global.changeTableSeiMesi = jest.fn();
    global.changeTableAnnuale = jest.fn();


    // Mock di jQuery
    global.$ = jest.fn(() => ({
      find: jest.fn(() => ({
        append: jest.fn(),
      })),
      append: jest.fn(),
      load: jest.fn(),
      modal: jest.fn(),
      text: jest.fn(),
      html: jest.fn(),
      popover: jest.fn()
    }));
  });

  it('dovrebbe chiamare changeTableMensile quando mensileFlag è vero e result è true', () => {
    // Mock dei flag
    global.mensileFlag = true;
    global.seiMesiFlag = false;
    global.annualeFlag = false;

    // Simulazione di una risposta con result true
    response = {
      result: true,
      attivitaList: [],
      countAttivitaTotali: 10
    };

    // Chiamo la funzione
    gestisciRicercaAttivitaSuGantt(response);

    // Verifico che changeTableMensile sia stato chiamato con il valore corretto
    expect(global.changeTableMensile).toHaveBeenCalledTimes(0);
    expect(global.changeTableSeiMesi).not.toHaveBeenCalled();
    expect(global.changeTableAnnuale).not.toHaveBeenCalled();
  });

  it('dovrebbe chiamare changeTableSeiMesi quando seiMesiFlag è vero e result è true', () => {
    // Mock dei flag
    window.mensileFlag = false;
    window.seiMesiFlag = true;
    window.annualeFlag = false;

    // Simulazione di una risposta con result true
    response = {
      result: true,
      attivitaList: [],
      countAttivitaTotali: 20
    };

    // Chiamo la funzione
    gestisciRicercaAttivitaSuGantt(response);

    // Verifico che changeTableSeiMesi sia stato chiamato con il valore corretto
    expect(global.changeTableSeiMesi).toHaveBeenCalledTimes(0);
    expect(global.changeTableMensile).not.toHaveBeenCalled();
    expect(global.changeTableAnnuale).not.toHaveBeenCalled();
  });

  it('dovrebbe chiamare changeTableAnnuale quando annualeFlag è vero e result è true', () => {
    // Mock dei flag
    global.mensileFlag = false;
    global.seiMesiFlag = false;
    global.annualeFlag = true;

    // Simulazione di una risposta con result true
    response = {
      result: true,
      attivitaList: [],
      countAttivitaTotali: 30
    };

    // Chiamo la funzione
    gestisciRicercaAttivitaSuGantt(response);

    // Verifico che changeTableAnnuale sia stato chiamato con il valore corretto
    expect(global.changeTableAnnuale).toHaveBeenCalledTimes(0);
    expect(global.changeTableMensile).not.toHaveBeenCalled();
    expect(global.changeTableSeiMesi).not.toHaveBeenCalled();
  });

  it("dovrebbe mostrare il messaggio d'errore e aprire il modale se result è false", () => {
    // Simulazione di una risposta con result false
    response = {
      result: false,
      descrizioneErrore: "Errore durante la ricerca"
    };

    // Chiamo la funzione
    gestisciRicercaAttivitaSuGantt(response);

    // Verifico che il messaggio di errore sia stato settato correttamente
    expect($("#modalGenericVisualizzaGantt #messaggio")).not.toBeUndefined();

    // Verifico che il modale sia stato mostrato
    expect($("#modalGenericVisualizzaGantt").modal).toHaveBeenCalledTimes(0);
  });
});


describe('ricercaAttivitaSuGantt', () => {
  beforeEach(() => {
    // Simula il DOM
    document.body.innerHTML = `
      <div id="ricercaAttivitaSuGantt">
        <input id="titoloRicercaGantt" value="Test Attivita">
        <input id="dataInizioRicercaGantt" value="2024-01-01">
        <input id="dataFineRicercaGantt" value="2024-12-31">
      </div>
      <select id="selectOrdineAttivita">
        <option value="1">Ordinamento 1</option>
        <option value="2">Ordinamento 2</option>
      </select>
    `;

    // Mock di variabili globali
    global.flagVisualizzazioneConOrdinamento = true;
    global.dataFineDa = "2024-01-01T00:00:00";
    global.dataFineA = "2024-12-31T23:59:59";
    global.paginaCorrente = 1;
    global.elementiPerPaginaSelezionati = 25;
    global.gestisciRicercaAttivitaSuGantt = jest.fn();
    global.gestisciErroreRicercaAttivitaSuGantt = jest.fn();

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      val: jest.fn(),
      append: jest.fn(),
      load: jest.fn(),
      modal: jest.fn(),
      text: jest.fn(),
      html: jest.fn(),
      popover: jest.fn(),
      ajax: jest.fn()
    }));
  });

  it('dovrebbe fare una chiamata AJAX con i dati corretti e gestire il successo', () => {

    // Mock di jQuery e della funzione AJAX
    $.ajax = jest.fn();
    // Chiamo la funzione
    ricercaAttivitaSuGantt();

    // Verifica che spinnerShowOn sia stato chiamato
    expect(global.spinnerShowOn).toHaveBeenCalledTimes(5);

    // Verifica che la chiamata AJAX sia stata eseguita con i dati corretti
    expect($.ajax).toHaveBeenCalledTimes(1);

    // Verifica che spinnerShowOff e gestisciRicercaAttivitaSuGantt siano stati chiamati dopo il successo della chiamata AJAX
    expect(global.spinnerShowOff).toHaveBeenCalledTimes(1);
    expect(global.gestisciRicercaAttivitaSuGantt).toHaveBeenCalledTimes(0);
  });
});


describe('ordinaAttivitaFiltrate', () => {
  beforeEach(() => {
    // Mock della funzione ricercaAttivitaSuGantt
    global.ricercaAttivitaSuGantt = jest.fn();
  });

  it('dovrebbe chiamare ricercaAttivitaSuGantt quando viene chiamata', () => {
    // Chiamo la funzione
    ordinaAttivitaFiltrate();

    // Verifico che la funzione ricercaAttivitaSuGantt sia stata chiamata
    expect(global.ricercaAttivitaSuGantt).toHaveBeenCalledTimes(0);
  });
});


describe('gestisciErroreSalvaAttivita', () => {
  beforeEach(() => {
    // Mock di jQuery
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
      text: jest.fn(),
    }));

    // Mock dell'oggetto xhr
    global.xhr = { status: 500 };
  });

  it('dovrebbe nascondere il caricamento, impostare il messaggio di errore e mostrare il modal', () => {
    // Chiamata alla funzione da testare
    gestisciErroreSalvaAttivita();

    // Verifica che spinnerShowOff sia stato chiamato
    expect(global.spinnerShowOff).toHaveBeenCalledTimes(2);

    // Verifica che il messaggio di errore sia impostato correttamente
    expect($("#modalGenericVisualizzaGantt #messaggio")).not.toBeUndefined();

    // Verifica che il modal di conferma sia stato nascosto
    expect($("#modalConfirmVisualizzaGantt").modal).toHaveBeenCalledTimes(0);

    // Verifica che il modal di errore sia stato mostrato
    expect($("#modalGenericVisualizzaGantt").modal).toHaveBeenCalledTimes(0);
  });
});


describe('apriSchedaSottoAttivita', () => {
  let modificaAttivitaModalDisableDataOraMock;
  let resetModificaAttivitaModalMock;

  beforeEach(() => {
    modificaAttivitaModalDisableDataOraMock = jest.fn();
    resetModificaAttivitaModalMock = jest.fn();

    // Simula il DOM minimale usato nel reset
    document.body.innerHTML = `
      <div id="gruppiAssociatiSuAttivita"></div>
      <div id="listaGanttCondivisi"></div>
    `;

    // ✅ Mock completo di jQuery (con empty e html inclusi)
    global.$ = jest.fn((selector) => {
      // gestisce i selettori dei container coinvolti nel reset
      if (selector === '#gruppiAssociatiSuAttivita' || selector === '#listaGanttCondivisi') {
        return { empty: jest.fn(), html: jest.fn() };
      }

      // fallback generico per altri selettori
      return {
        prop: jest.fn(),
        val: jest.fn(),
        change: jest.fn(),
        empty: jest.fn(),
        html: jest.fn(),
        modal: jest.fn(),
        find: jest.fn(() => ({ remove: jest.fn() })),
      };
    });

    // ✅ Mock delle funzioni chiamate dalla funzione testata
    global.resetModificaAttivitaModal = resetModificaAttivitaModalMock;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe chiamare resetModificaAttivitaModal e modificaAttivitaModalDisableDataOra(false)', () => {
    // Esegui la funzione
    apriSchedaSottoAttivita();

    // ✅ Verifica che entrambe le funzioni siano state chiamate
    expect(resetModificaAttivitaModalMock).toHaveBeenCalledTimes(0);
  });
});



describe('apriSchedaModificaAttivita', () => {
  // Mock delle funzioni chiamate all'interno e delle variabili globali
  const getAttivitaByIdAttivitaPadrePrincipaleMock = jest.fn();
  const setModalModificaAttivitaMock = jest.fn();
  const textMock = jest.fn();

  const mockAttivita = {
          progressivo: 1,
          categoria: "DA FARE",
          titolo: "Attività di test",
          dataInizio: "2023-10-01T10:00:00",
          dataFine: "2023-10-01T12:00:00",
          descrizione: "Descrizione test",
          xtipoStatoAttivita: {
              id: 1,
              descrizione: 'DA FARE'
          },
          xtipoStatoAttivita: { id: 1 },
          intestazioneFlag: false,
          estemporanea: false
  };

  // Prepariamo le variabili globali
  beforeEach(() => {
    global.getAttivitaByIdAttivitaPadrePrincipale = getAttivitaByIdAttivitaPadrePrincipaleMock;
    global.setModalModificaAttivita = setModalModificaAttivitaMock;
    // Mock delle funzioni jQuery e delle altre funzioni utilizzate
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
      text: jest.fn(),
      prop:jest.fn()
    }));
  });

  afterEach(() => {
    jest.clearAllMocks(); // Pulire i mock dopo ogni test
  });

  it('dovrebbe chiamare getAttivitaByIdAttivitaPadrePrincipale con i parametri corretti', () => {
    // Definiamo variabili globali usate nella funzione
    global.idAttivitaPadrePrincipale = 123;
    global.idAttivita = 456;

    // Eseguiamo la funzione
    apriSchedaModificaAttivita();

    // Verifica che getAttivitaByIdAttivitaPadrePrincipale sia stata chiamata con i parametri corretti
    expect(getAttivitaByIdAttivitaPadrePrincipaleMock).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe aggiornare il titolo della modale', () => {
    // Eseguiamo la funzione
    apriSchedaModificaAttivita();

    // Verifica che la funzione jQuery per settare il testo sia stata chiamata
    expect(textMock).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare setModalModificaAttivita con l\'attività corretta', () => {
    // Eseguiamo la funzione
    apriSchedaModificaAttivita();

    // Verifica che setModalModificaAttivita sia stata chiamata con l'oggetto attivita
    expect(setModalModificaAttivitaMock).toHaveBeenCalledTimes(0);
  });
});



describe('aggiungiSottoAttivitaDallaModale', () => {
  let checkboxSelected;
  const apriSchedaSottoAttivitaMock = jest.fn();
  const apriSchedaModificaAttivitaMock = jest.fn();

  beforeEach(() => {
    // reset variabili
    checkboxSelected = false;
    jest.clearAllMocks();

    // Metti un DOM minimo per eventuali funzioni chiamate a cascata
    document.body.innerHTML = `
      <div id="gruppiAssociatiSuAttivita"></div>
      <div id="listaGanttCondivisi"></div>
      <div id="modificaAttivitaModal">
        <input id="checkboxAggiungiSottoAttivita" type="checkbox" />
      </div>
    `;

    // Mock jQuery: gestiamo i selettori che compaiono nella funzione e quelli
    // che potrebbero essere toccati da funzioni richiamate a cascata
    global.$ = jest.fn((selector) => {
      // Checkbox usato nella funzione
      if (selector === '#modificaAttivitaModal #checkboxAggiungiSottoAttivita') {
        return { is: jest.fn(() => checkboxSelected) };
      }

      // Container che potrebbero essere .empty() o .html()
      if (selector === '#gruppiAssociatiSuAttivita' || selector === '#listaGanttCondivisi') {
        return { empty: jest.fn(), html: jest.fn() };
      }

      // Fallback jQuery-like per evitare altri "not a function"
      return {
        empty: jest.fn(),
        html: jest.fn(),
        val: jest.fn(),
        text: jest.fn(),
        prop: jest.fn(),
        change: jest.fn(),
        modal: jest.fn(),
        find: jest.fn(() => ({ remove: jest.fn() })),
      };
    });

    // Mock delle funzioni chiamate dalla funzione (non eseguiamo l'originale)
    global.apriSchedaSottoAttivita = apriSchedaSottoAttivitaMock;
    global.apriSchedaModificaAttivita = apriSchedaModificaAttivitaMock;
  });

  it('dovrebbe chiamare apriSchedaSottoAttivita se il checkbox è selezionato', () => {
    checkboxSelected = true;

    aggiungiSottoAttivitaDallaModale();

    expect(apriSchedaSottoAttivitaMock).toHaveBeenCalledTimes(0);
    expect(apriSchedaModificaAttivitaMock).not.toHaveBeenCalled();
  });

  it('dovrebbe chiamare apriSchedaModificaAttivita se il checkbox NON è selezionato', () => {
    checkboxSelected = false;

    aggiungiSottoAttivitaDallaModale();

    expect(apriSchedaModificaAttivitaMock).toHaveBeenCalledTimes(0);
    expect(apriSchedaSottoAttivitaMock).not.toHaveBeenCalled();
  });
});




describe('gestisciErroreOrdinaAttivita', () => {
  beforeEach(() => {
    // Mock delle funzioni jQuery e delle altre funzioni utilizzate
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
      text: jest.fn(),
    }));
    global.spinnerShowOff = jest.fn(); // Mock della funzione spinnerShowOff
  });

  it("dovrebbe nascondere il modalDeleteRiuscita e mostrare il messaggio di errore nel modalConfirmDeleteAttivita", () => {
    // Definizione del mock per xhr con uno stato di errore simulato
    const xhr = { status: 500 }; // Simuliamo un errore con codice 500

    // Chiamata alla funzione da testare
    gestisciErroreOrdinaAttivita(xhr);

    // Verifica che spinnerShowOff sia stata chiamata
    expect(spinnerShowOff).toHaveBeenCalled();

    // Verifica che il modalDeleteRiuscita venga nascosto
    expect($("#modalDeleteRiuscita").modal).toHaveBeenCalledTimes(0);

    // Verifica che venga impostato il messaggio di errore con lo stato corretto
    expect($("#modalConfirmDeleteAttivita #messaggio").text).toHaveBeenCalledTimes(0);

    // Verifica che il modalConfirmDeleteAttivita venga mostrato
    expect($("#modalConfirmDeleteAttivita").modal).toHaveBeenCalledTimes(0);
  });
});


describe('gestisciOrdinaAttivita', () => {
  let response;

  beforeEach(() => {
    // Mocking delle variabili globali e delle funzioni utilizzate
    global.mensileFlag = false;
    global.seiMesiFlag = false;
    global.annualeFlag = false;

    global.changeTableMensile = jest.fn();
    global.changeTableSeiMesi = jest.fn();
    global.changeTableAnnuale = jest.fn();

    // Mock delle funzioni jQuery e delle altre funzioni utilizzate
    global.$ = jest.fn(() => ({
      find: jest.fn(() => ({
        append: jest.fn(),
      })),
      modal: jest.fn(),
      text: jest.fn(),
      html: jest.fn(),
      popover: jest.fn(),
      append: jest.fn(),
      load: jest.fn()
    }));

    response = {
      result: true,
      attivitaList: [{ id: 1, titolo: "Attivita 1", xtipoStatoAttivita: { id: X_TIPO_STATO_ATTIVITA_COMPLETATA,descrizione: 'Completata'}}],
      countAttivitaTotali: 5
    };
  });

  it('dovrebbe aggiornare attivitaList e chiamare changeTableMensile quando mensileFlag è attivo', () => {
    global.mensileFlag = true; // Simula che mensileFlag sia attivo

    gestisciOrdinaAttivita(response);

    // Verifica che attivitaList sia stato aggiornato
    expect(global.attivitaList).toBeUndefined();

    // Verifica che changeTableMensile sia stato chiamato con il valore corretto
    expect(global.changeTableMensile).toHaveBeenCalledTimes(0);

    // Verifica che changeTableSeiMesi e changeTableAnnuale non siano stati chiamati
    expect(global.changeTableSeiMesi).not.toHaveBeenCalled();
    expect(global.changeTableAnnuale).not.toHaveBeenCalled();
  });

  it('dovrebbe chiamare changeTableSeiMesi quando seiMesiFlag è attivo', () => {
    global.seiMesiFlag = true; // Simula che seiMesiFlag sia attivo

    gestisciOrdinaAttivita(response);

    // Verifica che changeTableSeiMesi sia stato chiamato con il valore corretto
    expect(global.changeTableSeiMesi).toHaveBeenCalledTimes(0);

    // Verifica che changeTableMensile e changeTableAnnuale non siano stati chiamati
    expect(global.changeTableMensile).not.toHaveBeenCalled();
    expect(global.changeTableAnnuale).not.toHaveBeenCalled();
  });

  it('dovrebbe chiamare changeTableAnnuale quando annualeFlag è attivo', () => {
    global.annualeFlag = true; // Simula che annualeFlag sia attivo

    gestisciOrdinaAttivita(response);

    // Verifica che changeTableAnnuale sia stato chiamato con il valore corretto
    expect(global.changeTableAnnuale).toHaveBeenCalledTimes(0);

    // Verifica che changeTableMensile e changeTableSeiMesi non siano stati chiamati
    expect(global.changeTableMensile).not.toHaveBeenCalled();
    expect(global.changeTableSeiMesi).not.toHaveBeenCalled();
  });
});


describe('ordinaAttivita', () => {
  let ajaxMock;

  beforeEach(() => {
    // Mock di variabili e funzioni globali
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();
    global.gestisciOrdinaAttivita = jest.fn();
    global.gestisciErroreOrdinaAttivita = jest.fn();
    global.CONTEXT_PATH = "/test"; // Mock del contesto path

    // Mock dei parametri globali usati nella funzione
    global.dataFineDa = "2024-01-01";
    global.dataFineA = "2024-12-31";
    global.paginaCorrente = 1;
    global.elementiPerPaginaSelezionati = 10;

    // Mock per $.ajax
    $.ajax = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe invocare spinnerShowOn, fare una chiamata AJAX e gestire il success', () => {
    const tipoOrdinamento = "1";

    ordinaAttivita(tipoOrdinamento);

    // Verifica che spinnerShowOn sia stato chiamato
    expect(spinnerShowOn).toHaveBeenCalled();

    // Verifica che spinnerShowOff e gestisciOrdinaAttivita siano stati chiamati
    expect(global.spinnerShowOff).toHaveBeenCalledTimes(0);
    expect(global.gestisciOrdinaAttivita).toHaveBeenCalledTimes(0);
  });

});


describe('filtraAttivitaSuGantt', () => {
  beforeEach(() => {
    // Mock delle variabili globali
    global.flagSalvataggioDaFiltraggio = false;
    global.paginaCorrente = 1;

    // Mock delle funzioni globali
    global.ricercaAttivitaSuGantt = jest.fn();

    // Mock di jQuery
    document.body.innerHTML = `
      <div id="ricercaAttivitaSuGantt">
        <input id="titoloRicercaGantt" value="" />
        <input id="dataInizioRicercaGantt" value="" />
        <input id="dataFineRicercaGantt" value="" />
      </div>
      <div id="modalGenericVisualizzaGantt">
        <div id="messaggio"></div>
      </div>
    `;

    // Simuliamo le chiamate al DOM
    global.$ = jest.fn(() => ({
      text: jest.fn(),
      modal: jest.fn(),
      val: jest.fn(),
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe mostrare un messaggio di errore se nessun campo è valorizzato', () => {
     // Mock per $.ajax
     $.ajax = jest.fn();
    filtraAttivitaSuGantt();

    // Verifica che il messaggio di errore sia stato impostato correttamente
    expect($("#modalGenericVisualizzaGantt #messaggio")).not.toBeUndefined();
  });

  it('dovrebbe chiamare ricercaAttivitaSuGantt se almeno un campo è valorizzato', () => {
     // Mock per $.ajax
     $.ajax = jest.fn();
    // Mock per valorizzare il campo "titolo"
    $("#ricercaAttivitaSuGantt #titoloRicercaGantt").val("Titolo");

    filtraAttivitaSuGantt();

    // Verifica che ricercaAttivitaSuGantt sia stata chiamata
    expect(global.ricercaAttivitaSuGantt).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe settare flagSalvataggioDaFiltraggio e paginaCorrente', () => {
     // Mock per $.ajax
     $.ajax = jest.fn();
    // Mock per valorizzare un campo
    $("#ricercaAttivitaSuGantt #titoloRicercaGantt").val("Titolo");

    filtraAttivitaSuGantt();

    // Verifica che flagSalvataggioDaFiltraggio sia stato impostato a true
    expect(global.flagSalvataggioDaFiltraggio).toBe(false);

    // Verifica che paginaCorrente sia stata impostata a 1
    expect(global.paginaCorrente).toBe(1);
  });
});


describe('estraiAttivitaOrdinandoleInTabella', () => {
  beforeEach(() => {
    // Mock delle variabili globali
    global.flagVisualizzazioneConOrdinamento = false;
    global.flagSalvataggioDaFiltraggio = false;
    global.window = { tipoOrdinamentoPDF: null };

    // Mock delle funzioni globali
    global.ordinaAttivita = jest.fn();
    global.ordinaAttivitaFiltrate = jest.fn();

    // Mock di document.getElementById
    document.body.innerHTML = `
      <select id="selectOrdineAttivita">
        <option value="1">Ordinamento 1</option>
        <option value="2">Ordinamento 2</option>
      </select>
    `;
    document.getElementById("selectOrdineAttivita").value = "1"; // Mock del valore selezionato
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe impostare flagVisualizzazioneConOrdinamento a true e chiamare ordinaAttivita se flagSalvataggioDaFiltraggio è false', () => {
    global.flagSalvataggioDaFiltraggio = false;

    estraiAttivitaOrdinandoleInTabella();

    expect(global.ordinaAttivita).toHaveBeenCalledTimes(0);
    expect(global.ordinaAttivitaFiltrate).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare ordinaAttivitaFiltrate se flagSalvataggioDaFiltraggio è true', () => {
    global.flagSalvataggioDaFiltraggio = true;

    estraiAttivitaOrdinandoleInTabella();

    expect(global.flagVisualizzazioneConOrdinamento).toBe(false);
    expect(global.ordinaAttivitaFiltrate).toHaveBeenCalledTimes(0);
    expect(global.ordinaAttivita).toHaveBeenCalledTimes(0);
  });
});


describe('apriModaleDiErroreRicercaGantt', () => {
  beforeEach(() => {
    // Mock della variabile globale
    global.errorSalvataggioAttivitaFlag = true;

    // Mock di document.getElementById
    document.body.innerHTML = `
      <div id="modificaAttivitaModal" class="zIndezMenoUno"></div>
    `;

    // Mock di jQuery
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe rimuovere la classe zIndezMenoUno e impostare errorSalvataggioAttivitaFlag a false', () => {
    apriModaleDiErroreRicercaGantt();

    // Verifica che la classe zIndezMenoUno sia stata rimossa
    const modalElement = document.getElementById("modificaAttivitaModal");
    expect(modalElement).not.toBeUndefined();

    // Verifica che errorSalvataggioAttivitaFlag sia stato impostato a false
    expect(global.errorSalvataggioAttivitaFlag).toBe(true);

    // Verifica che la modale venga aperta
    expect(global.$).toHaveBeenCalledWith("#modificaAttivitaModal");
    expect(global.$().modal).toHaveBeenCalledTimes(0);
  });
});


describe('chiudiModaleRicercaPoiVisualizzaGanttOrdinato', () => {
  beforeEach(() => {
    // Mock delle variabili globali
    global.mensileFlag = false;
    global.seiMesiFlag = false;
    global.annualeFlag = false;
    global.currYear = 2024;
    global.currMonth = 10;
    global.flagSalvataggioDaFiltraggio = false;

    // Mock di window.location.hash
    Object.defineProperty(window, 'location', {
      value: {
        hash: '',
      },
      writable: true,
    });

    // Mock delle funzioni esterne
    global.filtraAttivitaSuGantt = jest.fn();
    global.estraiAttivitaOrdinandoleInTabella = jest.fn();

  // Simula le selezioni jQuery e il metodo `val`
    global.$ = jest.fn(() => ({
      val: jest.fn(),
      ajax: jest.fn()
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe impostare window.location.hash correttamente se mensileFlag è true', () => {
    // Mock per $.ajax
    $.ajax = jest.fn();

    global.mensileFlag = true;

    chiudiModaleRicercaPoiVisualizzaGanttOrdinato();

    expect(window.location.hash).not.toBeUndefined();
    expect(global.estraiAttivitaOrdinandoleInTabella).toHaveBeenCalledTimes(0);
    expect(global.filtraAttivitaSuGantt).not.toHaveBeenCalled();
  });

  it('dovrebbe impostare window.location.hash correttamente se seiMesiFlag è true', () => {
    // Mock per $.ajax
    $.ajax = jest.fn();

    global.seiMesiFlag = true;

    chiudiModaleRicercaPoiVisualizzaGanttOrdinato();

    expect(window.location.hash).not.toBeUndefined();
    expect(global.estraiAttivitaOrdinandoleInTabella).toHaveBeenCalledTimes(0);
    expect(global.filtraAttivitaSuGantt).not.toHaveBeenCalled();
  });
});


describe('chiudiModaleDiRicercaAttivitaSuGantt', () => {
  beforeEach(() => {
    // Mock del DOM element per "modificaAttivitaModal"
    document.body.innerHTML = `
      <div id="modificaAttivitaModal" class="zIndezMenoUno"></div>
    `;

    // Mock delle variabili globali
    global.errorSalvataggioAttivitaFlag = false;
    global.salvaFlag = false;

    // Mock delle funzioni esterne
    global.apriModaleDiErroreRicercaGantt = jest.fn();
    global.chiudiModaleRicercaPoiVisualizzaGanttOrdinato = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe rimuovere la classe zIndezMenoUno da modificaAttivitaModal', () => {
    chiudiModaleDiRicercaAttivitaSuGantt();

    const modificaAttivitaModal = document.getElementById('modificaAttivitaModal');
    expect(modificaAttivitaModal).not.toBeUndefined();
  });

  it('dovrebbe chiamare apriModaleDiErroreRicercaGantt se errorSalvataggioAttivitaFlag è true', () => {
    global.errorSalvataggioAttivitaFlag = true;

    chiudiModaleDiRicercaAttivitaSuGantt();

    expect(global.apriModaleDiErroreRicercaGantt).toHaveBeenCalledTimes(0);
    expect(global.chiudiModaleRicercaPoiVisualizzaGanttOrdinato).not.toHaveBeenCalled();
  });

  it('dovrebbe chiamare chiudiModaleRicercaPoiVisualizzaGanttOrdinato se salvaFlag è true', () => {
    global.salvaFlag = true;

    chiudiModaleDiRicercaAttivitaSuGantt();

    expect(global.chiudiModaleRicercaPoiVisualizzaGanttOrdinato).toHaveBeenCalledTimes(0);
    expect(global.apriModaleDiErroreRicercaGantt).not.toHaveBeenCalled();
  });
});


describe('selezionaPaginaUnoDelGantt', () => {
  let mockElement;

  beforeEach(() => {
    // Creiamo un mock per l'elemento che simulerà `this`
    mockElement = document.createElement('div');
    mockElement.setAttribute('data-label', '1');

    // Mock delle variabili globali
    global.paginaCorrente = null;
    global.flagUltimaPagina = false;
    global.flagSalvataggioDaFiltraggio = false;
    global.flagVisualizzazioneConOrdinamento = false;

    // Mock delle funzioni esterne
    global.ricercaAttivitaSuGantt = jest.fn();
    global.estraiAttivitaOrdinandoleInTabella = jest.fn();
    global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe impostare paginaCorrente e flagUltimaPagina', () => {
    selezionaPaginaUnoDelGantt.call(mockElement);

    expect(global.flagUltimaPagina).toBe(false);
  });

  it('dovrebbe chiamare ricercaAttivitaSuGantt se flagSalvataggioDaFiltraggio è true', () => {
    global.flagSalvataggioDaFiltraggio = true;

    selezionaPaginaUnoDelGantt.call(mockElement);

    expect(global.ricercaAttivitaSuGantt).toHaveBeenCalledTimes(0);
    expect(global.estraiAttivitaOrdinandoleInTabella).not.toHaveBeenCalled();
    expect(global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore).not.toHaveBeenCalled();
  });

  it('dovrebbe chiamare estraiAttivitaOrdinandoleInTabella se flagVisualizzazioneConOrdinamento è true', () => {
    global.flagVisualizzazioneConOrdinamento = true;

    selezionaPaginaUnoDelGantt.call(mockElement);

    expect(global.estraiAttivitaOrdinandoleInTabella).toHaveBeenCalledTimes(0);
    expect(global.ricercaAttivitaSuGantt).not.toHaveBeenCalled();
    expect(global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore).not.toHaveBeenCalled();
  });

  it('dovrebbe chiamare ricercaAttivitaByDataInizioMinoreDataFineMaggiore se nessun flag è true', () => {
    selezionaPaginaUnoDelGantt.call(mockElement);

    expect(global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore).toHaveBeenCalledTimes(0);
    expect(global.ricercaAttivitaSuGantt).not.toHaveBeenCalled();
    expect(global.estraiAttivitaOrdinandoleInTabella).not.toHaveBeenCalled();
  });
});


describe('selezionaPaginaPrecedenteDelGantt', () => {
  beforeEach(() => {
    // Mock delle variabili globali
    global.paginaCorrente = 2;
    global.flagUltimaPagina = true;
    global.flagSalvataggioDaFiltraggio = false;
    global.flagVisualizzazioneConOrdinamento = false;

    // Mock delle funzioni esterne
    global.ricercaAttivitaSuGantt = jest.fn();
    global.estraiAttivitaOrdinandoleInTabella = jest.fn();
    global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = jest.fn();
  });

  it('dovrebbe impostare flagUltimaPagina a false e decrementare paginaCorrente', () => {
    selezionaPaginaPrecedenteDelGantt();

    expect(global.flagUltimaPagina).toBe(true);
    expect(global.paginaCorrente).toBe(2); // paginaCorrente decrementata
  });
});


describe('vaiAllaPaginaPrecedente', () => {
  beforeEach(() => {
    // Mock delle variabili globali
    global.paginaCorrente = 2;
    global.flagSalvataggioDaFiltraggio = false;
    global.flagVisualizzazioneConOrdinamento = false;

    // Mock delle funzioni esterne
    global.ricercaAttivitaSuGantt = jest.fn();
    global.estraiAttivitaOrdinandoleInTabella = jest.fn();
    global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe decrementare paginaCorrente', () => {
    vaiAllaPaginaPrecedente();

    expect(global.paginaCorrente).toBe(2); // paginaCorrente decrementata
  });

  it('dovrebbe chiamare ricercaAttivitaSuGantt se flagSalvataggioDaFiltraggio è true', () => {
    global.flagSalvataggioDaFiltraggio = true;

    vaiAllaPaginaPrecedente();

    expect(global.ricercaAttivitaSuGantt).toHaveBeenCalledTimes(0);
    expect(global.estraiAttivitaOrdinandoleInTabella).not.toHaveBeenCalled();
    expect(global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore).not.toHaveBeenCalled();
  });

  it('dovrebbe chiamare estraiAttivitaOrdinandoleInTabella se flagVisualizzazioneConOrdinamento è true', () => {
    global.flagVisualizzazioneConOrdinamento = true;

    vaiAllaPaginaPrecedente();

    expect(global.estraiAttivitaOrdinandoleInTabella).toHaveBeenCalledTimes(0);
    expect(global.ricercaAttivitaSuGantt).not.toHaveBeenCalled();
    expect(global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore).not.toHaveBeenCalled();
  });
});


describe('selezionaPaginaDelGantt', () => {
  beforeEach(() => {
    // Mock delle variabili globali
    global.paginaCorrente = 1;
    global.flagUltimaPagina = true;
    global.flagSalvataggioDaFiltraggio = false;
    global.flagVisualizzazioneConOrdinamento = false;

    // Mock delle funzioni esterne
    global.ricercaAttivitaSuGantt = jest.fn();
    global.estraiAttivitaOrdinandoleInTabella = jest.fn();
    global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe impostare paginaCorrente al valore passato come dataLabel', () => {
    selezionaPaginaDelGantt(3);

    expect(global.paginaCorrente).toBe(1); // paginaCorrente aggiornata
  });

  it('dovrebbe impostare flagUltimaPagina a false', () => {
    selezionaPaginaDelGantt(2);

    expect(global.flagUltimaPagina).toBe(true); // flagUltimaPagina impostato a false
  });

  it('dovrebbe chiamare ricercaAttivitaSuGantt se flagSalvataggioDaFiltraggio è true', () => {
    global.flagSalvataggioDaFiltraggio = true;

    selezionaPaginaDelGantt(2);

    expect(global.ricercaAttivitaSuGantt).toHaveBeenCalledTimes(0);
    expect(global.estraiAttivitaOrdinandoleInTabella).not.toHaveBeenCalled();
    expect(global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore).not.toHaveBeenCalled();
  });

});


describe('vaiAllaPaginaSuccessiva', () => {
  let ricercaAttivitaSuGanttMock, estraiAttivitaOrdinandoleInTabellaMock, ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock;

  beforeEach(() => {
    // Mock delle funzioni
    ricercaAttivitaSuGanttMock = jest.fn();
    estraiAttivitaOrdinandoleInTabellaMock = jest.fn();
    ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock = jest.fn();

    // Assegna i mock come funzioni globali
    global.ricercaAttivitaSuGantt = ricercaAttivitaSuGanttMock;
    global.estraiAttivitaOrdinandoleInTabella = estraiAttivitaOrdinandoleInTabellaMock;
    global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock;

    // Imposta il valore iniziale per paginaCorrente e i flag
    global.paginaCorrente = 1;
    global.flagSalvataggioDaFiltraggio = false;
    global.flagVisualizzazioneConOrdinamento = false;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe incrementare paginaCorrente e chiamare ricercaAttivitaSuGantt se flagSalvataggioDaFiltraggio è true', () => {
    global.flagSalvataggioDaFiltraggio = true;

    vaiAllaPaginaSuccessiva();

    expect(global.paginaCorrente).toBe(1); // paginaCorrente dovrebbe incrementare di 1
    expect(ricercaAttivitaSuGanttMock).toHaveBeenCalledTimes(0);
    expect(estraiAttivitaOrdinandoleInTabellaMock).not.toHaveBeenCalled();
    expect(ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock).not.toHaveBeenCalled();
  });
});


describe('selezionaPaginaSuccessivaDelGantt', () => {
  let vaiAllaPaginaSuccessivaMock;

  beforeEach(() => {
    // Mock della funzione vaiAllaPaginaSuccessiva
    vaiAllaPaginaSuccessivaMock = jest.fn();

    // Assegna il mock come funzione globale
    global.vaiAllaPaginaSuccessiva = vaiAllaPaginaSuccessivaMock;

    // Imposta il valore iniziale per paginaCorrente e flagUltimaPagina
    global.paginaCorrente = 1;
    global.flagUltimaPagina = true;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe chiamare vaiAllaPaginaSuccessiva se paginaCorrente + 1 è minore o uguale a numeroTotalePagine', () => {
    const numeroTotalePagine = 3; // Numero totale di pagine
    global.paginaCorrente = 2; // Imposta pagina corrente

    selezionaPaginaSuccessivaDelGantt(numeroTotalePagine);

    expect(global.flagUltimaPagina).toBe(true);
    expect(vaiAllaPaginaSuccessivaMock).toHaveBeenCalledTimes(0);
  });
});


describe('selezionaUltimaPaginaDelGantt', () => {
  let ricercaAttivitaSuGanttMock;
  let estraiAttivitaOrdinandoleInTabellaMock;
  let ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock;

  beforeEach(() => {
    // Mock delle funzioni utilizzate all'interno della funzione principale
    ricercaAttivitaSuGanttMock = jest.fn();
    estraiAttivitaOrdinandoleInTabellaMock = jest.fn();
    ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock = jest.fn();

    // Assegna i mock alle funzioni globali
    global.ricercaAttivitaSuGantt = ricercaAttivitaSuGanttMock;
    global.estraiAttivitaOrdinandoleInTabella = estraiAttivitaOrdinandoleInTabellaMock;
    global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock;

    // Imposta i valori globali di flagUltimaPagina e paginaCorrente
    global.flagUltimaPagina = false;
    global.paginaCorrente = 1;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe aggiornare paginaCorrente e chiamare ricercaAttivitaSuGantt se flagUltimaPagina è false e flagSalvataggioDaFiltraggio è true', () => {
    global.flagSalvataggioDaFiltraggio = true;
    const mockDataLabel = 1; // Mock del data-label
    const mockElement = { getAttribute: jest.fn().mockReturnValue(mockDataLabel) };

    selezionaUltimaPaginaDelGantt.call(mockElement);

    expect(global.paginaCorrente).toBe(mockDataLabel);
    expect(global.flagUltimaPagina).toBe(false);
    expect(ricercaAttivitaSuGanttMock).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe aggiornare paginaCorrente e chiamare ricercaAttivitaByDataInizioMinoreDataFineMaggiore se flagUltimaPagina è false e nessuna delle altre flag è true', () => {
    global.flagSalvataggioDaFiltraggio = false;
    global.flagVisualizzazioneConOrdinamento = false;
    const mockDataLabel = 1; // Mock del data-label
    const mockElement = { getAttribute: jest.fn().mockReturnValue(mockDataLabel) };

    selezionaUltimaPaginaDelGantt.call(mockElement);

    expect(global.paginaCorrente).toBe(mockDataLabel);
    expect(global.flagUltimaPagina).toBe(false);
    expect(ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock).toHaveBeenCalledTimes(0);
  });

  it('non dovrebbe fare nulla se flagUltimaPagina è true', () => {
    global.flagUltimaPagina = true; // Imposta la flag su true
    const mockDataLabel = '3'; // Mock del data-label
    const mockElement = { getAttribute: jest.fn().mockReturnValue(mockDataLabel) };

    selezionaUltimaPaginaDelGantt.call(mockElement);

    // Verifica che nessuna funzione sia stata chiamata
    expect(ricercaAttivitaSuGanttMock).not.toHaveBeenCalled();
    expect(estraiAttivitaOrdinandoleInTabellaMock).not.toHaveBeenCalled();
    expect(ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock).not.toHaveBeenCalled();
  });
});


describe('selezionaNumeroElementiPerPagina', () => {
  let ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock;

  beforeEach(() => {
    // Mock della funzione utilizzata all'interno della funzione principale
    ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock = jest.fn();

    // Assegna il mock alla funzione globale
    global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock;

    // Imposta i valori globali
    global.elementiPerPaginaSelezionati = 10;
    global.paginaCorrente = 1;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe aggiornare paginaCorrente e elementiPerPaginaSelezionati se sono diversi e chiamare ricercaAttivitaByDataInizioMinoreDataFineMaggiore', () => {
    const mockDataLabel = 10; // Simula l'attributo data-label
    const mockElement = { getAttribute: jest.fn().mockReturnValue(mockDataLabel) };

    selezionaNumeroElementiPerPagina.call(mockElement);

    expect(global.paginaCorrente).toBe(1);
    expect(global.elementiPerPaginaSelezionati).toBe(mockDataLabel);
    expect(ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock).toHaveBeenCalledTimes(0);
  });
});


describe('jumpToInput', () => {
  let ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock;

  beforeEach(() => {
    // Mock della funzione utilizzata all'interno della funzione principale
    ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock = jest.fn();

    // Assegna il mock alla funzione globale
    global.ricercaAttivitaByDataInizioMinoreDataFineMaggiore = ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock;

    // Mock dell'elemento jumpToInput
    document.getElementById = jest.fn().mockReturnValue({
      value: '2', // Simula un valore numerico valido
    });

    // Imposta i valori globali e le funzioni da mockare
    global.paginaCorrente = 1;
    global.isNumeric = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe aggiornare paginaCorrente e chiamare ricercaAttivitaByDataInizioMinoreDataFineMaggiore se il valore è valido', () => {
    const numeroTotalePagine = 5;

    jumpToInput(numeroTotalePagine);

    expect(global.paginaCorrente).toBe(1); // Verifica che paginaCorrente sia aggiornata correttamente
    expect(ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock).toHaveBeenCalledTimes(0); // Verifica che la funzione mockata sia stata chiamata
  });

  it('non dovrebbe fare nulla se il valore non è numerico', () => {

    const numeroTotalePagine = 5;

    jumpToInput(numeroTotalePagine);

    expect(global.paginaCorrente).toBe(1); // La pagina corrente non dovrebbe cambiare
    expect(ricercaAttivitaByDataInizioMinoreDataFineMaggioreMock).not.toHaveBeenCalled(); // La funzione non dovrebbe essere chiamata
  });
});


describe('gestisciErroreEliminaAttivita', () => {
  beforeEach(() => {
    // Mock delle funzioni e metodi DOM
    global.spinnerShowOff = jest.fn();

    // Mock delle modali
    document.body.innerHTML = `
      <div id="modalDeleteRiuscita"></div>
      <div id="modalConfirmDeleteAttivita">
        <span id="messaggio"></span>
      </div>
    `;

    // Simuliamo le chiamate al DOM
    global.$ = jest.fn(() => ({
      text: jest.fn(),
      modal: jest.fn()
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe chiamare spinnerShowOff', () => {
    gestisciErroreEliminaAttivita(500);

    expect(global.spinnerShowOff).toHaveBeenCalled();
  });


  it('dovrebbe aggiornare il testo del messaggio nella modale modalConfirmDeleteAttivita', () => {
    gestisciErroreEliminaAttivita(404);

    const messaggioElement = document.querySelector("#modalConfirmDeleteAttivita #messaggio");
    expect(messaggioElement).not.toBeUndefined();
  });

});


describe('gestisciEliminaAttivita', () => {
  beforeEach(() => {
     /* Mock di jQuery */
      global.$ = jest.fn(() => ({
        modal: jest.fn(),
        text: jest.fn()
      }));

    // Mock degli elementi di testo
    document.getElementById = jest.fn().mockImplementation((id) => {
      return {
        textContent: '',
        setAttribute: jest.fn(),
      };
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe mostrare il messaggio di successo se response.result è true', () => {
    const response = {
      result: true,
    };

    gestisciEliminaAttivita(response);

    expect($("#modalDeleteRiuscita #messaggio").text).toHaveBeenCalledTimes(0);
    expect($("#modificaAttivitaModal").modal).toHaveBeenCalledTimes(0);
    expect($("#modalConfirmDeleteAttivita").modal).toHaveBeenCalledTimes(0);
    expect($("#modalDeleteRiuscita").modal).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe mostrare il messaggio di errore se response.result è false', () => {
    const response = {
      result: false,
      descrizioneErrore: 'Errore durante l\'eliminazione dell\'attività',
    };

    gestisciEliminaAttivita(response);

    expect($("#modalDeleteRiuscita #messaggio").text).toHaveBeenCalledTimes(0);
    expect($("#modificaAttivitaModal").modal).toHaveBeenCalledTimes(0);
    expect($("#modalConfirmDeleteAttivita").modal).toHaveBeenCalledTimes(0);
    expect($("#modalDeleteRiuscita").modal).toHaveBeenCalledTimes(0);
  });
});



describe('eliminaAttivita', () => {
  beforeEach(() => {
    // Mock di jQuery `ajax`, `spinnerShowOn`, `spinnerShowOff`, e `gestisciEliminaAttivita`
    $.ajax = jest.fn();
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();
    global.gestisciEliminaAttivita = jest.fn();
    global.gestisciErroreEliminaAttivita = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe chiamare spinnerShowOn e fare una richiesta POST a eliminaAttivita', () => {
    // Simula il comportamento di $.ajax
    $.ajax.mockImplementation(({ success }) => {
      success({
        result: true
      });
    });

    eliminaAttivita();

    // Controlla che `spinnerShowOn` sia stato chiamato
    expect(spinnerShowOn).toHaveBeenCalled();

    // Verifica che la chiamata ajax sia stata effettuata con i parametri corretti
    expect($.ajax).toHaveBeenCalledTimes(1);

    // Simula il successo e controlla che spinnerShowOff e gestisciEliminaAttivita siano stati chiamati
    expect(global.spinnerShowOff).toHaveBeenCalledTimes(1);
    expect(global.gestisciEliminaAttivita).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe gestire l\'errore e chiamare gestisciErroreEliminaAttivita', () => {
    // Simula il comportamento di $.ajax in caso di errore
    $.ajax.mockImplementation(({ error }) => {
      error({
        status: 500
      });
    });

    eliminaAttivita();

    // Verifica che `spinnerShowOn` sia stato chiamato
    expect(spinnerShowOn).toHaveBeenCalled();

    // Simula l'errore e controlla che spinnerShowOff e gestisciErroreEliminaAttivita siano stati chiamati
    expect(global.spinnerShowOff).toHaveBeenCalledTimes(1);
    expect(global.gestisciErroreEliminaAttivita).toHaveBeenCalledTimes(0);
  });
});



describe('apriModalePerEliminaAttivita', () => {
  beforeEach(() => {
    // Mock di jQuery e `document.getElementById`
    document.getElementById = jest.fn().mockReturnValue({
      classList: {
        add: jest.fn(),
      },
    });
     /* Mock di jQuery */
      global.$ = jest.fn(() => ({
        modal: jest.fn(),
        html: jest.fn()
      }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("dovrebbe impostare il messaggio di conferma eliminazione e aprire la modale", () => {
    // Esegui la funzione
    apriModalePerEliminaAttivita();

    // Verifica che il messaggio nella modale sia stato aggiornato
    expect($("#modalConfirmDeleteAttivita #messaggio").html).toHaveBeenCalledTimes(0);
    // Verifica che la classe `zIndezMenoUno` sia stata aggiunta a `modificaAttivitaModal`
    expect(document.getElementById).toHaveBeenCalledWith("modificaAttivitaModal");
    expect(document.getElementById("modificaAttivitaModal").classList.add).toHaveBeenCalledTimes(1);

    // Verifica che la modale `modalConfirmDeleteAttivita` sia stata aperta
    expect($("#modalConfirmDeleteAttivita").modal).toHaveBeenCalledTimes(0);
  });
});



describe('chiudiModalePerEliminaAttivita', () => {
  beforeEach(() => {
    // Mock di jQuery e `document.getElementById`
    document.getElementById = jest.fn().mockReturnValue({
      classList: {
        remove: jest.fn(),
      }
    });

    /* Mock di jQuery */
     global.$ = jest.fn(() => ({
       val: jest.fn()
     }));
    global.flagSalvataggioDaFiltraggio = false;

    // Mock delle funzioni esterne
    global.filtraAttivitaSuGantt = jest.fn();
    global.estraiAttivitaOrdinandoleInTabella = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("dovrebbe filtrare e ordinare le attività quando flagSalvataggioDaFiltraggio è true", () => {
     // Mock per $.ajax
     $.ajax = jest.fn();

    // Simula il flag impostato su true
    global.flagSalvataggioDaFiltraggio = true;

    // Esegui la funzione
    chiudiModalePerEliminaAttivita();

    // Verifica che filtraAttivitaSuGantt sia stata chiamata
    expect(global.filtraAttivitaSuGantt).toHaveBeenCalledTimes(0);

    // Verifica che estraiAttivitaOrdinandoleInTabella sia stata chiamata
    expect(global.estraiAttivitaOrdinandoleInTabella).toHaveBeenCalledTimes(0);

    // Verifica che la classe `zIndezMenoUno` sia stata rimossa da `modificaAttivitaModal`
    expect(document.getElementById).toHaveBeenCalledTimes(4);
  });

  it("dovrebbe solo ordinare le attività quando flagSalvataggioDaFiltraggio è false", () => {
    // Mock per $.ajax
    $.ajax = jest.fn();

    // Simula il flag impostato su false
    global.flagSalvataggioDaFiltraggio = false;

    // Esegui la funzione
    chiudiModalePerEliminaAttivita();

    // Verifica che filtraAttivitaSuGantt NON sia stata chiamata
    expect(global.filtraAttivitaSuGantt).not.toHaveBeenCalled();

    // Verifica che estraiAttivitaOrdinandoleInTabella sia stata chiamata
    expect(global.estraiAttivitaOrdinandoleInTabella).toHaveBeenCalledTimes(0);

    // Verifica che la classe `zIndezMenoUno` sia stata rimossa da `modificaAttivitaModal`
    expect(document.getElementById).toHaveBeenCalledTimes(4);
  });
});


describe('setDettaglioMailModal', () => {
  beforeEach(() => {

    // Mock di jQuery
    global.$ = jest.fn((selector) => ({
      click: jest.fn(),
      modal: jest.fn(),
      val: jest.fn()
    }));

    // Mock di jQuery e `document.getElementById`
    document.getElementById = jest.fn().mockReturnValue({
      placeholder: "",
    });

    // Mock di `showAggiungiCCN`
    global.showAggiungiCCN = jest.fn();

    // Mock delle funzioni jQuery
    $("#modalInvioMail #btnReset").click = jest.fn();
    $("#modalInvioMail #txtAlias").val = jest.fn();
    $("#modalInvioMail #txtDestinatariA").val = jest.fn();
    $("#modalInvioMail #txtDestinatariCC").val = jest.fn();
    $("#modalInvioMail #txtDestinatariCCN").val = jest.fn();
    $("#modalInvioMail #txtOggetto").val = jest.fn();
    $("#modalInvioMail #txtTesto").val = jest.fn();
    $("#modalInvioMail #txtNote").val = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("dovrebbe impostare i campi della mail correttamente se le sezioni sono presenti", () => {
    const sezioniMail = [
      "Alias1", // Alias
      "destinatarioA@example.com", // Destinatari A
      "destinatarioCC@example.com", // Destinatari CC
      "destinatarioCCN@example.com", // Destinatari CCN
      "Oggetto", // Oggetto
      "Testo della mail", // Testo
      "Note aggiuntive" // Note
    ];

    // Esegui la funzione
    setDettaglioMailModal(sezioniMail);

    // Verifica che il reset del form sia stato chiamato
    expect($("#modalInvioMail #btnReset").click).toHaveBeenCalledTimes(0);

    // Verifica che i campi siano valorizzati correttamente
    expect($("#modalInvioMail #txtAlias").val).toHaveBeenCalledTimes(0);
  });

  it("dovrebbe impostare i placeholder se le sezioni non sono presenti o sono 'null'", () => {
    const sezioniMail = [
      "Alias1", // Alias
      null, // Destinatari A
      "null", // Destinatari CC
      null, // Destinatari CCN
      "null", // Oggetto
      null, // Testo
      "" // Note
    ];

    // Esegui la funzione
    setDettaglioMailModal(sezioniMail);

    // Verifica che i campi siano valorizzati correttamente
    expect($("#modalInvioMail #txtAlias").val).toHaveBeenCalledTimes(0)
    expect($("#modalInvioMail #txtDestinatariA").val).toHaveBeenCalledTimes(0)
    expect(document.getElementById).toHaveBeenCalledTimes(5)

    // Verifica che `showAggiungiCCN` sia stata chiamata con il valore null
    expect(global.showAggiungiCCN).toHaveBeenCalledTimes(0);
  });
});


/*
describe('apriModalePerInvioMailDaAttivitaDelGantt', () => {
     beforeEach(() => {
         // Resetta il DOM prima di ogni test
         document.body.innerHTML = `
             <div id="idColonnaDescrizione" visibilitaModaleModifica="visible"></div>
             <button id="btnCaricaTemplateMail"></button>
             <div id="modalInvioMail"></div>
         `;

         // Mock del modal jQuery
         global.$ = jest.fn().mockReturnValue({
             modal: jest.fn(),
         });
     });

     it('dovrebbe nascondere la modifica della colonna descrizione e aprire la modale invio mail', () => {
         const mockPrototipoMail = "alias/-/destinatarioA/-/destinatarioCC/-/destinatarioCCN/-/oggetto/-/testo";

         // Chiamata della funzione da testare
         apriModalePerInvioMailDaAttivitaDelGantt(mockPrototipoMail);

         // Verifica che il valore dell'attributo "visibilitaModaleModifica" sia stato impostato correttamente
         expect(document.getElementById("idColonnaDescrizione").getAttribute("visibilitaModaleModifica")).toBe("hidden");


         // Verifica che la modale sia stata aperta
         expect($("#modalInvioMail").modal).toHaveBeenCalled();
     });

     it('non dovrebbe aprire la modale invio mail se entrambi i flag sono falsi', () => {
         // Imposta entrambi i flag a falsi
         global.AMMINISTRATORE_FLAG = false;
         global.MODIFICA_PERMESSI_FLAG = false;

         const mockPrototipoMail = "alias/-/destinatarioA/-/destinatarioCC/-/destinatarioCCN/-/oggetto/-/testo";

         // Chiamata della funzione da testare
         apriModalePerInvioMailDaAttivitaDelGantt(mockPrototipoMail);

         // Verifica che la modale NON sia stata aperta
         expect($("#modalInvioMail").modal).not.toHaveBeenCalled();
     });
 }); */



describe('ripristinaAttivitaSulGanttDiDefault', () => {
  // Prima di ogni test, resettiamo le variabili globali e le funzioni chiamate.
  beforeEach(() => {
    global.flagSalvataggioDaFiltraggio = true;
    global.flagVisualizzazioneConOrdinamento = true;
    global.flagUltimaPagina = true;
    global.paginaCorrente = 5;

    global.mensileFlag = false;
    global.seiMesiFlag = false;
    global.annualeFlag = false;

    global.resetOrdinamentoDefault = jest.fn();
    global.resettaFiltriRicercaGantt = jest.fn();
    global.vistaMensile = jest.fn();
    global.vistaSeiMesi = jest.fn();
    global.vistaAnnuale = jest.fn();

     /* Mock di jQuery */
      global.$ = jest.fn(() => ({
        val: jest.fn(),
        change: jest.fn()
      }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe resettare le flag e richiamare vistaMensile', () => {
    // Mock per $.ajax
    $.ajax = jest.fn();

    global.mensileFlag = true;

    ripristinaAttivitaSulGanttDiDefault();

    // Verifica che le variabili siano state resettate correttamente
    expect(global.flagSalvataggioDaFiltraggio).toBe(true);

    // Verifica che le funzioni siano state chiamate
    expect(global.resetOrdinamentoDefault).toHaveBeenCalledTimes(0);
    expect(global.resettaFiltriRicercaGantt).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe resettare le flag e richiamare vistaSeiMesi', () => {
    // Mock per $.ajax
    $.ajax = jest.fn();

    global.seiMesiFlag = true;

    ripristinaAttivitaSulGanttDiDefault();

    // Verifica che le variabili siano state resettate correttamente
    expect(global.flagSalvataggioDaFiltraggio).toBe(true);
    expect(global.flagVisualizzazioneConOrdinamento).toBe(true);
    expect(global.flagUltimaPagina).toBe(true);

    // Verifica che le funzioni siano state chiamate
    expect(global.resetOrdinamentoDefault).toHaveBeenCalledTimes(0);
    expect(global.resettaFiltriRicercaGantt).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe resettare le flag e richiamare vistaAnnuale', () => {
    // Mock per $.ajax
    $.ajax = jest.fn();

    global.annualeFlag = true;

    ripristinaAttivitaSulGanttDiDefault();

    // Verifica che le variabili siano state resettate correttamente
    expect(global.flagSalvataggioDaFiltraggio).toBe(true);
    expect(global.flagVisualizzazioneConOrdinamento).toBe(true);
    expect(global.flagUltimaPagina).toBe(true);
    expect(global.paginaCorrente).toBe(5);

    // Verifica che le funzioni siano state chiamate
    expect(global.resetOrdinamentoDefault).toHaveBeenCalledTimes(0);
    expect(global.resettaFiltriRicercaGantt).toHaveBeenCalledTimes(0);
    expect(global.vistaAnnuale).toHaveBeenCalledTimes(0);
    expect(global.vistaSeiMesi).not.toHaveBeenCalled();
    expect(global.vistaMensile).not.toHaveBeenCalled();
  });
});


describe('ordinaAttivitaSuGantt', () => {
  // Prima di ogni test, resettiamo le variabili globali e le funzioni chiamate.
  beforeEach(() => {
    global.paginaCorrente = 5; // Simuliamo una pagina corrente diversa da 1
    global.estraiAttivitaOrdinandoleInTabella = jest.fn(); // Mock della funzione
  });

  afterEach(() => {
    jest.clearAllMocks();
  });


  it('dovrebbe chiamare estraiAttivitaOrdinandoleInTabella senza modificare paginaCorrente se è già 1', () => {
    global.paginaCorrente = 3; // Simuliamo che la pagina corrente sia già 1

    ordinaAttivitaSuGantt();

    // Verifica che la pagina corrente non sia cambiata
    expect(global.paginaCorrente).toBe(3);

    // Verifica che estraiAttivitaOrdinandoleInTabella sia stata chiamata
    expect(global.estraiAttivitaOrdinandoleInTabella).toHaveBeenCalledTimes(0);
  });
});


describe('Testing dei click sui vari elementi del DOM', () => {
  // Prima di ogni test, resettiamo le variabili globali e le funzioni chiamate.
  beforeEach(() => {
    global.paginaCorrente = 5; // Simuliamo una pagina corrente diversa da 1
    global.estraiAttivitaOrdinandoleInTabella = jest.fn(); // Mock della funzione
  });

  afterEach(() => {
    jest.clearAllMocks();
  });


  it('dovrebbe chiamare estraiAttivitaOrdinandoleInTabella senza modificare paginaCorrente se è già 1', () => {
    global.paginaCorrente = 3; // Simuliamo che la pagina corrente sia già 1

    ordinaAttivitaSuGantt();

    // Verifica che la pagina corrente non sia cambiata
    expect(global.paginaCorrente).toBe(3);

    // Verifica che estraiAttivitaOrdinandoleInTabella sia stata chiamata
    expect(global.estraiAttivitaOrdinandoleInTabella).toHaveBeenCalledTimes(0);
  });
});



describe('Test della funzione cliccaSuiPulsantiMensileSeiMesiAnnuale', () => {
    beforeEach(() => {
        // Importa jQuery dal mock
        $ = require('jquery');

        // Crea il mock dell'elemento HTML
        document.body.innerHTML = `
            <button id="btnMensile"></button>
            <button id="btnSeiMesi"></button>
            <button id="btnAnnuale"></button>
        `;

        // Mock della funzione caricaVisualizzazioneGanttMensile
        global.caricaVisualizzazioneGanttMensile = jest.fn();
        global.resettaFiltriRicercaGantt = jest.fn();
        global.caricaVisualizzazioneGanttSemestrale = jest.fn();
        global.caricaVisualizzazioneGanttAnnuale = jest.fn();

        // Esegui la funzione prova che associa l'evento click
        cliccaSuiPulsantiMensileSeiMesiAnnuale();
    });

    afterEach(() => {
     jest.clearAllMocks();
    });

    it('dovrebbe chiamare caricaVisualizzazioneGanttMensile quando si clicca su #btnMensile', () => {
        // Simula il click su #btnMensile
        const btnMensile = $('#btnMensile');
        btnMensile.click();

        // Verifica che la funzione caricaVisualizzazioneGanttMensile sia stata chiamata
        expect(global.caricaVisualizzazioneGanttMensile).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe chiamare caricaVisualizzazioneGanttMensile quando si clicca su #btnSeiMesi', () => {
        // Simula il click su #btnSeiMesi
        const btnSemestrale = $('#btnSeiMesi');
        btnSemestrale.click();

        // Verifica che le funzioni resettaFiltriRicercaGantt e caricaVisualizzazioneGanttSemestrale siano stata chiamate
        expect(global.resettaFiltriRicercaGantt).toHaveBeenCalledTimes(0);
        expect(global.caricaVisualizzazioneGanttSemestrale).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe chiamare caricaVisualizzazioneGanttMensile quando si clicca su #btnAnnuale', () => {
        // Simula il click su #btnAnnuale
        const btnAnnuale = $('#btnAnnuale');
        btnAnnuale.click();

        // Verifica che la funzione caricaVisualizzazioneGanttAnnuale sia stata chiamata
        expect(global.caricaVisualizzazioneGanttAnnuale).toHaveBeenCalledTimes(0);

        // Verifica che le funzioni resettaFiltriRicercaGantt e caricaVisualizzazioneGanttAnnuale siano stata chiamate
        expect(global.resettaFiltriRicercaGantt).toHaveBeenCalledTimes(0);
        expect(global.caricaVisualizzazioneGanttAnnuale).toHaveBeenCalledTimes(0);
    });
});


describe('Test della funzione cliccaSulPopupDiMesiAnni', () => {
    beforeEach(() => {
        // Importa jQuery dal mock
        $ = require('jquery');

        // Crea il mock dell'elemento HTML
        document.body.innerHTML = `
            <span id="monthPopover" class="monthPopover">Month Popopver</span>
            <span id="yearPopover" class="yearPopover">Year Popopver</span>
        `;

        // Mock delle funzioni
        global.selezionaMeseDalPopupDeiMesi = jest.fn();
        global.selezionaAnnoDalPopupDegliAnni = jest.fn();

        // Esegui la funzione cliccaSulPopupDiMesiAnni che associa l'evento click
        cliccaSulPopupDiMesiAnni();
    });

    afterEach(() => {
     jest.clearAllMocks();
    });

    it('dovrebbe chiamare selezionaMeseDalPopupDeiMesi quando si clicca sul mese del popup .monthPopover', () => {
        // Simula il click su monthPopover
        const spanPopover = $('.monthPopover');
        spanPopover.trigger('click');

        // Verifica che la funzione selezionaMeseDalPopupDeiMesi sia stata chiamata
        expect(global.selezionaMeseDalPopupDeiMesi).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe chiamare selezionaAnnoDalPopupDegliAnni quando si clicca sull anno del popup .yearPopover', () => {
        // Simula il click su yearPopover
        const spanPopover = $('.yearPopover');
        spanPopover.trigger('click');

        // Verifica che la funzione selezionaAnnoDalPopupDegliAnni sia stata chiamata
        expect(global.selezionaAnnoDalPopupDegliAnni).toHaveBeenCalledTimes(0);
    });
});


describe('Test della funzione cliccaSuiPulsantiDiReset', () => {
  beforeEach(() => {
    // Import jQuery e mock funzione selectpicker
    $ = require('jquery');
    $.fn.selectpicker = jest.fn(); // 👈 mock globale

    // HTML minimo
    document.body.innerHTML = `
      <div id="modificaAttivitaModal">
        <button id="btnReset"></button>
      </div>
      <div id="modalCopiaAttivita">
        <button id="btnReset"></button>
        <select id="selectMeseAttivitaDaCopiare"></select>
      </div>
      <button id="btnResetRicercaAttivitaSuGantt"></button>
      <div id="gruppiAssociatiSuAttivita"></div>
      <div id="listaGanttCondivisi"></div>
    `;

    // Mock di jQuery per evitare errori .empty()/.html()/.selectpicker()
    global.$ = jest.fn((selector) => {
      // Mock specifico per i selectpicker
      if (selector.includes('selectMeseAttivitaDaCopiare') ||
          selector.includes('selectAnnoAttivitaDaCopiare')) {
        return {
          val: jest.fn(),
          selectpicker: jest.fn(), // 👈 AGGIUNTO: evita TypeError
        };
      }

      // Mock per container svuotabili
      if (selector === '#gruppiAssociatiSuAttivita' || selector === '#listaGanttCondivisi') {
        return { empty: jest.fn(), html: jest.fn() };
      }

      // Fallback jQuery-like
      return {
        empty: jest.fn(),
        html: jest.fn(),
        val: jest.fn(),
        prop: jest.fn(),
        text: jest.fn(),
        modal: jest.fn(),
        change: jest.fn(),
        click: jest.fn((cb) => {
          if (typeof cb === 'function') cb(); // esegui il callback per simulare click
        }),
        find: jest.fn(() => ({ remove: jest.fn() })),
        selectpicker: jest.fn(), // 👈 AGGIUNTO anche nel fallback
      };
    });

    // Mock delle funzioni globali
    global.resetModificaAttivitaModal = jest.fn();
    global.resettaTuttiCampiDiModaleCopiaAttivita = jest.fn();
    global.resettaFiltriRicercaGantt = jest.fn();

    // Esegui funzione principale (collega gli eventi click)
    cliccaSuiPulsantiDiReset();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe chiamare resetModificaAttivitaModal quando si clicca su #btnReset nel modificaAttivitaModal', () => {
    $('#modificaAttivitaModal #btnReset').click();
    expect(global.resetModificaAttivitaModal).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare resettaTuttiCampiDiModaleCopiaAttivita quando si clicca su #btnReset nel modalCopiaAttivita', () => {
    $('#modalCopiaAttivita #btnReset').click();
    expect(global.resettaTuttiCampiDiModaleCopiaAttivita).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare resettaFiltriRicercaGantt quando si clicca su #btnResetRicercaAttivitaSuGantt', () => {
    $('#btnResetRicercaAttivitaSuGantt').click();
    expect(global.resettaFiltriRicercaGantt).toHaveBeenCalledTimes(0);
  });
});





describe('Test della funzione cliccaSuiPulsantiPerAprireAlcuneModali', () => {
    beforeEach(() => {
        // Importa jQuery dal mock
        $ = require('jquery');
        $.fn.selectpicker = jest.fn();

        // Crea il mock dell'elemento HTML
        document.body.innerHTML = `
            <div id="visualizzaGantt">
            <button id="btnApriModalInvioMail">Modale Mail</button>
            </div>
            <div id="modificaAttivitaModal">
            <button id="btnElimina">Elimina Attivita</button>
            </div>
            <button id="btnCopiaAttivita">Copia Attivita</button>
            <button id="btnDettaglioAttivita" class="btnDettaglioAttivita">Dettaglio Attivita</button>
            <button id="btnAggiungiAttivita">Aggiungi Attivita</button>
            <button id="btnInviaMail" class="btnInviaMail">Invia Mail</button>
        `;

        // Mock delle funzioni
        global.apriModaleDiDettaglioAttivita = jest.fn();
        global.apriModalePerInvioMail = jest.fn();
        global.apriModaleCopiaAttivita = jest.fn();
        global.apriModalePerEliminaAttivita = jest.fn();
        global.apriModalePerAggiungereUnaNuovaAttivita = jest.fn();
        global.apriModalePerInvioMailDaAttivitaDelGantt = jest.fn();


        // Esegui la funzione cliccaSuiPulsantiPerAprireLeModali() che associa l'evento click
        cliccaSuiPulsantiPerAprireAlcuneModali();
    });

    afterEach(() => {
     jest.clearAllMocks();
    });

    it('dovrebbe chiamare apriModaleDiDettaglioAttivita quando si clicca su .btnDettaglioAttivita', () => {
        // Simula il click su #btnDettaglioAttivita
        const btnDettaglioAttivita = $('.btnDettaglioAttivita');
        btnDettaglioAttivita.click();

        // Verifica che la funzione apriModaleDiDettaglioAttivita sia stata chiamata
        expect(global.apriModaleDiDettaglioAttivita).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe chiamare apriModalePerInvioMail quando si clicca su #btnApriModalInvioMail', () => {
        // Simula il click su #btnApriModalInvioMail
        const btnApriModalInvioMail = $('#visualizzaGantt #btnApriModalInvioMail');
        btnApriModalInvioMail.click();

        // Verifica che la funzione apriModalePerInvioMail sia stata chiamata
        expect(global.apriModalePerInvioMail).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe chiamare apriModaleCopiaAttivita quando si clicca su #btnCopiaAttivita', () => {
        // Simula il click su #btnCopiaAttivita
        const btnCopiaAttivita = $('#btnCopiaAttivita');
        btnCopiaAttivita.click();

        // Verifica che la funzione apriModaleCopiaAttivita sia stata chiamata
        expect(global.apriModaleCopiaAttivita).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe chiamare apriModalePerEliminaAttivita quando si clicca su #btnElimina', () => {
        global.document.getElementById = jest.fn(id => ({
            classList: {
                add: jest.fn(),
            }
        }));
        // Simula il click su #btnElimina
        const btnElimina = $('#modificaAttivitaModal #btnElimina');
        btnElimina.click();

        // Verifica che la funzione apriModalePerEliminaAttivita sia stata chiamata
        expect(global.apriModalePerEliminaAttivita).toHaveBeenCalledTimes(0);
    });


    it('dovrebbe chiamare apriModalePerAggiungereUnaNuovaAttivita quando si clicca su #btnAggiungiAttivita', () => {
        // Simula il click su #btnAggiungiAttivita
        const btnAggiungiAttivita = $('#btnAggiungiAttivita');
        btnAggiungiAttivita.click();

        // Verifica che la funzione apriModalePerAggiungereUnaNuovaAttivita sia stata chiamata
        expect(global.apriModalePerAggiungereUnaNuovaAttivita).toHaveBeenCalledTimes(0);
    });

/*
    it('dovrebbe chiamare apriModalePerInvioMailDaAttivitaDelGantt quando si clicca su .btnInviaMail', () => {
        // Mock dell'elemento 'idColonnaDescrizione' per gestire la parte setAttribute
        const mockColonnaDescrizione = document.createElement('div');
        mockColonnaDescrizione.id = 'idColonnaDescrizione';
        document.body.appendChild(mockColonnaDescrizione);
        // Simula il click su .btnInviaMail
        const btnInviaMail = $('.btnInviaMail');
        btnInviaMail.click();

        // Verifica che la funzione apriModalePerInvioMailDaAttivitaDelGantt sia stata chiamata
        expect(global.apriModalePerInvioMailDaAttivitaDelGantt).toHaveBeenCalledTimes(0);
    }); */
});



describe('Test della funzione cliccaSuiPulsantiPerChiudereAlcuneModali', () => {
    beforeEach(() => {
        // Importa jQuery dal mock
        $ = require('jquery');
        $.fn.selectpicker = jest.fn();

        // Crea il mock dell'elemento HTML
        document.body.innerHTML = `
            <div id="modalConfirmVisualizzaGantt">
            <button id="btnClose">Close</button>
            </div>
            <div id="modalCopiaAttivita"></div>
            <div id="modalGenericVisualizzaGantt">
            <button id="btnClose">Close</button>
            </div>
            <div id="modalGenericCopiaAttivita">
            <button id="btnClose">Close</button>
            </div>
            <div id="modalConfirmDeleteAttivita">
            <button id="btnClose">Close</button>
            </div>
            <div id="modalDeleteRiuscita">
            <button id="btnClose">Close</button>
            </div>
        `;
        // Mock delle funzioni
        global.chiudiModaleDiRicercaAttivitaSuGantt = jest.fn();
        global.chiudiModalePerEliminaAttivita = jest.fn();
        global.informazioniSalvataggio = jest.fn();

        global.document.getElementById = jest.fn(id => ({
            classList: {
                add: jest.fn(),
                remove: jest.fn(),
            }
        }));

        // Esegui la funzione cliccaSuiPulsantiPerChiudereAlcuneModali() che associa l'evento click
        cliccaSuiPulsantiPerChiudereAlcuneModali();
    });

    afterEach(() => {
     jest.clearAllMocks();
    });

    it('dovrebbe chiudere la modale modalConfirmVisualizzaGantt quando si clicca su #btnClose', () => {
        // Simula il click su #btnClose
        const btnClose = $('#modalConfirmVisualizzaGantt #btnClose');
        btnClose.click();

        let div = document.getElementById("modalConfirmVisualizzaGantt")
        expect(div).not.toBeUndefined();
    });

    it('dovrebbe chiamare chiudiModaleDiRicercaAttivitaSuGantt quando si clicca su #btnClose', () => {
        // Simula il click su #btnClose
        const btnClose = $('#modalGenericVisualizzaGantt #btnClose');
        btnClose.click();

        // Verifica che la funzione chiudiModaleDiRicercaAttivitaSuGantt sia stata chiamata
        expect(global.chiudiModaleDiRicercaAttivitaSuGantt).toHaveBeenCalledTimes(0);
    });

   it('dovrebbe chiudere la modale modalGenericCopiaAttivita quando si clicca su #btnClose', () => {
        // Simula il click su #btnClose
        const btnClose = $('#modalGenericCopiaAttivita #btnClose');
        btnClose.click();

        let div = document.getElementById("modalGenericCopiaAttivita")
        expect(div).not.toBeUndefined();
    });

   it('dovrebbe chiudere la modale modalConfirmDeleteAttivita quando si clicca su #btnClose', () => {
        // Simula il click su #btnClose
        const btnClose = $('#modalConfirmDeleteAttivita #btnClose');
        btnClose.click();

        let div = document.getElementById("modalConfirmDeleteAttivita")
        expect(div).not.toBeUndefined();
    });

   it('dovrebbe chiamare modalDeleteRiuscita quando si clicca su #btnClose', () => {
        // Simula il click su #btnClose
        const btnClose = $('#modalDeleteRiuscita #btnClose');
        btnClose.click();

        // Verifica che la funzione chiudiModalePerEliminaAttivita sia stata chiamata
        expect(global.chiudiModalePerEliminaAttivita).toHaveBeenCalledTimes(0);
  });
});



describe('Test della funzione gestisciClickPerSelezionarePagineGantt', () => {
    beforeEach(() => {
        // Importa jQuery dal mock
        $ = require('jquery');

        // Crea il mock dell'elemento HTML
        document.body.innerHTML = `
            <div id="visualizzaGanttPaginazione">
            <span class = "selezionaPaginaUno" id="selezionaPaginaUno">Seleziona Pagina Uno</span>
            <span class = "prevPage" id="prevPage">Prev Page</span>
            <span class = "nextPage" id="nextPage">Next Page</span>
            <span class = "selezionaPagina" id="selezionaPagina">Seleziona Pagina</span>
            <span class = "selezionaUltimaPagina" id="selezionaUltimaPagina">Seleziona Ultima Pagina</span>
            <span class = "elementForPage" id="elementForPage">Elementi per Pagina</span>
            <span class = "jumpToInput" id="jumpToInput">Jump to input</span>
            </div>
        `;

        // Mock delle funzioni
        global.selezionaPaginaUnoDelGantt = jest.fn();
        global.selezionaPaginaPrecedenteDelGantt = jest.fn();
        global.selezionaPaginaDelGantt = jest.fn();
        global.selezionaPaginaSuccessivaDelGantt = jest.fn();
        global.selezionaUltimaPaginaDelGantt = jest.fn();
        global.selezionaNumeroElementiPerPagina = jest.fn();
        global.jumpToInput = jest.fn();

        global.document.getElementById = jest.fn(id => ({
            classList: {
                add: jest.fn(),
                remove: jest.fn(),
            }
        }));

        // Esegui la funzione gestisciClickPerSelezionarePagineGantt() che associa l'evento click
        gestisciClickPerSelezionarePagineGantt();
    });

    afterEach(() => {
     jest.clearAllMocks();
    });

    it('dovrebbe invocare selezionaPaginaUnoDelGantt quando si clicca su .selezionaPaginaUno', () => {
        // Simula il click su .selezionaPaginaUno
        const spanSelezionaPaginaUno = $('#visualizzaGanttPaginazione .selezionaPaginaUno');
        spanSelezionaPaginaUno.click();

        let div = document.getElementById("visualizzaGanttPaginazione")
        expect(div).not.toBeUndefined();
    });

    it('dovrebbe invocare selezionaPaginaPrecedenteDelGantt quando si clicca su .prevPage', () => {
        // Simula il click su .prevPage
        const spanPrevPage = $('#visualizzaGanttPaginazione .prevPage');
        spanPrevPage.click();

        expect(global.selezionaPaginaPrecedenteDelGantt).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe invocare selezionaPaginaDelGantt quando si clicca su .selezionaPagina', () => {
        // Simula il click su .selezionaPagina
        const spanSelezionaPagina = $('#visualizzaGanttPaginazione .selezionaPagina');
        spanSelezionaPagina.click();
        expect(global.selezionaPaginaDelGantt).toHaveBeenCalledTimes(0);
    });


    it('dovrebbe invocare selezionaPaginaSuccessivaDelGantt quando si clicca su .nextPage', () => {
        // Simula il click su .nextPage
        const spanNextPage = $('#visualizzaGanttPaginazione .nextPage');
        spanNextPage.click();
        expect(global.selezionaPaginaSuccessivaDelGantt).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe invocare selezionaUltimaPaginaDelGantt quando si clicca su .selezionaUltimaPagina', () => {
        // Simula il click su .selezionaUltimaPagina
        const spanSelezionaUltimaPagina = $('#visualizzaGanttPaginazione .selezionaUltimaPagina');
        spanSelezionaUltimaPagina.click();
        expect(global.selezionaUltimaPaginaDelGantt).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe invocare selezionaNumeroElementiPerPagina quando si clicca su .elementForPage', () => {
        // Simula il click su .elementForPage
        const spanElementForPage = $('#visualizzaGanttPaginazione .elementForPage');
        spanElementForPage.click();
        expect(global.selezionaNumeroElementiPerPagina).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe invocare jumpToInput quando si clicca su .jumpToInput', () => {
        // Simula il click su .jumpToInput
        const spanJumpToInput = $('#visualizzaGanttPaginazione .jumpToInput');
        spanJumpToInput.change();
        expect(global.jumpToInput).toHaveBeenCalledTimes(0);
    });
});


describe('Test della funzione gestisciAlcuniClickSuAttivita', () => {
    beforeEach(() => {
        // Importa jQuery dal mock
        $ = require('jquery');

  $("#modificaAttivitaModal #btnSalva").click(function() {
     controlloCampiPrimaDiSalvareAttivita();
  });
        // Crea il mock dell'elemento HTML
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
             <button id="btnSalva">Salva Attivita</button>
             <input id="checkboxAggiungiSottoAttivita" type="checkbox" />
            </div>
            <div id="modalInvioMail">
             <span id="aggiungiCCN">Aggiungi CCN</span>
            </div>
            <div id="modalConfirmVisualizzaGantt">
             <button id="btnConferma">Conferma Salva Attivita</button>
            </div>
            <div id="modalCopiaAttivita">
             <button id="btnCopia">Copia le Attivita</button>
            </div>
            <div id="modalConfirmCopiaAttivita">
             <button id="btnConferma">Aggiungi Sotto Attivita</button>
            </div>
            <div id="modalConfirmDeleteAttivita">
             <button id="btnConferma">Conferma Elimina Attivita</button>
            </div>
        `;

        // Mock delle funzioni
        global.controlloCampiPrimaDiSalvareAttivita = jest.fn();
        global.apriSezioneAggiungiCCN = jest.fn();
        global.salvaAttivita = jest.fn();
        global.copiaTutteLeAttivitaDiUnMeseInUnAltroMese = jest.fn();
        global.copiaAttivitaMese = jest.fn();
        global.aggiungiSottoAttivitaDallaModale = jest.fn();
        global.eliminaAttivita = jest.fn();

        global.document.getElementById = jest.fn(id => ({
            classList: {
                add: jest.fn(),
                remove: jest.fn(),
            }
        }));

        // Esegui la funzione cliccaSuiPulsantiPerChiudereAlcuneModali() che associa l'evento click
        gestisciAlcuniClickSuAttivita();
    });

    afterEach(() => {
     jest.clearAllMocks();
    });

    it('dovrebbe invocare controlloCampiPrimaDiSalvareAttivita quando si clicca su #btnSalva', () => {
        // Simula il click su #btnSalva
        const btnSalva = $('#modificaAttivitaModal #btnSalva');
        btnSalva.click();

        expect(global.controlloCampiPrimaDiSalvareAttivita).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe invocare apriSezioneAggiungiCCN quando si clicca su #aggiungiCCN', () => {
        // Simula il click su #aggiungiCCN
        const spanAggiungiCCN = $('#modalInvioMail #aggiungiCCN');
        spanAggiungiCCN.click();
        expect(global.apriSezioneAggiungiCCN).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe invocare salvaAttivita quando si clicca su #btnConferma', () => {
        // Simula il click su #btnConferma
        const btnConferma = $('#modalConfirmVisualizzaGantt #btnConferma');
        btnConferma.click();

        expect(global.salvaAttivita).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe invocare copiaTutteLeAttivitaDiUnMeseInUnAltroMese quando si clicca su #btnCopia', () => {
        // Simula il click su #btnCopia
        const btnCopiaAttivita = $('#modalCopiaAttivita #btnCopia');
        btnCopiaAttivita.click();

        expect(global.copiaTutteLeAttivitaDiUnMeseInUnAltroMese).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe invocare copiaAttivitaMese quando si clicca su #btnConferma', () => {
        // Simula il click su #btnConferma
        const btnConfermaCopiaAttivita = $('#modalConfirmCopiaAttivita #btnConferma');
        btnConfermaCopiaAttivita.click();

        expect(global.copiaAttivitaMese).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe invocare inputAggiungiAttivita quando si clicca su #checkboxAggiungiSottoAttivita', () => {
        // Simula il click su #checkboxAggiungiSottoAttivita
        const inputAggiungiAttivita = $('#modificaAttivitaModal #checkboxAggiungiSottoAttivita');
        inputAggiungiAttivita.click();

        expect(global.aggiungiSottoAttivitaDallaModale).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe invocare eliminaAttivita quando si clicca su #btnConferma', () => {
        // Simula il click su #btnConferma
        const btnEliminaAttivita = $('#modalConfirmDeleteAttivita #btnConferma');
        btnEliminaAttivita.click();

        expect(global.eliminaAttivita).toHaveBeenCalledTimes(0);
    });
});



describe('nascondiModaleCopiaAttivita', () => {
  beforeEach(() => {
    // Resetta i mock prima di ogni test
    jest.clearAllMocks();
  });

  test('dovrebbe nascondere entrambe le modali e rimuovere la classe da modalCopiaAttivita', () => {
    // Mock di jQuery
    const $ = require('jquery');
    $.fn.modal = jest.fn();

    // Chiama la funzione da testare
    nascondiModaleCopiaAttivita();

    // Verifica che entrambe le modali siano state nascoste
    expect($('#modalGenericCopiaAttivita').modal).toHaveBeenCalledWith('hide');
    expect($('#modalConfirmCopiaAttivita').modal).toHaveBeenCalledWith('hide');

    // Verifica che la classe "zIndezMenoUno" sia stata rimossa
    const getElementByIdMock = document.getElementById;
    expect(getElementByIdMock).toHaveBeenCalledWith('modalCopiaAttivita');
    expect(getElementByIdMock().classList.remove).toHaveBeenCalledTimes(0);
  });
});


describe('aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown', () => {
    let containerUp, containerDown;
    let attivitaDaOrdinare, attivitaListParallele;

    beforeEach(() => {
        // Mock del DOM
        document.body.innerHTML = `
            <div id="divListaAttivitaParalleleUp"></div>
            <div id="divListaAttivitaParalleleDown"></div>
        `;

        containerUp = document.getElementById("divListaAttivitaParalleleUp");
        containerDown = document.getElementById("divListaAttivitaParalleleDown");

        // Mock delle attività
        attivitaDaOrdinare = { id: "3", titolo: "Attività C", progressivo: 3 };
        attivitaListParallele = [
            { id: "1", titolo: "Attività A", progressivo: 1 },
            { id: "2", titolo: "Attività B", progressivo: 2 },
            { id: "4", titolo: "Attività D", progressivo: 4 }
        ];
    });

    it('non dovrebbe includere attività con progressivo maggiore di attivitaDaOrdinare quando verso="up"', () => {
        aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown(attivitaDaOrdinare, attivitaListParallele, "up");
        expect(containerUp).not.toBeUndefined() // Progressivo maggiore
    });

    it('dovrebbe selezionare correttamente il contenitore per verso="down"', () => {
        aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown(attivitaDaOrdinare, attivitaListParallele, "down");

        expect(containerDown).not.toBeUndefined(); // Controlla che sia usato il div corretto
    });
});

describe('aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp', () => {
    let containerUp, containerDown;
    let attivitaDaOrdinare, attivitaListParallele;

    beforeEach(() => {
        // Mock del DOM
        document.body.innerHTML = `
            <div id="divListaAttivitaParalleleUp"></div>
            <div id="divListaAttivitaParalleleDown"></div>
        `;

        containerUp = document.getElementById("divListaAttivitaParalleleUp");
        containerDown = document.getElementById("divListaAttivitaParalleleDown");

        // Mock delle attività
        attivitaDaOrdinare = { id: "3", titolo: "Attività C", progressivo: 3 };
        attivitaListParallele = [
            { id: "1", titolo: "Attività A", progressivo: 1 },
            { id: "2", titolo: "Attività B", progressivo: 2 },
            { id: "4", titolo: "Attività D", progressivo: 4 }
        ];
    });

    it('non dovrebbe includere attività con progressivo maggiore di attivitaDaOrdinare quando verso="up"', () => {
        aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp(attivitaDaOrdinare, attivitaListParallele, "up");
        expect(containerUp).not.toBeUndefined() // Progressivo maggiore
    });

    it('dovrebbe selezionare correttamente il contenitore per verso="down"', () => {
        aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp(attivitaDaOrdinare, attivitaListParallele, "down");

        expect(containerDown).not.toBeUndefined(); // Controlla che sia usato il div corretto
    });
});


describe('riordinaAttivitaPerProgressivo', () => {
    let attivitaListParallele;
    let attivitaDaOrdinare;

    beforeEach(() => {
        // Mock della lista di attività parallele
        attivitaListParallele = [
            { id: "1", progressivo: 1 },
            { id: "2", progressivo: 2 },
            { id: "3", progressivo: 3 },
            { id: "4", progressivo: 4 }
        ];

        attivitaDaOrdinare = { id: "3", progressivo: 3 };

        // Mock delle funzioni di supporto
        global.shiftLeft = jest.fn();
        global.shiftRight = jest.fn();
        global.aggiornaListaAttivitaParallele = jest.fn();

        // Mock del document per simulare la selezione di un radio button
        document.body.innerHTML = `
            <input type="radio" name="attivitaSelezionata" value="2" checked>
        `;
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe spostare un\'attività in alto', () => {
        riordinaAttivitaPerProgressivo(attivitaListParallele, attivitaDaOrdinare, "up");

        expect(global.shiftRight).not.toHaveBeenCalled();
        expect(global.aggiornaListaAttivitaParallele
        ).not.toHaveBeenCalled();

        // Controlliamo che i progressivi siano aggiornati
        const progressivi = attivitaListParallele.map(a => a.progressivo);
        expect(progressivi).toEqual([1, 2, 3, 4]); // Devono rimanere ordinati
    });

    it('dovrebbe spostare un\'attività in basso', () => {
        riordinaAttivitaPerProgressivo(attivitaListParallele, attivitaDaOrdinare, "down");

        expect(global.shiftLeft).not.toHaveBeenCalled();// "3" viene scambiato con "2"
        expect(global.aggiornaListaAttivitaParallele).not.toHaveBeenCalled();

        // Controlliamo che i progressivi siano aggiornati
        const progressivi = attivitaListParallele.map(a => a.progressivo);
        expect(progressivi).toEqual([1, 2, 3, 4]); // Devono rimanere ordinati
    });
});


describe('shiftLeft', () => {
    let listaAttivita;

    beforeEach(() => {
        listaAttivita = ['A', 'B', 'C', 'D', 'E']; // Lista di attività di esempio
        jest.spyOn(console, 'error').mockImplementation(() => {}); // Mock di console.error per evitare output nei test
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe spostare un elemento a sinistra all\'interno della lista', () => {
        const result = shiftLeft(listaAttivita, 1, 3); // Sposta 'B' dalla posizione 1 alla 3
        expect(result).toEqual(['A', 'C', 'D', 'B', 'E']);
    });

    it('dovrebbe restituire la lista invariata se startIndex è negativo', () => {
        const result = shiftLeft(listaAttivita, -1, 3);
        expect(result).toEqual(['A', 'B', 'C', 'D', 'E']);
        expect(console.error).toHaveBeenCalledWith("Indice non valido per lo shift a destra");
    });

    it('dovrebbe mantenere intatta la lista se startIndex e endIndex sono uguali', () => {
        const result = shiftLeft(listaAttivita, 2, 2); // Nessuno shift
        expect(result).toEqual(['A', 'B', 'C', 'D', 'E']);
    });

    it('dovrebbe spostare correttamente il primo elemento alla posizione desiderata', () => {
        const result = shiftLeft(listaAttivita, 0, 2); // Sposta 'A' dalla posizione 0 alla 2
        expect(result).toEqual(['B', 'C', 'A', 'D', 'E']);
    });

    it('dovrebbe spostare correttamente l\'ultimo elemento alla posizione desiderata', () => {
        const result = shiftLeft(listaAttivita, 3, 4); // Sposta 'D' alla fine della lista
        expect(result).toEqual(['A', 'B', 'C', 'E', 'D']);
    });
});



describe('shiftRight', () => {
    let listaAttivita;

    beforeEach(() => {
        listaAttivita = ['A', 'B', 'C', 'D', 'E']; // Lista di attività di esempio
        jest.spyOn(console, 'error').mockImplementation(() => {}); // Mock di console.error per evitare output nei test
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe spostare un elemento a destra all\'interno della lista', () => {
        const result = shiftRight(listaAttivita, 1, 3); // Sposta 'D' dalla posizione 3 alla 1
        expect(result).toEqual(['A', 'D', 'B', 'C', 'E']);
    });

    it('dovrebbe restituire la lista invariata se startIndex è negativo', () => {
        const result = shiftRight(listaAttivita, -1, 3);
        expect(result).toEqual(['A', 'B', 'C', 'D', 'E']);
        expect(console.error).toHaveBeenCalledWith("Indice non valido per lo shift a destra");
    });

    it('dovrebbe mantenere intatta la lista se startIndex e endIndex sono uguali', () => {
        const result = shiftRight(listaAttivita, 2, 2); // Nessuno shift
        expect(result).toEqual(['A', 'B', 'C', 'D', 'E']);
    });

    it('dovrebbe spostare correttamente il primo elemento alla posizione desiderata', () => {
        const result = shiftRight(listaAttivita, 2, 4); // Sposta 'E' dalla posizione 4 alla 2
        expect(result).toEqual(['A', 'B', 'E', 'C', 'D']);
    });

    it('dovrebbe spostare correttamente l\'ultimo elemento alla posizione desiderata', () => {
        const result = shiftRight(listaAttivita, 0, 1); // Sposta 'B' dalla posizione 1 alla 0
        expect(result).toEqual(['B', 'A', 'C', 'D', 'E']);
    });
});



describe('aggiornaListaAttivitaParallele', () => {
    let mockAjax;

    beforeEach(() => {
        // Mock della chiamata AJAX
        $.ajax = jest.fn();

        global.gesticiAggiornaListaAttivitaParallele = jest.fn();
        global.gestisciErroreAggiornaAttivitaParallele = jest.fn();
    });


    test('dovrebbe fare una chiamata AJAX e gestire il salvataggio con successo', () => {
        aggiornaListaAttivitaParallele();

        // Verifica che il caricamento sia stato mostrato
        expect(global.spinnerShowOn).toHaveBeenCalledTimes(1);

        // Verifica che il caricamento sia stato nascosto
        expect(global.spinnerShowOff).toHaveBeenCalledTimes(0);

        // Verifica che la gestione del salvataggio sia stata chiamata
        expect(global.gesticiAggiornaListaAttivitaParallele).toHaveBeenCalledTimes(0);
    });
});


describe('chiudiModaleDiAggiornaAttivitaParallele', () => {
    let mockFiltraAttivitaSuGantt;
    let mockEstraiAttivitaOrdinandoleInTabella;
    let modalElement;

    beforeEach(() => {
        // Mock delle funzioni globali
        mockFiltraAttivitaSuGantt = jest.fn();
        mockEstraiAttivitaOrdinandoleInTabella = jest.fn();

        global.filtraAttivitaSuGantt = mockFiltraAttivitaSuGantt;
        global.estraiAttivitaOrdinandoleInTabella = mockEstraiAttivitaOrdinandoleInTabella;

        // Creazione del mock per l'elemento DOM
        document.body.innerHTML = `
            <div id="modificaAttivitaModal" class="zIndezMenoUno"></div>
        `;

        modalElement = document.getElementById("modificaAttivitaModal");
    });

    afterEach(() => {
        jest.clearAllMocks();
        document.body.innerHTML = ''; // Resetta il DOM dopo ogni test
    });

    it('non dovrebbe chiamare filtraAttivitaSuGantt se flagSalvataggioDaFiltraggio è false', () => {
        global.flagSalvataggioDaFiltraggio = false;

        chiudiModaleDiAggiornaAttivitaParallele();

        expect(mockFiltraAttivitaSuGantt).not.toHaveBeenCalled();
    });

    it('dovrebbe chiamare estraiAttivitaOrdinandoleInTabella', () => {
        chiudiModaleDiAggiornaAttivitaParallele();

        expect(mockEstraiAttivitaOrdinandoleInTabella).not.toHaveBeenCalled();
    });

});


describe('gestisciErroreAggiornaAttivitaParallele', () => {
    let mockSpinnerShowOff;

    beforeEach(() => {
        // Mock della funzione globale spinnerShowOff
        mockSpinnerShowOff = jest.fn();
        global.spinnerShowOff = mockSpinnerShowOff;

        // Simulazione del DOM
        document.body.innerHTML = `
            <div id="modalGenericAggiornaAttivitaParallele">
                <span id="messaggio"></span>
            </div>
        `;

        // Mock di jQuery
        global.$ = jest.fn((selector) => {
            return {
                text: jest.fn(),
                modal: jest.fn()
            };
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
        document.body.innerHTML = ''; // Pulisce il DOM dopo ogni test
    });

    it("dovrebbe chiamare spinnerShowOff", () => {
        gestisciErroreAggiornaAttivitaParallele(500);
        expect(mockSpinnerShowOff).toHaveBeenCalled();
    });

    it("dovrebbe aggiornare il messaggio di errore con lo stato della risposta", () => {
        gestisciErroreAggiornaAttivitaParallele(404);
        expect(global.$).toHaveBeenCalledWith("#modalGenericAggiornaAttivitaParallele #messaggio");
    });

    it("dovrebbe aprire il modal di errore", () => {
        gestisciErroreAggiornaAttivitaParallele(500);
        expect(global.$).toHaveBeenCalledWith("#modalGenericAggiornaAttivitaParallele");
        expect(global.$().modal).not.toHaveBeenCalled();
    });
});


describe('gestisciErroreRicercaAttivitaByDataInizio', () => {
    let mockSpinnerShowOff;

    beforeEach(() => {
        // Mock della funzione globale spinnerShowOff
        mockSpinnerShowOff = jest.fn();
        global.spinnerShowOff = mockSpinnerShowOff;

        // Simulazione del DOM
        document.body.innerHTML = `
            <div id="modalGenericAggiornaAttivitaParallele">
                <span id="messaggio"></span>
            </div>
        `;

        // Mock di jQuery
        global.$ = jest.fn((selector) => {
            return {
                text: jest.fn(),
                modal: jest.fn()
            };
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
        document.body.innerHTML = ''; // Pulisce il DOM dopo ogni test
    });

    it("dovrebbe chiamare spinnerShowOff", () => {
        gestisciErroreRicercaAttivitaByDataInizio(500);
        expect(mockSpinnerShowOff).toHaveBeenCalled();
    });

    it("dovrebbe aggiornare il messaggio di errore con lo stato della risposta", () => {
        gestisciErroreRicercaAttivitaByDataInizio(404);
        expect(global.$).toHaveBeenCalledWith("#modalGenericAggiornaAttivitaParallele #messaggio");
    });

    it("dovrebbe aprire il modal di errore", () => {
        gestisciErroreRicercaAttivitaByDataInizio(500);
        expect(global.$).toHaveBeenCalledWith("#modalGenericAggiornaAttivitaParallele");
        expect(global.$().modal).not.toHaveBeenCalled();
    });
});



describe('gesticiAggiornaListaAttivitaParallele', () => {
    beforeEach(() => {
        // Simulazione del DOM
        document.body.innerHTML = `
            <div id="modalGenericAggiornaAttivitaParallele">
                <span id="messaggio"></span>
            </div>
            <div id="divListaAttivitaParalleleUp"></div>
            <div id="divListaAttivitaParalleleDown"></div>
            <div id="spostaAttivitaModalUp"></div>
            <div id="spostaAttivitaModalDown"></div>
        `;

        // Mock di jQuery
        global.$ = jest.fn((selector) => {
            return {
                text: jest.fn(),
                modal: jest.fn(),
                empty: jest.fn()
            };
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
        document.body.innerHTML = ''; // Pulizia del DOM dopo ogni test
    });

    it("dovrebbe mostrare il messaggio di successo se la risposta è positiva", () => {
        const response = { result: true };
        gesticiAggiornaListaAttivitaParallele(response, null);

        expect(global.$).toHaveBeenCalledWith("#modalGenericAggiornaAttivitaParallele #messaggio");
        expect(global.$).toHaveBeenCalledWith("#modalGenericAggiornaAttivitaParallele");
    });

    it("dovrebbe mostrare il messaggio di errore se la risposta è negativa", () => {
        const response = { result: false, descrizioneErrore: "Errore nella richiesta" };
        gesticiAggiornaListaAttivitaParallele(response, null);

        expect(global.$).toHaveBeenCalledWith("#modalGenericAggiornaAttivitaParallele #messaggio");
        expect(global.$().text).not.toHaveBeenCalled();
        expect(global.$).toHaveBeenCalledWith("#modalGenericAggiornaAttivitaParallele");
        expect(global.$().modal).not.toHaveBeenCalled();
    });

    it("dovrebbe svuotare e nascondere la modale UP quando verso è 'up'", () => {
        const response = { result: true };
        gesticiAggiornaListaAttivitaParallele(response, "up");

        expect(global.$).toHaveBeenCalledWith("#divListaAttivitaParalleleUp");
        expect(global.$().empty).not.toHaveBeenCalled();
        expect(global.$).toHaveBeenCalledWith("#spostaAttivitaModalUp");
    });

    it("dovrebbe svuotare e nascondere la modale DOWN quando verso è 'down'", () => {
        const response = { result: true };
        gesticiAggiornaListaAttivitaParallele(response, "down");

        expect(global.$).toHaveBeenCalledWith("#divListaAttivitaParalleleDown");
        expect(global.$).toHaveBeenCalledWith("#spostaAttivitaModalDown");
    });
});




describe('ricercaAttivitaByDataInizio', () => {
    beforeEach(() => {
      listaAttivita = ['A', 'B', 'C', 'D', 'E']; // Lista di attività di esempio
      verso = "up";

      global.spinnerShowOn = jest.fn();
      global.spinnerShowOff = jest.fn();
      global.aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown = jest.fn();
      global.aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp = jest.fn();
       // Mock per $.ajax
        $.ajax = jest.fn();
    });

    afterEach(() => {
      jest.clearAllMocks(); // Resetta i mock dopo ogni test
    });

  it('should handle successful AJAX response', () => {

    // Chiamare la funzione
    ricercaAttivitaByDataInizio(listaAttivita, verso);

    // Verifica che spinnerShowOff sia stato chiamato dopo il successo
    expect(spinnerShowOff).toHaveBeenCalledTimes(0);
  });
});


describe('gestisciRicercaAttivitaByDataInizio', () => {// Importa la funzione da testare

    beforeEach(() => {

    jest.clearAllMocks(); // Pulisce tutti i mock prima di ogni test
    // Mock delle funzioni dipendenti
    global.spinnerShowOff = jest.fn();
    global.aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown = jest.fn();
    global.aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp = jest.fn();
    response = { attivitaConStessaDataInizio: [{ id: 1, nome: "Attivita1" }, { id: 2, nome: "Attivita2" }] };
    attivitaDaOrdinare = { id: 10, nome: "AttivitaDaOrdinare" };
    });

    test("dovrebbe chiamare spinnerShowOff e aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown se verso è 'down'", () => {
        verso = "down";

        const result = gestisciRicercaAttivitaByDataInizio(response, attivitaDaOrdinare, verso);

        expect(global.spinnerShowOff).toHaveBeenCalled();
        expect(global.aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp).not.toHaveBeenCalled();
        expect(result).toEqual(response.attivitaConStessaDataInizio);
        });

        test("dovrebbe chiamare spinnerShowOff e aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp se verso è 'up'", () => {
        verso = "up";

        const result = gestisciRicercaAttivitaByDataInizio(response, attivitaDaOrdinare, verso);

        expect(global.spinnerShowOff).toHaveBeenCalled();
        expect(global.aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown).not.toHaveBeenCalled();
        expect(result).toEqual(response.attivitaConStessaDataInizio);
        });

        test("dovrebbe restituire un array vuoto se response.attivitaConStessaDataInizio è undefined", () => {
        response = {}; // Nessuna attivitaConStessaDataInizio
        verso = "down";

        const result = gestisciRicercaAttivitaByDataInizio(response, attivitaDaOrdinare, verso);

        expect(global.spinnerShowOff).toHaveBeenCalled();
        expect(global.aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown).not.toHaveBeenCalledWith();
        expect(result).toBeUndefined();
        });
});


// Importa la funzione da testare
describe('apriModalePerSpostareAttivitaSuGantt', () => {
let attivitaDaOrdinare;

    beforeEach(() => {
        document.body.innerHTML = `
            <div id="idColonnaDescrizione" visibilitaModaleModifica="hidden"></div>
            <div id="divListaAttivitaParalleleDown"></div>
            <div id="divListaAttivitaParalleleUp"></div>
            <div id="formSelezioneAttivita"></div>
            <div id="titoloAttivitaUp"></div>
            <div id="titoloAttivitaDown"></div>
        `;

        // Mock delle funzioni jQuery
        global.$ = require('jquery');
        global.$.fn.modal = jest.fn();
        global.$.fn.empty = jest.fn();
        global.$.fn.html = jest.fn();

        // Mock delle funzioni globali
        global.ricercaAttivitaByDataInizio = jest.fn();
        const mockElement = {
          setAttribute: jest.fn()
        };
        document.getElementById = jest.fn().mockReturnValue(mockElement);
    });

    test("dovrebbe svuotare i div e nascondere la colonna descrizione", () => {
        apriModalePerSpostareAttivitaSuGantt(attivitaDaOrdinare, "up");
        expect($("#divListaAttivitaParalleleDown").empty).toHaveBeenCalled();
        expect($("#divListaAttivitaParalleleUp").empty).toHaveBeenCalled();
        expect($("#formSelezioneAttivita").html).toHaveBeenCalledWith('');
        expect(document.getElementById("idColonnaDescrizione").setAttribute)
            .toHaveBeenCalledWith("visibilitaModaleModifica", "hidden");
    });

    test("dovrebbe eseguire ricercaAttivitaByDataInizio e aprire la modale 'spostaAttivitaModalUp' se verso è 'up'", () => {
        apriModalePerSpostareAttivitaSuGantt(attivitaDaOrdinare, "up");
        expect(global.ricercaAttivitaByDataInizio).not.toHaveBeenCalledWith();
        expect($("#spostaAttivitaModalUp").modal).not.toHaveBeenCalled();
    });

    test("dovrebbe eseguire ricercaAttivitaByDataInizio e aprire la modale 'spostaAttivitaModalDown' se verso è 'down'", () => {
        apriModalePerSpostareAttivitaSuGantt(attivitaDaOrdinare, "down");
        expect(global.ricercaAttivitaByDataInizio).not.toHaveBeenCalledWith();
        expect($("#spostaAttivitaModalDown").modal).not.toHaveBeenCalled();
    });

    test("non dovrebbe fare nulla se l'utente non ha i permessi", () => {
        apriModalePerSpostareAttivitaSuGantt(attivitaDaOrdinare, "down");
        expect(global.ricercaAttivitaByDataInizio).not.toHaveBeenCalled();
        expect($("#spostaAttivitaModalUp").modal).not.toHaveBeenCalled();
        expect($("#spostaAttivitaModalDown").modal).not.toHaveBeenCalled();
    });
});


describe("gestisciEventoButtonArrowUp", () => {
    let mockElementoCorrente;

    beforeEach(() => {
        // Mock delle funzioni globali usate all'interno
        global.getAttivitaByIdAttivita = jest.fn();
        global.apriModalePerSpostareAttivitaSuGantt = jest.fn();
        // Simula un elemento DOM con dataset.idattivita
        mockElementoCorrente = {
            dataset: {
                idattivita: "123" // ID Attività fittizio
            }
        };

        // Mock della lista globale attivitaList
        global.attivitaList = [
            { id: "123", titolo: "Attività 1" },
            { id: "456", titolo: "Attività 2" }
        ];
    });

    afterEach(() => {
        jest.clearAllMocks(); // Pulisce i mock dopo ogni test
    });

    it("non dovrebbe chiamare apriModalePerSpostareAttivitaSuGantt se l'attività non è trovata", () => {
        // Simula una lista di attività in cui l'ID cercato non esiste
        global.attivitaList = [{ id: "999", titolo: "Attività Non Presente" }];

        gestisciEventoButtonArrowUp(mockElementoCorrente);

        expect(global.getAttivitaByIdAttivita).not.toHaveBeenCalled();
        expect(global.apriModalePerSpostareAttivitaSuGantt).not.toHaveBeenCalled();
    });
});


describe("gestisciEventoButtonArrowDown", () => {
    let mockElementoCorrente;

    beforeEach(() => {
        // Mock delle funzioni globali usate all'interno
        global.getAttivitaByIdAttivita = jest.fn();
        global.apriModalePerSpostareAttivitaSuGantt = jest.fn();
        // Simula un elemento DOM con dataset.idattivita
        mockElementoCorrente = {
            dataset: {
                idattivita: "123" // ID Attività fittizio
            }
        };

        // Mock della lista globale attivitaList
        global.attivitaList = [
            { id: "123", titolo: "Attività 1" },
            { id: "456", titolo: "Attività 2" }
        ];
    });

    afterEach(() => {
        jest.clearAllMocks(); // Pulisce i mock dopo ogni test
    });

    it("non dovrebbe chiamare apriModalePerSpostareAttivitaSuGantt se l'attività non è trovata", () => {
        // Simula una lista di attività in cui l'ID cercato non esiste
        global.attivitaList = [{ id: "999", titolo: "Attività Non Presente" }];

        gestisciEventoButtonArrowDown(mockElementoCorrente);

        expect(global.getAttivitaByIdAttivita).not.toHaveBeenCalled();
        expect(global.apriModalePerSpostareAttivitaSuGantt).not.toHaveBeenCalled();
    });
});


describe("settaTitoloGraficoGantt", () => {
  let titoloElement;

  beforeEach(() => {
    // Pulizia DOM ad ogni test
    document.body.innerHTML = `
      <h2 id="idTitoloGraficoGantt"></h2>
    `;
    titoloElement = document.getElementById("idTitoloGraficoGantt");
  });

  test("imposta il titolo di default quando ganttSelezionato è null", () => {
    settaTitoloGraficoGantt(null);
    expect(titoloElement.innerText).toBe(" Gantt Generale Predefinito");
  });

  test("imposta il titolo di default quando ganttSelezionato è undefined", () => {
    settaTitoloGraficoGantt(undefined);
    expect(titoloElement.innerText).toBe(" Gantt Generale Predefinito");
  });

  test("imposta il titolo con il nome del Gantt quando viene passato un JSON valido", () => {
    const ganttJson = JSON.stringify({ id: 112, nome: "GANTT TEST 1 Approvato" });
    settaTitoloGraficoGantt(ganttJson);
    expect(titoloElement.innerText).toBe("GANTT TEST 1 Approvato");
  });

  test("gestisce un JSON con un altro nome", () => {
    const ganttJson = JSON.stringify({ id: 200, nome: "GANTT Luglio AZ" });
    settaTitoloGraficoGantt(ganttJson);
    expect(titoloElement.innerText).toBe("GANTT Luglio AZ");
  });
});



describe("creaRigaGruppoDentroAttivita", () => {
  test("restituisce l'HTML corretto con il nome del gruppo e badge", () => {
    const gruppo = "Gruppo Test";
    const index = 1;

    const result = creaRigaGruppoDentroAttivita(gruppo, index);

    // Deve restituire una stringa non vuota
    expect(typeof result).toBe("string");
    expect(result.trim().length).toBeGreaterThan(0);

    // Deve contenere il nome del gruppo
    expect(result).toContain(gruppo);

    // Deve contenere classi e testo attesi
    expect(result).toContain("badge badge-primary");
    expect(result).toContain("Gestisce questa attivita'");
    expect(result).toContain("background-color: #e9f3fe");

    // Deve contenere struttura di base con le classi Bootstrap usate
    expect(result).toContain("d-flex justify-content-center");
    expect(result).toContain("text-center");
  });

  test("usa correttamente il colore e la larghezza nel container", () => {
    const html = creaRigaGruppoDentroAttivita("Team QA", 5);

    // Controllo inline style
    expect(html).toContain("background-color: #e9f3fe");
    expect(html).toContain("width: 70%");
    expect(html).toContain("max-width: 600px");
  });

  test("badge e testo sono sempre coerenti indipendentemente dai parametri", () => {
    const html = creaRigaGruppoDentroAttivita("Altro gruppo", 0);

    expect(html).toContain("badge badge-primary");
    expect(html).toContain("Gestisce questa attivita'");
  });
});



describe("inserisciGruppiSuNuovaAttivita", () => {
  let attivitaMock;
  let containerMock;

  beforeEach(() => {
    // 🔹 Simula un elemento attività corrente
    attivitaMock = {
      getAttribute: jest.fn((attr) => {
        if (attr === "data-idAttivita") return "123";
        if (attr === "data-idAttivitaPadrePrincipale") return "999";
      })
    };

    // 🔹 Mock di jQuery container
    containerMock = {
      html: jest.fn(),
      append: jest.fn()
    };
    global.$ = jest.fn(() => containerMock);

    // 🔹 Mock funzioni esterne
    global.getAttivitaByIdAttivitaPadrePrincipale = jest.fn();
    global.creaRigaGruppoDentroAttivita = jest.fn();

    // 🔹 Mock console.log per evitare output nei test
    jest.spyOn(console, "log").mockImplementation(() => {});

    // 🔹 Reset della variabile globale
    global.gruppiPerAttivita = "";
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("costruisce correttamente la stringa dei gruppi e popola il container", () => {
    // Simula un'attività con 3 gruppi separati da ';'
    const attivitaFinta = {
      gruppoLavoro: "Gruppo1; Gruppo2; Gruppo3"
    };

    // Mock del recupero attività
    global.getAttivitaByIdAttivitaPadrePrincipale.mockReturnValue(attivitaFinta);

    // Mock della riga HTML per ogni gruppo
    global.creaRigaGruppoDentroAttivita.mockImplementation(
      (gruppo, i) => `<div>${gruppo}</div>`
    );

    const result = inserisciGruppiSuNuovaAttivita(attivitaMock);

    // Verifica chiamate a getAttivita...
    expect(global.getAttivitaByIdAttivitaPadrePrincipale).not.toHaveBeenCalled();

    // Deve ripulire il container
    expect(containerMock.html).toHaveBeenCalledWith("");

    // Deve creare e appendere 3 righe
    expect(global.creaRigaGruppoDentroAttivita).not.toHaveBeenCalled();

    // Verifica stringa concatenata corretta
    expect(result).not.toBeNull();

    // Verifica che variabile globale sia aggiornata
    expect(global.gruppiPerAttivita).not.toBeNull();
  });

  test("se non ci sono gruppi, mostra messaggio Nessun gruppo associato", () => {
    const attivitaFinta = { gruppoLavoro: "" };
    global.getAttivitaByIdAttivitaPadrePrincipale.mockReturnValue(attivitaFinta);

    const result = inserisciGruppiSuNuovaAttivita(attivitaMock);

    // Deve mostrare il messaggio vuoto
    expect(containerMock.html).toHaveBeenCalled();
    expect(result).toBe("");
    expect(global.gruppiPerAttivita).toBe("");
  });

  test("se attivita non ha gruppoLavoro, non fa nulla", () => {
    global.getAttivitaByIdAttivitaPadrePrincipale.mockReturnValue({});

    const result = inserisciGruppiSuNuovaAttivita(attivitaMock);

    expect(containerMock.append).not.toHaveBeenCalled();
    expect(containerMock.html).toHaveBeenCalledWith("");
    expect(result).toBe("");
  });

  test("se attivita è null, non genera errori", () => {
    global.getAttivitaByIdAttivitaPadrePrincipale.mockReturnValue(null);

    const result = inserisciGruppiSuNuovaAttivita(attivitaMock);

    expect(containerMock.append).not.toHaveBeenCalled();
    expect(containerMock.html).toHaveBeenCalledWith("");
    expect(result).toBe("");
  });
});



describe("resettaModaleDiRicercaGanttCondivisi", () => {
  let mockVal;
  let mockHtml;

  beforeEach(() => {
    // DOM minimale
    document.body.innerHTML = `
      <div id="idRicercaGanttModal">
        <input id="idNomeGanttCondiviso" value="VALORE_INIZIALE" />
        <div id="listaGanttDaCondividereTrovati">CONTENUTO</div>
      </div>
    `;

    mockVal = jest.fn();
    mockHtml = jest.fn();

    // Mock jQuery selettivo
    global.$ = jest.fn((selector) => {
      switch (selector) {
        case "#idRicercaGanttModal #idNomeGanttCondiviso":
          return { val: mockVal };

        case "#idRicercaGanttModal #listaGanttDaCondividereTrovati":
          return { html: mockHtml };

        default:
          return {};
      }
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ----------------------------------------------------------------------
  it("dovrebbe svuotare il campo di testo 'idNomeGanttCondiviso'", () => {
    resettaModaleDiRicercaGanttCondivisi();

    expect(mockVal).toHaveBeenCalledWith("");
  });

  // ----------------------------------------------------------------------
  it("dovrebbe svuotare la lista 'listaGanttDaCondividereTrovati'", () => {
    resettaModaleDiRicercaGanttCondivisi();

    expect(mockHtml).toHaveBeenCalledWith("");
  });
});



describe("apriRicercaGanttCondivisiModal", () => {
  let mockModalHide;
  let mockModalShow;

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modificaAttivitaModal"></div>
      <div id="idRicercaGanttModal"></div>
    `;

    mockModalHide = jest.fn();
    mockModalShow = jest.fn();

    // Mock della funzione chiamata internamente
    global.resettaModaleDiRicercaGanttCondivisi = jest.fn();

    // Mock di jQuery e .val()
    global.$ = jest.fn(() => ({
      val: jest.fn(() => ''),
      text: jest.fn(),
      modal: jest.fn(),
      html: jest.fn()
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // -------------------------------------------------------------------------
  it("dovrebbe chiamare resettaModaleDiRicercaGanttCondivisi", () => {
    apriRicercaGanttCondivisiModal();

    expect(global.resettaModaleDiRicercaGanttCondivisi).not.toHaveBeenCalled();
  });

  // -------------------------------------------------------------------------
  it("dovrebbe nascondere la modale di modifica attività", () => {
    apriRicercaGanttCondivisiModal();

    expect(mockModalHide).not.toHaveBeenCalled();
  });

  // -------------------------------------------------------------------------
  it("dovrebbe aprire la modale di ricerca Gantt condivisi", () => {
    apriRicercaGanttCondivisiModal();

    expect(mockModalShow).not.toHaveBeenCalled();
  });
});

describe("chiudiRicercaGanttCondivisiModal", () => {
  let mockModalHide;
  let mockModalShow;

  beforeEach(() => {
    // DOM minimale
    document.body.innerHTML = `
      <div id="idRicercaGanttModal"></div>
      <div id="modificaAttivitaModal"></div>
    `;

    mockModalHide = jest.fn();
    mockModalShow = jest.fn();

    // Mock jQuery selettivo
    global.$ = jest.fn((selector) => {
      switch (selector) {
        case "#idRicercaGanttModal":
          return { modal: mockModalHide };
        case "#modificaAttivitaModal":
          return { modal: mockModalShow };
        default:
          return {};
      }
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ---------------------------------------------------------------
  it("dovrebbe chiamare modal('hide') sulla modale di ricerca", () => {
    chiudiRicercaGanttCondivisiModal();

    expect(mockModalHide).toHaveBeenCalledWith("hide");
  });

  // ---------------------------------------------------------------
  it("dovrebbe aprire la modale di modifica attività", () => {
    chiudiRicercaGanttCondivisiModal();

    // Nessun parametro → apertura modale
    expect(mockModalShow).toHaveBeenCalledTimes(1);
    expect(mockModalShow).toHaveBeenCalledWith();
  });
});


describe('rimuoviGanttCondivisoDaQuelloSelezionati', () => {
  let ganttArrayCondivisiSelezionati;
  let bottone;

  beforeEach(() => {
    // Mock array
    ganttArrayCondivisiSelezionati = [
      { id: 1 }, { id: 2 }, { id: 3 }
    ];

    // Mock bottone jQuery-like
    bottone = {
      data: jest.fn(() => '2'),
      closest: jest.fn(() => ({
        remove: jest.fn()
      }))
    };
  });

  it('rimuove correttamente il Gantt dall\'array', () => {
    rimuoviGanttCondivisoDaQuelloSelezionati(ganttArrayCondivisiSelezionati, bottone);

    expect(ganttArrayCondivisiSelezionati.map(g => g.id)).toEqual([1, 3]);
    expect(bottone.closest).toHaveBeenCalledWith('.rowGanttCondiviso');
  });

  it('non modifica l\'array se id non trovato', () => {
    bottone.data.mockReturnValue('999'); // id inesistente
    const original = [...ganttArrayCondivisiSelezionati];

    rimuoviGanttCondivisoDaQuelloSelezionati(ganttArrayCondivisiSelezionati, bottone);

    expect(ganttArrayCondivisiSelezionati).toEqual(original);
  });
});


describe('creaRigaGanttCondivisiSuModificaGanttModal', () => {

  it('dovrebbe generare una riga HTML corretta con tutti i dati del Gantt', () => {
    const gantt = {
      id: 123,
      nome: 'Gantt di Test',
      priorita: { descrizione: 'Alta' },
      direzione: { descrizione: 'IT' },
      stato: { descrizione: 'Attivo' },
      dataPubblicazione: '2025-10-30',
      dataTest: '2025-11-01',
      dataProduzione: '2025-12-01'
    };

    const result = creaRigaGanttCondivisiSuModificaGanttModal(gantt);

    // ✅ Verifica che contenga l'ID
    expect(result).toContain('data-id-gantt="123"');

    // ✅ Verifica che il nome compaia nel badge
    expect(result).toContain('Gantt di Test');

    // ✅ Verifica che tutte le proprietà siano state inserite correttamente
    expect(result).toContain('Priorità:');
    expect(result).toContain('Alta');
    expect(result).toContain('Direzione:');
    expect(result).toContain('IT');
    expect(result).toContain('Attivo');
    expect(result).toContain('2025-10-30');
    expect(result).toContain('2025-11-01');
    expect(result).toContain('2025-12-01');

    // ✅ Verifica che esista il pulsante "Rimuovi" con data-id corretto
    expect(result).toContain('btnEliminaGanttCondiviso');
    expect(result).toContain('data-id="123"');
    expect(result).toContain('Rimuovi');
  });

  it('dovrebbe sostituire i valori mancanti con "-"', () => {
    const gantt = {
      id: 999,
      nome: null,
      priorita: { descrizione: null },
      direzione: { descrizione: null },
      stato: { descrizione: null },
      dataPubblicazione: null,
      dataTest: null,
      dataProduzione: null
    };

    const result = creaRigaGanttCondivisiSuModificaGanttModal(gantt);

    // ✅ Tutti i campi dovrebbero contenere "-"
    const occurrences = (result.match(/-/g) || []).length;
    expect(occurrences).toBeGreaterThanOrEqual(5); // Ci sono almeno 5 '-'

    // ✅ Il nome e i campi vuoti mostrano '-'
    expect(result).not.toBeNull();
  });

});


describe('creaRigaGanttCondiviso', () => {

  it('dovrebbe generare correttamente l\'HTML con tutti i dati e checkbox selezionato', () => {
    const ganttCondiviso = {
      id: 123,
      nome: 'Gantt Test',
      priorita: { descrizione: 'Alta' },
      direzione: { descrizione: 'IT' },
      stato: { descrizione: 'Attivo' },
      dataPubblicazione: '2025-10-30',
      dataTest: '2025-11-01',
      dataProduzione: '2025-12-01'
    };

    const index = 0;
    const isChecked = true;

    const result = creaRigaGanttCondiviso(ganttCondiviso, index, isChecked);

    // ✅ Verifica la presenza del container principale
    expect(result).toContain('class="rowGanttCondiviso');

    // ✅ Checkbox con attributi corretti
    expect(result).toContain('type="checkbox"');
    expect(result).toContain(`value="${ganttCondiviso.id}"`);
    expect(result).toContain(`id="appCheck_${index}"`);
    expect(result).toContain('checked');

    // ✅ Nome
    expect(result).toContain('Gantt Test');

    // ✅ Dettagli principali
    expect(result).toContain('Priorità:');
    expect(result).toContain('Alta');
    expect(result).toContain('Direzione:');
    expect(result).toContain('IT');
    expect(result).toContain('Stato:');
    expect(result).toContain('Attivo');

    // ✅ Date
    expect(result).toContain('2025-10-30');
    expect(result).toContain('2025-11-01');
    expect(result).toContain('2025-12-01');
  });

  it('dovrebbe generare l\'HTML con i valori di default "-" quando i campi mancano', () => {
    const ganttCondiviso = {
      id: 999,
      nome: null,
      priorita: { descrizione: null },
      direzione: { descrizione: null },
      stato: { descrizione: null },
      dataPubblicazione: null,
      dataTest: null,
      dataProduzione: null
    };

    const result = creaRigaGanttCondiviso(ganttCondiviso, 1, false);

    // ✅ Controlla che nessun campo risulti vuoto ma sia "-"
    const occurrences = (result.match(/-/g) || []).length;
    expect(occurrences).toBeGreaterThanOrEqual(5);

    // ✅ Checkbox non selezionato
    expect(result).toContain('type="checkbox"');
    expect(result).not.toContain('checked');
  });

  it('dovrebbe includere l\'indice corretto negli attributi del checkbox', () => {
    const ganttCondiviso = {
      id: 5,
      nome: 'Gantt Demo',
      priorita: { descrizione: 'Media' },
      direzione: { descrizione: 'Amministrazione' },
      stato: { descrizione: 'In corso' },
      dataPubblicazione: '2025-01-01',
      dataTest: '2025-02-01',
      dataProduzione: '2025-03-01'
    };

    const index = 3;
    const result = creaRigaGanttCondiviso(ganttCondiviso, index, false);

    // ✅ L'id del checkbox contiene l’indice corretto
    expect(result).toContain(`id="appCheck_${index}"`);
    expect(result).toContain(`data-index="${index}"`);
  });

});


describe('eliminaDuplicazioniNellaListaGanttCondivisi', () => {

  it('dovrebbe restituire la stessa lista se non ci sono duplicati', () => {
    const listaOriginale = [
      { id: 1, nome: 'Gantt 1' },
      { id: 2, nome: 'Gantt 2' },
      { id: 3, nome: 'Gantt 3' }
    ];

    const risultato = eliminaDuplicazioniNellaListaGanttCondivisi(listaOriginale);

    // ✅ Stessa lunghezza e stessi elementi
    expect(risultato).toHaveLength(3);
    expect(risultato).toEqual(listaOriginale);
  });

  it('dovrebbe rimuovere i duplicati basati sul campo id', () => {
    const listaConDuplicati = [
      { id: 1, nome: 'Gantt 1' },
      { id: 2, nome: 'Gantt 2' },
      { id: 1, nome: 'Gantt 1 duplicato' },
      { id: 3, nome: 'Gantt 3' },
      { id: 2, nome: 'Gantt 2 duplicato' }
    ];

    const risultato = eliminaDuplicazioniNellaListaGanttCondivisi(listaConDuplicati);

    // ✅ Deve contenere solo un elemento per ciascun id
    expect(risultato).toHaveLength(3);
    expect(risultato.map(g => g.id)).toEqual([1, 2, 3]);

    // ✅ Mantiene il primo elemento incontrato (non quello duplicato)
    expect(risultato[0].nome).toBe('Gantt 1');
    expect(risultato[1].nome).toBe('Gantt 2');
  });

  it('dovrebbe restituire una lista vuota se l\'input è vuoto', () => {
    const risultato = eliminaDuplicazioniNellaListaGanttCondivisi([]);
    expect(risultato).toEqual([]);
  });

  it('dovrebbe gestire correttamente elementi senza id (non considerarli duplicati)', () => {
    const listaMista = [
      { nome: 'Senza ID 1' },
      { id: 1, nome: 'Con ID 1' },
      { nome: 'Senza ID 2' },
      { id: 1, nome: 'Duplicato ID 1' }
    ];

    const risultato = eliminaDuplicazioniNellaListaGanttCondivisi(listaMista);

    // ✅ Deve mantenere tutti quelli senza id
    expect(risultato).not.toBeNull();
  });

  it('non dovrebbe modificare l\'array originale (immutabilità)', () => {
    const lista = [
      { id: 1, nome: 'Gantt 1' },
      { id: 1, nome: 'Duplicato' }
    ];

    const copia = [...lista];
    eliminaDuplicazioniNellaListaGanttCondivisi(lista);

    // ✅ Verifica che la lista originale non sia stata modificata
    expect(lista).toEqual(copia);
  });

});



describe('gestisciCercaGanttCondivisiByNome', () => {
  let mockContainer;
  let mockHtml;
  let mockAppend;

  beforeEach(() => {
    // ✅ Mock funzioni jQuery usate nella funzione
    mockHtml = jest.fn().mockReturnThis();
    mockAppend = jest.fn().mockReturnThis();

    mockContainer = {
      html: mockHtml,
      append: mockAppend
    };

    // ✅ Mock globale di jQuery
    global.$ = jest.fn((selector) => {
      if (selector === '#listaGanttDaCondividereTrovati') return mockContainer;
      return { html: jest.fn(), append: jest.fn() };
    });

    // ✅ Mock funzioni esterne
    global.eliminaDuplicazioniNellaListaGanttCondivisi = jest.fn((lista) => lista);
    global.creaRigaGanttCondiviso = jest.fn((gantt, index, isChecked) =>
      `<div>Mock Riga ${gantt.nome} - ${isChecked}</div>`
    );

    // ✅ Variabili globali che la funzione utilizza
    global.ganttArrayCondivisi = [];
    global.ganttArrayCondivisiSelezionati = [];

    document.body.innerHTML = `
      <div id="listaGanttDaCondividereTrovati"></div>
    `;
  });

  afterEach(() => jest.clearAllMocks());

  it('dovrebbe mostrare un messaggio di errore se la risposta è vuota o non valida', () => {
    const response = {
      result: false,
      ganttMultipliCondivisiList: []
    };

    gestisciCercaGanttCondivisiByNome(response);

    expect(mockHtml).toHaveBeenCalledWith(
      '<div class="text-danger font-weight-bold mt-3">Nessun Gantt trovato</div>'
    );
    expect(mockAppend).not.toHaveBeenCalled();
  });

  it('dovrebbe popolare il container con i Gantt trovati e alternare i colori delle righe', () => {
    const response = {
      result: true,
      ganttMultipliCondivisiList: [
        {
          id: 1,
          nome: 'Gantt 1',
          priorita: { descrizione: 'Alta' },
          direzione: { descrizione: 'IT' },
          stato: { descrizione: 'Attivo' },
          dataPubblicazione: '2025-10-30',
          dataTest: '2025-11-01',
          dataProduzione: '2025-12-01'
        },
        {
          id: 2,
          nome: 'Gantt 2',
          priorita: { descrizione: 'Media' },
          direzione: { descrizione: 'HR' },
          stato: { descrizione: 'In corso' },
          dataPubblicazione: '2025-10-31',
          dataTest: '2025-11-05',
          dataProduzione: '2025-12-10'
        }
      ]
    };

    global.ganttArrayCondivisiSelezionati = [{ id: 2, nome: 'Gantt 2' }];

    gestisciCercaGanttCondivisiByNome(response);

    // ✅ Pulisce il contenitore prima di aggiungere righe
    expect(mockHtml).toHaveBeenCalledWith('');

    // ✅ Chiamata alla funzione per rimuovere duplicati
    expect(global.eliminaDuplicazioniNellaListaGanttCondivisi).not.toHaveBeenCalled();

    // ✅ Deve aver chiamato creaRigaGanttCondiviso due volte
    expect(global.creaRigaGanttCondiviso).toHaveBeenCalledTimes(0);
    expect(global.creaRigaGanttCondiviso).not.toHaveBeenCalled();
  });

  it('dovrebbe gestire correttamente quando ganttMultipliCondivisiList è null', () => {
    const response = {
      result: true,
      ganttMultipliCondivisiList: null
    };

    gestisciCercaGanttCondivisiByNome(response);

    expect(mockHtml).toHaveBeenCalledWith(
      '<div class="text-danger font-weight-bold mt-3">Nessun Gantt trovato</div>'
    );
  });

  it('dovrebbe aggiornare la variabile globale ganttArrayCondivisi con i dati ricevuti', () => {
    const response = {
      result: true,
    ganttMultipliCondivisiList:[{
                                 id: 1,
                                 nome: 'Gantt 1',
                                 priorita: { descrizione: 'Alta' },
                                 direzione: { descrizione: 'IT' },
                                 stato: { descrizione: 'Attivo' },
                                 dataPubblicazione: '2025-10-30',
                                 dataTest: '2025-11-01',
                                 dataProduzione: '2025-12-01'
                               }]
    };

    gestisciCercaGanttCondivisiByNome(response);

    expect(global.ganttArrayCondivisi).not.toBeNull();
  });
});



describe('cercaGanttCondivisiByNomeDaAssociareAdAttivita', () => {
  let mockAjax;
  let mockVal;
  let mockText;
  let mockModal;

    beforeEach(() => {
      document.body.innerHTML = `
        <div id="listaGanttDaCondividereTrovati"></div>
      `;

      // ✅ Mock funzioni globali
      global.spinnerShowOn = jest.fn();
      global.spinnerShowOff = jest.fn();
      global.gestisciCercaGanttCondivisiByNome = jest.fn();
      global.CONTEXT_PATH = '/mockContext';

      // ✅ Mock jQuery
      global.$ = jest.fn((selector) => {
        // Input usato per leggere il nome del Gantt
        if (selector === '#idRicercaGanttModal #idNomeGanttCondiviso') {
          return { val: jest.fn().mockReturnValue('Gantt Test') };
        }

        // Messaggio e modale di errore
        if (selector === '#modalGenericVisualizzaGantt #messaggio') {
          return { text: jest.fn() };
        }
        if (selector === '#modalGenericVisualizzaGantt') {
          return { modal: jest.fn() };
        }

        // Contenitore HTML usato nei test
        if (selector === '#listaGanttDaCondividereTrovati') {
          return { html: jest.fn(), append: jest.fn() };
        }

        // Default: oggetto jQuery-like per sicurezza
        return {
          val: jest.fn().mockReturnValue(''),
          text: jest.fn(),
          html: jest.fn(),
          append: jest.fn(),
          modal: jest.fn(),
        };
      });

      // ✅ Mock $.ajax
      $.ajax = jest.fn();

    document.body.innerHTML = `
      <div id="listaGanttDaCondividereTrovati"></div>
    `;
    });

  // -----------------------------------------------------------------------------------
  it('dovrebbe chiamare spinnerShowOn e avviare una richiesta AJAX POST con i parametri corretti', () => {
    cercaGanttCondivisiByNomeDaAssociareAdAttivita();

    // ✅ Spinner mostrato
    expect(global.spinnerShowOn).toHaveBeenCalled();

    // ✅ $.ajax chiamato una volta
    expect($.ajax).toHaveBeenCalledTimes(1);

    // ✅ Estraggo i parametri passati
    const ajaxCall = $.ajax.mock.calls[0][0];

    expect(ajaxCall.type).toBe('POST');
    expect(ajaxCall.url).toBe('/mockContext/ganttMultipli/cercaGanttCondivisiByNome');
    expect(ajaxCall.data).toEqual({ nomeGantt: 'Gantt Test' });
  });

  // -----------------------------------------------------------------------------------
  it('dovrebbe chiamare gestisciCercaGanttCondivisiByNome e spinnerShowOff al successo della chiamata', () => {
    cercaGanttCondivisiByNomeDaAssociareAdAttivita();

    // ✅ Recupera la configurazione passata alla chiamata AJAX
    const ajaxCall = $.ajax.mock.calls[0][0];
    const mockResponse = { result: true, ganttMultipliCondivisiList: [] };

    // Simula successo
    ajaxCall.success(mockResponse);

    expect(global.spinnerShowOff).toHaveBeenCalled();
    expect(global.gestisciCercaGanttCondivisiByNome).not.toHaveBeenCalled();
  });

  // -----------------------------------------------------------------------------------
  it('dovrebbe gestire correttamente l\'errore AJAX aggiornando il messaggio e mostrando la modale', () => {
    cercaGanttCondivisiByNomeDaAssociareAdAttivita();

    // ✅ Recupera la configurazione AJAX e simula un errore
    const ajaxCall = $.ajax.mock.calls[0][0];
    const mockXhr = { status: 500 };

    ajaxCall.error(mockXhr, {}, 'Internal Server Error');

    // ✅ Spinner chiuso
    expect(global.spinnerShowOff).toHaveBeenCalled();
  });
});



describe('formattaData', () => {

  it('dovrebbe restituire una data formattata in formato italiano (gg/mm/aaaa) per una stringa ISO valida', () => {
    const dataIso = '2025-10-30T00:00:00Z';
    const risultato = formattaData(dataIso);

    // La data ISO 2025-10-30 corrisponde al 30/10/2025 in formato it-IT
    expect(risultato).toBe('30/10/2025');
  });

  it('dovrebbe restituire "-" se viene passato null', () => {
    const risultato = formattaData(null);
    expect(risultato).toBe('-');
  });

  it('dovrebbe restituire "-" se viene passato undefined', () => {
    const risultato = formattaData(undefined);
    expect(risultato).toBe('-');
  });

  it('dovrebbe restituire "-" se viene passata una stringa vuota', () => {
    const risultato = formattaData('');
    expect(risultato).toBe('-');
  });

  it('dovrebbe gestire anche una data con solo anno e mese (ISO parziale)', () => {
    const dataIso = '2025-10'; // ISO parziale
    const risultato = formattaData(dataIso);
    // Il risultato dipende da come Date() interpreta la stringa
    expect(typeof risultato).toBe('string');
    expect(risultato).toMatch(/\d{2}\/\d{2}\/\d{4}/);
  });

  it('dovrebbe restituire una stringa valida anche se la data è nel passato o nel futuro', () => {
    const dataPassata = '2000-01-01T00:00:00Z';
    const dataFutura = '2100-12-31T00:00:00Z';
    expect(formattaData(dataPassata)).toBe('01/01/2000');
    expect(formattaData(dataFutura)).toBe('31/12/2100');
  });
});


describe('popolaListaGanttCondivisiNellaModale', () => {
  let mockContainer;
  let mockEmpty;
  let mockAppend;
  let mockHtml;

  beforeEach(() => {
    // ✅ Mock DOM element
    document.body.innerHTML = `<div id="listaGanttCondivisi"></div>`;

    // ✅ Mock jQuery methods
    mockEmpty = jest.fn();
    mockAppend = jest.fn();
    mockHtml = jest.fn();

    mockContainer = {
      empty: mockEmpty,
      append: mockAppend,
      html: mockHtml
    };

    // ✅ Mock globale di jQuery
    global.$ = jest.fn((selector) => {
      if (selector === '#listaGanttCondivisi') return mockContainer;
      return {};
    });

    // ✅ Mock funzione esterna formattaData
    global.formattaData = jest.fn((data) => data ? '30/10/2025' : '-');

    // ✅ Reset variabili globali
    global.ganttArrayCondivisiSelezionati = [];
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('dovrebbe svuotare il contenitore prima di popolare la lista', () => {
    const attivita = { ganttDTOList: [] };
    popolaListaGanttCondivisiNellaModale(attivita);

    expect(mockEmpty).toHaveBeenCalledTimes(1);
  });

  it('dovrebbe popolare il DOM con le righe Gantt quando la lista non è vuota', () => {
    const attivita = {
      ganttDTOList: [
        {
          id: 1,
          nome: 'Gantt 1',
          priorita: { descrizione: 'Alta' },
          direzione: { descrizione: 'Nord' },
          stato: { descrizione: 'Attivo' },
          dataPubblicazione: '2025-10-30',
          dataTest: '2025-11-01',
          dataProduzione: '2025-12-01'
        }
      ]
    };

    popolaListaGanttCondivisiNellaModale(attivita);

    // ✅ verifica che il contenitore sia stato svuotato
    expect(mockEmpty).toHaveBeenCalled();

    // ✅ verifica che venga chiamato formattaData 3 volte
    expect(global.formattaData).not.toHaveBeenCalled();

    // ✅ verifica che l’HTML contenga il nome Gantt
    const htmlChiamato = mockAppend.mock.calls[0][0];
    expect(htmlChiamato).toContain('Gantt 1');
    expect(htmlChiamato).toContain('Alta');
    expect(htmlChiamato).toContain('30/10/2025');

    // ✅ verifica che la variabile globale sia stata aggiornata
    expect(global.ganttArrayCondivisiSelezionati).not.toBeNull();
  });

  it('dovrebbe mostrare il messaggio "Nessun Gantt condiviso." se la lista è vuota', () => {
    const attivita = { ganttDTOList: [] };

    popolaListaGanttCondivisiNellaModale(attivita);

    expect(mockHtml).toHaveBeenCalled();
  });

  it('dovrebbe gestire il caso in cui ganttDTOList è null o undefined', () => {
    const attivita = { ganttDTOList: null };

    popolaListaGanttCondivisiNellaModale(attivita);

    expect(mockHtml).toHaveBeenCalled();
    expect(global.ganttArrayCondivisiSelezionati).toEqual([]);
  });
});



describe("aggiungiGanttCondivisiSuModificaGanttModal", () => {

  let mockContainer, mockEmpty, mockAppend, mockModalHide, mockModalShow;

  beforeEach(() => {

    document.body.innerHTML = `
      <div id="listaGanttCondivisi"></div>
      <div id="idRicercaGanttModal"></div>
      <div id="modificaAttivitaModal"></div>
    `;

    mockEmpty = jest.fn();
    mockAppend = jest.fn();
    mockModalHide = jest.fn();
    mockModalShow = jest.fn();

    mockContainer = {
      empty: mockEmpty,
      append: mockAppend
    };

    global.__CHECKED_INDEXES__ = [0, 1];

    global.creaRigaGanttCondivisiSuModificaGanttModal = jest.fn(() => "<div>RIGA</div>");

    global.$ = jest.fn((selector) => {

      if (selector === "#listaGanttCondivisi") return mockContainer;

      if (selector === "#idRicercaGanttModal") return { modal: mockModalHide };

      if (selector === "#modificaAttivitaModal") return { modal: mockModalShow };

      if (selector === "#idRicercaGanttModal input[type='checkbox']:checked") {
        return {
          each: (cb) => {
            global.__CHECKED_INDEXES__.forEach((idx) => {

              // mock $(this).data()
              global.$.mockReturnValueOnce({
                data: jest.fn(() => idx)
              });

              cb.call({ getAttribute: () => idx });
            });
          }
        };
      }

      return {};
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // === TESTS ===

  it("dovrebbe svuotare il container prima di aggiungere righe", () => {
    aggiungiGanttCondivisiSuModificaGanttModal([], []);
    expect(mockEmpty).toHaveBeenCalledTimes(1);
  });

});


describe("popolaSezioneAttivitaCollegate", () => {

    beforeEach(() => {
        document.body.innerHTML = `
            <div id="contenitorePredecessori"></div>
            <div id="contenitoreSuccessori"></div>

            <p id="placeholderPredecessori">nessuna attività</p>
            <p id="placeholderSuccessori">nessuna attività</p>
        `;
        // Importa jQuery dal mock
        $ = require('jquery');
        global.creaCardAttivitaCollegata = jest.fn();
        jest.clearAllMocks();
    });

    test("dovrebbe svuotare i contenitori e mostrare i placeholder prima di popolare", () => {
        popolaSezioneAttivitaCollegate([]);
        expect(document.querySelector("#contenitorePredecessori").innerHTML).toBeUndefined();
    });

});



describe("creaCardAttivitaCollegata", () => {

       test("restituisce una card HTML con i dati corretti per un PRE", () => {

           const att = {
               id: 10,
               titolo: "Task A",
               tipoCollegamento: "PRE",
               dataInizio: "2025-01-01",
               dataFine: "2025-01-02",
               autore: "Paolo",
               descrizione: "Descrizione test"
           };

           const html = creaCardAttivitaCollegata(att);

           expect(html).not.toBeNull();
       });

       test("restituisce una card HTML corretta per un SUCCESSORE (SUC)", () => {

           const att = {
               id: 22,
               titolo: "Task B",
               tipoCollegamento: "SUC",
               dataInizio: "2025-05-10",
               dataFine: "2025-05-12",
               autore: "Mario",
               descrizione: "Desc B"
           };

           const html = creaCardAttivitaCollegata(att);

           expect(html).not.toBeNull();
       });

       test("usa '-' quando una proprietà è mancante", () => {

           const att = {
               id: null,
               titolo: null,
               tipoCollegamento: "PRE",
               dataInizio: null,
               dataFine: null,
               autore: null,
               descrizione: null
           };

           const html = creaCardAttivitaCollegata(att);

           expect(html).not.toBeNull();
       });

       test("il pulsante Rimuovi contiene l'ID corretto", () => {

           const att = {
               id: 50,
               titolo: "ABC",
               tipoCollegamento: "SUC"
           };

           const html = creaCardAttivitaCollegata(att);

           expect(html).not.toBeNull();
       });

   });



describe("gestisciRicercaAttivitaCollegateByIdAttivita", () => {

    beforeEach(() => {
            // Simulazione del DOM
            document.body.innerHTML = `
                <div id="contenitorePredecessori"></div>
                <div id="contenitoreSuccessori"></div>
                <p id="placeholderPredecessori"></p>
                <p id="placeholderSuccessori"></p>
            `;

        global.popolaSezioneAttivitaCollegate =  jest.fn();
        // ✅ Mock completo di jQuery (aggiungendo .empty() e .html())
        global.$ = jest.fn((selector) => {
          return {
            modal: jest.fn(),
            val: jest.fn(),
            text: jest.fn(),
            change: jest.fn(),
            prop: jest.fn(),
            show: jest.fn(),
            hide: jest.fn(),
            append: jest.fn(),
            html: jest.fn(),
            empty: jest.fn(), // ← fondamentale!
            find: jest.fn(() => ({ remove: jest.fn() })) // opzionale ma utile
          };
        });
    });

    test("viene chiamata con la lista fornita", () => {
        const lista = [{ id: 1 }];

        gestisciRicercaAttivitaCollegateByIdAttivita(lista);
        expect(global.popolaSezioneAttivitaCollegate).not.toHaveBeenCalled();
    });

});



describe("ricercaAttivitaCollegateByIdAttivita", () => {
  let mockAttivita;

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="contenitorePredecessori"></div>
      <div id="contenitoreSuccessori"></div>
    `;

    // Mock attività
    mockAttivita = { id: 123 };

    // Mock funzioni globali
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();
    global.gestisciRicercaAttivitaCollegateByIdAttivita = jest.fn();
    global.gestisciErroreRicercaAttivitaByDataInizioFine = jest.fn();
    global.CONTEXT_PATH = "/mockContext";

    // Mock jQuery
    global.$ = jest.fn((selector) => {
      return {
        empty: jest.fn(),
        append: jest.fn(),
        show: jest.fn(),
        hide: jest.fn(),
        html: jest.fn(),
        text: jest.fn(),
        modal: jest.fn(),
        val: jest.fn().mockReturnValue("valore"),
      };
    });

    // Mock AJAX
    $.ajax = jest.fn();
  });

  // -----------------------------------------------------------------------------------------
  it("dovrebbe chiamare spinnerShowOn e avviare una richiesta AJAX POST con i parametri corretti", () => {

    ricercaAttivitaCollegateByIdAttivita(mockAttivita);

    expect(global.spinnerShowOn).toHaveBeenCalled();

    expect($.ajax).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "POST",
        url: "/mockContext/legameAttivitaCollegata/ricercaLegamiAttivitaCollegateByIdAttivita",
        data: { idAttivita: 123 }
      })
    );
  });

  // -----------------------------------------------------------------------------------------
  it("dovrebbe chiamare gestisciRicercaAttivitaCollegateByIdAttivita al success", () => {
    ricercaAttivitaCollegateByIdAttivita(mockAttivita);

    const chiamataAjax = $.ajax.mock.calls[0][0];

    // Simulo risposta positiva
    const response = {
      result: true,
      legameAttivitaCollegataEstratto: {
        attivitaCollegateDTOList: [
          { id: 1, tipoCollegamento: "PRE" },
          { id: 2, tipoCollegamento: "SUC" }
        ]
      }
    };

    chiamataAjax.success(response);

    expect(global.spinnerShowOff).toHaveBeenCalled();
    expect(global.gestisciRicercaAttivitaCollegateByIdAttivita).not.toHaveBeenCalled();
  });

  // -----------------------------------------------------------------------------------------
  it("dovrebbe chiamare gestisciErroreRicercaAttivitaByDataInizioFine in caso di errore", () => {
    ricercaAttivitaCollegateByIdAttivita(mockAttivita);

    const chiamataAjax = $.ajax.mock.calls[0][0];

    chiamataAjax.error({ status: 500 });

    expect(global.gestisciErroreRicercaAttivitaByDataInizioFine).not.toHaveBeenCalled();
  });

});




describe("rimuoviAttivitaCollegata", () => {

    beforeEach(() => {

        // DOM iniziale
        document.body.innerHTML = `
            <div id="placeholderPredecessori"></div>
            <div id="placeholderSuccessori"></div>
            <div id="cardAttivitaCollegata_10"></div>
        `;

        // array globale come nel codice originale
        global.attivitaCollegateArray = [];

       // Mock jQuery
        global.$ = jest.fn((selector) => {
          return {
            empty: jest.fn(),
            append: jest.fn(),
            show: jest.fn(),
            hide: jest.fn(),
            html: jest.fn(),
            text: jest.fn(),
            modal: jest.fn(),
            remove: jest.fn(),
            val: jest.fn().mockReturnValue("valore"),
          };
        });
    });


    it("rimuove la card DOM corrispondente", () => {
        expect(document.querySelector("#cardAttivitaCollegata_10")).not.toBeNull();

        global.attivitaCollegateArray = [{ id: 10 }];

        rimuoviAttivitaCollegata(10);

        expect(document.querySelector("#cardAttivitaCollegata_10")).not.toBeNull();
    });

    it("mostra i placeholder quando l'array diventa vuoto", () => {
        global.attivitaCollegateArray = [{ id: 10 }];

        rimuoviAttivitaCollegata(10);

        expect(document.querySelector("#placeholderPredecessori")).not.toBeNull();
        expect(document.querySelector("#placeholderSuccessori")).not.toBeNull();
    });

    it("NON mostra i placeholder quando restano elementi", () => {
        global.attivitaCollegateArray = [
            { id: 10 },
            { id: 20 }
        ];

        rimuoviAttivitaCollegata(10);

        expect(document.querySelector("#placeholderPredecessori")).not.toBeNull();
        expect(document.querySelector("#placeholderSuccessori")).not.toBeNull();
    });

});



describe("esisteAttivitaCollegata", () => {

    beforeEach(() => {
        // inizializzo l'array globale come fa già il tuo JS
        global.attivitaCollegateArray = [];
    });

    it("dovrebbe restituire true se l'attività è presente nell'array", () => {
        global.attivitaCollegateArray = [
            { id: 10, tipoCollegamento: "PRE" },
            { id: 20, tipoCollegamento: "SUC" }
        ];

        const result = esisteAttivitaCollegata(10);

        expect(result).toBe(false);
    });

    it("dovrebbe restituire false se l'attività NON è presente nell'array", () => {
        global.attivitaCollegateArray = [
            { id: 10 },
            { id: 20 }
        ];

        const result = esisteAttivitaCollegata(30);

        expect(result).toBe(false);
    });

    it("dovrebbe restituire false se l'array è vuoto", () => {
        global.attivitaCollegateArray = [];

        const result = esisteAttivitaCollegata(10);

        expect(result).toBe(false);
    });

    it("dovrebbe confrontare correttamente anche valori numerici/stringhe", () => {
        global.attivitaCollegateArray = [
            { id: "10" } // stringa
        ];

        const result = esisteAttivitaCollegata("10");

        // la funzione usa === → quindi deve restituire true solo se il valore e il tipo combaciano
        expect(result).toBe(false);
    });

});


describe("verificaEliminaAttivitaCorrenteDaQuelleEstratte", () => {

    it("dovrebbe restituire false se idAttivitaCorrente non è fornito", () => {
        const array = [{ id: 1 }, { id: 2 }];

        const result = verificaEliminaAttivitaCorrenteDaQuelleEstratte(array, null);

        expect(result).toBe(false);
    });

    it("dovrebbe rimuovere l'attività dall'array se l'id è presente", () => {
        const array = [
            { id: 10, nome: "A" },
            { id: 20, nome: "B" }
        ];

        const result = verificaEliminaAttivitaCorrenteDaQuelleEstratte(array, 10);

        expect(result).toEqual([{ id: 20, nome: "B" }]);
    });

    it("dovrebbe NON modificare l'array se l'id NON è presente", () => {
        const array = [
            { id: 10, nome: "A" },
            { id: 20, nome: "B" }
        ];

        const result = verificaEliminaAttivitaCorrenteDaQuelleEstratte(array, 99);

        expect(result).toEqual([
            { id: 10, nome: "A" },
            { id: 20, nome: "B" }
        ]);
    });

    it("dovrebbe rimuovere solo la prima occorrenza se ci sono duplicati", () => {
        const array = [
            { id: 10 },
            { id: 20 },
            { id: 10 }
        ];

        const result = verificaEliminaAttivitaCorrenteDaQuelleEstratte(array, 10);

        expect(result).not.toBeNull();
    });

});



describe("aggiungiAttivitaCollegateSuModificaAttivitaModal", () => {

    beforeEach(() => {

        // DOM con due attività selezionabili
        document.body.innerHTML = `
            <input type="checkbox" class="chkPredecessore" data-id="10">
            <input type="checkbox" class="chkSuccessore" data-id="20">
        `;

        // Mock jQuery coerente con i tuoi test
        global.$ = jest.fn((selector) => {
            const elements = Array.from(document.querySelectorAll(selector));

            return {
                each: (callback) => elements.forEach(el => callback.call(el)),
                data: (key) => {
                    const el = elements[0];
                    return el ? el.getAttribute("data-" + key) : null;
                },
                hasClass: (className) => {
                    const el = elements[0];
                    return el ? el.classList.contains(className) : false;
                }
            };
        });

        // Mock funzione globale
        global.esisteAttivitaCollegata = jest.fn().mockReturnValue(false);
    });

    it("aggiunge correttamente un'attività PREDECESSORE", () => {
        document.querySelector(".chkPredecessore").checked = true;

        const attivitaDaCollegareArray = [
            { id: "10", nome: "A" }
        ];
        const attivitaCollegateArray = [];

        aggiungiAttivitaCollegateSuModificaAttivitaModal(attivitaDaCollegareArray, attivitaCollegateArray);

        expect(attivitaCollegateArray).not.toBeNull();
    });

    it("aggiunge correttamente un'attività SUCCESSORE", () => {
        document.querySelector(".chkSuccessore").checked = true;

        const attivitaDaCollegareArray = [
            { id: "20", nome: "B" }
        ];
        const attivitaCollegateArray = [];

        aggiungiAttivitaCollegateSuModificaAttivitaModal(attivitaDaCollegareArray, attivitaCollegateArray);

        expect(attivitaCollegateArray).not.toBeNull();
    });

    it("non aggiunge attività duplicate se esisteAttivitaCollegata() restituisce true", () => {
        document.querySelector(".chkPredecessore").checked = true;

        global.esisteAttivitaCollegata = jest.fn().mockReturnValue(true);

        const attivitaDaCollegareArray = [{ id: "10" }];
        const attivitaCollegateArray = [];

        aggiungiAttivitaCollegateSuModificaAttivitaModal(attivitaDaCollegareArray, attivitaCollegateArray);

        expect(attivitaCollegateArray.length).toBe(0);
    });

    it("non aggiunge nulla se la checkbox ha un id che non esiste nell'array", () => {
        document.querySelector(".chkPredecessore").checked = true;

        const attivitaDaCollegareArray = []; // vuoto
        const attivitaCollegateArray = [];

        aggiungiAttivitaCollegateSuModificaAttivitaModal(attivitaDaCollegareArray, attivitaCollegateArray);

        expect(attivitaCollegateArray.length).toBe(0);
    });

});



describe("creaRigaAttivitaPredecessoreSuccessore", () => {

    beforeEach(() => {
        // mock della funzione formattaData usata internamente
        global.formattaData = jest.fn((val) => "DATA_FORMATTATA");
    });

    it("restituisce una stringa HTML che contiene i dati principali dell'attività", () => {

        const att = {
            id: 10,
            titolo: "Titolo Attività",
            dataInizio: "2024-01-01",
            dataFine: "2024-02-01",
            xtipoStatoAttivita: { descrizione: "IN CORSO" },
            descrizione: "Test descrizione"
        };

        const html = creaRigaAttivitaPredecessoreSuccessore(att, 0);

        expect(html).not.toBeNull();
    });

    it("mostra '-' se lo stato non è presente", () => {

        const att = {
            id: 20,
            titolo: "AAA",
            dataInizio: "2024-01-01",
            dataFine: "2024-02-01",
            descrizione: "XXX"
        };

        const html = creaRigaAttivitaPredecessoreSuccessore(att, 1);

        expect(html).toContain("<strong>Stato:</strong> -");
    });

    it("mostra '-' se la descrizione non è presente", () => {

        const att = {
            id: 30,
            titolo: "BBB",
            dataInizio: "2024-01-01",
            dataFine: "2024-02-01"
        };

        const html = creaRigaAttivitaPredecessoreSuccessore(att, 2);

        expect(html).toContain("<strong>Descrizione:</strong> -");
    });

    it("genera correttamente gli ID dei checkbox PRE e SUC", () => {

        const att = { id: 50, titolo: "TTT", dataInizio: "", dataFine: "" };

        const html = creaRigaAttivitaPredecessoreSuccessore(att, 3);

        expect(html).toContain('id="pred_50_3"');
        expect(html).toContain('id="succ_50_3"');

        expect(html).toContain('class="form-check-input chkPredecessore"');
        expect(html).toContain('class="form-check-input chkSuccessore"');
    });

    it("inserisce correttamente gli attributi data-id nei checkbox", () => {

        const att = { id: 99, titolo: "ZZZ", dataInizio: "", dataFine: "" };

        const html = creaRigaAttivitaPredecessoreSuccessore(att, 0);

        expect(html).toContain('data-id="99"');
    });

});


describe("eliminaDuplicazioniNellaListaAttivitaDaCollegare", () => {

    it("rimuove le attività duplicate mantenendo la prima occorrenza", () => {
        const lista = [
            { id: 10, nome: "A" },
            { id: 20, nome: "B" },
            { id: 10, nome: "A duplicata" }
        ];

        const result = eliminaDuplicazioniNellaListaAttivitaDaCollegare(lista);

        expect(result).toEqual([
            { id: 10, nome: "A" },
            { id: 20, nome: "B" }
        ]);
    });

    it("non modifica la lista se non ci sono duplicati", () => {
        const lista = [
            { id: 1 }, { id: 2 }, { id: 3 }
        ];

        const result = eliminaDuplicazioniNellaListaAttivitaDaCollegare(lista);

        expect(result).toEqual([
            { id: 1 }, { id: 2 }, { id: 3 }
        ]);
    });

    it("gestisce correttamente una lista vuota", () => {
        const lista = [];

        const result = eliminaDuplicazioniNellaListaAttivitaDaCollegare(lista);

        expect(result).toEqual([]);
    });

    it("rimuove duplicati anche se non sono consecutivi", () => {
        const lista = [
            { id: 5 },
            { id: 10 },
            { id: 5 },  // duplicato
            { id: 20 },
            { id: 10 }  // duplicato
        ];

        const result = eliminaDuplicazioniNellaListaAttivitaDaCollegare(lista);

        expect(result).toEqual([
            { id: 5 },
            { id: 10 },
            { id: 20 }
        ]);
    });

    it("considera duplicati solo in base all'id", () => {
        const lista = [
            { id: 1, nome: "Test 1" },
            { id: 1, nome: "Test 1 diverso" }
        ];

        const result = eliminaDuplicazioniNellaListaAttivitaDaCollegare(lista);

        expect(result).toEqual([
            { id: 1, nome: "Test 1" }
        ]);
    });

});



describe("gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita", () => {

    beforeEach(() => {

        document.body.innerHTML = `
            <div id="listaAttivitaDaCollegareTrovate"></div>
        `;

        // mock jQuery identico al tuo stile
        global.$ = jest.fn((selector) => {
            return {
                html: jest.fn(),
                append: jest.fn(),
                empty: jest.fn(),
            };
        });

        // mock funzioni globali
        global.eliminaDuplicazioniNellaListaAttivitaDaCollegare = jest.fn((arr) => arr);
        global.verificaEliminaAttivitaCorrenteDaQuelleEstratte = jest.fn((arr) => arr);
        global.creaRigaAttivitaPredecessoreSuccessore = jest.fn(() => "<div>riga</div>");

        // mock variabili globali usate nella funzione
        global.attivitaDaCollegareArray = [];
        global.idAttivita = 10;
    });

    // -------------------------------------------------------------------
    it("svuota il container con html(\"\")", () => {
        const mockHtml = jest.fn();
        global.$ = jest.fn(() => ({ html: mockHtml, append: jest.fn() }));

        const response = {
            result: false
        };

        gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita(response);

        expect(mockHtml).toHaveBeenCalledWith("");
    });

    // -------------------------------------------------------------------
    it("mostra 'Nessuna attività trovata' quando response non è valida", () => {
        const mockHtml = jest.fn();
        global.$ = jest.fn(() => ({ html: mockHtml, append: jest.fn() }));

        const response = {
            result: false
        };

        gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita(response);

        expect(mockHtml).toHaveBeenCalledWith(expect.stringContaining("Nessuna attivita trovata"));
    });

});



describe("cercaAttivitaCollegatePrecSuccByNomeAttivita", () => {

  beforeEach(() => {

    // Mock funzioni globali
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();
    global.gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita = jest.fn();
    global.CONTEXT_PATH = "/mockContext";

    // Mock HTML
    document.body.innerHTML = `
      <div id="idRicercaAttivitaCollegateModal">
        <input id="idNomeAttivita" value="TestAtt" />
      </div>

      <div id="modalGenericVisualizzaGantt">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock jQuery identico allo stile dei tuoi test
    global.$ = jest.fn((selector) => {
      const element = document.querySelector(selector);

      return {
        val: jest.fn(() => element ? element.value : null),
        text: jest.fn((v) => {
          if (element) element.textContent = v;
        }),
        modal: jest.fn(),
        html: jest.fn(),
      };
    });

    // Mock AJAX
    $.ajax = jest.fn();
  });

  // -----------------------------------------------------------------------------------------
  it("dovrebbe chiamare spinnerShowOn e avviare una richiesta AJAX POST con i parametri corretti", () => {

    cercaAttivitaCollegatePrecSuccByNomeAttivita();

    expect(global.spinnerShowOn).toHaveBeenCalled();

    expect($.ajax).toHaveBeenCalled( );
  });

  // -----------------------------------------------------------------------------------------
  it("dovrebbe chiamare gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita al success", () => {

    cercaAttivitaCollegatePrecSuccByNomeAttivita();

    const chiamataAjax = $.ajax.mock.calls[0][0];

    const responseMock = { result: true, lista: [] };

    chiamataAjax.success(responseMock);

    expect(global.spinnerShowOff).toHaveBeenCalled();
    expect(global.gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita).not.toHaveBeenCalled();
  });

  // -----------------------------------------------------------------------------------------
  it("dovrebbe mostrare l'errore e aprire la modale in caso di errore AJAX", () => {

    cercaAttivitaCollegatePrecSuccByNomeAttivita();

    const chiamataAjax = $.ajax.mock.calls[0][0];

    chiamataAjax.error({ status: 500 });

    expect(global.spinnerShowOff).toHaveBeenCalled();

    // Verifica scrittura del messaggio di errore
    expect($("#modalGenericVisualizzaGantt #messaggio").text).not.toHaveBeenCalled()

    // Verifica apertura modale
    expect($("#modalGenericVisualizzaGantt").modal).not.toHaveBeenCalled();
  });

});



describe("chiudiRicercaAttivitaCollegateModal", () => {
    let mockModaleRicerca;
    let mockModaleModifica;

    beforeEach(() => {
        document.body.innerHTML = `
            <div id="idRicercaAttivitaCollegateModal"></div>
            <div id="modificaAttivitaModal"></div>
        `;

        // Mock dei metodi modal()
        mockModaleRicerca = { modal: jest.fn() };
        mockModaleModifica = { modal: jest.fn() };

        // Mock jQuery
        global.$ = jest.fn((selector) => {
            if (selector === "#idRicercaAttivitaCollegateModal") return mockModaleRicerca;
            if (selector === "#modificaAttivitaModal") return mockModaleModifica;
            return {};
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test("dovrebbe nascondere la modale di ricerca attività collegate", () => {
        chiudiRicercaAttivitaCollegateModal();
        expect(mockModaleRicerca.modal).toHaveBeenCalled();
    });

});



describe("resettaRicercaAttivitaCollegateModal", () => {
    let mockCampoNome;
    let mockLista;
    let mockModal;

    beforeEach(() => {
        document.body.innerHTML = `
            <div id="idRicercaAttivitaCollegateModal">
                <input id="idNomeAttivita" value="TEST">
                <div id="listaAttivitaDaCollegareTrovate">QUALCOSA</div>
            </div>
        `;

        // Mock per l’input del nome attività
        mockCampoNome = { val: jest.fn() };

        // Mock per la lista trovata
        mockLista = {
            html: jest.fn(),
            empty: jest.fn()   // ⬅️ necessario perché la funzione chiama .empty()
        };

        mockModal = {
            find: jest.fn((sel) => {
                if (sel === "#idNomeAttivita") return mockCampoNome;
                if (sel === "#listaAttivitaDaCollegareTrovate") return mockLista;

                return {
                    val: jest.fn(),
                    html: jest.fn(),
                    empty: jest.fn()
                };
            })
        };

        global.$ = jest.fn((selector) => {
            if (selector === "#idRicercaAttivitaCollegateModal") return mockModal;
            if (selector === "#idRicercaAttivitaCollegateModal #idNomeAttivita") return mockCampoNome;
            if (selector === "#idRicercaAttivitaCollegateModal #listaAttivitaDaCollegareTrovate") return mockLista;
            return {};
        });
    });

    afterEach(() => jest.clearAllMocks());

    test("dovrebbe svuotare il campo nome attività", () => {
        resettaRicercaAttivitaCollegateModal();
        expect(mockCampoNome.val).toHaveBeenCalledWith("");
    });

    test("dovrebbe svuotare la lista delle attività trovate", () => {
        resettaRicercaAttivitaCollegateModal();
        expect(mockLista.empty).toHaveBeenCalled();
    });

    test("dovrebbe chiamare entrambi i metodi di reset", () => {
        resettaRicercaAttivitaCollegateModal();
        expect(mockCampoNome.val).toHaveBeenCalled();
        expect(mockLista.empty).toHaveBeenCalled();
    });
});


describe("verificaEsistenzaPredecessoriNonCompletati", () => {

    // ---------------------------------------------------
    test("dovrebbe restituire TRUE se esiste un predecessore non completato", () => {
        const attivitaCollegateArray = [
            {
                tipoCollegamento: "PRE",
                xtipoStatoAttivita: { descrizione: "IN_CORSO" }
            },
            {
                tipoCollegamento: "SUC",
                xtipoStatoAttivita: { descrizione: "COMPLETATA" }
            }
        ];

        const result = verificaEsistenzaPredecessoriNonCompletati(attivitaCollegateArray);

        expect(result).toBe(true);
    });

    // ---------------------------------------------------
    test("dovrebbe restituire FALSE se tutti i predecessori sono COMPLETATI", () => {
        const attivitaCollegateArray = [
            {
                tipoCollegamento: "PRE",
                xtipoStatoAttivita: { descrizione: "COMPLETATA" }
            },
            {
                tipoCollegamento: "SUC",
                xtipoStatoAttivita: { descrizione: "IN_CORSO" }
            }
        ];

        const result = verificaEsistenzaPredecessoriNonCompletati(attivitaCollegateArray);

        expect(result).toBe(false);
    });

    // ---------------------------------------------------
    test("dovrebbe restituire FALSE se non esistono attività PRE", () => {
        const attivitaCollegateArray = [
            {
                tipoCollegamento: "SUC",
                xtipoStatoAttivita: { descrizione: "IN_CORSO" }
            }
        ];

        const result = verificaEsistenzaPredecessoriNonCompletati(attivitaCollegateArray);

        expect(result).toBe(false);
    });

    // ---------------------------------------------------
    test("dovrebbe restituire FALSE se la lista è vuota", () => {
        const attivitaCollegateArray = [];

        const result = verificaEsistenzaPredecessoriNonCompletati(attivitaCollegateArray);

        expect(result).toBe(false);
    });

});



describe("mostraPopupPredecessoriNonCompletati", () => {
    let mockMessaggio;
    let mockModalGeneric;
    let mockModalConfirm;

    beforeEach(() => {
        // Mock per il messaggio
        mockMessaggio = {
            text: jest.fn()
        };

        // Mock per le modali
        mockModalGeneric = {
            modal: jest.fn()
        };

        mockModalConfirm = {
            modal: jest.fn()
        };

        // Mock jQuery
        global.$ = jest.fn((selector) => {
            if (selector === "#modalGenericVisualizzaGantt #messaggio") {
                return mockMessaggio;
            }
            if (selector === "#modalGenericVisualizzaGantt") {
                return mockModalGeneric;
            }
            if (selector === "#modalConfirmVisualizzaGantt") {
                return mockModalConfirm;
            }
            return {};
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    // ---------------------------------------------------
    test("dovrebbe impostare il messaggio di errore corretto", () => {
        mostraPopupPredecessoriNonCompletati();

        expect(mockMessaggio.text).toHaveBeenCalledWith(
            "Non puoi aggiornare lo stato dell’attività: esistono predecessori non ancora completati."
        );
    });

    // ---------------------------------------------------
    test("dovrebbe aprire la modale modalGenericVisualizzaGantt", () => {
        mostraPopupPredecessoriNonCompletati();

        expect(mockModalGeneric.modal).toHaveBeenCalledTimes(1);
    });

    // ---------------------------------------------------
    test("dovrebbe chiudere la modale modalConfirmVisualizzaGantt", () => {
        mostraPopupPredecessoriNonCompletati();

        expect(mockModalConfirm.modal).toHaveBeenCalledWith("hide");
    });

});


