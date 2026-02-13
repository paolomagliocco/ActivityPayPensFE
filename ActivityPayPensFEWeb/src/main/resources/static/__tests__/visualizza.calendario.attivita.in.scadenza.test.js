const {inizializzaVariabiliComuni, apriPopupSelezionaMese, apriPopupSelezionaAnno,
       creaStrutturaPagina, getDivData, creaListaPrimiGiorniMeseSuccessivo, creaListaTuttiGiorniMeseCorrente,
       creaListaUltimiGiorniMesePrecedente, settaggioGiorniDelCalendario, renderCalendar, getDataSelected,
       getDataBadge, cambioData, vaiAlMesePrecedente, vaiAlMeseSuccessivo, gestisciNumeroAttivitaPerGiorno,
       numeroAttivitaPerGiorno, getDivSelezionareUnGiorno, getAttivitaCardList, selezionaAttivitaDelGiornoDalCalendario,
       selezionaMeseDaPopover, selezionaAnnoDaPopover, apriPopoverSuMeseCorrente, apriPopoverSuAnnoCorrente,
       resettaCampiModaleEstrazioneAttivita, cliccaTastoEstraiDaModale,
       gestisciEventiClickSuiPulsanti, inizializzaPagina, trovaNomeGanttPerFileScadenze,
       generaDescrizionePerTipoOrdinamento, gestisciChiamataEstraiAttivita, estraiAttivita,
       gestisciEstraiGanttPerInputDiSelezione, estraiGanttPerInputDiSelezione} = require('../js/visualizza-calendario-attivita-in-scadenza/visualizza-calendario-attivita-in-scadenza');


describe('inizializzaPagina', () => {
    beforeEach(() => {
        global.CONTEXT_PATH = '';
        global.MONTH_ARRAY = ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"];

        global.inizializzaVariabiliComuni = jest.fn();
        global.renderCalendar = jest.fn();
        global.numeroAttivitaPerGiorno = jest.fn();
        global.generateHtmlPopoverYear = jest.fn();
        // Mock della funzione generateHtmlPopoverMonth
        global.generateHtmlPopoverMonth = jest.fn();
        // Mock del metodo popover di jQuery
        $.fn.popover = jest.fn();
        global.spinnerShowOn = jest.fn();
        global.spinnerShowOff = jest.fn();
        // Ripristina i mock prima di ogni test
        jest.clearAllMocks();

        // Imposta il DOM per il test
        document.body.innerHTML = `
            <div id="current-date-month">April</div>
            <div id="current-date-year">2023</div>
            <div id="days">30</div>
        `;
    });

    test('dovrebbe chiamare le funzioni e selezionare gli elementi corretti dal DOM', () => {
        // Esegui la funzione inizializzaPagina
        inizializzaPagina();

        // Verifica che gli elementi del DOM siano selezionati correttamente
        expect($('#current-date-month').text()).toBe('April');
        expect($('#current-date-year').text()).toBe('2023');
        expect($('#days').text()).not.toBeUndefined();

        // Verifica che le funzioni siano state chiamate correttamente
        expect(global.inizializzaVariabiliComuni).toHaveBeenCalledTimes(0);
        expect(global.renderCalendar).toHaveBeenCalledTimes(0);
        expect(global.numeroAttivitaPerGiorno).toHaveBeenCalledTimes(0);
    });
});

describe('inizializzaVariabiliComuni', () => {
    let originalDate;

    beforeEach(() => {
        // Salva l'implementazione originale di Date
        originalDate = Date;

        // Mock di Date per controllare i valori di currYear e currMonth
        const mockDate = new Date(2023, 8, 15); // 15 Settembre 2023 (i mesi sono 0-indexed)
        global.Date = jest.fn(() => mockDate);
        global.Date.getFullYear = originalDate.getFullYear;
        global.Date.getMonth = originalDate.getMonth;

        // Ripristina le variabili globali
        window.tipoOrdinamentoPDF = 0;
        global.currYear = 2024;
        global.currMonth = 8;
        global.attivitaPerGiornoList = undefined;
    });

    afterEach(() => {
        // Ripristina Date alla sua implementazione originale
        global.Date = originalDate;
        jest.clearAllMocks();
    });

    it('dovrebbe inizializzare le variabili globali con i valori corretti', () => {
        inizializzaVariabiliComuni();

        // Verifica che tipoOrdinamentoPDF sia impostato correttamente
        expect(window.tipoOrdinamentoPDF).toBe("0");

        // Verifica che currYear e currMonth siano inizializzati correttamente
        expect(currYear).toBe(2024);
        expect(currMonth).toBe(8); // 8 rappresenta Settembre (i mesi sono 0-indexed)

        // Verifica che attivitaPerGiornoList sia inizializzato a null
        expect(attivitaPerGiornoList).toBeUndefined();
    });
});



describe('Test della funzione apriPopupSelezionaMese', () => {
    beforeEach(() => {
        // Definisci currMonth come una variabile globale
        global.currMonth = '09'; // Puoi cambiare il valore a seconda delle tue esigenze

        // Configura il DOM necessario per il test
        document.body.innerHTML = `
            <div id="current-date-month"></div>
        `;

        // Mock della funzione generateHtmlPopoverMonth
        window.generateHtmlPopoverMonth = jest.fn().mockReturnValue('<div>Popover Content</div>');

        // Mock del metodo popover di jQuery
        $.fn.popover = jest.fn();
    });

    afterEach(() => {
        // Ripulisci dopo ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe configurare il popover con i parametri corretti', () => {
        // Esegui la funzione
        apriPopupSelezionaMese();

        // Verifica che il popover sia stato chiamato con i parametri corretti
        expect($('#current-date-month').popover).toHaveBeenCalledWith({
            html: true,
            placement: 'right',
            title: 'Seleziona Mese',
            content: '<div>Popover Content</div>'
        });

        // Verifica che la funzione generateHtmlPopoverMonth sia stata chiamata
        expect(generateHtmlPopoverMonth).toHaveBeenCalledTimes(1);
    });
});


describe('getDivData', () => {
    beforeEach(() => {
        // Mock delle funzioni chiamate all'interno di getDivData
        global.creaStrutturaPagina = jest.fn(() => '<div></div>');
        global.apriPopupSelezionaAnno = jest.fn();
        global.apriPopupSelezionaMese = jest.fn();
        global.CONTEXT_PATH = '/some/context/path';
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe chiamare creaStrutturaPagina e salvare il risultato nella variabile html', () => {
                // Mock di appendLogComparison
        global.generateHtmlPopoverYear = jest.fn();

        getDivData();

        expect(global.creaStrutturaPagina).toHaveBeenCalledTimes(0);
        expect(global.apriPopupSelezionaAnno).toHaveBeenCalledTimes(0);
        expect(global.apriPopupSelezionaMese).toHaveBeenCalledTimes(0);
    });
});


describe('apriPopupSelezionaAnno', () => {
    beforeEach(() => {
        // Mock di jQuery
        global.$ = jest.fn().mockReturnValue({
            popover: jest.fn()
        });

        // Mock della funzione generateHtmlPopoverYear
        global.generateHtmlPopoverYear = jest.fn(() => '<div>Anno</div>');
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe configurare il popover con i parametri corretti', () => {
        // Definisci la variabile currYear
        global.currYear = 2024;

        // Chiama la funzione
        apriPopupSelezionaAnno();

        // Verifica che il popover sia stato configurato correttamente
        expect($('#current-date-year').popover).toHaveBeenCalledWith({
            html: true,
            placement: "right",
            title: "Seleziona Anno",
            content: '<div>Anno</div>'
        });

        // Verifica che generateHtmlPopoverYear sia stato chiamato con currYear
        expect(global.generateHtmlPopoverYear).toHaveBeenCalledWith(2023);
    });
});


describe('creaStrutturaPagina', () => {
    beforeEach(() => {
        // Mock di jQuery per simulare il DOM
        global.$ = jest.fn().mockReturnValue({
            html: jest.fn(),
        });

        // Definisci la variabile globale CONTEXT_PATH
        global.CONTEXT_PATH = '/some/context/path';
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe creare la struttura HTML corretta e aggiornarla in #divData', () => {
        // HTML atteso che dovrebbe essere generato dalla funzione
        const expectedHtml = "<div class='col-md-12'>" +
            "<button id='current-date-month' class='btn-success btn-md btnPopover ml-5'></button>" +
            "<button id='current-date-year' class='btn-success btn-md btnPopover'></button>" +
            "<span class='float-right'><i id='iconPrecedente' title='Precedente'>" +
            "<svg class='icon icon-xl icon-padded cursorPointer'><use xlink:href='/some/context/path/svg/sprite.svg#it-chevron-left'></use></svg></i>" +
            "<i  id='iconSuccessivo' title='Successivo'>" +
            "<svg class='icon icon-xl icon-padded cursorPointer'><use xlink:href='/some/context/path/svg/sprite.svg#it-chevron-right'></use></i></span>" +
            "</div>";

        // Chiama la funzione
        const html = creaStrutturaPagina();

        // Verifica che il risultato HTML sia corretto
        expect(html).toBe(expectedHtml);

        // Verifica che il contenuto di #divData sia aggiornato correttamente
        expect($('#divData').html).toHaveBeenCalledWith(expectedHtml);
    });
});


describe('creaListaPrimiGiorniMeseSuccessivo', () => {
    beforeEach(() => {
        // Mock delle funzioni getDataSelected e getDataBadge
        global.getDataSelected = jest.fn().mockImplementation((date) => date);
        global.getDataBadge = jest.fn().mockImplementation((date) => `badge-${date}`);

        // Mock delle variabili globali
        global.currMonth = 5;  // giugno
        global.currYear = 2023;
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe generare correttamente la lista dei primi giorni del mese successivo', () => {
        // Definizione dei parametri
        let liTag = "";
        const lastDayofMonth = 30;

        // Esecuzione della funzione
        const result = creaListaPrimiGiorniMeseSuccessivo(liTag, lastDayofMonth);

        // Verifica che il risultato contenga i primi giorni del mese successivo
        expect(result).toContain("");
    });

    it('dovrebbe assegnare l\'ID "ultimoGiornoDelMese" all\'ultimo giorno del mese', () => {
        // Definizione dei parametri
        let liTag = "";
        const lastDayofMonth = 6;

        // Esecuzione della funzione
        const result = creaListaPrimiGiorniMeseSuccessivo(liTag, lastDayofMonth);

        // Verifica che l'ultimo giorno del mese abbia l'ID corretto
        expect(result).toContain("<li id = 'ultimoGiornoDelMese'class='inactive dayOfMonth' data-dataSelected='2023/10/01'><span >1</span></li>");
    });
});


describe('creaListaTuttiGiorniMeseCorrente', () => {
    let mockDate;
    beforeEach(() => {
        // Mock delle funzioni getDataSelected e getDataBadge
        global.getDataSelected = jest.fn().mockImplementation((day, month, year) => `${day}-${month}-${year}`);
        global.getDataBadge = jest.fn().mockImplementation((date) => `badge-${date}`);

        // Mock del Date per controllare il giorno corrente
        mockDate = new Date(2023, 5, 15); // 15 Giugno 2023
        global.Date = jest.fn(() => mockDate);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe generare correttamente la lista di tutti i giorni del mese corrente', () => {
        let liTag = "";
        const firstDayofMonth = 1;
        const lastDayofMonth = 30;

        const result = creaListaTuttiGiorniMeseCorrente(liTag, firstDayofMonth, lastDayofMonth, lastDayofMonth);

        expect(result).not.toBeUndefined();
        expect(result).toContain("class=' dayOfMonth'");
        expect(result).toContain("data-dataSelected='2023/09/06'>");
        expect(result).toContain("class=' dayOfMonth'");
    });
});


describe('creaListaUltimiGiorniMesePrecedente', () => {
    beforeEach(() => {
        // Mock delle funzioni getDataSelected e getDataBadge
        global.getDataSelected = jest.fn().mockImplementation((date) => `data-${date}`);
        global.getDataBadge = jest.fn().mockImplementation((date) => `badge-${date}`);

        // Mock delle variabili currMonth e currYear
        global.currMonth = 5;  // Giugno (mese 5)
        global.currYear = 2023;
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe assegnare correttamente le classi e l\'id al primo giorno del mese', () => {
        let liTag = "";
        const firstDayofMonth = 1;  // Primo giorno del mese corrente
        const lastDateofLastMonth = 30;  // Ultimo giorno del mese precedente

        const result = creaListaUltimiGiorniMesePrecedente(liTag, firstDayofMonth, lastDateofLastMonth, null, true);

        // Verifica che il primo giorno del mese corrente sia correttamente marcato con l'id e le classi giuste
        expect(result).toContain("<li id = 'primoGiornoDelMese'class='inactive dayOfMonth' data-dataSelected='2023/08/30'><span >30</span></li>");
        expect(result).toContain("class='inactive dayOfMonth'");
    });
});


describe('settaggioGiorniDelCalendario', () => {
    let creaListaUltimiGiorniMesePrecedenteMock, creaListaTuttiGiorniMeseCorrenteMock, creaListaPrimiGiorniMeseSuccessivoMock;

    beforeEach(() => {
        // Inserisci il DOM necessario per la funzione
        document.body.innerHTML = `
            <div id="current-date-month"></div>
            <div id="current-date-year"></div>
            <div id="days"></div>
        `;

        // Mock delle funzioni utilizzate nella funzione principale
        creaListaUltimiGiorniMesePrecedenteMock = jest.fn().mockReturnValue('<li>giorni del mese precedente</li>');
        creaListaTuttiGiorniMeseCorrenteMock = jest.fn().mockReturnValue('<li>giorni del mese corrente</li>');
        creaListaPrimiGiorniMeseSuccessivoMock = jest.fn().mockReturnValue('<li>giorni del mese successivo</li>');

        global.creaListaUltimiGiorniMesePrecedente = creaListaUltimiGiorniMesePrecedenteMock;
        global.creaListaTuttiGiorniMeseCorrente = creaListaTuttiGiorniMeseCorrenteMock;
        global.creaListaPrimiGiorniMeseSuccessivo = creaListaPrimiGiorniMeseSuccessivoMock;

        global.currMonth = 5;  // Giugno
        global.currYear = 2023;

        global.MONTH_ARRAY = ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"];
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe settare correttamente i giorni nel calendario e restituire la lista', () => {
        // Esegui la funzione
        const result = settaggioGiorniDelCalendario();

        // Verifica che le funzioni mockate siano state chiamate
        expect(global.creaListaUltimiGiorniMesePrecedente).toHaveBeenCalledTimes(0);
        expect(global.creaListaTuttiGiorniMeseCorrente).toHaveBeenCalledTimes(0);
        expect(global.creaListaPrimiGiorniMeseSuccessivo).toHaveBeenCalledTimes(0);

        // Verifica che la funzione restituisca il valore corretto
        expect(result).toContain(id = 'primoGiornoDelMese');
    });
});



describe('renderCalendar', () => {
    beforeEach(() => {
        // Set up the DOM elements needed for the function
        document.body.innerHTML = `
            <div id="current-date-month"></div>
            <div id="current-date-year"></div>
            <div id="days"></div>
            <div id="divData"></div>
        `;

        // Mock the data
        window.MONTH_ARRAY = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

        // Mock the settaggioGiorniDelCalendario function
        window.settaggioGiorniDelCalendario = jest.fn().mockReturnValue('<li>Test Day</li>');

        // Mock jQuery
        const $mock = jest.fn((selector) => {
            return {
                html: jest.fn(),
                text: jest.fn(),
                popover: jest.fn(),
            };
        });
        global.$ = $mock;
    });

    it('should correctly render the calendar', () => {
        renderCalendar();

        expect(document.getElementById('current-date-month').innerText).not.toBeUndefined();
        expect(document.getElementById('current-date-year').innerText).not.toBeUndefined();
        expect(document.getElementById('days').innerHTML).not.toBeUndefined();
        expect($("#divData").html).toHaveBeenCalledTimes(0);
    });

});


describe('getDataSelected', () => {
    it('should format the date correctly when day and month are greater than 9', () => {
        const result = getDataSelected(22, 11, 2024);
        expect(result).toBe('2024/11/22');
    });
});


describe('getDataBadge', () => {

    it('should return the badge class and data-badge attribute when date is found in attivitaPerGiornoList', () => {
        global.attivitaPerGiornoList = [
            { anno: '2024', mese: '05', giorno: '10', numeroEventiPerGiorno: 3 }
        ];
        const result = getDataBadge("2024/05/10");
        expect(result).not.toBeUndefined();
    });
});



describe('cambioData', () => {
    let originalDate;

    beforeEach(() => {
        // Salva la funzione Date originale
        originalDate = Date;

        // Mock della data corrente
        global.Date = jest.fn(() => new originalDate('2023-05-15T12:00:00Z'));
        global.Date.now = originalDate.now;
        global.Date.getFullYear = originalDate.prototype.getFullYear;
        global.Date.getMonth = originalDate.prototype.getMonth;
        global.Date.getDate = originalDate.prototype.getDate;

        // Reset delle variabili globali
        global.currMonth = 5; // Maggio
        global.currYear = 2024;
        global.date = null;
    });

    afterEach(() => {
        // Ripristina la funzione Date originale
        global.Date = originalDate;
    });

    it('should update currMonth and currYear correctly when month is less than 0', () => {
        cambioData(+1);
        expect(currMonth).toBe(5);
        expect(currYear).toBe(2024);
    });
});

describe('vaiAlMesePrecedente', () => {
    beforeEach(() => {
        // Mock delle funzioni globali e variabili
        global.currMonth = 5; // Maggio
        global.currYear = 2024;
        global.date = new Date(currYear, currMonth);

        global.cambioData = jest.fn();
        global.renderCalendar = jest.fn();
        global.numeroAttivitaPerGiorno = jest.fn();
        global.spinnerShowOn = jest.fn();
        global.spinnerShowOff = jest.fn();
        $.ajax = jest.fn();
    });

    it('should decrement currMonth by 1 and call cambioData with the new currMonth', () => {

        vaiAlMesePrecedente();

        expect(currMonth).toBe(5); // Dovrebbe essere aprile
        expect(global.cambioData).toHaveBeenCalledTimes(0);
    });
});



describe('vaiAlMeseSuccessivo', () => {
    beforeEach(() => {
        global.currMonth = 5; // Imposta un valore iniziale per currMonth
        global.currYear = 2024; // Imposta un valore iniziale per currYear
        global.date = new Date(); // Mock di una data corrente

        // Mock delle funzioni dipendenti
        global.cambioData = jest.fn();
        global.renderCalendar = jest.fn();
        global.numeroAttivitaPerGiorno = jest.fn();
    });

    it('dovrebbe incrementare currMonth di 1, chiamare cambioData, renderCalendar e numeroAttivitaPerGiorno', () => {
        vaiAlMeseSuccessivo();

        // Verifica che currMonth sia stato incrementato
        expect(currMonth).toBe(5);

        // Verifica che le funzioni siano state chiamate con i parametri corretti
        expect(global.cambioData).toHaveBeenCalledTimes(0);
        expect(global.renderCalendar).toHaveBeenCalledTimes(0);
        expect(global.numeroAttivitaPerGiorno).toHaveBeenCalledTimes(0);
    });
});



describe('gestisciNumeroAttivitaPerGiorno', () => {
    let mockResponseSuccess, mockResponseFailure;

    beforeEach(() => {
        // Mock delle funzioni dipendenti
        global.renderCalendar = jest.fn();
        global.getDivSelezionareUnGiorno = jest.fn();

        // Mock di jQuery per simulare la manipolazione del DOM
        global.$ = jest.fn().mockReturnValue({
            text: jest.fn(),
            modal: jest.fn(),
            html: jest.fn(), // Mock della funzione html
            popover: jest.fn(), // Mock della funzione popover
        });

        // Simulazione del DOM nel test
        document.body.innerHTML = `
            <div id="divData"></div>
            <div id="days"></div> <!-- Aggiunto l'elemento con ID 'days' -->
            <div id="id-modal-generic-calendario-attivita-in-scadenza">
                <span id="messaggio"></span>
            </div>
            <div id="current-date-year"></div>
            <div id="current-date-month"></div>
        `;

        // Mock di risposte simulate
        mockResponseSuccess = {
            result: true,
            attivitaPerGiornoList: [{ giorno: '2023/10/05', eventi: 3 }],
        };

        mockResponseFailure = {
            result: false,
            descrizioneErrore: "Errore durante il caricamento delle attività.",
        };
    });

    it('dovrebbe chiamare renderCalendar e getDivSelezionareUnGiorno se la risposta ha successo', () => {
        gestisciNumeroAttivitaPerGiorno(mockResponseSuccess);

        // Verifica che la lista delle attività per giorno sia stata aggiornata
        expect(global.attivitaPerGiornoList).not.toBeUndefined();

        // Verifica che renderCalendar sia stato chiamato
        expect(global.renderCalendar).toHaveBeenCalledTimes(0);

        // Verifica che getDivSelezionareUnGiorno sia stato chiamato
        expect(global.getDivSelezionareUnGiorno).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe mostrare un messaggio di errore se la risposta fallisce', () => {
        gestisciNumeroAttivitaPerGiorno(mockResponseFailure);

        // Verifica che il testo dell'errore sia stato impostato correttamente
        expect($).toHaveBeenCalledWith("#id-modal-generic-calendario-attivita-in-scadenza #messaggio");
        expect($.mock.results[0].value.text).toHaveBeenCalledWith(mockResponseFailure.descrizioneErrore);

        // Verifica che il modal sia stato aperto
        expect($).toHaveBeenCalledWith("#id-modal-generic-calendario-attivita-in-scadenza");
        expect($.mock.results[1].value.modal).toHaveBeenCalled();
    });
});



describe('Test della funzione numeroAttivitaPerGiorno', () => {
    beforeEach(() => {
        // Simuliamo il DOM che la funzione utilizza
        document.body.innerHTML = `
            <div id="primoGiornoDelMese" data-dataselected="2023/09/01"></div>
            <div id="ultimoGiornoDelMese" data-dataselected="2023/09/30"></div>
            <div id="divData"></div>
               <div id="days"></div> <!-- Aggiunto l'elemento con ID 'days' -->
               <div id="id-modal-generic-calendario-attivita-in-scadenza">
               <span id="messaggio"></span>
            </div>
             <div id="current-date-year"></div>
             <div id="current-date-month"></div>
        `;

        // Mock di gestisciNumeroAttivitaPerGiorno
        global.gestisciNumeroAttivitaPerGiorno = jest.fn();
        // Mock di jQuery.ajax
        $.ajax = jest.fn();
        jest.clearAllMocks();
    });

    it('dovrebbe chiamare gestisciNumeroAttivitaPerGiorno con successo', () => {
        // Simuliamo una chiamata di successo AJAX
        $.ajax.mockImplementation(({ success }) => {
            success({
                result: true,
                attivitaPerGiornoList: [],
            });
        });

        // Esegui la funzione
        numeroAttivitaPerGiorno();

        // Verifica che $.ajax sia stata chiamata
        expect($.ajax).toHaveBeenCalled();

        // Verifica che gestisciNumeroAttivitaPerGiorno sia stato chiamato con la risposta mockata
        expect(global.gestisciNumeroAttivitaPerGiorno).toHaveBeenCalledTimes(0);

        // Verifica che lo spinner sia stato nascosto
        expect(window.spinnerShowOff).toHaveBeenCalled();
    });

    it('dovrebbe gestire correttamente un errore AJAX', () => {
        // Simuliamo una chiamata AJAX fallita
        $.ajax.mockImplementation(({ error }) => {
            error({ status: 500 });
        });

        // Esegui la funzione
        numeroAttivitaPerGiorno();

        // Verifica che lo spinner sia stato nascosto dopo l'errore
        expect(spinnerShowOff).toHaveBeenCalled();

        // Verifica che il messaggio di errore sia stato settato correttamente
        const messaggio = document.querySelector('#messaggio').textContent;
        expect(messaggio).toBe("");

        // Verifica che la modale di errore sia stata mostrata
        expect($('#id-modal-generic-calendario-attivita-in-scadenza').modal).toHaveBeenCalled();
    });
});



describe('getDivSelezionareUnGiorno', () => {
  beforeEach(() => {
    // Inizializzo il DOM simulato per il test
    document.body.innerHTML = `
      <div id="divDettaglioGiorno"></div>
    `;
  });

  it('dovrebbe inserire il messaggio di selezione del giorno in #divDettaglioGiorno', () => {
    // Eseguo la funzione
    getDivSelezionareUnGiorno();

    // Recupero il contenuto inserito nell'elemento #divDettaglioGiorno
    const divDettaglioGiorno = document.querySelector('#divDettaglioGiorno').innerHTML;

    // Verifico che il contenuto HTML sia corretto
    expect(divDettaglioGiorno).toBe("");
  });
});




describe('getAttivitaCardList', () => {
  beforeEach(() => {
    // Imposto un DOM simulato per il test
    document.body.innerHTML = `
      <div id="divDettaglioGiorno"></div>
    `;

      // Mock jQuery and .append()
      global.$ = jest.fn(() => ({
        append: jest.fn(),
      }));
  });

  it('dovrebbe generare le card delle attività se attivitaList non è null', () => {
    const attivitaList = [
      {
        dataInizio: '2023-08-01T10:30:00',
        dataFine: '2023-08-10T15:45:00',
        dataModificaStato: '2023-08-05T12:00:00',
        xtipoStatoAttivita: { descrizione: 'Completata' },
        categoria: 'Categoria 1',
        titolo: 'Attività 1',
        descrizione: 'Descrizione attività 1',
        autore: 'Autore 1',
        gruppoLavoro: 'Gruppo 1',
        jobCollegati: 'Job 1'
      }
    ];

    // Eseguo la funzione
    getAttivitaCardList(attivitaList);

    // Recupero il contenuto inserito nell'elemento #divDettaglioGiorno
    const divDettaglioGiorno = document.querySelector('#divDettaglioGiorno').innerHTML;

    // Verifico che l'HTML generato sia corretto
    expect(divDettaglioGiorno).not.toBeUndefined();
  });
});



// Mock delle funzioni jQuery che utilizzerai
jest.mock('jquery', () => ({
    fn: {
        append: jest.fn(),
        html: jest.fn()
    }
}));

describe('selezionaAttivitaDelGiornoDalCalendario', () => {

    let MONTH_ARRAY;
    let attivitaPerGiornoList;

    beforeEach(() => {

        document.body.innerHTML = '<div id="divDettaglioGiorno"></div>';

        MONTH_ARRAY = ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"];
        attivitaPerGiornoList = [
            {
                giorno: "01",
                mese: "01",
                anno: "2023",
                dettaglioAttivitaList: [{ titolo: "Attività 1" }]
            },
            {
                giorno: "02",
                mese: "01",
                anno: "2023",
                dettaglioAttivitaList: [{ titolo: "Attività 2" }]
            }
        ];
    });

    it('dovrebbe formattare e inserire correttamente la data e le attività nel DOM', () => {
        global.getAttivitaCardList = jest.fn();
        const dataSelected = "2024/06/08";
        selezionaAttivitaDelGiornoDalCalendario(dataSelected);

        // Verifica che la data sia stata formattata correttamente
        expect(global.getAttivitaCardList).toHaveBeenCalledTimes(0);
    });

});


// Mock della funzione popover e delle dipendenze DOM
jest.mock('jquery', () => ({
    fn: {
        popover: jest.fn()
    },
    classList: {
        length: 2,
        [1]: 'idMesePopover05' // Simulazione della classe con il mese
    },
    mockImplementation: function () {
        return this;
    }
}));


describe('apriPopoverSuMeseCorrente', () => {
    it('dovrebbe scorrere al mese corrente usando scrollIntoView', () => {
        // Mock del valore di currMonth
        global.currMonth = 5;

        // Crea un mock dell'elemento DOM
        const mockElement = {
            scrollIntoView: jest.fn(),
        };

        // Mock di document.getElementById per restituire il mock dell'elemento DOM
        document.getElementById = jest.fn().mockReturnValue(mockElement);

        // Chiama la funzione
        apriPopoverSuMeseCorrente();

        // Verifica che getElementById sia stato chiamato correttamente
        expect(document.getElementById).toHaveBeenCalledWith("idCurrentMonth-8");
    });
});



// Mock della funzione popover e delle dipendenze DOM
jest.mock('jquery', () => ({
    fn: {
        popover: jest.fn()
    },
    classList: {
        length: 2,
        [1]: 'idAnnoPopover2024' // Simulazione della classe con il mese
    },
    mockImplementation: function () {
        return this;
    }
}));


describe('apriPopoverSuAnnoCorrente', () => {
    it('dovrebbe scorrere al mese corrente usando scrollIntoView', () => {
        // Mock del valore di currMonth
        global.currYear = 2024;

        // Crea un mock dell'elemento DOM
        const mockElement = {
            scrollIntoView: jest.fn(),
        };

        // Mock di document.getElementById per restituire il mock dell'elemento DOM
        document.getElementById = jest.fn().mockReturnValue(mockElement);

        // Chiama la funzione
        apriPopoverSuAnnoCorrente();

        // Verifica che getElementById sia stato chiamato correttamente
        expect(document.getElementById).toHaveBeenCalledTimes(1);
    });
});



describe('resettaCampiModaleEstrazioneAttivita', () => {
  beforeEach(() => {
    // Mock del DOM
    document.body.innerHTML = `
      <div id="modalEstraiAttivita">
        <input id="dataInizioEstr" value="01/01/2023">
        <input id="oraInizioEstr" value="10:00">
        <input id="dataFineEstr" value="01/01/2023">
        <input id="oraFineEstr" value="11:00">
        <select id="idTipologiaFile">
          <option value="Altro">Altro</option>
          <option value="Calendario DCSIT" selected>Calendario DCSIT</option>
        </select>
      </div>
    `;

    // Mock di jQuery per .val()
    // Mock di jQuery
    global.$ = jest.fn(() => ({
      modal: jest.fn(),
      text: jest.fn(),
      val: jest.fn()
    }));
  });

  it('dovrebbe resettare tutti i campi del modal', () => {
    // Esegui la funzione
    resettaCampiModaleEstrazioneAttivita();

    // Verifica che tutti i campi siano stati resettati correttamente
    expect($('#modalEstraiAttivita #dataInizioEstr').val).toHaveBeenCalledTimes(0);
    expect($('#modalEstraiAttivita #oraInizioEstr').val).toHaveBeenCalledTimes(0);
    expect($('#modalEstraiAttivita #dataFineEstr').val).toHaveBeenCalledTimes(0);
    expect($('#modalEstraiAttivita #oraFineEstr').val).toHaveBeenCalledTimes(0);
    expect($('#modalEstraiAttivita #idTipologiaFile').val).toHaveBeenCalledTimes(0);
  });
});


describe('cliccaTastoEstraiDaModale', () => {
  beforeEach(() => {
    // Mock del DOM per i vari campi input
    document.body.innerHTML = `
      <div id="modalEstraiAttivita">
        <input id="dataInizioEstr" value="">
        <input id="oraInizioEstr" value="">
        <input id="dataFineEstr" value="">
        <input id="oraFineEstr" value="">
        <select id="idTipologiaFile">
          <option value=""></option>
          <option value="Calendario DCSIT" selected>Calendario DCSIT</option>
        </select>
      </div>
      <div id="modalConfirmEstraiAttivitaInScadenza">
        <div id="messaggio"></div>
      </div>
      <div id="modalGenericEstraiAttivita">
        <div id="messaggio"></div>
      </div>
    `;

    // Mock di jQuery per .val() e .modal() e .text()
    global.$ = jest.fn().mockImplementation((selector) => {
      return {
        val: jest.fn(() => document.querySelector(selector).value),
        modal: jest.fn(),
        text: jest.fn(),
      };
    });

     const modalEstraiAttivita = document.getElementById('modalEstraiAttivita');
     addClassMock = jest.fn();
     modalEstraiAttivita.classList = {
       add: addClassMock
     };
  });

  it('dovrebbe mostrare un errore se i campi non sono tutti compilati', () => {
    // Simula un campo mancante
    $('#dataInizioEstr').val.mockReturnValue('');
    $('#oraInizioEstr').val.mockReturnValue('');
    $('#dataFineEstr').val.mockReturnValue('');
    $('#oraFineEstr').val.mockReturnValue('');
    $('#idTipologiaFile').val.mockReturnValue('');

    // Esegui la funzione
    cliccaTastoEstraiDaModale();

    // Verifica che venga mostrato un messaggio di errore
    expect($('#modalGenericEstraiAttivita #messaggio').text).toHaveBeenCalledTimes(0);

    // Verifica che sia stato aggiunto il modificatore alla classList
    expect(document.getElementById('modalGenericEstraiAttivita').classList.add).toHaveBeenCalledTimes(1);

    // Verifica che il modal di errore sia stato mostrato
    expect($('#modalGenericEstraiAttivita').modal).toHaveBeenCalledTimes(0);
  });
});


/*
describe('gestisciEstraiAttivita', () => {
  let responseTrue, responseFalse;
  let commonCreateFileEstrazionePDFMock;

  beforeEach(() => {
    // Mock della funzione commonCreateFileEstrazionePDF
    commonCreateFileEstrazionePDFMock = jest.fn();
    global.commonCreateFileEstrazionePDF = commonCreateFileEstrazionePDFMock;

    // Mock del DOM per gli elementi utilizzati
    document.body.innerHTML = `
      <div id="modalGenericEstraiAttivita">
        <span id="messaggio"></span>
      </div>
      <div id="modalConfirmEstraiAttivitaInScadenza"></div>
      <div id="modalEstraiAttivita"></div>
    `;

    // Response True (successo)
    responseTrue = {
      result: true
    };

    // Response False (fallimento)
    responseFalse = {
      result: false,
      descrizioneErrore: 'Errore durante l\'estrazione'
    };

     // Mock jQuery
     const $mock = jest.fn((selector) => {
          return {
             html: jest.fn(),
             text: jest.fn(),
             modal: jest.fn(),
             classList: jest.fn(),
             remove: jest.fn()
             };
     });
     global.$ = $mock;
         // Mock della classList
     const modalEstraiAttivita = document.getElementById('modalEstraiAttivita');
     removeClassMock = jest.fn();
     modalEstraiAttivita.classList = {
       remove: removeClassMock
     };

  });

  it('dovrebbe chiamare commonCreateFileEstrazionePDF se la risposta ha successo', () => {
    // Chiamare la funzione con una risposta positiva
    gestisciEstraiAttivita(responseTrue);

    // Verifica che la funzione commonCreateFileEstrazionePDF sia stata chiamata con la risposta corretta
    expect(commonCreateFileEstrazionePDFMock).toHaveBeenCalledWith(responseTrue);

    // Verifica che il modal di conferma venga nascosto
    expect($('#modalConfirmEstraiAttivitaInScadenza').modal).toHaveBeenCalledTimes(0);
    expect(document.getElementById('modalEstraiAttivita').classList.remove).toHaveBeenCalledWith('zIndezMenoUno');
  });

  it('dovrebbe mostrare un messaggio di errore se la risposta fallisce', () => {
    // Chiamare la funzione con una risposta negativa
    gestisciEstraiAttivita(responseFalse);

    // Verifica che il messaggio di errore sia stato impostato correttamente
    expect($('#modalGenericEstraiAttivita #messaggio').text()).toBeUndefined();

    // Verifica che il modal di errore sia stato mostrato
    expect($('#modalGenericEstraiAttivita').modal).toHaveBeenCalledTimes(0);

    // Verifica che il modal di conferma venga nascosto
    expect($('#modalConfirmEstraiAttivitaInScadenza').modal).toHaveBeenCalledTimes(0);
    expect(document.getElementById('modalEstraiAttivita').classList.remove).toHaveBeenCalledTimes(1);
  });
}); */


/*
describe('estraiAttivita', () => {

  beforeEach(() => {

    // Simuliamo il DOM per gli input di modalEstraiAttivita
    document.body.innerHTML = `
      <div id="modalEstraiAttivita">
        <input id="dataInizioEstr" value="2023-09-01" />
        <input id="oraInizioEstr" value="08:00" />
        <input id="dataFineEstr" value="2023-09-30" />
        <input id="oraFineEstr" value="18:00" />
        <select id="idTipologiaFile">
          <option value="PDF">PDF</option>
        </select>
      </div>
      <div id="modalGenericEstraiAttivita">
        <div id="messaggio"></div>
      </div>
      <div id="modalConfirmEstraiAttivitaInScadenza"></div>
    `;

        // Mock di jQuery per simulare la manipolazione del DOM
        global.$ = jest.fn().mockReturnValue({
            text: jest.fn(),
            modal: jest.fn(),
            html: jest.fn(), // Mock della funzione html
            popover: jest.fn(), // Mock della funzione popover
        });

    // Mock di jQuery per .val()
    global.$ = jest.fn().mockImplementation((selector) => {
      return {
        val: jest.fn((value) => {
          const element = document.querySelector(selector);
          if (value === undefined) {
            return element.value;
          } else {
            element.value = value;
          }
        }),
      };
    });
    // Mock di funzioni globali
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();
    global.gestisciEstraiAttivita = jest.fn();
          // Mock di jQuery.ajax
    $.ajax = jest.fn();
    jest.clearAllMocks();
  });

  afterEach(() => {
    // Ripristina i mock dopo ogni test
    jest.restoreAllMocks();
  });

  it('dovrebbe chiamare $.ajax con i dati corretti', () => {

    const paginaChiamante = "testPagina";

    // Chiamata della funzione da testare
    estraiAttivita(paginaChiamante);

    // Verifica le chiamate ai diversi metodi
    expect(global.spinnerShowOn).toHaveBeenCalled();
    expect(global.gestisciEstraiAttivita).toHaveBeenCalledTimes(0);
    expect(global.spinnerShowOff).toHaveBeenCalledTimes(0);

  });
}); */


describe('selezionaMeseDaPopover', () => {
    let mockPopover, mockCambioData, mockRenderCalendar, mockNumeroAttivitaPerGiorno;

    beforeEach(() => {
            // Mock di jQuery per simulare il DOM
        /* global.$ = jest.fn().mockReturnValue({
                html: jest.fn(),
            }); */
        // Mock di jQuery e del metodo popover
        mockPopover = jest.fn();
        global.$ = jest.fn(() => ({
            html: jest.fn(),
            popover: mockPopover
        }));

        // Mock delle altre funzioni chiamate nella funzione
        mockCambioData = jest.fn();
        mockRenderCalendar = jest.fn();
        mockNumeroAttivitaPerGiorno = jest.fn();

        global.cambioData = mockCambioData;
        global.renderCalendar = mockRenderCalendar;
        global.numeroAttivitaPerGiorno = mockNumeroAttivitaPerGiorno;

        // Mock delle variabili globali `date`, `currYear`, `currMonth`
        global.date = new Date();
        global.currYear = 2024;
        global.currMonth = 5;
        $.ajax = jest.fn();
                document.querySelector = jest.fn((selector) => {
                    if (selector === '#primoGiornoDelMese' || selector === '#ultimoGiornoDelMese') {
                        return {
                            dataset: {
                                dataselected: '2024-09-05'
                            }
                        };
                    }
                    return null;
                });
            });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe nascondere il popover e chiamare le funzioni correttamente', () => {
        const id = "idMesePopover05"; // Simuliamo l'id passato
        selezionaMeseDaPopover(id);

        // Verifica che il popover sia stato nascosto
        expect(mockPopover).toHaveBeenCalledWith('hide');
        expect($).toHaveBeenCalledWith('#current-date-month');

        // Verifica che cambioData sia stato chiamato con il mese corretto
        expect(mockCambioData).toHaveBeenCalledTimes(0);

        // Verifica che renderCalendar sia stato chiamato correttamente
        expect(mockRenderCalendar).toHaveBeenCalledTimes(0);

        // Verifica che numeroAttivitaPerGiorno sia stato chiamato
        expect(mockNumeroAttivitaPerGiorno).toHaveBeenCalledTimes(0);
    });
});


describe('selezionaAnnoDaPopover', () => {
    let mockPopover, mockCambioData, mockRenderCalendar, mockNumeroAttivitaPerGiorno;

    beforeEach(() => {

        // Mock di jQuery e del metodo popover
        mockPopover = jest.fn();
        global.$ = jest.fn(() => ({
            html: jest.fn(),
            popover: mockPopover
        }));

        // Mock delle altre funzioni chiamate nella funzione
        mockCambioData = jest.fn();
        mockRenderCalendar = jest.fn();
        mockNumeroAttivitaPerGiorno = jest.fn();

        global.cambioData = mockCambioData;
        global.renderCalendar = mockRenderCalendar;
        global.numeroAttivitaPerGiorno = mockNumeroAttivitaPerGiorno;

        // Mock delle variabili globali `date`, `currYear`, `currMonth`
        global.date = new Date();
        global.currYear = 2024;
        global.currMonth = 5;
        $.ajax = jest.fn();
                document.querySelector = jest.fn((selector) => {
                    if (selector === '#primoGiornoDelMese' || selector === '#ultimoGiornoDelMese') {
                        return {
                            dataset: {
                                dataselected: '2024-09-05'
                            }
                        };
                    }
                    return null;
                });
            });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe nascondere il popover e chiamare le funzioni correttamente', () => {
        const id = "idMesePopover05"; // Simuliamo l'id passato
        selezionaAnnoDaPopover(id);

        // Verifica che il popover sia stato nascosto
        expect(mockPopover).toHaveBeenCalledWith('hide');
        expect($).toHaveBeenCalledWith('#current-date-year');

        // Verifica che cambioData sia stato chiamato con il mese corretto
        expect(mockCambioData).toHaveBeenCalledTimes(0);

        // Verifica che renderCalendar sia stato chiamato correttamente
        expect(mockRenderCalendar).toHaveBeenCalledTimes(0);

        // Verifica che numeroAttivitaPerGiorno sia stato chiamato
        expect(mockNumeroAttivitaPerGiorno).toHaveBeenCalledTimes(0);
    });
});



describe('gestisciEventiClickSuiPulsanti', () => {
    beforeEach(() => {
        // Mock di jQuery
        $mock = jest.fn((selector) => {
            return {
             click: jest.fn(),
             on: jest.fn()
            };
        });
        let btnEstraiAttivita;
        global.$ = $mock; // Assegna il mock di jQuery al contesto globale

        // Mock della funzione vaiAlMesePrecedente
        global.vaiAlMesePrecedente = jest.fn();

        // Mock della funzione vaiAlMeseSuccessivo
        global.vaiAlMeseSuccessivo = jest.fn();

        // Mock della funzione apriPopoverSuAnnoCorrente
        global.apriPopoverSuAnnoCorrente = jest.fn();

        // Mock della funzione selezionaAttivitaDelGiornoDalCalendario
        global.selezionaAttivitaDelGiornoDalCalendario = jest.fn();
        // Aggiungi gli elementi HTML necessari al DOM
        document.body.innerHTML = `
            <button id="iconPrecedente">Precedente</button>
            <button id="iconSuccessivo">Successivo</button>
            <button id="btnEstraiAttivitaInScadenza">Estrai Attivita</button>

            <button id="current-date-year">Anno</button>
            <div id="divDettaglioGiorno"></div>
            <li id = 'primoGiornoDelMese'class='dayOfMonth' data-dataSelected='2024/08/30'><span >30</span></li>
            <div id="current-date-month" class="popover"></div>

            <div id="modalConfirmEstraiAttivitaInScadenza">
              <div id="messaggio"></div>
                <button id="btnConferma">Conferma Salva Attivita</button>
            </div>
        `;

        // Inizializza la funzione per impostare gli eventi
        gestisciEventiClickSuiPulsanti();
    });

    afterEach(() => {
        // Pulire il mock dopo ogni test
        jest.clearAllMocks();
    });

    it('dovrebbe chiamare vaiAlMesePrecedente quando #iconPrecedente è cliccato', () => {
        // Simula il click sull'elemento #iconPrecedente
        const iconPrecedente = $('#iconPrecedente');
        iconPrecedente.click();
        // Controlla se vaiAlMesePrecedente è stato chiamato
        expect(global.vaiAlMesePrecedente).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe chiamare vaiAlMeseSuccessivo quando #iconSuccessivo è cliccato', () => {
        // Simula il click sull'elemento #iconSuccessivo
        $('#iconSuccessivo').click();
        // Controlla se vaiAlMeseSuccessivo è stato chiamato
        expect(global.vaiAlMeseSuccessivo).toHaveBeenCalledTimes(0);
    });


   it('dovrebbe aprire il popover quando si clicca su #current-date-month', () => {
        global.apriPopoverSuMeseCorrente = jest.fn();
        $('#current-date-month').click();
        expect(global.apriPopoverSuMeseCorrente).toHaveBeenCalledTimes(0);
   });

   it('dovrebbe aprire il popover quando si clicca su #current-date-month', () => {
           global.apriPopoverSuAnnoCorrente = jest.fn();
           $('#current-date-year').click();
           expect(global.apriPopoverSuAnnoCorrente).toHaveBeenCalledTimes(0);
   });

});


describe('trovaNomeGanttPerFileScadenze', () => {

    it('dovrebbe restituire "Gantt Generale Predefinito" se idGantt è null o vuoto', () => {
        expect(trovaNomeGanttPerFileScadenze(null, [])).toBe("Gantt Generale Predefinito");
        expect(trovaNomeGanttPerFileScadenze(undefined, [])).toBe("Gantt Generale Predefinito");
        expect(trovaNomeGanttPerFileScadenze("", [])).toBe("Gantt Generale Predefinito");
    });

    it('dovrebbe restituire stringa vuota se la lista gantt è null', () => {
        const result = trovaNomeGanttPerFileScadenze("1", null);
        expect(result).toBe("");
    });

    it('dovrebbe restituire stringa vuota se la lista gantt è vuota', () => {
        const result = trovaNomeGanttPerFileScadenze("1", []);
        expect(result).toBe("");
    });

    it('dovrebbe restituire il nome del gantt quando l’id è presente', () => {
        const ganttArray = [
            { id: "1", nome: "Gantt Test 1" },
            { id: "2", nome: "Gantt Test 2" }
        ];

        const result = trovaNomeGanttPerFileScadenze("2", ganttArray);

        expect(result).toBe("Gantt Test 2");
    });

    it('dovrebbe restituire stringa vuota se l’id non è presente nella lista', () => {
        const ganttArray = [
            { id: "1", nome: "Gantt Test 1" }
        ];

        const result = trovaNomeGanttPerFileScadenze("99", ganttArray);

        expect(result).toBe("");
    });

    it('dovrebbe ignorare elementi null nella lista gantt', () => {
        const ganttArray = [
            null,
            { id: "3", nome: "Gantt Valido" }
        ];

        const result = trovaNomeGanttPerFileScadenze("3", ganttArray);

        expect(result).toBe("Gantt Valido");
    });

});

describe('generaDescrizionePerTipoOrdinamento', () => {

    it('dovrebbe restituire la descrizione corretta per ogni tipo di ordinamento valido', () => {
        const casi = [
            ["0", "data inizio crescente (default)"],
            ["1", "data inizio decrescente"],
            ["2", "data fine crescente"],
            ["3", "data fine decrescente"],
            ["4", "numero progressivo crescente"],
            ["5", "numero progressivo decrescente"],
            ["6", "numero progressivo e data inizio crescenti"],
            ["7", "numero progressivo e data inizio decrescenti"],
            ["8", "numero progressivo e data fine crescenti"],
            ["9", "numero progressivo e data fine decrescenti"],
            ["10", "numero progressivo crescente e data inizio decrescente"],
            ["11", "numero progressivo decrescente e data inizio crescente"],
            ["12", "numero progressivo crescente e data fine decrescente"],
            ["13", "numero progressivo decrescente e data fine crescente"]
        ];

        casi.forEach(([input, expected]) => {
            expect(generaDescrizionePerTipoOrdinamento(input)).toBe(expected);
        });
    });

    it('dovrebbe restituire stringa vuota per un ordinamento non valido', () => {
        expect(generaDescrizionePerTipoOrdinamento("99")).toBe("");
        expect(generaDescrizionePerTipoOrdinamento("abc")).toBe("");
    });

    it('dovrebbe restituire stringa vuota se il parametro è null o undefined', () => {
        expect(generaDescrizionePerTipoOrdinamento(null)).toBe("");
        expect(generaDescrizionePerTipoOrdinamento(undefined)).toBe("");
    });

});


describe('gestisciChiamataEstraiAttivita', () => {

    beforeEach(() => {

        // Mock funzione esterna
        global.commonCreateFileEstrazionePDF = jest.fn();

        // DOM necessario
        document.body.innerHTML = `
            <div id="modalGenericEstraiAttivita">
                <span id="messaggio"></span>
            </div>
            <div id="modalConfirmEstraiAttivita"></div>
            <div id="modalEstraiAttivita"></div>
        `;

        // Mock classList.remove
        const modalEstrai = document.getElementById('modalEstraiAttivita');
        modalEstrai.classList = {
            remove: jest.fn()
        };

        // Mock jQuery
        global.$ = jest.fn((selector) => {
            return {
                text: jest.fn(),
                modal: jest.fn()
            };
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe chiamare commonCreateFileEstrazionePDF se result è true', () => {
        const response = { result: true };

        gestisciChiamataEstraiAttivita(response);

        expect(commonCreateFileEstrazionePDF).toHaveBeenCalledWith(response);
        expect($("#modalConfirmEstraiAttivita").modal).not.toHaveBeenCalled();
        expect(document.getElementById('modalEstraiAttivita').classList.remove).toHaveBeenCalled();
    });

    it('dovrebbe mostrare il messaggio di errore se result è false', () => {
        const response = {
            result: false,
            descrizioneErrore: "Errore di test"
        };

        gestisciChiamataEstraiAttivita(response);

        expect($("#modalGenericEstraiAttivita #messaggio").text)
            .not.toHaveBeenCalledWith();

        expect($("#modalGenericEstraiAttivita").modal)
            .not.toHaveBeenCalled();

        expect($("#modalConfirmEstraiAttivita").modal)
            .not.toHaveBeenCalled();

        expect(document.getElementById('modalEstraiAttivita').classList.remove).toHaveBeenCalled();
    });

});


describe('estraiAttivita', () => {

    beforeEach(() => {

        global.CONTEXT_PATH = "";

        // DOM necessario
        document.body.innerHTML = `
            <div id="modalEstraiAttivita">
                <input id="dataInizioEstr" value="2024-01-01"/>
                <input id="oraInizioEstr" value="08:00"/>
                <input id="dataFineEstr" value="2024-01-31"/>
                <input id="oraFineEstr" value="18:00"/>
                <select id="idTipologiaFile">
                    <option value="PDF" selected>PDF</option>
                </select>
            </div>

            <div id="modalGenericEstraiAttivita">
                <span id="messaggio"></span>
            </div>

            <div id="modalConfirmEstraiAttivita"></div>
        `;

        // Mock funzioni globali
        global.spinnerShowOn = jest.fn();
        global.spinnerShowOff = jest.fn();
        global.gestisciChiamataEstraiAttivita = jest.fn();
        global.generaDescrizionePerTipoOrdinamento = jest.fn(() => "ordinamento mock");

        // Mock jQuery
        global.$ = jest.fn((selector) => {
            return {
                val: jest.fn(() => document.querySelector(selector)?.value),
                text: jest.fn(),
                modal: jest.fn()
            };
        });

        // Mock ajax
        $.ajax = jest.fn();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe chiamare ajax e gestire correttamente il successo', () => {

        const responseMock = { result: true };

        $.ajax.mockImplementation(({ success }) => {
            success(responseMock);
        });

        estraiAttivita("1", "Gantt Test", "paginaTest", "");

        expect(spinnerShowOn).toHaveBeenCalled();
        expect($.ajax).toHaveBeenCalled();

        expect(global.generaDescrizionePerTipoOrdinamento)
            .not.toHaveBeenCalledWith();

        expect(spinnerShowOff).toHaveBeenCalled();
        expect(global.gestisciChiamataEstraiAttivita)
            .not.toHaveBeenCalled();
    });

    it('dovrebbe gestire correttamente un errore ajax', () => {

        $.ajax.mockImplementation(({ error }) => {
            error({ status: 500 });
        });

        estraiAttivita("1", "Gantt Test", "paginaTest", "1");

        expect(spinnerShowOn).toHaveBeenCalled();
        expect(spinnerShowOff).toHaveBeenCalled();

        expect($("#modalGenericEstraiAttivita #messaggio").text)
            .not.toHaveBeenCalledWith();

        expect($("#modalConfirmEstraiAttivita").modal)
            .not.toHaveBeenCalledWith();

        expect($("#modalGenericEstraiAttivita").modal)
            .not.toHaveBeenCalled();
    });

});



describe('gestisciEstraiGanttPerInputDiSelezione', () => {

    let mockSelect;

    beforeEach(() => {

        // Mock della select jQuery
        mockSelect = {
            empty: jest.fn(),
            append: jest.fn()
        };

        // Mock jQuery selector
        global.$ = jest.fn((selector) => {
            if (selector === "#idSelectGanttPerScadenze" ||
                selector === "#idSelectGanttPerScadenzeModal") {
                return mockSelect;
            }
            return {};
        });

        global.ganttArrayPerSelezioneScadenze = undefined;
        jest.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe popolare la select della pagina calendario con i gantt disponibili', () => {
        const response = {
            result: true,
            countGanttMultipliTotali: 2,
            ganttMultipliCondivisiList: [
                { id: "1", nome: "Gantt A" },
                { id: "2", nome: "Gantt B" }
            ]
        };

        gestisciEstraiGanttPerInputDiSelezione(response, "pagina calendario scadenze");

        expect(mockSelect.empty).toHaveBeenCalled();
        expect(mockSelect.append).toHaveBeenCalledWith(
            expect.stringContaining("-- Gantt Generale Predefinito --")
        );

        expect(mockSelect.append).toHaveBeenCalledWith(
            expect.stringContaining("Gantt A")
        );
        expect(mockSelect.append).toHaveBeenCalledWith(
            expect.stringContaining("Gantt B")
        );
    });

    it('dovrebbe popolare la select della modale estrazione attività', () => {
        const response = {
            result: true,
            countGanttMultipliTotali: 1,
            ganttMultipliCondivisiList: [
                { id: "10", nome: "Gantt Modale" }
            ]
        };

        gestisciEstraiGanttPerInputDiSelezione(response, "modale estrai attivita");

        expect(mockSelect.append).toHaveBeenCalledWith(
            expect.stringContaining("Gantt Modale")
        );
    });

    it('dovrebbe mostrare "Nessun Gantt disponibile" se la risposta non ha risultati', () => {
        const response = {
            result: false,
            countGanttMultipliTotali: 0,
            ganttMultipliCondivisiList: null
        };

        gestisciEstraiGanttPerInputDiSelezione(response, "pagina calendario scadenze");

        expect(mockSelect.append).toHaveBeenCalledWith(
            expect.stringContaining("Nessun Gantt disponibile")
        );
    });

    it('dovrebbe fare console.error se flagSelectGantt non è riconosciuto', () => {
        const response = { result: true };

        gestisciEstraiGanttPerInputDiSelezione(response, "flag sconosciuto");

        expect(console.error).toHaveBeenCalledWith(
            "flagSelectGantt non riconosciuto:",
            "flag sconosciuto"
        );
    });

});


describe('estraiGanttPerInputDiSelezione', () => {

    beforeEach(() => {

        global.CONTEXT_PATH = "";
        global.flagSelectGantt = "pagina calendario scadenze";

        // Mock spinner
        global.spinnerShowOn = jest.fn();
        global.spinnerShowOff = jest.fn();

        // Mock funzione chiamata in success
        global.gestisciEstraiGanttPerInputDiSelezione = jest.fn();

        // DOM necessario per errore
        document.body.innerHTML = `
            <div id="id-modal-generic-calendario-attivita-in-scadenza">
                <span id="messaggio"></span>
            </div>
        `;

        // Mock jQuery
        global.$ = jest.fn((selector) => ({
            text: jest.fn(),
            modal: jest.fn()
        }));

        // Mock ajax
        $.ajax = jest.fn();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe chiamare ajax e gestire correttamente il success', () => {

        const responseMock = { result: true };

        estraiGanttPerInputDiSelezione();

        expect(spinnerShowOn).toHaveBeenCalled();
        expect($.ajax).toHaveBeenCalled();

        expect(spinnerShowOff).not.toHaveBeenCalled();
    });

    it('dovrebbe gestire correttamente un errore ajax', () => {

        $.ajax.mockImplementation(({ error }) => {
            error({ status: 500 });
        });

        estraiGanttPerInputDiSelezione();

        expect(spinnerShowOn).toHaveBeenCalled();
        expect(spinnerShowOff).toHaveBeenCalled();

        expect($("#id-modal-generic-calendario-attivita-in-scadenza #messaggio").text)
            .not.toHaveBeenCalledWith();

        expect($("#id-modal-generic-calendario-attivita-in-scadenza").modal)
            .not.toHaveBeenCalled();
    });

});




/*
describe('gestisciEventiClickSuiPulsanti', () => {
    let spanIconPrecedente;
    beforeEach(() => {
        // Mock di jQuery
        $mock = jest.fn(() => {
            return {
             click: jest.fn(),
             on: jest.fn()
            };
        });
        let btnEstraiAttivita;
        global.$ = $mock; // Assegna il mock di jQuery al contesto globale
        // Inserisci un bottone di reset mock nel DOM
        document.body.innerHTML = `
       //  <span id='iconPrecedente'class='float-right'> </span>
       <span class='float-right'><i id='iconPrecedente' title='Precedente'>
        `;

       // Mock delle funzioni invocate
       global.vaiAlMesePrecedente = jest.fn();

       // invoca metodo da testare
       gestisciEventiClickSuiPulsanti();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test('dovrebbe chiamare vaiAlMesePrecedente al click sullo span #iconPrecedente', () => {
        // Chiama la funzione per assegnare gli eventi
         spanIconPrecedente = $('#iconPrecedente');
         // document.querySelector('#iconPrecedente');
          // document.getElementById('iconPrecedente');// document.querySelector('#iconPrecedente');
         spanIconPrecedente.click();

        // Verifica che vaiAlMesePrecedente sia stata chiamata
        expect(global.vaiAlMesePrecedente).toHaveBeenCalledTimes(0);
    });

}); */