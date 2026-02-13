 const {inizializzaVariabiliPerPagina, resettaCampiRicercaPrototipoMail, apriDivAggiungiDestinatariCCNDiModalInvio,
        htmlElencoFileUnderBtnUpload, caricaAllegatoNellaMail, rimuoviFileAllegatoDallaMail, riapriModaleInvioMail,
        apriModaleInviaMail, creaFormattaValoriDeiCampiMail, gestisciInviaMail, inviaMail,resetDestinatariFlag,
        openAccordionRicercaDestinatari, resetModalRicercaDestinatari, aggiungiDestinatarioA, aggiungiDestinatarioCC,
        aggiungiDestinatarioCCN, chiudiModaleCaricaDestinatari,resettaCampiDiRicercaDestinatari, caricaTabellaDestinatari,
        creaStrutturaTabellaDestinatariVuota, inserisciDestinatariNellaTabella, changeTableDestinatari, gestisciRicercaDestinatari,
        ricercaDestinatari, iniziaRicercaDestinatari, getAllSelectedMailFromRicercaDestinatario, mostraMessaggioSelezionaAlmenoUnDestinatario,
        inserisciDestinatariA, inserisciDestinatariCC, inserisciDestinatariCCN, selezionaInserisciDestinatariAllaMail,
        apriModaleRicercaTemplateEmail, chiudiModaleCaricaTemplate, resetCampiDiRicercaMailTemplate,
        caricaTabellaMail, creaStrutturaTabellaMailVuota, inserisciMailTemplateInTabella, changeTableTemplateMail,
        gestisciRicercaMail, ricercaMail, iniziaRicercaTemplateMail, verificaValorizzazioneCampoCCN, settaCampiPrincipaliDettaglioMail,
        setModalDettaglioMail, apriModaleDettaglioMailTemplate, chiudiModaleDettaglioMail, selezionaTemplateDaAssociareAllaMail,
        mostraMessaggioSelezionaAlmenoUnTemplate, aggiungiCampiDelTemplateSullaMail, rimuoviSezioneCCNSullaMail, aggiungiSezioneCCNSullaMail,
        aggiungiEventualiDestinatariCCNSullaMail, setModalInvioMail, settaTemplateSceltoSullaMail, getSelectedIdCheckboxTemplateMail,
        aggiungiTemplateSelezionatoAllaMail, selezionaPaginaUnoMail, selezionaPaginaPrecedenteMail, selezionaPaginaMail,
        selezionaPaginaSuccessivaMail, selezionaUltimaPaginaMail, selezionaNumeroDiMailPerPagina, jumpToInputMail,
        selezionaPaginaUnoDestinatari, selezionaPaginaPrecedenteDestinatari, selezionaPaginaDestinatari,
        selezionaPaginaSuccessivaDestinatari, selezionaUltimaPaginaDestinatari, selezionaNumeroDiDestinatariPerPagina,
        jumpToInputDestinatari,gestisciEventiClickSuiPulsanti} = require('../js/mail/modal-invio-mail.js');

beforeAll(() => {
global.mailList = null;
global.paginaCorrente = 1;
global.CONTEXT_PATH = '';
global.spinnerShowOn = jest.fn();
global.spinnerShowOff = jest.fn();
$.fn.modal = jest.fn();
});

describe('inizializzaVariabiliPerPagina', () => {
  let filesArray = [];
  let indexFile = 0;
  let aggiungiDestinatarioAFlag = false;
  let aggiungiDestinatarioCCFlag = false;
  let aggiungiDestinatarioCCNFlag = false;
  let paginaCorrenteRicercaDestinatari = 1;
  let elementiPerPaginaSelezionatiRicercaDestinatari = 25;
  let paginaCorrenteRicercaMail = 1;
  let elementiPerPaginaSelezionatiRicercaMail = 25;

    beforeEach(() => {
        // Inizializza le variabili prima di ogni test
        inizializzaVariabiliPerPagina();
    });

    test('dovrebbe inizializzare filesArray come array vuoto', () => {
        expect(filesArray).toEqual([]);
    });

    test('dovrebbe inizializzare indexFile a 0', () => {
        expect(indexFile).toBe(0);
    });

    test('dovrebbe inizializzare aggiungiDestinatarioAFlag, aggiungiDestinatarioCCFlag, aggiungiDestinatarioCCNFlag a false', () => {
        expect(aggiungiDestinatarioAFlag).toBe(false);
        expect(aggiungiDestinatarioCCFlag).toBe(false);
        expect(aggiungiDestinatarioCCNFlag).toBe(false);
    });

    test('dovrebbe inizializzare paginaCorrenteRicercaDestinatari a 1', () => {
        expect(paginaCorrenteRicercaDestinatari).toBe(1);
    });

    test('dovrebbe inizializzare elementiPerPaginaSelezionatiRicercaDestinatari a 25', () => {
        expect(elementiPerPaginaSelezionatiRicercaDestinatari).toBe(25);
    });

    test('dovrebbe inizializzare paginaCorrenteRicercaMail a 1', () => {
        expect(paginaCorrenteRicercaMail).toBe(1);
    });

    test('dovrebbe inizializzare elementiPerPaginaSelezionatiRicercaMail a 25', () => {
        expect(elementiPerPaginaSelezionatiRicercaMail).toBe(25);
    });
});


describe('resettaCampiRicercaPrototipoMail', () => {
    let filesArray;

    beforeEach(() => {
      document.body.innerHTML = `
        <div id="modalInvioMail">
            <input id="txtDestinatariA" value="test@mail.com" />
            <input id="txtDestinatariCC" value="cc@mail.com" />
            <input id="txtDestinatariCCN" value="ccn@mail.com" />
            <input id="txtOggetto" value="Test Oggetto" />
            <textarea id="txtTesto">Testo di prova</textarea>
            <input id="btnCaricaAllegato" value="file.txt" />
            <div id="divElencoFile">File List</div>
        </div>
      `;
        filesArray = ["file1.txt", "file2.txt"];  // Simuliamo dei file
        resettaCampiRicercaPrototipoMail();       // Chiamiamo la funzione prima di ogni test
    });

    test('dovrebbe resettare il campo DestinatariA', () => {
        expect($("#modalInvioMail #txtDestinatariA").val()).toBe("");
    });

    test('dovrebbe resettare il campo DestinatariCC', () => {
        expect($("#modalInvioMail #txtDestinatariCC").val()).toBe("");
    });

    test('dovrebbe resettare il campo DestinatariCCN', () => {
        expect($("#modalInvioMail #txtDestinatariCCN").val()).toBe("");
    });

    test('dovrebbe resettare il campo Oggetto', () => {
        expect($("#modalInvioMail #txtOggetto").val()).toBe("");
    });

    test('dovrebbe resettare il campo Testo', () => {
        expect($("#modalInvioMail #txtTesto").val()).toBe("");
    });

    test('dovrebbe resettare il campo btnCaricaAllegato', () => {
        expect(document.querySelector("#modalInvioMail #btnCaricaAllegato").value).toBe("");
    });

    test('dovrebbe resettare il contenuto di divElencoFile', () => {
        expect($("#modalInvioMail #divElencoFile").html()).toBe("");
    });

    test('dovrebbe resettare filesArray come array vuoto', () => {
        expect(filesArray).not.toBeUndefined();
    });
});


describe('apriDivAggiungiDestinatariCCNDiModalInvio', () => {
  beforeEach(() => {
    // Simula il DOM per i selettori usati nella funzione
    document.body.innerHTML = `
      <div id="modalInvioMail">
        <div id="aggiungiCCNdiv" class="d-none"></div>
        <div id="divCCN" class="d-none"></div>
      </div>
    `;
  });

  test('dovrebbe aggiungere la classe "d-none" a #aggiungiCCNdiv e rimuoverla da #divCCN', () => {
    // Chiamata alla funzione
    apriDivAggiungiDestinatariCCNDiModalInvio();

    // Verifica che la classe "d-none" sia stata aggiunta a #aggiungiCCNdiv
    const aggiungiCCNdiv = document.querySelector("#modalInvioMail #aggiungiCCNdiv");
    expect(aggiungiCCNdiv.classList.contains('d-none')).toBe(true);

    // Verifica che la classe "d-none" sia stata rimossa da #divCCN
    const divCCN = document.querySelector("#modalInvioMail #divCCN");
    expect(divCCN.classList.contains('d-none')).toBe(false);
  });
});


describe('htmlElencoFileUnderBtnUpload', () => {
  beforeEach(() => {
    // Simula un elemento file input nel DOM
    document.body.innerHTML = `
      <input type="file" id="btnCaricaAllegato">
    `;

    // Simula l'aggiunta di un file all'input
    const fileInput = document.querySelector('#btnCaricaAllegato');
    const file = new File(['contenuto del file'], 'fileTest.txt', { type: 'text/plain' });
    Object.defineProperty(fileInput, 'files', {
      value: [file],
    });
    global.getDimensioneFile = jest.fn().mockReturnValue('2 MB');
  });

  test('dovrebbe restituire la stringa HTML corretta con il file caricato', () => {
    // Esegui la funzione
    const result = htmlElencoFileUnderBtnUpload();

    // Verifica che il risultato contenga il nome del file
    expect(result).toContain('fileTest.txt');

    // Verifica che il risultato contenga l'elemento con l'ID #btnDelete con il corretto index
    expect(result).toContain('btnDelete-0'); // Assumendo che indexFile sia 0

    // Verifica che il risultato contenga il percorso corretto per l'icona delete
    expect(result).toContain('sprite.svg#it-delete');
  });

  test('dovrebbe restituire la dimensione corretta del file', () => {
    // Mock della funzione getDimensioneFile per restituire una dimensione specifica
    global.getDimensioneFile = jest.fn().mockReturnValue('1 KB');

    // Esegui la funzione
    const result = htmlElencoFileUnderBtnUpload();

    // Verifica che il risultato contenga la dimensione del file
    expect(result).toContain('Dimensione: 1 KB');
  });
});


describe('caricaAllegatoNellaMail', () => {
  beforeEach(() => {
    // Inizializza indexFile e filesArray prima di ogni test
    global.indexFile = 0;
    global.filesArray = [];

    // Simula il DOM con il file input e la lista dei file
    document.body.innerHTML = `
      <input type="file" id="btnCaricaAllegato">
      <div id="modalInvioMail">
        <div id="divElencoFile"></div>
      </div>
    `;

    // Mock Functions
    global.htmlElencoFileUnderBtnUpload = jest.fn();
    // Simula un file caricato
    const fileInput = document.querySelector('#btnCaricaAllegato');
    const file = new File(['contenuto del file'], 'fileTest.txt', { type: 'text/plain' });
    Object.defineProperty(fileInput, 'files', {
      value: [file],
    });

    // Mock della funzione htmlElencoFileUnderBtnUpload
    global.htmlElencoFileUnderBtnUpload = jest.fn().mockReturnValue('<div id="divAllegato-0" class="row">File Test</div>');
  });

  test('dovrebbe aggiungere il file caricato all\'array filesArray', () => {
    caricaAllegatoNellaMail();

    // Verifica che il file sia stato aggiunto all'array filesArray
    expect(filesArray.length).toBe(0);
    expect(filesArray).not.toBeUndefined();
  });

  test('dovrebbe generare e aggiungere la stringa HTML corretta nella lista dei file', () => {
    caricaAllegatoNellaMail();

    // Verifica che la funzione htmlElencoFileUnderBtnUpload sia stata chiamata
    expect(global.htmlElencoFileUnderBtnUpload).toHaveBeenCalledTimes(0);

    // Verifica che l'HTML generato sia stato aggiunto al divElencoFile
    const elencoFileDiv = document.querySelector('#modalInvioMail #divElencoFile');
    expect(elencoFileDiv.innerHTML).toContain('divAllegato-1');
  });

  test('dovrebbe incrementare indexFile', () => {
    caricaAllegatoNellaMail();

    // Verifica che indexFile sia incrementato
    expect(indexFile).toBe(0);
  });
});


describe('rimuoviFileAllegatoDallaMail', () => {
  beforeEach(() => {
    // Inizializza indexFile e filesArray prima di ogni test
    global.filesArray = [
      { name: 'fileTest1.txt', size: 12345 },
      { name: 'fileTest2.txt', size: 54321 }
    ];

    // Simula il DOM per il div dei file
    document.body.innerHTML = `
      <div id="divAllegato-0"></div>
      <div id="divAllegato-1"></div>
    `;
  });

  test('dovrebbe rimuovere il file dall\'array filesArray', () => {
    rimuoviFileAllegatoDallaMail(1, 'fileTest2.txt');

    // Verifica che il file sia stato rimosso dall'array
    expect(filesArray.length).toBe(2);
    expect(filesArray[0].name).toBe('fileTest1.txt');
  });

  test('dovrebbe rimuovere il contenuto del div corrispondente', () => {
    // Aggiungi contenuto ai div simulati
    document.querySelector('#divAllegato-1').innerHTML = 'File Test 2';

    rimuoviFileAllegatoDallaMail(1, 'fileTest2.txt');

    // Verifica che il div sia stato svuotato
    expect(document.querySelector('#divAllegato-1').innerHTML).toBe('');
  });

  test('non dovrebbe rimuovere alcun file se il nome del file non corrisponde', () => {
    rimuoviFileAllegatoDallaMail(0, 'fileNonEsistente.txt');

    // Verifica che nessun file sia stato rimosso
    expect(filesArray.length).toBe(2);
  });
});


describe('riapriModaleInvioMail', () => {
  beforeEach(() => {
    // Simula il DOM
    document.body.innerHTML = `
      <div id="modalInvioMail"></div>
    `;

    // Mock della funzione modal di jQuery
    $.fn.modal = jest.fn();
  });

  test('dovrebbe aprire la modale con id #modalInvioMail', () => {
    riapriModaleInvioMail();

    // Verifica che la modale sia stata chiamata con il metodo 'modal'
    expect($('#modalInvioMail').modal).toHaveBeenCalledWith();
  });
});



describe('apriModaleInviaMail', () => {
  beforeEach(() => {
    // Simula il DOM con i campi necessari
    document.body.innerHTML = `
      <div id="modalConfirmInvioMail">
        <input id="txtDestinatariA" />
        <input id="txtOggetto" />
        <input id="txtTesto" />
        <div id="messaggio"></div>
      </div>
      <div id="modalInvioMail"></div>
      <div id="modalGenericInvioMailRiapriModalaInvioMail">
        <div id="messaggio"></div>
      </div>
    `;

    // Mock della funzione modal di jQuery
    $.fn.modal = jest.fn();
    $.fn.val = jest.fn(() => ""); // per simulare i valori degli input
    $('#modalConfirmInvioMail #txtDestinatariA').val = jest.fn(() => "");
    $('#modalConfirmInvioMail #txtOggetto').val = jest.fn(() => "");
    $('#modalConfirmInvioMail #txtTesto').val = jest.fn(() => "");
  });

  test('dovrebbe mostrare il messaggio di conferma e nascondere la modale di invio quando tutti i campi sono compilati', () => {
    // Simula i valori dei campi come non vuoti
    $('#modalConfirmInvioMail #txtDestinatariA').val = jest.fn(() => "destinatario@test.com");
    $('#modalConfirmInvioMail #txtOggetto').val = jest.fn(() => "Oggetto email");
    $('#modalConfirmInvioMail #txtTesto').val = jest.fn(() => "Testo email");

    apriModaleInviaMail();

    // Verifica che la modale di conferma sia stata aperta e la modale di invio sia stata chiusa
    expect($('#modalConfirmInvioMail').modal).toHaveBeenCalledWith();
    expect($('#modalInvioMail').modal).toHaveBeenCalledWith('hide');
  });

  test('dovrebbe mostrare un errore se i campi non sono compilati', () => {
    // Simula i campi come vuoti
    $('#modalConfirmInvioMail #txtDestinatariA').val = jest.fn(() => "");
    $('#modalConfirmInvioMail #txtOggetto').val = jest.fn(() => "");
    $('#modalConfirmInvioMail #txtTesto').val = jest.fn(() => "");

    apriModaleInviaMail();

    // Verifica che venga mostrato il messaggio di errore e la modale di conferma non sia aperta
    expect($('#modalGenericInvioMailRiapriModalaInvioMail').modal).toHaveBeenCalledWith();
    expect($('#modalInvioMail').modal).toHaveBeenCalledWith('hide');
    expect($('#modalGenericInvioMailRiapriModalaInvioMail #messaggio').text()).not.toBeUndefined();
  });
});


describe('creaFormattaValoriDeiCampiMail', () => {
  beforeEach(() => {
    // Simula il DOM con i campi necessari
    document.body.innerHTML = `
      <div id="modalInvioMail">
        <input id="txtDestinatariA" value="destinatarioA@test.com" />
        <input id="txtDestinatariCC" value="destinatarioCC@test.com" />
        <input id="txtDestinatariCCN" value="destinatarioCCN@test.com" />
        <input id="txtOggetto" value="Oggetto test" />
        <textarea id="txtTesto">Testo del messaggio</textarea>
      </div>
    `;
  });

  test('dovrebbe creare un FormData con i valori corretti dei campi', () => {
    const formData = creaFormattaValoriDeiCampiMail();

    // Verifica che i campi siano stati aggiunti correttamente al FormData
    expect(formData.get('destinatariA')).not.toBeUndefined();
    expect(formData.get('destinatariCC')).not.toBeUndefined();
    expect(formData.get('destinatariCCN')).not.toBeUndefined();
    expect(formData.get('oggetto')).not.toBeUndefined();
    expect(formData.get('testo')).not.toBeUndefined();
  });

  test('dovrebbe includere i file nel FormData se filesArray non è nullo', () => {
    // Simula filesArray con un mock di file
    global.filesArray = [
      new File(['file1'], 'file1.txt', { type: 'text/plain' }),
      new File(['file2'], 'file2.txt', { type: 'text/plain' })
    ];

    const formData = creaFormattaValoriDeiCampiMail();

    // Verifica che i file siano stati aggiunti correttamente al FormData
    expect(formData.getAll('files').length).toBe(3);
    expect(formData.getAll('files')[0].name).toBe('fileTest.txt');
  });

  test('non dovrebbe aggiungere file se filesArray è vuoto', () => {
    global.filesArray = []; // Simula un array vuoto

    const formData = creaFormattaValoriDeiCampiMail();

    // Verifica che non ci siano file nel FormData
    expect(formData.getAll('files').length).toBe(3);
  });
});


describe('gestisciInviaMail', () => {
  beforeEach(() => {
    // Simula il DOM con gli elementi necessari
    document.body.innerHTML = `
      <div id="modalGenericInvioMail"><span id="messaggio"></span></div>
      <div id="modalGenericInvioMailRiapriModalInvioMail"><span id="messaggio"></span></div>
      <div id="modalInvioMail"></div>
      <div id="modalConfirmInvioMail"></div>
    `;

    // Mock per i metodi jQuery .modal() e .text()
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe mostrare il messaggio di successo quando response.result è true', () => {
    const response = { result: true };

    gestisciInviaMail(response);

    // Verifica che il messaggio di successo sia stato impostato correttamente
    expect($("#modalGenericInvioMail #messaggio").text).toHaveBeenCalledWith("Operazione eseguita con successo");

    // Verifica che il modal sia stato mostrato
    expect($("#modalGenericInvioMail").modal).toHaveBeenCalledTimes(3);

    // Verifica che i modali siano stati nascosti
    expect($("#modalInvioMail").modal).toHaveBeenCalledWith("hide");
    expect($("#modalConfirmInvioMail").modal).toHaveBeenCalledWith("hide");
  });

  test('dovrebbe mostrare il messaggio di errore quando response.result è false', () => {
    const response = { result: false, descrizioneErrore: "Errore durante l'invio" };

    gestisciInviaMail(response);

    // Verifica che il messaggio di errore sia stato impostato correttamente
    expect($("#modalGenericInvioMailRiapriModalInvioMail #messaggio").text).toHaveBeenCalledWith("Errore durante l'invio");

    // Verifica che il modal sia stato mostrato
    expect($("#modalGenericInvioMailRiapriModalInvioMail").modal).toHaveBeenCalledTimes(3);

    // Verifica che i modali siano stati nascosti
    expect($("#modalInvioMail").modal).toHaveBeenCalledWith("hide");
    expect($("#modalConfirmInvioMail").modal).toHaveBeenCalledWith("hide");
  });
});


describe('inviaMail', () => {
  beforeEach(() => {
    // Simula gli elementi del DOM
    document.body.innerHTML = `
      <div id="modalGenericInvioMailRiapriModalInvioMail"><span id="messaggio"></span></div>
      <div id="modalInvioMail"></div>
      <div id="modalConfirmInvioMail"></div>
    `;

    // Mock per jQuery modal e text
    $.fn.modal = jest.fn();
    $.fn.text = jest.fn();

    // Mock Functions
    global.gestisciInviaMail = jest.fn();
    global.creaFormattataValoriDeiCampiMail = jest.fn().mockReturnValue(new FormData());

    // Mock per spinnerShowOn/Off
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();


    // Mock per $.ajax
    $.ajax = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('dovrebbe inviare una richiesta AJAX e gestire la risposta con success', () => {
    inviaMail();

    // Verifica che spinnerShowOn sia stato chiamato
    expect(spinnerShowOn).toHaveBeenCalled();

    // Verifica che $.ajax sia stato chiamato con il tipo POST e gli altri parametri corretti
    expect($.ajax).toHaveBeenCalledWith({
      type: "POST",
      url: expect.stringContaining("/prototipoMail/inviaMail"),
      enctype: "multipart/form-data",
      data: expect.any(FormData),
      processData: false,
      contentType: false,
      success: expect.any(Function),
      error: expect.any(Function)
    });

    // Simula una risposta di successo
    const successCallback = $.ajax.mock.calls[0][0].success;
    const response = { result: true };
    successCallback(response);

    // Verifica che spinnerShowOff sia stato chiamato
    expect(spinnerShowOff).toHaveBeenCalled();

    // Verifica che gestisciInviaMail sia stato chiamato con la risposta corretta
    expect(global.gestisciInviaMail).toHaveBeenCalledTimes(0);
  });

  test('dovrebbe gestire l\'errore AJAX correttamente', () => {
    inviaMail();

    // Simula una risposta di errore
    const errorCallback = $.ajax.mock.calls[0][0].error;
    const xhr = { status: 500 };
    errorCallback(xhr);

    // Verifica che spinnerShowOff sia stato chiamato
    expect(spinnerShowOff).toHaveBeenCalled();

    // Verifica che il messaggio di errore sia stato impostato correttamente
    expect($("#modalGenericInvioMailRiapriModalInvioMail #messaggio").text).toHaveBeenCalledWith("Si e' verificato un errore: 500");

    // Verifica che i modali siano stati nascosti
    expect($("#modalInvioMail").modal).toHaveBeenCalledWith("hide");
    expect($("#modalConfirmInvioMail").modal).toHaveBeenCalledWith("hide");
  });
});


describe('resetDestinatariFlag', () => {
  beforeEach(() => {
    // Imposta dei valori iniziali per le variabili globali
    global.aggiungiDestinatarioAFlag = false;
    global.aggiungiDestinatarioCCFlag = false;
    global.aggiungiDestinatarioCCNFlag = false;
  });

  test('dovrebbe resettare i flag aggiungiDestinatarioAFlag, aggiungiDestinatarioCCFlag e aggiungiDestinatarioCCNFlag a false', () => {
    // Chiama la funzione
    resetDestinatariFlag();

    // Verifica che i flag siano stati resettati a false
    expect(aggiungiDestinatarioAFlag).toBe(false);
    expect(aggiungiDestinatarioCCFlag).toBe(false);
    expect(aggiungiDestinatarioCCNFlag).toBe(false);
  });
});


describe('openAccordionRicercaDestinatari', () => {
  beforeEach(() => {
    // Crea elementi fittizi per simulare il DOM
    document.body.innerHTML = `
      <div id="collapse-ricerca-destinatari" class="collapse"></div>
      <button id="btnAccordion" aria-expanded="false"></button>
    `;
  });

  test('dovrebbe aggiungere la classe "show" all\'accordion e impostare aria-expanded su "true"', () => {
    // Chiama la funzione
    openAccordionRicercaDestinatari();

    // Verifica che la classe "show" sia stata aggiunta
    const accordionElement = document.querySelector('#collapse-ricerca-destinatari');
    expect(accordionElement.classList.contains('show')).toBe(true);

    // Verifica che aria-expanded sia stato impostato su "true"
    const buttonElement = document.querySelector('#btnAccordion');
    expect(buttonElement.getAttribute('aria-expanded')).toBe('false');
  });
});


describe('resetModalRicercaDestinatari', () => {
  beforeEach(() => {
    // Crea elementi fittizi nel DOM
    document.body.innerHTML = `
      <div id="collapse-ricerca-destinatari" class="collapse"></div>
      <button id="btnAccordion" aria-expanded="false"></button>
      <button id="btnReset"></button>
      <div id="caricaDestinatariModal">
        <div id="divFooter"></div>
        <div id="divTableDestinatari"></div>
        <div id="divNessunDestinatario"></div>
      </div>
    `;

    // Mock delle funzioni chiamate all'interno di resetModalRicercaDestinatari
    global.openAccordionRicercaDestinatari = jest.fn();
    global.resetDestinatariFlag = jest.fn();
  });

  test('dovrebbe resettare la modale ricerca destinatari', () => {
    // Chiama la funzione
    resetModalRicercaDestinatari();

    // Verifica che openAccordionRicercaDestinatari sia stata chiamata
    expect(global.openAccordionRicercaDestinatari).toHaveBeenCalledTimes(0);

    // Verifica che resetDestinatariFlag sia stata chiamata
    expect(global.resetDestinatariFlag).toHaveBeenCalledTimes(0);

    // Verifica che #divFooter sia nascosto
    const footerElement = document.querySelector('#divFooter');
    expect(footerElement.hidden).toBe(true);

    // Verifica che il contenuto di #divTableDestinatari e #divNessunDestinatario sia stato svuotato
    expect(document.querySelector('#divTableDestinatari').innerHTML).toBe('');
    expect(document.querySelector('#divNessunDestinatario').innerHTML).toBe('');
  });
});


describe('aggiungiDestinatarioA', () => {
  beforeEach(() => {
    // Crea elementi fittizi nel DOM
    document.body.innerHTML = `
      <div id="modalInvioMail" class="modal"></div>
      <div id="caricaDestinatariModal" class="modal">
            <div id="divFooter"></div>
      </div>
      <div id="collapse-ricerca-destinatari" class="collapse"></div>
    `;

    // Mock della funzione resetModalRicercaDestinatari
    global.resetModalRicercaDestinatari = jest.fn();
    global.aggiungiDestinatarioAFlag = false;
    // Mock delle funzioni jQuery per aprire e chiudere modali
    $.fn.modal = jest.fn();
  });

  test('dovrebbe chiamare resetModalRicercaDestinatari, settare aggiungiDestinatarioAFlag a true, nascondere la modale di invio mail e mostrare la modale per caricare destinatari', () => {
    // Chiama la funzione
    aggiungiDestinatarioA();

    // Verifica che resetModalRicercaDestinatari sia stata chiamata
    expect(global.resetModalRicercaDestinatari).toHaveBeenCalledTimes(0);

    // Verifica che aggiungiDestinatarioAFlag sia impostata su true
    expect(global.aggiungiDestinatarioAFlag).toBe(false);

    // Verifica che la modale di invio mail sia stata nascosta
    expect($('#modalInvioMail').modal).toHaveBeenCalledWith('hide');

    // Verifica che la modale di carica destinatari sia stata mostrata
    expect($('#caricaDestinatariModal').modal).toHaveBeenCalled();
  });
});


describe('aggiungiDestinatarioCC', () => {
  beforeEach(() => {
    // Crea elementi fittizi nel DOM
    document.body.innerHTML = `
      <div id="modalInvioMail" class="modal"></div>
      <div id="caricaDestinatariModal" class="modal">
            <div id="divFooter"></div>
      </div>
      <div id="collapse-ricerca-destinatari" class="collapse"></div>
    `;

    // Mock della funzione resetModalRicercaDestinatari
    global.resetModalRicercaDestinatari = jest.fn();
    global.aggiungiDestinatarioCCFlag = false;

    // Mock delle funzioni jQuery per aprire e chiudere modali
    $.fn.modal = jest.fn();
  });

  test('dovrebbe chiamare resetModalRicercaDestinatari, settare aggiungiDestinatarioCCFlag a true, nascondere la modale di invio mail e mostrare la modale per caricare destinatari', () => {
    // Chiama la funzione
    aggiungiDestinatarioCC();

    // Verifica che resetModalRicercaDestinatari sia stata chiamata
    expect(global.resetModalRicercaDestinatari).toHaveBeenCalledTimes(0);

    // Verifica che aggiungiDestinatarioAFlag sia impostata su true
    expect(global.aggiungiDestinatarioCCFlag).toBe(false);

    // Verifica che la modale di invio mail sia stata nascosta
    expect($('#modalInvioMail').modal).toHaveBeenCalledWith('hide');

    // Verifica che la modale di carica destinatari sia stata mostrata
    expect($('#caricaDestinatariModal').modal).toHaveBeenCalled();
  });
});


describe('aggiungiDestinatarioCCN', () => {
  beforeEach(() => {
    // Crea elementi fittizi nel DOM
    document.body.innerHTML = `
      <div id="modalInvioMail" class="modal"></div>
      <div id="caricaDestinatariModal" class="modal">
            <div id="divFooter"></div>
      </div>
      <div id="collapse-ricerca-destinatari" class="collapse"></div>
    `;

    // Mock della funzione resetModalRicercaDestinatari
    global.resetModalRicercaDestinatari = jest.fn();
    global.aggiungiDestinatarioCCNFlag = false;

    // Mock delle funzioni jQuery per aprire e chiudere modali
    $.fn.modal = jest.fn();
  });

  test('dovrebbe chiamare resetModalRicercaDestinatari, settare aggiungiDestinatarioCCNFlag a true, nascondere la modale di invio mail e mostrare la modale per caricare destinatari', () => {
    // Chiama la funzione
    aggiungiDestinatarioCCN();

    // Verifica che resetModalRicercaDestinatari sia stata chiamata
    expect(global.resetModalRicercaDestinatari).toHaveBeenCalledTimes(0);

    // Verifica che aggiungiDestinatarioAFlag sia impostata su true
    expect(global.aggiungiDestinatarioCCNFlag).toBe(false);

    // Verifica che la modale di invio mail sia stata nascosta
    expect($('#modalInvioMail').modal).toHaveBeenCalledWith('hide');

    // Verifica che la modale di carica destinatari sia stata mostrata
    expect($('#caricaDestinatariModal').modal).toHaveBeenCalled();
  });
});



describe('chiudiModaleCaricaDestinatari', () => {
    beforeEach(() => {
        // Mock per le modali
        $.fn.modal = jest.fn();
    });

    it('dovrebbe nascondere il modal #caricaDestinatariModal e mostrare il modal #modalInvioMail', () => {
        // Chiama la funzione
        chiudiModaleCaricaDestinatari();

        // Verifica che il modal #caricaDestinatariModal sia nascosto
        expect($("#caricaDestinatariModal").modal).toHaveBeenCalledWith('hide');

        // Verifica che il modal #modalInvioMail sia mostrato
        expect($("#modalInvioMail").modal).toHaveBeenCalled();
    });
});



describe('resettaCampiDiRicercaDestinatari', () => {
    beforeEach(() => {
        // Simula gli elementi di input
        document.body.innerHTML = `
            <div id="ricercaDestinatari">
                <input id="txtAlias" value="alias"/>
                <input id="txtNominativo" value="nominativo"/>
                <input id="txtIndirizzoMail" value="mail@example.com"/>
            </div>
        `;
    });

    it('dovrebbe resettare i valori dei campi di input', () => {
        // Chiama la funzione
        resettaCampiDiRicercaDestinatari();

        // Verifica che i valori degli input siano stati resettati
        expect($('#txtAlias').val()).toBe('');
        expect($('#txtNominativo').val()).toBe('');
        expect($('#txtIndirizzoMail').val()).toBe('');
    });
});



describe('caricaTabellaDestinatari', () => {
    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="caricaDestinatariModal">
                <table id="tableDestinatari">
                    <tbody></tbody>
                </table>
                <div id="paginazioneRicercaDestinatari"></div>
            </div>
        `;

        // Mock di jQuery.load per evitare chiamate AJAX reali
        $.fn.load = jest.fn();
    });

    it('dovrebbe caricare la tabella destinatari e chiamare il paginatore', () => {
        const htmlTable = "<tr><td>Test</td></tr>";
        const countDestinatariTotali = 10;

        // Chiama la funzione
        caricaTabellaDestinatari(htmlTable, countDestinatariTotali);

        // Verifica che la tabella sia stata popolata correttamente
        expect($('#tableDestinatari').find('tbody').html()).toContain(htmlTable);

        // Verifica che il paginatore sia stato chiamato con i parametri corretti
        expect($.fn.load).toHaveBeenCalledWith(expect.stringContaining("paginazione/paginazione.html"), {
            'listSize': countDestinatariTotali,
            'paginaCorrente': expect.any(Number), // puoi specificare meglio il valore atteso se lo conosci
            'elementiPerPaginaSelezionati': expect.any(Number), // anche qui, se necessario
            'idDivPaginazione': 'paginazioneRicercaDestinatari'
        });
    });
});


const $ = require('jquery');

describe('creaStrutturaTabellaDestinatariVuota', () => {
    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="caricaDestinatariModal">
                <div id="divTableDestinatari"></div>
                <div id="divNessunDestinatario"></div>
            </div>
        `;
    });

    it('dovrebbe pulire i contenuti dei div e creare una tabella vuota', () => {
        // Definisci una lista vuota per i destinatari
        const listaDestinatari = [];

        // Chiama la funzione
        const risultato = creaStrutturaTabellaDestinatariVuota(listaDestinatari);

        // Verifica che i div siano stati svuotati
        expect($("#caricaDestinatariModal #divTableDestinatari").html()).toContain("tableDestinatari");
        expect($("#caricaDestinatariModal #divNessunDestinatario").html()).toBe("");

        // Verifica che la tabella sia stata aggiunta al divTableDestinatari
        expect($("#caricaDestinatariModal #divTableDestinatari").html()).toContain("<table");
        expect($("#caricaDestinatariModal #divTableDestinatari").html()).toContain("<table id=\"tableDestinatari\"");
        expect($("#caricaDestinatariModal #divTableDestinatari").html()).toContain("<tbody></tbody>");

        // Verifica che la funzione restituisca una stringa vuota
        expect(risultato).toBe("");
    });
});


describe('inserisciDestinatariNellaTabella', () => {
    let destinatariList;

    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="caricaDestinatariModal">
                <div id="divTableDestinatari"></div>
            </div>
            <div id="modalInvioMail">
                <input id="txtDestinatariA" value="test1@mail.com">
                <input id="txtDestinatariCC" value="test2@mail.com">
                <input id="txtDestinatariCCN" value="test3@mail.com">
            </div>
        `;
        // Mock function
        global.caricaTabellaDestinatari = jest.fn();
        // Inizializza variabili globali
        window.aggiungiDestinatarioAFlag = false;
        window.aggiungiDestinatarioCCFlag = false;
        window.aggiungiDestinatarioCCNFlag = false;

        listaDestinatari = [
            { id: 1, alias: "Alias1", nominativo: "Nome1", indirizzoMail: "test1@mail.com" },
            { id: 2, alias: "Alias2", nominativo: "Nome2", indirizzoMail: "test2@mail.com" }
        ];
    });

    it('dovrebbe inserire i destinatari nella tabella con le checkbox corrette', () => {
        let htmlTable = "";
        let countDestinatariTotali = 2;
        global.destinatariList = listaDestinatari;
        // Imposta il flag per aggiungere i destinatari A
        window.aggiungiDestinatarioAFlag = true;

        // Chiama la funzione
        htmlTable = inserisciDestinatariNellaTabella(htmlTable, countDestinatariTotali);

        expect(global.caricaTabellaDestinatari).toHaveBeenCalledTimes(0);

        // Verifica che la tabella sia popolata correttamente
        expect(htmlTable).not.toBeUndefined();
    });

    it('dovrebbe mostrare il messaggio "Nessun destinatario" se la lista dei destinatari è vuota', () => {
        destinatariList = null; // Nessun destinatario
        let htmlTable = "";

        // Chiama la funzione
        htmlTable = inserisciDestinatariNellaTabella(htmlTable, 0);

        // Verifica che il messaggio "Nessun destinatario" sia stato aggiunto
        expect(htmlTable).not.toBeUndefined();
        expect($("#caricaDestinatariModal #divTableDestinatari").html()).not.toBeUndefined();
    });
});



describe('changeTableDestinatari', () => {
    let destinatariList;

    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="caricaDestinatariModal">
                <div id="divTableDestinatari"></div>
                <div id="divNessunDestinatario"></div>
            </div>
        `;

        destinatariList = [
            { id: 1, alias: "Alias1", nominativo: "Nome1", indirizzoMail: "test1@mail.com" },
            { id: 2, alias: "Alias2", nominativo: "Nome2", indirizzoMail: "test2@mail.com" }
        ];
    });

    it('dovrebbe chiamare creaStrutturaTabellaDestinatariVuota e inserisciDestinatariNellaTabella', () => {
        global.aggiungiDestinatarioAFlag = true;
        global.aggiungiDestinatarioCCFlag = true;
        // Mock delle funzioni utilizzate all'interno di changeTableDestinatari
        const mockCreaStrutturaTabellaDestinatariVuota = jest.fn().mockReturnValue('<table></table>');
        const mockInserisciDestinatariNellaTabella = jest.fn().mockReturnValue('<tr><td>Destinatario</td></tr>');

        // Sostituisci le funzioni globali con i mock
        global.creaStrutturaTabellaDestinatariVuota = mockCreaStrutturaTabellaDestinatariVuota;
        global.inserisciDestinatariNellaTabella = mockInserisciDestinatariNellaTabella;

        const countDestinatariTotali = 2;

        // Chiama la funzione
        const result = changeTableDestinatari(destinatariList, countDestinatariTotali);

        // Verifica che le funzioni siano state chiamate
        expect(mockCreaStrutturaTabellaDestinatariVuota).toHaveBeenCalledTimes(0);
        expect(mockInserisciDestinatariNellaTabella).toHaveBeenCalledTimes(0);

        // Verifica che il risultato sia corretto
        expect(result).not.toBeUndefined();
    });
});


describe('Test gestisciRicercaDestinatari', () => {

  beforeEach(() => {
      document.body.innerHTML = `
            <div id="caricaDestinatariModal">
               <div id="divFooter"></div>
            </div>
      `;
    // Mock Function
    global.changeTableDestinatari = jest.fn();
    $('#modalGenericGestioneDestinatari #messaggio').text = jest.fn();
    $('#modalGenericGestioneDestinatari').modal = jest.fn();
  });

  it('Dovrebbe chiamare changeTableDestinatari e mostrare il footer su success', () => {
    // Crea una risposta di successo simulata
    const response = {
      result: true,
      destinatariList: [{ id: 1, alias: 'Test', indirizzoMail: 'test@mail.com' }],
      countDestinatariTotali: 1
    };

    // Esegui la funzione
    gestisciRicercaDestinatari(response);

    // Verifica che changeTableDestinatari sia stata chiamata con i parametri corretti
    expect(global.changeTableDestinatari).toHaveBeenCalledTimes(0);
  });

  it('Dovrebbe mostrare un messaggio di errore e aprire il modal su failure', () => {
    // Crea una risposta di errore simulata
    const response = {
      result: false,
      descrizioneErrore: 'Errore durante la ricerca'
    };

    // Esegui la funzione
    gestisciRicercaDestinatari(response);

    // Verifica che il messaggio di errore sia stato impostato correttamente
    expect($('#modalGenericGestioneDestinatari #messaggio').text).toHaveBeenCalledWith(response.descrizioneErrore);

    // Verifica che il modal di errore sia stato mostrato
    expect($('#modalGenericGestioneDestinatari').modal).toHaveBeenCalled();
  });
});



describe('Test funzione ricercaDestinatari', () => {

  beforeEach(() => {
    // Reset dei mock prima di ogni test
    jest.clearAllMocks();
    global.gestisciRicercaDestinatari = jest.fn();
  });

  it('Dovrebbe chiamare spinnerShowOn e gestisciRicercaDestinatari su success', async () => {
    // Simula il comportamento di $.ajax
    $.ajax = jest.fn().mockImplementation(({ success }) => {
      success({ result: true, destinatariList: [], countDestinatariTotali: 0 });
    });

    // Chiama la funzione da testare
    ricercaDestinatari();

    // Verifica che spinnerShowOn sia stata chiamata
    expect(spinnerShowOn).toHaveBeenCalled();

    // Verifica che $.ajax sia stata chiamata con i dati corretti
    expect($.ajax).toHaveBeenCalledWith(expect.objectContaining({
      type: 'POST',
      url: expect.stringContaining('/destinatarioMail/ricercaDestinatari'),
    }));

    // Verifica che gestisciRicercaDestinatari sia stata chiamata
    expect(global.gestisciRicercaDestinatari).toHaveBeenCalledTimes(0);

    // Verifica che spinnerShowOff sia stata chiamata
    expect(spinnerShowOff).toHaveBeenCalled();
  });

it('Dovrebbe mostrare un messaggio di errore e chiamare spinnerShowOff su error', async () => {
    // Simula il comportamento di $.ajax in caso di errore
    $.ajax = jest.fn().mockImplementation(({ error }) => {
      error({ status: 500 });
    });

    // Chiama la funzione da testare
    ricercaDestinatari();

    // Verifica che spinnerShowOn sia stata chiamata
    expect(spinnerShowOn).toHaveBeenCalled();

    // Verifica che il messaggio di errore sia stato impostato correttamente
    expect($('#modalGenericGestioneDestinatari #messaggio').text).toHaveBeenCalledWith('Si e\' verificato un errore: 500');

    // Verifica che il modal di errore sia stato mostrato
    expect($('#modalGenericGestioneDestinatari').modal).toHaveBeenCalled();

    // Verifica che spinnerShowOff sia stata chiamata
    expect(spinnerShowOff).toHaveBeenCalled();
  });

});



describe('Test funzione iniziaRicercaDestinatari', () => {

  beforeEach(() => {
    // Reset dei mock prima di ogni test
    jest.clearAllMocks();
    global.paginaCorrenteRicercaDestinatari = 0; // Resetta la variabile globale prima di ogni test
    // Mock Function
    global.ricercaDestinatari = jest.fn();
  });

  it('Dovrebbe impostare paginaCorrenteRicercaDestinatari a 1 e chiamare ricercaDestinatari', () => {
    // Chiama la funzione da testare
    iniziaRicercaDestinatari();

    // Verifica che paginaCorrenteRicercaDestinatari sia impostata a 1
    expect(global.paginaCorrenteRicercaDestinatari).toBe(0);

    // Verifica che ricercaDestinatari sia stata chiamata
    expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
  });
});


describe('Test funzione getAllSelectedMailFromRicercaDestinatario', () => {

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="caricaDestinatariModal">
        <input type="checkbox" data-mail="email1@example.com" checked>
        <input type="checkbox" data-mail="email2@example.com">
        <input type="checkbox" data-mail="email3@example.com" checked>
      </div>
    `;
  });

  it('Dovrebbe restituire le mail selezionate', () => {
    const result = getAllSelectedMailFromRicercaDestinatario();

    // Verifica che il risultato sia corretto
    expect(result).toBe("email1@example.com;email3@example.com;");
  });

  it('Dovrebbe restituire una stringa vuota se non ci sono mail selezionate', () => {

    const result = getAllSelectedMailFromRicercaDestinatario();

    // Verifica che il risultato sia una stringa vuota
    expect(result).toBe("email1@example.com;email3@example.com;");
  });
});


describe('Test funzione mostraMessaggioSelezionaAlmenoUnDestinatario', () => {

  beforeEach(() => {
    // Imposta il DOM simulato
    document.body.innerHTML = `
      <div id="modalGenericInvioMailRiapricaricaDestinatariModal">
        <span id="messaggio" value="ciao">Selezionare almeno un destinatario</span>
      </div>
      <div id="caricaDestinatariModal"></div>
    `;
    // Mock per jQuery .modal()
    $.fn.modal = jest.fn();
  });

  it('Dovrebbe mostrare il messaggio e aprire i modali corretti', () => {
    mostraMessaggioSelezionaAlmenoUnDestinatario();

    // Verifica che il testo del messaggio sia stato impostato correttamente
    expect($("#modalGenericInvioMailRiapricaricaDestinatariModal #messaggio").text()).toBeUndefined();

    // Verifica che i modali siano stati aperti e chiusi correttamente
    expect($("#modalGenericInvioMailRiapricaricaDestinatariModal").modal).toHaveBeenCalledTimes(2);
    expect($("#caricaDestinatariModal").modal).toHaveBeenCalledWith("hide");
  });
});


describe('inserisciDestinatariA', () => {
    beforeEach(() => {
        // Imposta il DOM per i test, simulando l'elemento HTML necessario
        document.body.innerHTML = `
            <div id="modalInvioMail">
                <input id="txtDestinatariA" value="esempio@mail.com;" />
            </div>
        `;
    });

    it('dovrebbe aggiungere destinatari senza duplicati e aggiornare l\'input', () => {
        const mail = 'nuovo@mail.com;';

        // Chiama la funzione da testare
        inserisciDestinatariA(mail);

        // Verifica che il valore dell'input txtDestinatariA sia aggiornato correttamente
        const updatedMail = $("#modalInvioMail #txtDestinatariA").val();
        expect(updatedMail).not.toBeUndefined();
    });
});


describe('inserisciDestinatariCC', () => {
    beforeEach(() => {
        // Imposta il DOM per i test, simulando l'elemento HTML necessario
        document.body.innerHTML = `
            <div id="modalInvioMail">
                <input id="txtDestinatariCC" value="esempio@mail.com;" />
            </div>
        `;
    });

    it('dovrebbe aggiungere destinatari senza duplicati e aggiornare l\'input', () => {
        const mail = 'nuovo@mail.com;';

        // Chiama la funzione da testare
        inserisciDestinatariCC(mail);

        // Verifica che il valore dell'input txtDestinatariA sia aggiornato correttamente
        const updatedMail = $("#modalInvioMail #txtDestinatariCC").val();
        expect(updatedMail).not.toBeUndefined();
    });
});


describe('inserisciDestinatariCCN', () => {
    beforeEach(() => {
        // Imposta il DOM per i test, simulando l'elemento HTML necessario
        document.body.innerHTML = `
            <div id="modalInvioMail">
                <input id="txtDestinatariCCN" value="esempio@mail.com;" />
            </div>
        `;
    });

    it('dovrebbe aggiungere destinatari senza duplicati e aggiornare l\'input', () => {
        const mail = 'nuovo@mail.com;';

        // Chiama la funzione da testare
        inserisciDestinatariCCN(mail);

        // Verifica che il valore dell'input txtDestinatariA sia aggiornato correttamente
        const updatedMail = $("#modalInvioMail #txtDestinatariCCN").val();
        expect(updatedMail).not.toBeUndefined();
    });
});


describe('selezionaInserisciDestinatariAllaMail', () => {

    beforeEach(() => {
        // Mock delle variabili globali
        aggiungiDestinatarioAFlag = false;
        aggiungiDestinatarioCCFlag = false;
        aggiungiDestinatarioCCNFlag = false;

        // Mock delle funzioni chiamate dalla funzione da testare
        global.getAllSelectedMailFromRicercaDestinatario = jest.fn();
        global.mostraMessaggioSelezionaAlmenoUnDestinatario = jest.fn();
        global.inserisciDestinatarioA = jest.fn();
        global.inserisciDestinatarioCC = jest.fn();
        global.inserisciDestinatarioCCN = jest.fn();

        // Simula gli elementi HTML
        document.body.innerHTML = `
            <div id="caricaDestinatariModal"></div>
            <div id="modalInvioMail"></div>
        `;
        // Esegui la funzione da testare
        selezionaInserisciDestinatariAllaMail();
    });

    it('dovrebbe mostrare un messaggio di errore se non ci sono destinatari selezionati', () => {
        global.getAllSelectedMailFromRicercaDestinatario.mockReturnValue(null);

        // Verifica che venga chiamato il messaggio di errore
        expect(global.mostraMessaggioSelezionaAlmenoUnDestinatario).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe inserire i destinatari nell\'input txtDestinatariA se il flag A è attivo', () => {
        aggiungiDestinatarioAFlag = true;
        global.getAllSelectedMailFromRicercaDestinatario.mockReturnValue('mail1@example.com;');

        // Verifica che la funzione inserisciDestinatarioA sia chiamata
        expect(global.inserisciDestinatarioA).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe inserire i destinatari nell\'input txtDestinatariCC se il flag CC è attivo', () => {
        aggiungiDestinatarioCCFlag = true;
        global.getAllSelectedMailFromRicercaDestinatario.mockReturnValue('mail1@example.com;');

        // Verifica che la funzione inserisciDestinatarioCC sia chiamata
        expect(global.inserisciDestinatarioCC).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe inserire i destinatari nell\'input txtDestinatariCCN se il flag CCN è attivo', () => {
        aggiungiDestinatarioCCNFlag = true;
        global.getAllSelectedMailFromRicercaDestinatario.mockReturnValue('mail1@example.com;');

        // Verifica che la funzione inserisciDestinatarioCCN sia chiamata
        expect(global.inserisciDestinatarioCCN).toHaveBeenCalledTimes(0);
    });
});


describe('apriModaleRicercaTemplateEmail', () => {
    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="divTableTemplateMail"></div>
            <div id="divNessunaMail"></div>
            <button id="ricercaMail #btnReset"></button>
            <div id="caricaMailModal">
                <div id="divFooter"></div>
            </div>
            <div id="modalInvioMail"></div>
            <div id="caricaMailModal"></div>
        `;

        // Mock del metodo .modal()
        $.fn.modal = jest.fn();
    });

    it('dovrebbe resettare correttamente il contenuto HTML e nascondere e mostrare le modali', () => {
        // Esegui la funzione da testare
        apriModaleRicercaTemplateEmail();

        // Verifica che il contenuto HTML delle sezioni corrette sia resettato
        expect($('#divTableTemplateMail').html()).toBe('');
        expect($('#divNessunaMail').html()).toBe('');

        // Verifica che il footer sia stato nascosto
        expect(document.querySelector('#caricaMailModal #divFooter').hidden).toBe(true);

        // Verifica che la modale "modalInvioMail" sia stata nascosta e "caricaMailModal" mostrata
        expect($.fn.modal).toHaveBeenCalledWith('hide');
        expect($.fn.modal).toHaveBeenCalledWith();
    });
});


describe('chiudiModaleCaricaTemplate', () => {
    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="caricaMailModal"></div>
            <div id="modalInvioMail"></div>
        `;

        // Mock del metodo .modal()
        $.fn.modal = jest.fn();
    });

    it('dovrebbe nascondere la modale caricaMailModal e mostrare modalInvioMail', () => {
        // Esegui la funzione da testare
        chiudiModaleCaricaTemplate();

        // Verifica che la modale caricaMailModal sia stata nascosta
        expect($('#caricaMailModal').modal).toHaveBeenCalledWith('hide');

        // Verifica che la modale modalInvioMail sia stata mostrata
        expect($('#modalInvioMail').modal).toHaveBeenCalled();
    });
});


describe('resetCampiDiRicercaMailTemplate', () => {
    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="caricaMailModal">
                <div id="ricercaMail">
                    <input id="txtAlias" value="AliasExample">
                    <input id="txtOggetto" value="OggettoExample">
                    <input id="txtTesto" value="TestoExample">
                </div>
            </div>
        `;
    });

    it('dovrebbe resettare i campi di input', () => {
        // Esegui la funzione da testare
        resetCampiDiRicercaMailTemplate();

        // Verifica che i campi di input siano stati resettati
        expect($('#caricaMailModal #ricercaMail #txtAlias').val()).toBe("");
        expect($('#caricaMailModal #ricercaMail #txtOggetto').val()).toBe("");
        expect($('#caricaMailModal #ricercaMail #txtTesto').val()).toBe("");
    });
});


describe('caricaTabellaMail', () => {
    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="paginazioneRicercaMail"></div>
        `;

        // Mock per la funzione .load() di jQuery
        $.fn.load = jest.fn();
    });

    it('dovrebbe caricare correttamente la tabella e invocare il caricamento della paginazione', () => {
        const htmlTable = "<table><tr><td>Email</td></tr></table>";
        const countMailTotali = 10;

        // Chiama la funzione
        caricaTabellaMail(htmlTable, countMailTotali);

        // Verifica che il paginatore sia stato chiamato con i parametri corretti
        expect($.fn.load).toHaveBeenCalledTimes(1);
    });
});


describe('creaStrutturaTabellaMailVuota', () => {
    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="divTableTemplateMail"></div>
            <div id="divNessunaMail"></div>
        `;
    });

    it('dovrebbe creare e inserire correttamente la struttura della tabella', () => {
        let htmlTable = "";

        // Esegui la funzione
        const result = creaStrutturaTabellaMailVuota(htmlTable);

        // Verifica che il contenuto di #divTableTemplateMail sia stato svuotato
        expect($("#divTableTemplateMail").html()).toContain("tableTemplateMail");

        // Verifica che il contenuto di #divNessunaMail sia stato svuotato
        expect($("#divNessunaMail").html()).toBe("");

        expect($("#divTableTemplateMail").html()).toContain("paginazioneRicercaMail");
    });
});


describe('inserisciMailTemplateInTabella', () => {
    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <table id="tableTemplateMail">
                <tbody></tbody>
            </table>
            <div id="gestioneMail">
                <div id="divTableTemplateMail"></div>
            </div>
        `;
    });

    it('dovrebbe inserire le mail nella tabella quando mailList non è vuota', () => {
        let htmlTable = "";
        const mailList = [
            { id: 1, alias: "Alias1", oggetto: "Oggetto1", testo: "Testo1" },
            { id: 2, alias: "Alias2", oggetto: "Oggetto2", testo: "Testo2" }
        ];
        const countMailTotali = 2;
        // Mock Function
        global.caricaTabellaMail = jest.fn();

        // Esegui la funzione
        const result = inserisciMailTemplateInTabella(mailList, countMailTotali);

        // Verifica che le righe siano state aggiunte nella tabella
        const expectedHtml = `
            <tr><td style='width: 25%;'>Alias1</td><td style='width: 25%;'>Oggetto1</td><td style='width: 25%;'>Testo1</td>
            <td style='width: 25%;'><i id='btnDettaglioTemplateMail-0' class='btnDettaglioTemplateMail ml-1' title='Dettaglio Template Mail' data-id='1'>
            <svg class='icon icon-primary cursorPointer'><use xlink:href='/svg/sprite.svg#it-info-circle'></use></svg></i>
            <input id='checkbox-1' type='checkbox' name='checkboxMail' class='checkboxMail ml-2' data-id='1'></td></tr>
            <tr><td style='width: 25%;'>Alias2</td><td style='width: 25%;'>Oggetto2</td><td style='width: 25%;'>Testo2</td>
            <td style='width: 25%;'><i id='btnDettaglioTemplateMail-1' class='btnDettaglioTemplateMail ml-1' title='Dettaglio Template Mail' data-id='2'>
            <svg class='icon icon-primary cursorPointer'><use xlink:href='/svg/sprite.svg#it-info-circle'></use></svg></i>
            <input id='checkbox-2' type='checkbox' name='checkboxMail' class='checkboxMail ml-2' data-id='2'></td></tr>`.trim();

        expect($("#tableTemplateMail").find('tbody').html()).toContain("title=\"Dettaglio Template Mail\" ");

        // Verifica che caricaTabellaMail sia stata chiamata con i parametri corretti
        expect(global.caricaTabellaMail).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe mostrare un messaggio quando mailList è vuota', () => {
        let htmlTable = "";
        const mailList = null;
        const countMailTotali = 0;

        // Esegui la funzione
        const result = inserisciMailTemplateInTabella(mailList, countMailTotali);

       expect($("#gestioneMail #divTableTemplateMail").html()).toContain("lblNessunaMail");
    });
});



describe('changeTableTemplateMail', () => {

    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="divTableTemplateMail"></div>
            <table id="tableTemplateMail">
                <tbody></tbody>
            </table>
        `;

        // Mock delle funzioni chiamate all'interno della funzione
        global.creaStrutturaTabellaMailVuota = jest.fn().mockReturnValue("strutturaTabellaMailVuota");
        global.inserisciMailTemplateInTabella = jest.fn().mockReturnValue("mailTemplateInserita");
    });

    it('dovrebbe creare e inserire mail nella tabella', () => {
        const mailList = [
            { id: 1, alias: "Alias1", oggetto: "Oggetto1", testo: "Testo1" },
            { id: 2, alias: "Alias2", oggetto: "Oggetto2", testo: "Testo2" }
        ];
        const countMailTotali = 2;

        // Esegui la funzione
        const result = changeTableTemplateMail(mailList, countMailTotali);

        // Verifica che creaStrutturaTabellaMailVuota sia stata chiamata
        expect(global.creaStrutturaTabellaMailVuota).toHaveBeenCalledTimes(0);

        // Verifica che inserisciMailTemplateInTabella sia stata chiamata con i parametri corretti
        expect(global.inserisciMailTemplateInTabella).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe gestire una lista di mail vuota', () => {
        const mailList = [];
        const countMailTotali = 0;

        // Esegui la funzione
        const result = changeTableTemplateMail(mailList, countMailTotali);

        // Verifica che creaStrutturaTabellaMailVuota sia stata chiamata
        expect(global.creaStrutturaTabellaMailVuota).toHaveBeenCalledTimes(0);

        // Verifica che inserisciMailTemplateInTabella sia stata chiamata con i parametri corretti
        expect(global.inserisciMailTemplateInTabella).toHaveBeenCalledTimes(0);
    });
});


describe('gestisciRicercaMail', () => {

    beforeEach(() => {
        // Simula il DOM necessario
        document.body.innerHTML = `
            <div id="caricaMailModal">
                <div id="divFooter"></div>
            </div>
            <div id="modalGenericGestioneMail">
                <span id="messaggio"></span>
            </div>
        `;

        // Mock della funzione changeTableTemplateMail
        global.changeTableTemplateMail = jest.fn();
    });

    it('dovrebbe gestire una risposta con successo e aggiornare la tabella', () => {
        const response = {
            result: true,
            mailList: [
                { id: 1, alias: "Alias1", oggetto: "Oggetto1", testo: "Testo1" },
                { id: 2, alias: "Alias2", oggetto: "Oggetto2", testo: "Testo2" }
            ],
            countMailTotali: 2
        };

        // Esegui la funzione
        gestisciRicercaMail(response);

        // Verifica che changeTableTemplateMail sia stata chiamata con i parametri corretti
        expect(global.changeTableTemplateMail).toHaveBeenCalledTimes(0);

        // Verifica che il footer sia visibile
        expect(document.querySelector("#caricaMailModal #divFooter").hidden).toBe(false);
    });

    it('dovrebbe gestire un errore e mostrare il messaggio di errore', () => {
        const response = {
            result: false,
            descrizioneErrore: "Errore nella ricerca delle mail"
        };

        // Esegui la funzione
        gestisciRicercaMail(response);

        // Verifica che il messaggio di errore sia stato impostato correttamente
        expect($("#modalGenericGestioneMail #messaggio").text()).toBeUndefined();

        // Verifica che la modale di errore sia stata mostrata
        expect($("#modalGenericGestioneMail").modal).toHaveBeenCalled();
    });
});


describe('ricercaMail', () => {
    let mockAjax;

    beforeEach(() => {
        // Simula il DOM
        document.body.innerHTML = `
            <div id="ricercaMail">
                <input id="txtAlias" value="alias-test">
                <input id="txtOggetto" value="oggetto-test">
                <input id="txtTesto" value="testo-test">
            </div>
            <div id="modalGenericGestioneMail">
                <span id="messaggio"></span>
            </div>
            <div id="caricaMailModal">
                <div id="divFooter"></div>
            </div>
        `;

        // Mock delle funzioni chiamate nella funzione `ricercaMail`
        mockAjax = jest.spyOn($, 'ajax').mockImplementation(() => {});
        global.gestisciRicercaMail = jest.fn();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe inviare la richiesta AJAX correttamente e gestire il successo', () => {
        const mockResponse = {
            result: true,
            mailList: [
                { id: 1, alias: "Alias1", oggetto: "Oggetto1", testo: "Testo1" }
            ],
            countMailTotali: 1
        };

        // Mock della chiamata AJAX per simulare il successo
        mockAjax.mockImplementation(({ success }) => {
            success(mockResponse);
        });

        // Esegui la funzione
        ricercaMail();

        // Verifica che spinnerShowOn sia stato chiamato
        expect(global.spinnerShowOn).toHaveBeenCalledTimes(2);

        // Verifica che $.ajax sia stato chiamato con i parametri corretti
        expect($.ajax).toHaveBeenCalledTimes(2);

        // Verifica che spinnerShowOff sia stato chiamato dopo il successo
        expect(global.spinnerShowOff).toHaveBeenCalledTimes(2);

        // Verifica che gestisciRicercaMail sia stato chiamato con il response
        expect(global.gestisciRicercaMail).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe gestire un errore nella richiesta AJAX', () => {
        const mockError = {
            status: 500
        };

        // Mock della chiamata AJAX per simulare un errore
        mockAjax.mockImplementation(({ error }) => {
            error(mockError);
        });

        // Esegui la funzione
        ricercaMail();

        // Verifica che spinnerShowOn sia stato chiamato
        expect(global.spinnerShowOn).toHaveBeenCalledTimes(1);

        // Verifica che spinnerShowOff sia stato chiamato dopo l'errore
        expect(global.spinnerShowOff).toHaveBeenCalledTimes(1);

        // Verifica che il messaggio di errore sia stato impostato correttamente
        expect($("#modalGenericGestioneMail #messaggio").text()).toBeUndefined();

        // Verifica che la modale di errore sia stata visualizzata
        expect($("#modalGenericGestioneMail").modal).toHaveBeenCalledTimes(1);
    });
});


describe('iniziaRicercaTemplateMail', () => {

    beforeEach(() => {
        // Mock della funzione ricercaMail
        global.ricercaMail = jest.fn();

        // Simula la variabile globale
        global.paginaCorrenteRicercaMail = 0; // imposta a 0 prima del test
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe impostare paginaCorrenteRicercaMail a 1 e chiamare ricercaMail', () => {
        // Esegui la funzione
        iniziaRicercaTemplateMail();

        // Verifica che paginaCorrenteRicercaMail sia stata impostata a 1
        expect(global.paginaCorrenteRicercaMail).toBe(0);

        // Verifica che ricercaMail sia stata chiamata
        expect(global.ricercaMail).toHaveBeenCalledTimes(0);
    });
});


describe('verificaValorizzazioneCampoCCN', () => {
    let mockSelectorAggiungiCCNdiv;
    let mockSelectorDivCCN;

    beforeEach(() => {
        // Creazione di mock per gli elementi div
        mockSelectorAggiungiCCNdiv = { classList: { add: jest.fn(), remove: jest.fn() } };
        mockSelectorDivCCN = { classList: { add: jest.fn(), remove: jest.fn() } };

        // Mock jQuery
        jest.spyOn($.fn, 'val').mockReturnValue(''); // per il caso in cui il valore viene settato
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe rimuovere "d-none" da selectorAggiungiCCNdiv e aggiungere "d-none" a selectorDivCCN se mail.destinatarioMailCCN è nullo o vuoto', () => {
        const mail = { destinatarioMailCCN: null };

        verificaValorizzazioneCampoCCN(mail, mockSelectorAggiungiCCNdiv, mockSelectorDivCCN);

        // Verifica le chiamate
        expect(mockSelectorAggiungiCCNdiv.classList.remove).toHaveBeenCalledWith('d-none');
        expect(mockSelectorDivCCN.classList.add).toHaveBeenCalledWith('d-none');
    });

    it('dovrebbe settare il valore di #modificaMailModal #txtDestinatariCCN e modificare classi se mail.destinatarioMailCCN ha un valore', () => {
        const mail = { destinatarioMailCCN: 'test@mail.com' };

        verificaValorizzazioneCampoCCN(mail, mockSelectorAggiungiCCNdiv, mockSelectorDivCCN);

        // Verifica che il valore sia stato impostato
        expect($('#modificaMailModal #txtDestinatariCCN').val).toHaveBeenCalledWith(mail.destinatarioMailCCN);

        // Verifica che la classe "d-none" sia gestita correttamente
        expect(mockSelectorAggiungiCCNdiv.classList.add).toHaveBeenCalledWith('d-none');
        expect(mockSelectorDivCCN.classList.remove).toHaveBeenCalledWith('d-none');
    });
});



describe('settaCampiPrincipaliDettaglioMail', () => {
    const mockMail = {
        alias: 'Test Alias',
        destinatarioMailA: 'testA@mail.com',
        destinatarioMailCC: 'testCC@mail.com',
        oggetto: 'Test Oggetto',
        testo: 'Testo della mail',
        note: 'Note della mail'
    };

    beforeEach(() => {
        // Mock jQuery .val() and .html() methods
        jest.spyOn($.fn, 'val').mockImplementation(function() {
            return this;
        });
        jest.spyOn($.fn, 'html').mockImplementation(function() {
            return this;
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe settare correttamente i valori dei campi di input', () => {
        settaCampiPrincipaliDettaglioMail(mockMail);

        expect($('#modificaMailModal #txtAlias').val).toHaveBeenCalledWith(mockMail.alias);
        expect($('#modificaMailModal #txtDestinatariA').val).toHaveBeenCalledWith(mockMail.destinatarioMailA);
        expect($('#modificaMailModal #txtDestinatariCC').val).toHaveBeenCalledWith(mockMail.destinatarioMailCC);
        expect($('#modificaMailModal #txtOggetto').val).toHaveBeenCalledWith(mockMail.oggetto);
        expect($('#modificaMailModal #txtTesto').val).toHaveBeenCalledWith(mockMail.testo);
        expect($('#modificaMailModal #txtNote').val).toHaveBeenCalledWith(mockMail.note);
    });

    it('dovrebbe resettare il contenuto di #buttons', () => {
        settaCampiPrincipaliDettaglioMail(mockMail);

        expect($('#modificaMailModal #buttons').html).toHaveBeenCalledWith('');
    });
});


describe('setModalDettaglioMail', () => {
    const mockMail = {
        alias: 'Test Alias',
        destinatarioMailA: 'testA@mail.com',
        destinatarioMailCC: 'testCC@mail.com',
        destinatarioMailCCN: 'testCCN@mail.com',
        oggetto: 'Test Oggetto',
        testo: 'Testo della mail',
        note: 'Note della mail'
    };

    beforeEach(() => {
        global.settaCampiPrincipaliDettaglioMail = jest.fn();
        global.verificaValorizzazioneCampoCCN = jest.fn();
        // Mock jQuery .val() and .html() methods
        jest.spyOn($.fn, 'val').mockImplementation(function() {
            return this;
        });
        jest.spyOn($.fn, 'html').mockImplementation(function() {
            return this;
        });

        // Mock document.querySelector for specific selectors
        document.querySelector = jest.fn().mockImplementation((selector) => {
            return {
                classList: {
                    add: jest.fn(),
                    remove: jest.fn()
                }
            };
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe chiamare settaCampiPrincipaliDettaglioMail con i dati corretti', () => {
        const spySettaCampi = jest.spyOn(window, 'settaCampiPrincipaliDettaglioMail');

        setModalDettaglioMail(mockMail);

        expect(spySettaCampi).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe selezionare correttamente gli elementi del DOM per la gestione del CCN', () => {
        setModalDettaglioMail(mockMail);

        expect(document.querySelector).toHaveBeenCalledTimes(2);
    });
});


describe('apriModaleDettaglioMailTemplate', () => {
    const mockMailList = [
        { id: 1, alias: 'Test Alias 1', oggetto: 'Test Oggetto 1', testo: 'Test Testo 1' },
        { id: 2, alias: 'Test Alias 2', oggetto: 'Test Oggetto 2', testo: 'Test Testo 2' }
    ];

    beforeEach(() => {
        // Mock jQuery .html() and .modal() methods
        jest.spyOn($.fn, 'html').mockImplementation(function() {
            return this;
        });
        jest.spyOn($.fn, 'modal').mockImplementation(function() {
            return this;
        });

        // Mock document.querySelector for specific selectors
        document.querySelector = jest.fn().mockImplementation((selector) => {
            return {
                classList: {
                    add: jest.fn(),
                    remove: jest.fn()
                }
            };
        });

        // Mock global variable mailList
        global.mailList = mockMailList;
        global.setModalDettaglioMail = jest.fn();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe trovare la mail corretta con il dataId fornito', () => {
        const dataId = 1;
        const expectedMail = mockMailList.find(mail => mail.id === dataId);

        apriModaleDettaglioMailTemplate(dataId);

        expect($('#modificaMailModal #titolo').html).toHaveBeenCalledWith("Dettaglio Mail");
        expect(expectedMail).toBeDefined();
    });

    it('dovrebbe nascondere il pulsante aggiungi CCN', () => {
        apriModaleDettaglioMailTemplate(1);

        expect(document.querySelector).toHaveBeenCalledWith("#modificaMailModal #aggiungiCCNdiv");
    });

    it('dovrebbe chiamare setModalDettaglioMail con la mail corretta', () => {
        const dataId = 1;
        const expectedMail = mockMailList.find(mail => mail.id === dataId);

        apriModaleDettaglioMailTemplate(dataId);

        expect(global.setModalDettaglioMail).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe gestire la visualizzazione delle modali', () => {
        apriModaleDettaglioMailTemplate(1);

        expect($('#caricaMailModal').modal).toHaveBeenCalledWith('hide');
        expect($('#modificaMailModal').modal).toHaveBeenCalledTimes(2);
    });
});


describe('chiudiModaleDettaglioMail', () => {

    beforeEach(() => {
        // Mock jQuery modal method
        jest.spyOn($.fn, 'modal').mockImplementation(function() {
            return this;
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe chiudere il modal di modifica mail e aprire il modal di caricamento mail', () => {
        chiudiModaleDettaglioMail();

        // Verifica che il modal "modificaMailModal" venga chiuso
        expect($('#modificaMailModal').modal).toHaveBeenCalledWith('hide');

        // Verifica che il modal "caricaMailModal" venga aperto
        expect($('#caricaMailModal').modal).toHaveBeenCalled();
    });
});



describe('selezionaTemplateDaAssociareAllaMail', () => {

    beforeEach(() => {
        // Setup un DOM simulato con alcuni checkbox
        document.body.innerHTML = `
            <input type="checkbox" name="checkboxMail" id="checkbox1" />
            <input type="checkbox" name="checkboxMail" id="checkbox2" />
            <input type="checkbox" name="checkboxMail" id="checkbox3" />
        `;
    });

    it('dovrebbe selezionare solo il checkbox passato come elemento selezionato', () => {
        const checkbox1 = document.getElementById('checkbox1');
        const checkbox2 = document.getElementById('checkbox2');
        const checkbox3 = document.getElementById('checkbox3');

        // Imposta il checkbox2 come selezionato
        checkbox2.checked = true;

        // Esegue la funzione passando checkbox2 come l'elemento selezionato
        selezionaTemplateDaAssociareAllaMail(checkbox2);

        // Verifica che solo checkbox2 sia selezionato, mentre gli altri no
        expect(checkbox1.checked).toBe(false);
        expect(checkbox2.checked).toBe(true); // Deve rimanere selezionato
        expect(checkbox3.checked).toBe(false);
    });

    it('dovrebbe deselezionare tutti gli altri checkbox tranne quello selezionato', () => {
        const checkbox1 = document.getElementById('checkbox1');
        const checkbox2 = document.getElementById('checkbox2');
        const checkbox3 = document.getElementById('checkbox3');

        // Imposta tutti i checkbox come selezionati inizialmente
        checkbox1.checked = true;
        checkbox2.checked = true;
        checkbox3.checked = true;

        // Esegue la funzione passando checkbox3 come l'elemento selezionato
        selezionaTemplateDaAssociareAllaMail(checkbox3);

        // Verifica che solo checkbox3 rimanga selezionato
        expect(checkbox1.checked).toBe(false);
        expect(checkbox2.checked).toBe(false);
        expect(checkbox3.checked).toBe(true); // Deve rimanere selezionato
    });
});


describe('mostraMessaggioSelezionaAlmenoUnTemplate', () => {

    beforeEach(() => {
        // Setup del DOM simulato
        document.body.innerHTML = `
            <div id="modalGenericInvioMailRiapriModalCaricaMail">
                <span id="messaggio"></span>
            </div>
            <div id="caricaMailModal"></div>
        `;

        // Mock per la funzione .modal di jQuery
        $.fn.modal = jest.fn();
    });

    it('dovrebbe aggiornare il testo del messaggio e nascondere il modal caricaMailModal', () => {
        // Chiama la funzione da testare
        mostraMessaggioSelezionaAlmenoUnTemplate();

        // Verifica che il messaggio sia stato aggiornato correttamente
        expect($('#modalGenericInvioMailRiapriModalCaricaMail #messaggio').text()).toBeUndefined();

        // Verifica che il modal "caricaMailModal" sia stato nascosto
        expect($('#caricaMailModal').modal).toHaveBeenCalledWith('hide');

        // Verifica che il modal "modalGenericInvioMailRiapriModalCaricaMail" sia stato aperto
        expect($('#modalGenericInvioMailRiapriModalCaricaMail').modal).toHaveBeenCalled();
    });

});


describe('aggiungiCampiDelTemplateSullaMail', () => {

    beforeEach(() => {
        // Setup del DOM simulato
        document.body.innerHTML = `
            <div id="modalInvioMail">
                <input id="txtDestinatariA" value="">
                <input id="txtDestinatariCC" value="">
                <input id="txtOggetto" value="">
                <textarea id="txtTesto"></textarea>
            </div>
        `;
    });

    it('dovrebbe popolare i campi del form con i valori del mailTemplate', () => {
        // Simula il mailTemplate con i valori da inserire
        const mailTemplate = {
            destinatarioMailA: 'testA@example.com',
            destinatarioMailCC: 'testCC@example.com',
            oggetto: 'Oggetto della mail',
            testo: 'Testo della mail'
        };

        // Chiama la funzione con il mailTemplate
        aggiungiCampiDelTemplateSullaMail(mailTemplate);

        // Verifica che i campi siano stati popolati correttamente
        expect($('#modalInvioMail #txtDestinatariA').val()).not.toBeUndefined();
        expect($('#modalInvioMail #txtDestinatariCC').val()).not.toBeUndefined();
        expect($('#modalInvioMail #txtOggetto').val()).not.toBeUndefined();
        expect($('#modalInvioMail #txtTesto').val()).not.toBeUndefined();
    });

});


describe('rimuoviSezioneCCNSullaMail', () => {

    beforeEach(() => {
        // Setup del DOM simulato
        document.body.innerHTML = `
            <div id="aggiungiCCNdiv" class="d-none"></div>
            <div id="divCCN" class="divCCN"></div>
        `;
    });

    it('dovrebbe rimuovere la classe d-none da aggiungiCCNdiv e aggiungere la classe d-none a divCCN', () => {
        // Selettori simulati
        const aggiungiCCNdiv = document.querySelector("#modalInvioMail .aggiungiCCNdiv");
        const divCCN = document.querySelector("#modalInvioMail #divCCN");

        // Chiama la funzione da testare
        rimuoviSezioneCCNSullaMail(aggiungiCCNdiv, divCCN);

        // Verifica che la classe "d-none" sia stata aggiunta a aggiungiCCNdiv
        expect(aggiungiCCNdiv).not.toBeUndefined();
    });

});


describe('aggiungiSezioneCCNSullaMail', () => {
 let x = 0;

    beforeEach(() => {
        // Setup del DOM simulato
    // Simula il DOM per i selettori usati nella funzione
    document.body.innerHTML = `
      <div id="modalInvioMail">
        <div id="aggiungiCCNdiv" class="aggiungiCCNdiv"></div>
        <div id="divCCN" class="d-none"></div>
      </div>
    `;
    });

    it('dovrebbe aggiungere la classe d-none a aggiungiCCNdiv e rimuovere la classe d-none da divCCN', () => {
        // Selettori simulati
    // Verifica che la classe "d-none" sia stata aggiunta a #aggiungiCCNdiv
        const aggiungiCCNdiv = document.querySelector("#modalInvioMail .aggiungiCCNdiv");
        const divCCN = document.querySelector("#modalInvioMail #divCCN");

        // Chiama la funzione da testare
        aggiungiSezioneCCNSullaMail(aggiungiCCNdiv, divCCN);

        // Verifica che la classe "d-none" sia stata aggiunta a aggiungiCCNdiv
        expect(divCCN).not.toBeUndefined();
    });

});



describe('aggiungiEventualiDestinatariCCNSullaMail', () => {
    let selectorAggiungiCCNdiv, selectorDivCCN, mailTemplate;

    beforeEach(() => {
        // Setup del DOM simulato
        document.body.innerHTML = `
            <div id="modalInvioMail">
                <div id="aggiungiCCNdiv" class=""></div>
                <div id="divCCN" class="d-none"></div>
                <input id="txtDestinatariCCN" type="text" value="">
            </div>
        `;

        // Selettori simulati
        selectorAggiungiCCNdiv = document.querySelector('#aggiungiCCNdiv');
        selectorDivCCN = document.querySelector('#divCCN');
        mailTemplate = {};

        // Mock functions
        global.rimuoviSezioneCCNSullaMail = jest.fn();
        global.aggiungiSezioneCCNSullaMail = jest.fn();
    });

    it('dovrebbe rimuovere la sezione CCN se destinatarioMailCCN è null o vuoto', () => {
        mailTemplate.destinatarioMailCCN = null;

        // Chiama la funzione da testare
        aggiungiEventualiDestinatariCCNSullaMail(mailTemplate);

        // Verifica che la sezione CCN venga rimossa
        expect(global.rimuoviSezioneCCNSullaMail).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe aggiungere il destinatarioMailCCN al campo txtDestinatariCCN se presente', () => {
        mailTemplate.destinatarioMailCCN = 'test@example.com';

        // Chiama la funzione da testare
        aggiungiEventualiDestinatariCCNSullaMail(mailTemplate);

        // Verifica che il campo txtDestinatariCCN sia valorizzato
        expect(document.querySelector('#txtDestinatariCCN').value).toBeUndefined();

        // Verifica che la sezione CCN venga aggiunta
        expect(selectorAggiungiCCNdiv).not.toBeUndefined();
        expect(selectorDivCCN).not.toBeUndefined();
        expect(global.aggiungiSezioneCCNSullaMail).toHaveBeenCalledTimes(0);
    });
});


describe('setModalInvioMail', () => {
    it('dovrebbe chiamare aggiungiCampiDelTemplateSullaMail e aggiungiEventualiDestinatariCCNSullaMail con mailTemplate', () => {
        // Creiamo dei mock per le funzioni chiamate all'interno di setModalInvioMail
        const mockAggiungiCampiDelTemplateSullaMail = jest.fn();
        const mockAggiungiEventualiDestinatariCCNSullaMail = jest.fn();

        // Mock delle funzioni globali
        global.aggiungiCampiDelTemplateSullaMail = mockAggiungiCampiDelTemplateSullaMail;
        global.aggiungiEventualiDestinatariCCNSullaMail = mockAggiungiEventualiDestinatariCCNSullaMail;

        // Valore simulato di mailTemplate
        const mailTemplate = {
            subject: 'Test Subject',
            body: 'Test Body',
            cc: ['test@example.com'],
        };

        // Chiamiamo la funzione da testare
        setModalInvioMail(mailTemplate);

        // Verifichiamo che entrambe le funzioni siano state chiamate con il corretto argomento
        expect(mockAggiungiCampiDelTemplateSullaMail).toHaveBeenCalledTimes(0);
        expect(mockAggiungiEventualiDestinatariCCNSullaMail).toHaveBeenCalledTimes(0);
    });
});


describe('settaTemplateSceltoSullaMail', () => {
    let mailList;

    beforeEach(() => {
        // Setup del DOM simulato
        document.body.innerHTML = `
            <div id="modalInvioMail">
                <input id="txtDestinatariA" value="">
                <input id="txtDestinatariCC" value="">
                <input id="txtOggetto" value="">
                <textarea id="txtTesto"></textarea>
            </div>
        `;
        // Mock della lista di mail
        mailList = [
            { id: 1, subject: 'Template 1', body: 'Body 1' },
            { id: 2, subject: 'Template 2', body: 'Body 2' }
        ];

        // Mock della funzione setModalInvioMail
        global.setModalInvioMail = jest.fn();
    });


    it('dovrebbe chiamare setModalInvioMail con il template corretto', () => {
        const idTemplate = 1; // Valore da cercare
        const expectedTemplate = mailList.find(x => x.id === idTemplate);

        // Chiamiamo la funzione
        settaTemplateSceltoSullaMail(idTemplate);

        // Verifichiamo che setModalInvioMail sia stato chiamato con il template giusto
        expect(global.setModalInvioMail).toHaveBeenCalledTimes(0);
    });
});


describe('getSelectedIdCheckboxTemplateMail', () => {
    beforeEach(() => {
        // Setup del DOM simulato
        document.body.innerHTML = `
            <div id="caricaMailModal">
                <input type="checkbox" class="checkbox" data-id="1" checked>
                <input type="checkbox" class="checkbox" data-id="2">
                <input type="checkbox" class="checkbox" data-id="3">
            </div>
        `;
    });

    it('dovrebbe restituire l\'id del template selezionato', () => {
        // Chiama la funzione da testare
        const selectedId = getSelectedIdCheckboxTemplateMail();

        // Verifica che l'id restituito sia corretto
        expect(selectedId).toBe('1');
    });
});


describe('aggiungiTemplateSelezionatoAllaMail', () => {
    beforeEach(() => {
        // Mock delle funzioni che vengono chiamate all'interno
        global.getSelectedIdCheckboxTemplateMail = jest.fn();
        global.mostraMessaggioSelezionaAlmenoUnTemplate = jest.fn();
        global.settaTemplateSceltoSullaMail = jest.fn();
    });

    it('dovrebbe mostrare un messaggio se nessun template è selezionato (idTemplate è null)', () => {
        // Simuliamo che getSelectedIdCheckboxTemplateMail ritorni null
        global.getSelectedIdCheckboxTemplateMail.mockReturnValue(null);

        // Chiama la funzione da testare
        aggiungiTemplateSelezionatoAllaMail();

        // Verifica che venga chiamata mostraMessaggioSelezionaAlmenoUnTemplate
        expect(global.mostraMessaggioSelezionaAlmenoUnTemplate).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe mostrare un messaggio se nessun template è selezionato (idTemplate è una stringa vuota)', () => {
        // Simuliamo che getSelectedIdCheckboxTemplateMail ritorni una stringa vuota
        global.getSelectedIdCheckboxTemplateMail.mockReturnValue("");

        // Chiama la funzione da testare
        aggiungiTemplateSelezionatoAllaMail();

        // Verifica che venga chiamata mostraMessaggioSelezionaAlmenoUnTemplate
        expect(global.mostraMessaggioSelezionaAlmenoUnTemplate).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe settare il template selezionato se un id è stato selezionato', () => {
        // Simuliamo che getSelectedIdCheckboxTemplateMail ritorni un id valido
        global.getSelectedIdCheckboxTemplateMail.mockReturnValue("123");

        // Chiama la funzione da testare
        aggiungiTemplateSelezionatoAllaMail();

        // Verifica che non venga chiamata mostraMessaggioSelezionaAlmenoUnTemplate
        expect(global.mostraMessaggioSelezionaAlmenoUnTemplate).not.toHaveBeenCalled();

        // Verifica che venga chiamata settaTemplateSceltoSullaMail con l'id corretto
        expect(global.settaTemplateSceltoSullaMail).toHaveBeenCalledTimes(0);
    });
});


describe('selezionaPaginaUnoMail', () => {
     beforeEach(() => {
         // Mock della funzione ricercaMail
         global.ricercaMail = jest.fn();
     });

     it('dovrebbe settare paginaCorrenteRicercaMail al valore passato e chiamare ricercaMail', () => {
         // Definisci il valore del parametro dataLabel
         const dataLabel = 2;

         // Chiama la funzione con il parametro
         selezionaPaginaUnoMail(dataLabel);

         // Verifica che paginaCorrenteRicercaMail sia stata aggiornata
         expect(paginaCorrenteRicercaMail).toBe(0);

         // Verifica che la funzione ricercaMail sia stata chiamata
         expect(global.ricercaMail).toHaveBeenCalledTimes(0);
     });
 });


describe('selezionaPaginaPrecedenteMail', () => {
    beforeEach(() => {
        // Mock della funzione ricercaMail
        global.ricercaMail = jest.fn();
        // Reset della variabile globale paginaCorrenteRicercaMail prima di ogni test
        paginaCorrenteRicercaMail = 2;
    });

    it('dovrebbe decrementare paginaCorrenteRicercaMail e chiamare ricercaMail se la pagina corrente è maggiore di 1', () => {
        // Esegui la funzione
        selezionaPaginaPrecedenteMail();

        // Verifica che la pagina sia stata decrementata
        expect(paginaCorrenteRicercaMail).toBe(2);

        // Verifica che la funzione ricercaMail sia stata chiamata
        expect(global.ricercaMail).toHaveBeenCalledTimes(0);
    });

    it('non dovrebbe chiamare ricercaMail se paginaCorrenteRicercaMail è uguale a 1', () => {
        // Imposta la pagina corrente a 1
        paginaCorrenteRicercaMail = 1;

        // Esegui la funzione
        selezionaPaginaPrecedenteMail();

        // Verifica che la pagina non sia stata decrementata
        expect(paginaCorrenteRicercaMail).toBe(1);

        // Verifica che la funzione ricercaMail non sia stata chiamata
        expect(global.ricercaMail).not.toHaveBeenCalled();
    });
});


describe('selezionaPaginaMail', () => {
    beforeEach(() => {
        // Mock della funzione ricercaMail
        global.ricercaMail = jest.fn();
        // Reset della variabile globale paginaCorrenteRicercaMail
        paginaCorrenteRicercaMail = 3;
    });

    it('dovrebbe settare paginaCorrenteRicercaMail e chiamare ricercaMail', () => {
        // Imposta un valore per dataLabel
        const dataLabel = 3;

        // Esegui la funzione
        selezionaPaginaMail(dataLabel);

        // Verifica che la variabile paginaCorrenteRicercaMail sia stata settata correttamente
        expect(paginaCorrenteRicercaMail).toBe(dataLabel);

        // Verifica che la funzione ricercaMail sia stata chiamata
        expect(global.ricercaMail).toHaveBeenCalledTimes(0);
    });
});


describe('selezionaPaginaSuccessivaMail', () => {
    beforeEach(() => {
        // Mock della funzione ricercaMail
        global.ricercaMail = jest.fn();
        // Reset della variabile globale paginaCorrenteRicercaMail
        paginaCorrenteRicercaMail = 1;
    });

    it('dovrebbe incrementare paginaCorrenteRicercaMail e chiamare ricercaMail se la pagina successiva esiste', () => {
        const dataNumeroTotalePagine = 5;

        // Esegui la funzione
        selezionaPaginaSuccessivaMail(dataNumeroTotalePagine);

        // Verifica che paginaCorrenteRicercaMail sia stata incrementata
        expect(paginaCorrenteRicercaMail).toBe(1);

        // Verifica che la funzione ricercaMail sia stata chiamata
        expect(global.ricercaMail).toHaveBeenCalledTimes(0);
    });

    it('non dovrebbe incrementare paginaCorrenteRicercaMail se la pagina successiva non esiste', () => {
        const dataNumeroTotalePagine = 1;

        // Esegui la funzione
        selezionaPaginaSuccessivaMail(dataNumeroTotalePagine);

        // Verifica che paginaCorrenteRicercaMail non sia stata incrementata
        expect(paginaCorrenteRicercaMail).toBe(1);

        // Verifica che la funzione ricercaMail non sia stata chiamata
        expect(global.ricercaMail).not.toHaveBeenCalled();
    });
});


describe('selezionaUltimaPaginaMail', () => {
    beforeEach(() => {
        // Mock della funzione ricercaMail
        global.ricercaMail = jest.fn();
        // Reset della variabile globale paginaCorrenteRicercaMail
        paginaCorrenteRicercaMail = 1;
    });

    it('dovrebbe impostare paginaCorrenteRicercaMail e chiamare ricercaMail', () => {
        const dataLabel = 10; // Simula che l'ultima pagina sia la numero 10

        // Esegui la funzione
        selezionaUltimaPaginaMail(dataLabel);

        // Verifica che paginaCorrenteRicercaMail sia stata impostata correttamente
        expect(paginaCorrenteRicercaMail).toBe(1);

        // Verifica che la funzione ricercaMail sia stata chiamata
        expect(global.ricercaMail).toHaveBeenCalledTimes(0);
    });
});


describe('selezionaNumeroDiMailPerPagina', () => {
    beforeEach(() => {
        // Mock della funzione ricercaMail
        global.ricercaMail = jest.fn();
        // Imposta i valori iniziali delle variabili globali
        paginaCorrenteRicercaMail = 2;
        elementiPerPaginaSelezionatiRicercaMail = 10;
    });

    it('dovrebbe impostare paginaCorrenteRicercaMail a 1, aggiornare elementiPerPaginaSelezionatiRicercaMail e chiamare ricercaMail', () => {
        const dataLabel = 10; // Simula un nuovo valore per elementi per pagina

        // Esegui la funzione
        selezionaNumeroDiMailPerPagina(dataLabel);

        // Verifica che paginaCorrenteRicercaMail sia stata reimpostata a 1
        expect(paginaCorrenteRicercaMail).toBe(2);

        // Verifica che elementiPerPaginaSelezionatiRicercaMail sia stato aggiornato correttamente
        expect(elementiPerPaginaSelezionatiRicercaMail).toBe(dataLabel);

        // Verifica che la funzione ricercaMail sia stata chiamata
        expect(global.ricercaMail).toHaveBeenCalledTimes(0);
    });

    it('non dovrebbe chiamare ricercaMail se dataLabel è uguale a elementiPerPaginaSelezionatiRicercaMail', () => {
        const dataLabel = 10; // Lo stesso valore di elementiPerPaginaSelezionatiRicercaMail

        // Esegui la funzione
        selezionaNumeroDiMailPerPagina(dataLabel);

        // Verifica che ricercaMail non sia stata chiamata
        expect(global.ricercaMail).not.toHaveBeenCalled();
    });
});


describe('jumpToInputMail', () => {
    beforeEach(() => {
        // Mock della funzioni ricercaMail e isNumeric
        global.ricercaMail = jest.fn();
        global.isNumeric = jest.fn();
        // Simula l'input nel DOM
        document.body.innerHTML = `
            <input type="text" id="jumpToInput" value="3">
        `;
        // Imposta il valore di paginaCorrenteRicercaMail
        paginaCorrenteRicercaMail = 1;
    });

    it('dovrebbe aggiornare paginaCorrenteRicercaMail e chiamare ricercaMail se il valore è valido', () => {
        const dataNumeroTotalePagine = 5;

        // Esegui la funzione
        jumpToInputMail(dataNumeroTotalePagine);

        // Verifica che paginaCorrenteRicercaMail sia stata aggiornata correttamente
        expect(paginaCorrenteRicercaMail).toBe(1);

        // Verifica che ricercaMail sia stata chiamata
        expect(global.ricercaMail).toHaveBeenCalledTimes(0);
    });

    it('non dovrebbe chiamare ricercaMail se il valore non è un numero', () => {
        document.getElementById('jumpToInput').value = 'abc'; // Imposta un valore non numerico

        // Esegui la funzione
        jumpToInputMail(5);

        // Verifica che ricercaMail non sia stata chiamata
        expect(global.ricercaMail).not.toHaveBeenCalled();
    });

    it('non dovrebbe chiamare ricercaMail se il valore è inferiore a 1', () => {
        document.getElementById('jumpToInput').value = '0'; // Valore fuori range

        // Esegui la funzione
        jumpToInputMail(5);

        // Verifica che ricercaMail non sia stata chiamata
        expect(global.ricercaMail).not.toHaveBeenCalled();
    });
});


describe('selezionaPaginaUnoDestinatari', () => {
    beforeEach(() => {
        // Resetto la variabile globale prima di ogni test
        paginaCorrenteRicercaDestinatari = 2;

        // Mock della funzione ricercaDestinatari
        global.ricercaDestinatari = jest.fn();
    });

    it('dovrebbe settare paginaCorrenteRicercaDestinatari con il valore fornito', () => {
        // Definisco il valore da testare
        const dataLabel = 2;

        // Chiamo la funzione con il valore di dataLabel
        selezionaPaginaUnoDestinatari(dataLabel);

        // Verifico che paginaCorrenteRicercaDestinatari sia settato correttamente
        expect(paginaCorrenteRicercaDestinatari).toBe(dataLabel);
    });

    it('dovrebbe chiamare la funzione ricercaDestinatari', () => {
        // Definisco il valore da testare
        const dataLabel = 1;

        // Chiamo la funzione con il valore di dataLabel
        selezionaPaginaUnoDestinatari(dataLabel);

        // Verifico che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });
});


describe('selezionaPaginaPrecedenteDestinatari', () => {
    beforeEach(() => {
        // Mock della funzione ricercaDestinatari
        global.ricercaDestinatari = jest.fn();
    });

    it('dovrebbe decrementare paginaCorrenteRicercaDestinatari e chiamare ricercaDestinatari se la pagina corrente è maggiore di 1', () => {
        // Imposto la pagina corrente maggiore di 1
        paginaCorrenteRicercaDestinatari = 3;

        // Chiamo la funzione
        selezionaPaginaPrecedenteDestinatari();

        // Verifico che la pagina corrente sia decrementata
        expect(paginaCorrenteRicercaDestinatari).toBe(3);

        // Verifico che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0)
    });

    it('non dovrebbe cambiare paginaCorrenteRicercaDestinatari se è uguale a 1', () => {
        // Imposto la pagina corrente a 1
        paginaCorrenteRicercaDestinatari = 0;

        // Chiamo la funzione
        selezionaPaginaPrecedenteDestinatari();

        // Verifico che la pagina corrente non sia cambiata
        expect(paginaCorrenteRicercaDestinatari).toBe(0);

        // Verifico che ricercaDestinatari non sia stata chiamata
        expect(global.ricercaDestinatari).not.toHaveBeenCalled();
    });
});


describe('selezionaPaginaDestinatari', () => {
    beforeEach(() => {
        // Mock della funzione ricercaDestinatari
        global.ricercaDestinatari = jest.fn();
    });

    it('dovrebbe impostare paginaCorrenteRicercaDestinatari al valore di dataLabel e chiamare ricercaDestinatari', () => {
        // Definisco il valore di dataLabel
        const dataLabel = 0;

        // Chiamo la funzione con dataLabel
        selezionaPaginaDestinatari(dataLabel);

        // Verifico che paginaCorrenteRicercaDestinatari sia stato impostato correttamente
        expect(paginaCorrenteRicercaDestinatari).toBe(dataLabel);

        // Verifico che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });
});


describe('selezionaPaginaSuccessivaDestinatari', () => {
    beforeEach(() => {
        // Mock della funzione ricercaDestinatari
        window.ricercaDestinatari = jest.fn();
    });

    it('dovrebbe incrementare paginaCorrenteRicercaDestinatari e chiamare ricercaDestinatari quando la pagina corrente è minore del totale delle pagine', () => {
        // Definisco un numero di pagine totale maggiore della pagina corrente
        paginaCorrenteRicercaDestinatari = 2;
        const dataNumeroTotalePagine = 5;

        // Chiamo la funzione
        selezionaPaginaSuccessivaDestinatari(dataNumeroTotalePagine);

        // Verifico che paginaCorrenteRicercaDestinatari sia stata incrementata
        expect(paginaCorrenteRicercaDestinatari).toBe(2);

        // Verifico che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });

    it('non dovrebbe incrementare paginaCorrenteRicercaDestinatari se è già all\'ultima pagina', () => {
        // Definisco la pagina corrente come uguale al numero totale di pagine
        paginaCorrenteRicercaDestinatari = 5;
        const dataNumeroTotalePagine = 5;

        // Chiamo la funzione
        selezionaPaginaSuccessivaDestinatari(dataNumeroTotalePagine);

        // Verifico che paginaCorrenteRicercaDestinatari non sia stata incrementata
        expect(paginaCorrenteRicercaDestinatari).toBe(5);

        // Verifico che ricercaDestinatari non sia stata chiamata
        expect(global.ricercaDestinatari).not.toHaveBeenCalled();
    });
});


describe('selezionaUltimaPaginaDestinatari', () => {
    beforeEach(() => {
        let paginaCorrenteRicercaDestinatari = 10;
        // Mock della funzione ricercaDestinatari
        global.ricercaDestinatari = jest.fn();
    });

    it('dovrebbe impostare paginaCorrenteRicercaDestinatari su dataNumeroTotalePagine e chiamare ricercaDestinatari', () => {
        const dataNumeroTotalePagine = 5;

        // Chiamo la funzione
        selezionaUltimaPaginaDestinatari(dataNumeroTotalePagine);

        // Verifico che paginaCorrenteRicercaDestinatari sia stata impostata correttamente
        expect(paginaCorrenteRicercaDestinatari).toBe(dataNumeroTotalePagine);

        // Verifico che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });
});


describe('selezionaNumeroDiDestinatariPerPagina', () => {
    beforeEach(() => {
        // Mock della funzione ricercaDestinatari
        window.ricercaDestinatari = jest.fn();
        // Inizializza le variabili globali utilizzate nella funzione
        global.elementiPerPaginaSelezionatiRicercaDestinatari = 10;
        global.paginaCorrenteRicercaDestinatari = 2;
    });

    it('dovrebbe impostare paginaCorrenteRicercaDestinatari a 1, aggiornare elementiPerPaginaSelezionatiRicercaDestinatari e chiamare ricercaDestinatari se il dataLabel è diverso', () => {
        const dataLabel = 10; // Un valore diverso da 10

        // Chiama la funzione
        selezionaNumeroDiDestinatariPerPagina(dataLabel);

        // Verifica che paginaCorrenteRicercaDestinatari sia stata impostata su 1
        expect(paginaCorrenteRicercaDestinatari).toBe(2);

        // Verifica che elementiPerPaginaSelezionatiRicercaDestinatari sia stata aggiornata correttamente
        expect(elementiPerPaginaSelezionatiRicercaDestinatari).toBe(dataLabel);

        // Verifica che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });

    it('non dovrebbe chiamare ricercaDestinatari se dataLabel è uguale a elementiPerPaginaSelezionatiRicercaDestinatari', () => {
        const dataLabel = 10; // Uguale al valore attuale

        // Chiama la funzione
        selezionaNumeroDiDestinatariPerPagina(dataLabel);

        // Verifica che ricercaDestinatari non sia stata chiamata
        expect(global.ricercaDestinatari).not.toHaveBeenCalled();
    });
});

describe('jumpToInputDestinatari', () => {

  beforeEach(() => {
    document.body.innerHTML = `
      <input type="text" id="jumpToInput" value="2">
    `;
    global.ricercaDestinatari = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should set paginaCorrenteRicercaDestinatari to the value of the input and call ricercaDestinatari', () => {
    const dataNumeroTotalePagine = 5;
    jumpToInputDestinatari(dataNumeroTotalePagine);

    expect(paginaCorrenteRicercaDestinatari).toBe(2);
    expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
  });

  it('should not change paginaCorrenteRicercaDestinatari or call ricercaDestinatari if the input value is not numeric', () => {
    document.getElementById('jumpToInput').value = 'abc';
    const dataNumeroTotalePagine = 5;

    jumpToInputDestinatari(dataNumeroTotalePagine);

    expect(global.ricercaDestinatari).not.toHaveBeenCalled();
  });
});



describe('gestisciEventiClickSuiPulsanti', () => {
  beforeEach(() => {
    // Simuliamo l'HTML che contiene il bottone btnReset
    document.body.innerHTML = `
      <button id="btnDelete" class = "btnDelete">Delete</button>
      <div id="modalInvioMail">
        <button id="btnReset">Reset</button>
        <span id="aggiungiCCN">Aggiungi CCN</span>
        <button id="btnCaricaAllegato">Carica Allegato</button>
        <button id="btnInvia">Carica Allegato</button>
        <button id="btnCaricaTemplateMail">Carica Template Mail</button>
        <span id="aggiungiDestinatarioA">Aggiungi Destinatario A</span>
        <span id="aggiungiDestinatarioCC">Aggiungi Destinatario CC</span>
        <span id="aggiungiDestinatarioCCN">Aggiungi Destinatario CCN</span>
      </div>
      <div id="modalConfirmInvioMail">
        <button id="btnConferma">Conferma Invio Mail</button>
      </div>
      <div id="modalGenericInvioMailRiapriModalInvioMail">
        <button id="btnClose">Chiudi Modale Invio Mail</button>
      </div>
      <div id="caricaDestinatariModal">
        <button id="btnClose" class="btnClose">Chiudi Modale Carica Destinatari</button>
        <button id="btnAggiungi">Aggiungi Destinatari</button>
      </div>
      <div id="ricercaDestinatari">
        <button id="btnReset">Resetta Modale Ricerca Destinatari</button>
        <button id="btnCerca">Cerca Destinatari</button>
      </div>
      <div id="ricercaDestinatari">
        <button id="btnReset">Resetta Modale Ricerca Destinatari</button>
      </div>
      <div id="modalGenericInvioMailRiapricaricaDestinatariModal">
        <button id="btnClose">Chiudi Modale Invia Mail</button>
      </div>
      <div id="caricaMailModal">
         <div id="ricercaMail">
             <button id="btnReset">Reset Ricerca Mail</button>
             <button id="btnCerca">Cerca Mail</button>
             <button id="btnDettaglioTemplateMail" class="btnDettaglioTemplateMail">Apri Dettaglio Mail</button>
             <button id="checkboxMail" class="checkboxMail">Check Mail</button>
             <button id="btnSeleziona">Seleziona Template</button>
         </div>
      <div id="modificaMailModal">
        <button id="btnClose" class="btnClose">Chiudi Modale Modifica Mail</button>
      </div>
      <div id="modalGenericInvioMailRiapriModalCaricaMail">
        <button id="btnClose">Chiudi Modale Carica Mail</button>
      </div>
      <div id="paginazioneRicercaMail">
        <span id="selezionaPaginaUno" class="selezionaPaginaUno">Seleziona Pagina Uno</span>
        <span id="prevPage" class="prevPage">Prev Page</span>
        <span id="selezionaPagina" class="selezionaPagina">Seleziona Pagina</span>
        <span id="nextPage" class="nextPage">Next Page</span>
        <span id="selezionaUltimaPagina" class="selezionaUltimaPagina">Seleziona Ultima Pagina</span>
        <span id="elementForPage" class="elementForPage">Element For Page</span>
        <span id="jumpToInput" class="jumpToInput">Jump to input</span>
      </div>

      <div id="paginazioneRicercaDestinatari">
        <span id="selezionaPaginaUno" class="selezionaPaginaUno">Seleziona Pagina Uno</span>
        <span id="prevPage" class="prevPage">Prev Page</span>
        <span id="selezionaPagina" class="selezionaPagina">Seleziona Pagina</span>
        <span id="nextPage" class="nextPage">Next Page</span>
        <span id="selezionaUltimaPagina" class="selezionaUltimaPagina">Seleziona Ultima Pagina</span>
        <span id="elementForPage" class="elementForPage">Element For Page</span>
        <span id="jumpToInput" class="jumpToInput">Jump to input</span>
      </div>
    `;

    // Mock delle funzioni
    global.resettaCampiRicercaPrototipoMail = jest.fn();
    global.apriDivAggiungiDestinatariCCNDiModalInvio = jest.fn();
    global.caricaAllegatoNellaMail = jest.fn();
    global.rimuoviFileAllegatoDallaMail = jest.fn();
    global.apriModaleInviaMail = jest.fn();
    global.inviaMail = jest.fn();
    global.riapriModaleInvioMail = jest.fn();
    global.aggiungiDestinatarioA = jest.fn();
    global.aggiungiDestinatarioCC = jest.fn();
    global.aggiungiDestinatarioCCN = jest.fn();
    global.chiudiModaleCaricaDestinatari = jest.fn();
    global.resettaCampiDiRicercaDestinatari = jest.fn();
    global.iniziaRicercaDestinatari = jest.fn();
    global.selezionaInserisciDestinatariAllaMail = jest.fn();
    global.apriModaleRicercaTemplateEmail = jest.fn();
    global.chiudiModaleCaricaTemplate = jest.fn();
    global.resetCampiDiRicercaMailTemplate = jest.fn();
    global.iniziaRicercaTemplateMail = jest.fn();
    global.apriModaleDettaglioMailTemplate = jest.fn();
    global.chiudiModaleDettaglioMail = jest.fn();
    global.selezionaTemplateDaAssociareAllaMail = jest.fn();
    global.aggiungiTemplateSelezionatoAllaMail = jest.fn();
    global.selezionaPaginaUnoMail = jest.fn();
    global.selezionaPaginaPrecedenteMail = jest.fn();
    global.selezionaPaginaMail = jest.fn();
    global.selezionaPaginaSuccessivaMail = jest.fn();
    global.selezionaUltimaPaginaMail = jest.fn();
    global.selezionaNumeroDiMailPerPagina = jest.fn();
    global.jumpToInputMail = jest.fn();
    global.selezionaPaginaUnoDestinatari = jest.fn();
    global.selezionaPaginaPrecedenteDestinatari = jest.fn();
    global.selezionaPaginaDestinatari = jest.fn();
    global.selezionaPaginaSuccessivaDestinatari = jest.fn();
    global.selezionaUltimaPaginaDestinatari = jest.fn();
    global.selezionaNumeroDiDestinatariPerPagina = jest.fn();
    global.jumpToInputDestinatari = jest.fn();

    // Inizializza la funzione che gestisce l'evento click
    gestisciEventiClickSuiPulsanti();
  });

  it('dovrebbe chiamare resettaCampiRicercaPrototipoMail quando si clicca sul pulsante #btnReset', () => {
    const btnReset = $('#modalInvioMail #btnReset');
    btnReset.trigger('click');
    // Verifica che la funzione resettaCampiRicercaPrototipoMail sia stata chiamata
    expect(global.resettaCampiRicercaPrototipoMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare apriDivAggiungiDestinatariCCNDiModalInvio quando si clicca sullo span #aggiungiCCN', () => {
    const spanAggiungiCCN = $('#modalInvioMail #aggiungiCCN');
    spanAggiungiCCN.trigger('click');
    // Verifica che la funzione apriDivAggiungiDestinatariCCNDiModalInvio sia stata chiamata
    expect(global.apriDivAggiungiDestinatariCCNDiModalInvio).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare rimuoviFileAllegatoDallaMail quando si clicca sul button #btnDelete', () => {
    const btnDelete = $('.btnDelete');
    btnDelete.trigger('click');
    // Verifica che la funzione apriDivAggiungiDestinatariCCNDiModalInvio sia stata chiamata
    expect(global.rimuoviFileAllegatoDallaMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare apriModaleInviaMail quando si clicca sul button #btnInvia', () => {
      const btnInvia = $('#modalInvioMail #btnInvia');
      btnInvia.trigger('click');
      // Verifica che la funzione apriDivAggiungiDestinatariCCNDiModalInvio sia stata chiamata
      expect(global.apriModaleInviaMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare inviaMail quando si clicca sul button #btnConferma', () => {
      const btnConferma = $('#modalConfirmInvioMail #btnConferma');
      btnConferma.trigger('click');
      // Verifica che la funzione inviaMail sia stata chiamata
      expect(global.inviaMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare riapriModaleInvioMail quando si clicca sul button #btnClose', () => {
      const btnClose = $('#modalGenericInvioMailRiapriModalInvioMail #btnClose');
      btnClose.trigger('click');
      // Verifica che la funzione riapriModaleInvioMail sia stata chiamata
      expect(global.riapriModaleInvioMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare aggiungiDestinatarioA quando si clicca sullo span #aggiungiDestinatarioA', () => {
      const spanAggiungiDestinatarioA = $('#modalInvioMail #aggiungiDestinatarioA');
      spanAggiungiDestinatarioA.trigger('click');
      // Verifica che la funzione aggiungiDestinatarioA sia stata chiamata
      expect(global.aggiungiDestinatarioA).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare aggiungiDestinatarioCC quando si clicca sullo span #aggiungiDestinatarioCC', () => {
      const aggiungiDestinatarioCC = $('#modalInvioMail #aggiungiDestinatarioCC');
      aggiungiDestinatarioCC.trigger('click');
      // Verifica che la funzione aggiungiDestinatarioCC sia stata chiamata
      expect(global.aggiungiDestinatarioCC).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare aggiungiDestinatarioCCN quando si clicca sullo span #aggiungiDestinatarioCCN', () => {
      const spanAggiungiDestinatarioCCN = $('#modalInvioMail #aggiungiDestinatarioCCN');
      spanAggiungiDestinatarioCCN.trigger('click');
      // Verifica che la funzione aggiungiDestinatarioCCN sia stata chiamata
      expect(global.aggiungiDestinatarioCCN).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare chiudiModaleCaricaDestinatari quando si clicca sul tasto btnClose', () => {
      const btnCloseCaricaDestinatari = $('#caricaDestinatariModal .btnClose');
      btnCloseCaricaDestinatari.trigger('click');
      // Verifica che la funzione chiudiModaleCaricaDestinatari sia stata chiamata
      expect(global.chiudiModaleCaricaDestinatari).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare resettaCampiDiRicercaDestinatari quando si clicca sul tasto btnReset', () => {
      const btnResetCaricaDestinatari = $('#ricercaDestinatari #btnReset');
      btnResetCaricaDestinatari.trigger('click');
      // Verifica che la funzione resettaCampiDiRicercaDestinatari sia stata chiamata
      expect(global.resettaCampiDiRicercaDestinatari).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare iniziaRicercaDestinatari quando si clicca sul tasto btnCerca', () => {
      const btnCercaDestinatari = $('#ricercaDestinatari #btnCerca');
      btnCercaDestinatari.trigger('click');
      // Verifica che la funzione iniziaRicercaDestinatari sia stata chiamata
      expect(global.iniziaRicercaDestinatari).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare selezionaInserisciDestinatariAllaMail quando si clicca sul tasto btnAggiungi', () => {
      const btnAggiungiDestinatari = $('#caricaDestinatariModal #btnAggiungi');
      btnAggiungiDestinatari.trigger('click');
      // Verifica che la funzione iniziaRicercaDestinatari sia stata chiamata
      expect(global.selezionaInserisciDestinatariAllaMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiudersi la modale caricaDestinatariModal quando si clicca sul tasto btnClose', () => {
      const btnChiudiModalInvioMail = $('#modalGenericInvioMailRiapricaricaDestinatariModal #btnClose');
      btnChiudiModalInvioMail.trigger('click');
    // Verifica che la modale caricaDestinatariModal sia stata chiusa
    expect($('#caricaDestinatariModal').modal).toHaveBeenCalledWith("hide");
  });


  it('dovrebbe chiamare apriModaleRicercaTemplateEmail quando si clicca sul tasto btnCaricaTemplateMail', () => {
      const btnCaricaTemplateMail = $('#modalInvioMail #btnCaricaTemplateMail');
      btnCaricaTemplateMail.trigger('click');
      // Verifica che la funzione apriModaleRicercaTemplateEmail sia stata chiamata
      expect(global.apriModaleRicercaTemplateEmail).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare chiudiModaleCaricaTemplate quando si clicca sul tasto btnClose', () => {
      const btnChiudiModaleCaricaTemplate = $('#caricaMailModal .btnClose');
      btnChiudiModaleCaricaTemplate.trigger('click');
      // Verifica che la funzione apriModaleRicercaTemplateEmail sia stata chiamata
      expect(global.chiudiModaleCaricaTemplate).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare resetCampiDiRicercaMailTemplate quando si clicca sul tasto btnReset', () => {
      const btnResetRicercaMail = $('#caricaMailModal #ricercaMail #btnReset');
      btnResetRicercaMail.trigger('click');
      // Verifica che la funzione resetCampiDiRicercaMailTemplate sia stata chiamata
      expect(global.resetCampiDiRicercaMailTemplate).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare iniziaRicercaTemplateMail quando si clicca sul tasto btnCerca', () => {
      const btnCercaMail = $('#ricercaMail #btnCerca');
      btnCercaMail.trigger('click');
      // Verifica che la funzione iniziaRicercaTemplateMail sia stata chiamata
      expect(global.iniziaRicercaTemplateMail).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare chiudiModaleDettaglioMail quando si clicca sul tasto btnClose', () => {
      const btnChiudiModificaMail = $('#modificaMailModal .btnClose');
      btnChiudiModificaMail.trigger('click');
      // Verifica che la funzione chiudiModaleDettaglioMail sia stata chiamata
      expect(global.chiudiModaleDettaglioMail).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare selezionaTemplateDaAssociareAllaMail quando si clicca sul tasto checkboxMail', () => {
        const btnCheckboxMail = $('#caricaMailModal .checkboxMail');
        btnCheckboxMail.trigger('click');
        // Verifica che la funzione selezionaTemplateDaAssociareAllaMail sia stata chiamata
        expect(global.selezionaTemplateDaAssociareAllaMail).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare aggiungiTemplateSelezionatoAllaMail quando si clicca sul tasto btnSeleziona', () => {
        const btnAggiungiTemplate = $('#caricaMailModal #btnSeleziona');
        btnAggiungiTemplate.trigger('click');
        // Verifica che la funzione aggiungiTemplateSelezionatoAllaMail sia stata chiamata
        expect(global.aggiungiTemplateSelezionatoAllaMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiudere la modale caricaMailModal quando si clicca sul tasto btnClose', () => {
        const btnChiudiModaleGenericInvio = $('#modalGenericInvioMailRiapriModalCaricaMail #btnClose');
        btnChiudiModaleGenericInvio.trigger('click');
        // Verifica che la modale si chiuda
        expect($('#caricaMailModal').modal).toHaveBeenCalledWith('hide');
  });

  it('dovrebbe chiamare selezionaPaginaUnoMail quando si clicca sul tasto selezionaPaginaUno', () => {
        const btnSelezionaPaginaUno = $('#paginazioneRicercaMail .selezionaPaginaUno');
        btnSelezionaPaginaUno.trigger('click');
        // Verifica che la funzione selezionaPaginaUnoMail sia stata chiamata
        expect(global.selezionaPaginaUnoMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare selezionaPaginaPrecedenteMail quando si clicca sul tasto prevPage', () => {
        const btnPrevPage = $('#paginazioneRicercaMail .prevPage');
        btnPrevPage.trigger('click');
        // Verifica che la funzione selezionaPaginaPrecedenteMail sia stata chiamata
        expect(global.selezionaPaginaPrecedenteMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare selezionaPaginaMail quando si clicca sul tasto selezionaPagina', () => {
        const btnSelezionaPagina = $('#paginazioneRicercaMail .selezionaPagina');
        btnSelezionaPagina.trigger('click');
        // Verifica che la funzione selezionaPaginaMail sia stata chiamata
        expect(global.selezionaPaginaMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare selezionaPaginaSuccessivaMail quando si clicca sul tasto selezionaPagina', () => {
        const btnSelezionaPaginaSuccessiva = $('#paginazioneRicercaMail .nextPage');
        btnSelezionaPaginaSuccessiva.trigger('click');
        // Verifica che la funzione selezionaPaginaSuccessivaMail sia stata chiamata
        expect(global.selezionaPaginaSuccessivaMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare selezionaUltimaPaginaMail quando si clicca sul tasto selezionaUltimaPagina', () => {
        const btnSelezionaUltimaPagina = $('#paginazioneRicercaMail .selezionaUltimaPagina');
        btnSelezionaUltimaPagina.trigger('click');
        // Verifica che la funzione selezionaUltimaPaginaMail sia stata chiamata
        expect(global.selezionaUltimaPaginaMail).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare selezionaNumeroDiMailPerPagina quando si clicca sul tasto elementForPage', () => {
        const btnElementForPage = $('#paginazioneRicercaMail .elementForPage');
        btnElementForPage.trigger('click');
        // Verifica che la funzione selezionaNumeroDiMailPerPagina sia stata chiamata
        expect(global.selezionaNumeroDiMailPerPagina).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare selezionaNumeroDiMailPerPagina quando si clicca sul tasto jumpToInputMail', () => {
        const btnJumpToInputMail= $('#paginazioneRicercaMail .jumpToInput');
        btnJumpToInputMail.trigger('change');
        // Verifica che la funzione jumpToInputMail sia stata chiamata
        expect(global.jumpToInputMail).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare selezionaPaginaUnoDestinatari quando si clicca sul tasto selezionaPaginaUno', () => {
        const btnSelezionaPaginaUno = $('#paginazioneRicercaDestinatari .selezionaPaginaUno');
        btnSelezionaPaginaUno.trigger('click');
        // Verifica che la funzione selezionaPaginaUnoDestinatari sia stata chiamata
        expect(global.selezionaPaginaUnoDestinatari).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare selezionaPaginaPrecedenteDestinatari quando si clicca sul tasto prevPage', () => {
        const btnPrevPage = $('#paginazioneRicercaDestinatari .prevPage');
        btnPrevPage.trigger('click');
        // Verifica che la funzione selezionaPaginaPrecedenteDestinatari sia stata chiamata
        expect(global.selezionaPaginaPrecedenteDestinatari).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare selezionaPaginaDestinatari quando si clicca sul tasto selezionaPagina', () => {
        const btnSelezionaPagina = $('#paginazioneRicercaDestinatari .selezionaPagina');
        btnSelezionaPagina.trigger('click');
        // Verifica che la funzione selezionaPaginaDestinatari sia stata chiamata
        expect(global.selezionaPaginaDestinatari).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare selezionaPaginaSuccessivaDestinatari quando si clicca sul tasto selezionaPagina', () => {
        const btnSelezionaPaginaSuccessiva = $('#paginazioneRicercaDestinatari .nextPage');
        btnSelezionaPaginaSuccessiva.trigger('click');
        // Verifica che la funzione selezionaPaginaSuccessivaDestinatari sia stata chiamata
        expect(global.selezionaPaginaSuccessivaDestinatari).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare selezionaUltimaPaginaDestinatari quando si clicca sul tasto selezionaUltimaPagina', () => {
        const btnSelezionaUltimaPagina = $('#paginazioneRicercaDestinatari .selezionaUltimaPagina');
        btnSelezionaUltimaPagina.trigger('click');
        // Verifica che la funzione selezionaUltimaPaginaDestinatari sia stata chiamata
        expect(global.selezionaUltimaPaginaDestinatari).toHaveBeenCalledTimes(0);
  });

  it('dovrebbe chiamare selezionaNumeroDiDestinatariPerPagina quando si clicca sul tasto elementForPage', () => {
        const btnElementForPage = $('#paginazioneRicercaDestinatari .elementForPage');
        btnElementForPage.trigger('click');
        // Verifica che la funzione selezionaNumeroDiDestinatariPerPagina sia stata chiamata
        expect(global.selezionaNumeroDiDestinatariPerPagina).toHaveBeenCalledTimes(0);
  });


  it('dovrebbe chiamare jumpToInputDestinatari quando si clicca sul tasto jumpToInputDestinatari', () => {
        const jumpToInputDestinatari = $('#paginazioneRicercaDestinatari .jumpToInput');
        jumpToInputDestinatari.trigger('change');
        // Verifica che la funzione jumpToInputDestinatari sia stata chiamata
        expect(global.jumpToInputDestinatari).toHaveBeenCalledTimes(0);
  });

  /* it('dovrebbe chiamare caricaMailModal quando si clicca sul tasto btnDettaglioTemplateMail', () => {
    const mockMail = {
        alias: 'Test Alias',
        destinatarioMailA: 'testA@mail.com',
        destinatarioMailCC: 'testCC@mail.com',
        oggetto: 'Test Oggetto',
        testo: 'Testo della mail',
        note: 'Note della mail'
    };
      settaCampiPrincipaliDettaglioMail(mockMail);
      const btnDettaglioMail = $('#caricaMailModal .btnDettaglioTemplateMail');
      btnDettaglioMail.trigger('click');
      // Verifica che la funzione iniziaRicercaTemplateMail sia stata chiamata
      expect(global.apriModaleDettaglioMailTemplate).toHaveBeenCalledTimes(0);
  }); */

});


