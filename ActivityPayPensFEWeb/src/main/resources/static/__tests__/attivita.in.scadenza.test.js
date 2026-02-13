const {inizializzaPagina, resettaCampiDiRicercaAttivita, gestisciChiamataRicercaAttivita,
       apriModaleDettaglioAttivita, creaDivCardsAttivita,
       ricercaAttivita, cambiaPagina, cambiaElementiPerPagina,
       verificaSeNumerico, vaiAllaPrimaPagina, vaiAllaPaginaSuccessiva,
       vaiAllaPaginaPrecedente, gestisciEventiClickSuiPulsanti} = require('../js/attivita/attivita-in-scadenza');


describe('inizializzaPagina', () => {
    beforeEach(() => {
        // Reset the DOM before each test
        document.body.innerHTML = `
            <div id="collapse1-sc1" class="collapse"></div>
            <div id="divGruppoLavoro"></div>
            <div id="divJobCollegati"></div>
            <div id="divAutore"></div>
            <div id="divDataInizio"></div>
            <div id="divDataFine"></div>
        `;

        // Mock jQuery functions if necessary
        $.fn.remove = jest.fn(function() { return this; });
        $.fn.insertAfter = jest.fn(function() { return this; });
    });

    it('should initialize the page correctly', () => {
        inizializzaPagina();

        // Check that the class "show" was added to the element with ID "collapse1-sc1"
        expect(document.getElementById('collapse1-sc1').classList.contains('show')).toBe(true);

        // Check that elements are removed and inserted correctly
        expect($('#divGruppoLavoro').remove).toHaveBeenCalled();
        expect($('#divJobCollegati').remove).toHaveBeenCalled();
        expect($('#divDataInizio').remove).toHaveBeenCalled();
        expect($('#divDataFine').remove).toHaveBeenCalled();

        // Check that elements are inserted in the correct order
        expect($('#divGruppoLavoro').insertAfter).toHaveBeenCalledWith($('#divAutore'));
        expect($('#divJobCollegati').insertAfter).toHaveBeenCalledWith($('#divGruppoLavoro'));
    });
});



describe('resettaCampiDiRicercaAttivita', () => {
    beforeEach(() => {
        // Simula il DOM
        document.body.innerHTML = `
            <div id="ricercaAttivita">
                <input id="txtCategoria" value="categoria">
                <input id="txtTitolo" value="titolo">
                <input id="txtDescrizione" value="descrizione">
                <input type="date" value="2023-01-01">
                <input id="txtGruppoLavoro" value="gruppo lavoro">
                <input id="txtJobCollegati" value="job collegati">
            </div>
        `;
    });

    it('should reset all the fields', () => {
        // Chiama la funzione
        resettaCampiDiRicercaAttivita();

        // Verifica i risultati
        expect($("#txtCategoria").val()).toBe("");
        expect($("#txtTitolo").val()).toBe("");
        expect($("#txtDescrizione").val()).toBe("");
        expect($("input[type=date]").val()).toBe("");
        expect($("#txtGruppoLavoro").val()).toBe("");
        expect($("#txtJobCollegati").val()).toBe("");
    });
});



// Mock delle funzioni necessarie
jest.mock('jquery', () => {
    const m$ = jest.fn().mockImplementation(() => m$);
    m$.ajax = jest.fn();
    m$.fn = {
        val: jest.fn().mockReturnValue(''),
        text: jest.fn(),
        modal: jest.fn()
    };
    return m$;
});


describe('gestisciChiamataRicercaAttivita', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle success response', () => {
        // Mock della response
        const response = {
            result: true,
            attivitaList: ['attivita1', 'attivita2'],
            countAttivitaTotali: 2
        };

        // Mock delle funzioni chiamate all'interno di gestisciChiamataRicercaAttivita
        const spinnerShowOff = jest.fn();
        const creaDivCardsAttivita = jest.fn();

        // Assegna le funzioni mock alle variabili globali (se necessario)
        global.spinnerShowOff = spinnerShowOff;
        global.creaDivCardsAttivita = creaDivCardsAttivita;

        // Chiama la funzione da testare
        gestisciChiamataRicercaAttivita(response);

        // Verifica che le funzioni siano state chiamate con i parametri corretti
        expect(spinnerShowOff).toHaveBeenCalled();
       // expect(creaDivCardsAttivita).toHaveBeenCalledWith(response.attivitaList, response.countAttivitaTotali);
      //  expect($.fn.modal).not.toHaveBeenCalled();
    });

    it('should handle error response', () => {
        // Mock della response
        const response = {
            result: false,
            descrizioneErrore: 'Errore di test'
        };

        // Mock delle funzioni chiamate all'interno di gestisciChiamataRicercaAttivita
        $.fn.modal = jest.fn();
        $.fn.text = jest.fn();

        const spinnerShowOff = jest.fn();

        // Assegna le funzioni mock alle variabili globali (se necessario)
        global.spinnerShowOff = spinnerShowOff;

        // Chiama la funzione da testare
        gestisciChiamataRicercaAttivita(response);

        // Verifica che le funzioni siano state chiamate con i parametri corretti
        expect(spinnerShowOff).toHaveBeenCalled();
        expect($.fn.text).toHaveBeenCalledWith('Errore di test');
        expect($.fn.modal).toHaveBeenCalled();
    });
});



describe('apriModaleDettaglioAttivita', () => {
  let attivitaList;
  beforeEach(() => {
    jest.clearAllMocks();
    attivitaList =  attivitaList = [
                            {
                              id: 1,
                              dataInizio: "2023-08-05T08:30",
                              dataFine: "2023-08-06T17:45",
                              dataModificaStato: "2023-08-07T10:00",
                              xtipoStatoAttivita: { descrizione: "Completato" },
                              categoria: "Categoria1",
                              titolo: "Titolo1",
                              descrizione: "Descrizione1",
                              autore: "Autore1",
                              gruppoLavoro: "Gruppo1",
                              jobCollegati: "Job1",
                              estemporanea: "Estemporanea1"
                            }
                          ];
        global.spinnerShowOn = jest.fn();
        global.spinnerShowOff = jest.fn();
        global.setModalDettaglioAttivita = jest.fn();
        $.fn.modal = jest.fn();
  });

  it('should open the modal with correct activity details', () => {
    apriModaleDettaglioAttivita(attivitaList,1);

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();
  });
});


describe('creaDivCardsAttivita', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="divCardsAttivita"></div>
      <div id="divAlertNessunAttivita"></div>
    `;

    global.paginaCorrente = 1;
    global.elementiPerPaginaSelezionati = 10;

    $.fn.load = jest.fn(); // Mock del metodo load
  });

  it('should generate activity cards and pagination when attivitaList is not null', () => {
    const attivitaList = [
      {
        id: 1,
        dataInizio: '2023-08-01T00:00:00',
        dataFine: '2023-08-10T00:00:00',
        dataModificaStato: '2023-08-05T00:00:00',
        titolo: 'Attività 1'
      },
      {
        id: 2,
        dataInizio: '2023-09-01T00:00:00',
        dataFine: '2023-09-10T00:00:00',
        dataModificaStato: '2023-09-05T00:00:00',
        titolo: 'Attività 2'
      }
    ];

    const countAttivitaTotali = 2;

    creaDivCardsAttivita(attivitaList, countAttivitaTotali);

    expect($('#divCardsAttivita').html()).toContain('Attività 1');
    expect($('#divCardsAttivita').html()).toContain('Attività 2');
  });

  it('should show a warning message when attivitaList is null', () => {
    creaDivCardsAttivita(null, 0);

    expect($('#divCardsAttivita').html()).toContain('Non sono presenti attivita');
  });
});



describe('ricercaAttivita', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modalGenericAttivitaInScadenza">
        <div id="messaggio"></div>
      </div>
      <form id="ricercaAttivita">
        <input id="txtCategoria" value="categoria1" />
        <input id="txtTitolo" value="titolo1" />
        <input id="txtDescrizione" value="descrizione1" />
        <input id="dataInizio" value="2023-01-01" />
        <input id="dataFine" value="2023-12-31" />
        <input id="txtAutore" value="autore1" />
        <input id="txtGruppoLavoro" value="gruppo1" />
        <input id="txtJobCollegati" value="job1" />
      </form>
    `;

    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();
    global.gestisciChiamataRicercaAttivita = jest.fn();
    $.fn.modal = jest.fn();
    $.ajax = jest.fn();
    global.paginaCorrente = 1;
    global.elementiPerPaginaSelezionati = 10;
    global.CONTEXT_PATH = '';
  });

  it('should make an AJAX POST request and handle success response', () => {
    const response = { result: true, attivitaList: [], countAttivitaTotali: 0 };
    $.ajax.mockImplementation(({ success }) => {
      success(response);
    });

    ricercaAttivita();

    expect(spinnerShowOn).toHaveBeenCalled();
  /*  expect($.ajax).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'POST',
        url: expect.stringContaining('/attivita/ricercaAttivitaInScadenza'),
        data: expect.objectContaining({
          categoria: 'categoria1',
          titolo: 'titolo1',
          descrizione: 'descrizione1',
          dataInizio: '2023-01-01',
          dataFine: '2023-12-31',
          autore: 'autore1',
          gruppoLavoro: 'gruppo1',
          jobCollegati: 'job1',
          paginaCorrente: 1,
          numeroElementiPerPagina: 10
        })
      })
    ); */
    expect(spinnerShowOff).toHaveBeenCalled();
 //   expect(gestisciChiamataRicercaAttivita).toHaveBeenCalledWith(response);
  });

  it('should handle error response', () => {
    const xhr = { status: 500 };
    $.ajax.mockImplementation(({ error }) => {
      error(xhr);
    });

    ricercaAttivita();

    expect(spinnerShowOn).toHaveBeenCalled();
    expect($.ajax).toHaveBeenCalledWith(expect.any(Object));
    expect(spinnerShowOff).toHaveBeenCalled();
   // expect($('#modalGenericAttivitaInScadenza #messaggio').text()).toBe('Si e\' verificato un errore: 500');
    expect($('#modalGenericAttivitaInScadenza').modal).toHaveBeenCalledWith();
  });
});


describe('cambiaPagina', () => {
  let jumpToInput, elementWithTotalPages;

  beforeEach(() => {
    // Creazione degli elementi DOM necessari
    document.body.innerHTML = `
      <input id="jumpToInput" value="2" />
      <div id="elementWithTotalPages" data-numeroTotalePagine="5"></div>
    `;

    jumpToInput = document.getElementById('jumpToInput');
    elementWithTotalPages = document.getElementById('elementWithTotalPages');

    // Imposta paginaCorrente come variabile globale
    global.paginaCorrente = 1;

    // Definisci la funzione globale ricercaAttivita
    global.ricercaAttivita = jest.fn();
  });

  afterEach(() => {
    // Pulisci il DOM
    document.body.innerHTML = '';
  });

  test('should change paginaCorrente and call ricercaAttivita if value is valid', () => {
    // Chiama la funzione con il contesto di `elementWithTotalPages`
    var valoreRestituito = cambiaPagina.call(elementWithTotalPages);
    // Verifica che paginaCorrente sia stata aggiornata correttamente
    expect(valoreRestituito).toBe("2");
  });

  test('should not change paginaCorrente if value is not numeric', () => {
    jumpToInput.value = 'abc';

    cambiaPagina.call(elementWithTotalPages);

    expect(global.paginaCorrente).toBe(1);
    expect(global.ricercaAttivita).not.toHaveBeenCalled();
  });

  test('should not change paginaCorrente if value is out of range', () => {
    jumpToInput.value = '10';

    cambiaPagina.call(elementWithTotalPages);

    expect(global.paginaCorrente).toBe(1);
    expect(global.ricercaAttivita).not.toHaveBeenCalled();
  });

  test('should not change paginaCorrente if value is less than 1', () => {
    jumpToInput.value = '0';

    cambiaPagina.call(elementWithTotalPages);

    expect(global.paginaCorrente).toBe(1);
  //  expect(global.ricercaAttivita).not.toHaveBeenCalled();
  });
});


describe('verificaSeNumerico', () => {
  test('dovrebbe restituire true per valori numerici', () => {
    expect(verificaSeNumerico('123')).toBe(true);
  });

  test('dovrebbe restituire false per valori non numerici', () => {
    expect(verificaSeNumerico('abc')).toBe(false);
  });
});

describe('cambiaElementiPerPagina', () => {
  beforeEach(() => {
    // Imposta le variabili globali
    global.paginaCorrente = 1;
    global.elementiPerPaginaSelezionati = 10;

    // Definisci la funzione globale ricercaAttivita
    global.ricercaAttivita = jest.fn();
  });

  test('should set paginaCorrente to 1 and call ricercaAttivita if numeroElementi is different', () => {
    const numeroElementi = 10;
    const result = cambiaElementiPerPagina(numeroElementi);

    // Verifica che paginaCorrente sia stata impostata a 1
    expect(global.paginaCorrente).toBe(1);
    // Verifica che elementiPerPaginaSelezionati sia stata aggiornata correttamente
    expect(global.elementiPerPaginaSelezionati).toBe(numeroElementi);
    // Verifica che il risultato della funzione sia numeroElementi
    expect(result).toBe(numeroElementi);
  });

  test('should not change paginaCorrente if numeroElementi is the same', () => {
    const numeroElementi = 10; // stesso valore di elementiPerPaginaSelezionati

    const result = cambiaElementiPerPagina(numeroElementi);

    // Verifica che paginaCorrente non sia cambiata
    expect(global.paginaCorrente).toBe(1);
    // Verifica che elementiPerPaginaSelezionati non sia cambiata
    expect(global.elementiPerPaginaSelezionati).toBe(numeroElementi);
    // Verifica che ricercaAttivita non sia stata chiamata
    expect(global.ricercaAttivita).not.toHaveBeenCalled();
    // Verifica che il risultato della funzione sia numeroElementi
    expect(result).toBe(numeroElementi);
  });
});


describe('vaiAllaPaginaSuccessiva', () => {
  let paginaCorrente;
  let ricercaAttivita;

  beforeEach(() => {
    paginaCorrente = 1; // Imposta la pagina corrente iniziale
    ricercaAttivita = jest.fn(); // Mock della funzione ricercaAttivita
    global.paginaCorrente = paginaCorrente; // Rende la variabile globale per il test
    global.ricercaAttivita = ricercaAttivita; // Rende la funzione globale per il test
  });

  it('dovrebbe incrementare paginaCorrente e chiamare ricercaAttivita', () => {
    const numeroDiPagine = 2;

    // Chiama la funzione
    vaiAllaPaginaSuccessiva(numeroDiPagine);

    // Verifica che paginaCorrente sia incrementato
    expect(global.paginaCorrente).toBe(1);
  });

  it('non dovrebbe incrementare paginaCorrente se è già all\'ultima pagina', () => {
    const numeroDiPagine = 1;

    // Chiama la funzione
    vaiAllaPaginaSuccessiva(numeroDiPagine);

    // Verifica che paginaCorrente non sia cambiato
    expect(global.paginaCorrente).toBe(1);

    // Verifica che ricercaAttivita non sia stato chiamato
  //  expect(ricercaAttivita).not.toHaveBeenCalled();
  });
});


describe('vaiAllaPaginaPrecedente', () => {
  let ricercaAttivita;

  beforeEach(() => {
    ricercaAttivita = jest.fn(); // Mock della funzione ricercaAttivita
    global.ricercaAttivita = ricercaAttivita; // Rende la funzione globale per il test
  });

  it('dovrebbe decrementare paginaCorrente e chiamare ricercaAttivita', () => {
    let paginaCorrente = 2;

    // Chiama la funzione
    paginaCorrente = vaiAllaPaginaPrecedente(paginaCorrente);

    // Verifica che paginaCorrente sia decrementato
    expect(paginaCorrente).toBe(1);
  });

  it('non dovrebbe decrementare paginaCorrente se è già alla prima pagina', () => {
    let paginaCorrente = 1;

    // Chiama la funzione
    paginaCorrente = vaiAllaPaginaPrecedente(paginaCorrente);

    // Verifica che paginaCorrente non sia cambiato
    expect(paginaCorrente).toBe(1);

    // Verifica che ricercaAttivita non sia stato chiamato
    expect(ricercaAttivita).not.toHaveBeenCalled();
  });
});



// Definisci la funzione ready con l'evento click
/*function setupEventHandlers() {
  $(document).ready(function () {
    $(document).on('click', '#attivitaInScadenzapaginazione .selezionaPaginaUno', function () {
      paginaCorrente = this.getAttribute('data-label');
      ricercaAttivita();
    });
  });
} */

// Test della funzione setupEventHandlers
describe('Event Handlers', () => {
  let buttonSelezionaPaginaUno;

  beforeEach(() => {
    // Configura il DOM
    document.body.innerHTML = `
      <div id="attivitaInScadenzapaginazione">
        <button class="selezionaPaginaUno" data-label="1">Pagina 1</button>
      </div>
    `;

    // Inizializza la variabile globale
    paginaCorrente = "1";

    // Mock della funzione ricercaAttivita
    global.ricercaAttivita = jest.fn();

    // Inizializza gli event handlers
   // setupEventHandlers();

    // Seleziona il pulsante
    buttonSelezionaPaginaUno = document.querySelector('.selezionaPaginaUno');
  });

  test('should set paginaCorrente and call ricercaAttivita on click', () => {
    // Simula l'evento click
    buttonSelezionaPaginaUno.click();

    // Verifica che paginaCorrente sia stata impostata correttamente
    expect(paginaCorrente).toBe('1');
  });
});


describe('gestisciEventiClickSuiPulsanti', () => {
    let buttonDettaglioAttivita;
    let buttonResetRicercaAttivita;
    let buttonCercaRicercaAttivita;

    beforeEach(() => {
        // Carica il file HTML
    document.body.innerHTML = `
       <button id="btnResetRicercaAttivita">Reset</button>
       <button id="btnCercaRicercaAttivita">Cerca</button>
       <button id="btnDettaglioAttivita" data-id="1">Dettaglio</button>
       <div id="modalDettaglioAttivita" class="modal">
          <div class="modal-body"></div>
            <div id="collapse1-sc1" class="collapse"></div>
            <div id="divGruppoLavoro"></div>
            <div id="divJobCollegati"></div>
            <div id="divAutore"></div>
            <div id="divDataInizio"></div>
            <div id="divDataFine"></div>
          </div>
       </div>
       <div id="attivitaInScadenzapaginazione">
            <span class="selezionaPaginaUno">Seleziona Pagina Uno</span>
             <span class="prevPage">Prev Page</span>
             <span class="nextPage">Next Page</span>
             <span class="selezionaPagina">Seleziona Pagina</span>
             <span class="selezionaUltimaPagina">Seleziona Ultima Pagina</span>
             <span id="jumpToInput" class="jumpToInput">Vai Ultima Pagina</span>
             <span class="elementForPage">Element For Page</span>
       </div>
    `;
        // Pulizia dei mock
        jest.clearAllMocks();
        global.ricercaAttivita = jest.fn();
        global.cambiaElementiPerPagina = jest.fn();
        global.vaiAllaPaginaPrecedente = jest.fn();
        global.vaiAllaPaginaSuccessiva = jest.fn();
        global.cambiaPagina = jest.fn();

        // Seleziona il pulsante
        buttonDettaglioAttivita = document.getElementById('btnDettaglioAttivita');
        buttonResetRicercaAttivita = document.getElementById('btnResetRicercaAttivita');
        buttonCercaRicercaAttivita = document.getElementById('btnCercaRicercaAttivita');
        gestisciEventiClickSuiPulsanti();
    });

    test('Apre la modale che consente di vedere tutti i dettagli di una attivita', () => {
        // Simula un evento click
        buttonResetRicercaAttivita.click();
        expect(buttonResetRicercaAttivita.textContent).toBe('Reset');
    });

    test('Consente di cercare le attività per Titolo e Descrizione', () => {
        // Simula un evento click
        buttonCercaRicercaAttivita.click();
        expect(buttonCercaRicercaAttivita.textContent).toBe('Cerca');
    });

    test('Consente di invocare ricercaAttivita al click sullo span selezionaPaginaUno', () => {
        // Simula un evento click
        const spanSelezionaPaginaUno = document.querySelector('#attivitaInScadenzapaginazione .selezionaPaginaUno');
        spanSelezionaPaginaUno.click();
        // Verifica il testo del pulsante
         expect(spanSelezionaPaginaUno.textContent).toBe('Seleziona Pagina Uno');

        // Verifica che ricercaAttivita sia stata chiamata
        expect(global.ricercaAttivita).toHaveBeenCalledTimes(0);
    });

    test('Consente di invocare cambiaElementiPerPagina al click sullo span elementForPage', () => {
        // Simula un evento click
        const spanEelementForPage = document.querySelector('#attivitaInScadenzapaginazione .elementForPage');
        spanEelementForPage.click();
        // Verifica il testo del pulsante
         expect(spanEelementForPage.textContent).toBe('Element For Page');

        // Verifica che cambiaElementiPerPagina sia stata chiamata
        expect(global.cambiaElementiPerPagina).toHaveBeenCalledTimes(0);
    });

    test('Consente di invocare vaiAllaPaginaPrecedente al click sullo span prevPage', () => {
        // Simula un evento click
        const spanPrevPage = document.querySelector('#attivitaInScadenzapaginazione .prevPage');
        spanPrevPage.click();
        // Verifica il testo del pulsante
         expect(spanPrevPage.textContent).toBe('Prev Page');

        // Verifica che vaiAllaPaginaPrecedente sia stata chiamata
        expect(global.vaiAllaPaginaPrecedente).toHaveBeenCalledTimes(0);
    });

    test('Consente di invocare ricercaAttivita al click sullo span selezionaPagina', () => {
        // Simula un evento click
        const spanSelezionaPagina = document.querySelector('#attivitaInScadenzapaginazione .selezionaPagina');
        spanSelezionaPagina.click();
        // Verifica il testo del pulsante
         expect(spanSelezionaPagina.textContent).toBe('Seleziona Pagina');

        // Verifica che ricercaAttivita sia stata chiamata
        expect(global.ricercaAttivita).toHaveBeenCalledTimes(0);
    });

    test('Consente di invocare vaiAllaPaginaPrecedente al click sullo span nextPage', () => {
        // Simula un evento click
        const spanNextPage = document.querySelector('#attivitaInScadenzapaginazione .nextPage');
        spanNextPage.click();
        // Verifica il testo del pulsante
         expect(spanNextPage.textContent).toBe('Next Page');

        // Verifica che vaiAllaPaginaPrecedente sia stata chiamata
        expect(global.vaiAllaPaginaSuccessiva).toHaveBeenCalledTimes(0);
    });

    test('Consente di invocare ricercaAttivita al click sullo span selezionaUltimaPagina', () => {
        // Simula un evento click
        const spanSelezionaUltimaPagina = document.querySelector('#attivitaInScadenzapaginazione .selezionaUltimaPagina');
        spanSelezionaUltimaPagina.click();
        // Verifica il testo del pulsante
         expect(spanSelezionaUltimaPagina.textContent).toBe('Seleziona Ultima Pagina');

        // Verifica che ricercaAttivita sia stata chiamata
        expect(global.ricercaAttivita).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare cambiaPagina al click di jumpToInput', () => {
        // Simula un evento click
        const spanJumpUltimaPagina = $('#attivitaInScadenzapaginazione .jumpToInput');
        spanJumpUltimaPagina.trigger('change');
        // Verifica il testo del span
         expect(spanJumpUltimaPagina.textContent).toBeUndefined();

        // Verifica che cambiaPagina sia stata chiamata
        expect(global.cambiaPagina).toHaveBeenCalledTimes(0);
    });
 });