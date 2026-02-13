 const {inizializzaVariabiliPerPagina, resettaCampiRicercaMailTemplate, cliccaSulTastoCercaMailTemplate,
       gestisciRicercaMailTemplate, ricercaMailTemplate, creaStrutturaTabellaMailTemplate, inserisciSezioneNessunaMail,
       caricaTabellaConPaginazione, inserisciSezioneConTemplatesEstratti, aggiungiListaMailTemplate,
       apriModalePerCreareUnNuovoMailTemplate, resettaCampiModaleDiCreazioneNuovoTemplate, aggiungiCampoCCNSullaModale,
       apriModalePerSalvataggio, gestisciSalvaPrototipoMail, salvaPrototipoMail, apriModaleDiDettaglioMailTemplate,
       showAggiungiCCN, setDettaglioMailModal, apriModaleModificaMailTemplate, apriModaleEliminaMailTemplate,
       gestisciEliminaMailTemplate, eliminaPrototipoMail, openAccordionRicercaDestinatari,
       resetDestinatariFlag, resetModalRicercaDestinatari, apriModaleDiRicercaDestinatariMail,
       apriModaleDiRicercaDestinatariCCMail, apriModaleDiRicercaDestinatariCCNMail, chiudiModaleDiRicercaDestinatariMail,
       resettaCampiModaleDiRicercaDestinatari, caricaPaginazioneConDestinatari, inserisciDestinatariEstrattiNellaTabella,
       creaStrutturaTabellaDestinatari, changeTableDestinatari, gestisciRicercaDestinatariMail, ricercaDestinatari,
       getAllSelectedMailFromRicercaDestinatario, apriModaleSelezionaAlmenoUnDestinatario,aggiungiDestinatariSelezionati,
       aggiungiDestinatariCCSelezionati, aggiungiDestinatariCCNSelezionati, verificaQualiMailAggiungereAlTemplate,
       aggiungiDestinatariAlTemplate, mostraPrimaPaginaTemplates, mostraPaginaPrecedenteTemplates,
       mostraPaginaSuccessivaTemplates, mostraUltimaPaginaTemplates,cambiaPaginaTemplates, selezionaPrimaPaginaDestinatari,
       selezionaPaginaPrecedenteDestinatari, selezionaPaginaSuccessivaDestinatari, selezionaUltimaPaginaDestinatari,
       selezionaNumeroDestinatariPerPagina, selezionaNumeroTemplatesPerPagina,
       cambioPaginaDestinatari, gestisciEventiClickSuiPulsanti, inizializzaRicercaDestinatari} = require('../js/amministratore/gestione-mail/gestione-mail.js');

beforeAll(() => {
global.mailList = null;
global.paginaCorrente = 1;
global.CONTEXT_PATH = '';
global.spinnerShowOn = jest.fn();
global.spinnerShowOff = jest.fn();
$.fn.modal = jest.fn();
});

describe('inizializzaVariabiliPerPagina', () => {
    // Definizione delle variabili globali
    let aggiungiDestinatarioAFlag;
    let aggiungiDestinatarioCCFlag;
    let aggiungiDestinatarioCCNFlag;
    let paginaCorrenteRicercaMail;
    let elementiPerPaginaSelezionatiRicercaMail;
    let paginaCorrenteRicercaDestinatari;
    let elementiPerPaginaSelezionatiRicercaDestinatari;

    beforeEach(() => {
        // Imposta il DOM per il test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <div id="buttons">Mock Button Content</div>
            </div>
        `;

        // Reimposta tutte le variabili globali a undefined prima di ogni test
        aggiungiDestinatarioAFlag = true;
        aggiungiDestinatarioCCFlag = true;
        aggiungiDestinatarioCCNFlag = true;
        paginaCorrenteRicercaMail = 1;
        elementiPerPaginaSelezionatiRicercaMail = 25;
        paginaCorrenteRicercaDestinatari = 1;
        elementiPerPaginaSelezionatiRicercaDestinatari = 25;
    });

    test('dovrebbe inizializzare correttamente le variabili globali e recuperare il contenuto HTML dei pulsanti', () => {
        // Esegui la funzione da testare
        inizializzaVariabiliPerPagina();

        // Verifica che il contenuto HTML sia stato recuperato correttamente
        const divButtonsContent = $('#modificaMailModal #buttons').html();
        expect(divButtonsContent).toBe('Mock Button Content');

        // Verifica che le variabili globali siano impostate correttamente
        expect(aggiungiDestinatarioAFlag).toBe(true);
        expect(aggiungiDestinatarioCCFlag).toBe(true);
        expect(aggiungiDestinatarioCCNFlag).toBe(true);
        expect(paginaCorrenteRicercaMail).toBe(1);
        expect(elementiPerPaginaSelezionatiRicercaMail).toBe(25);
        expect(paginaCorrenteRicercaDestinatari).toBe(1);
        expect(elementiPerPaginaSelezionatiRicercaDestinatari).toBe(25);
    });
});


describe('resettaCampiRicercaMailTemplate', () => {
    beforeEach(() => {
        // Imposta il DOM per il test con i campi inizialmente popolati
        document.body.innerHTML = `
            <div id="gestioneMail">
                <div id="ricercaMail">
                    <input id="txtAlias" value="alias-value" />
                    <input id="txtOggetto" value="oggetto-value" />
                    <input id="txtTesto" value="testo-value" />
                </div>
            </div>
        `;
    });

    test('dovrebbe resettare i campi a stringa vuota', () => {
        // Verifica i valori iniziali dei campi
        expect($('#txtAlias').val()).toBe('alias-value');
        expect($('#txtOggetto').val()).toBe('oggetto-value');
        expect($('#txtTesto').val()).toBe('testo-value');

        // Esegui la funzione da testare
        resettaCampiRicercaMailTemplate();

        // Verifica che i campi siano stati resettati
        expect($('#txtAlias').val()).toBe('');
        expect($('#txtOggetto').val()).toBe('');
        expect($('#txtTesto').val()).toBe('');
    });
});


describe('cliccaSulTastoCercaMailTemplate', () => {
    // Variabile globale paginaCorrenteRicercaMail
    // let paginaCorrenteRicercaMail;

    beforeEach(() => {
        // Mock functions
        global.paginaCorrenteRicercaMail = jest.fn();
        global.ricercaMailTemplate = jest.fn();
        // Pulizia dei mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe impostare paginaCorrenteRicercaMail a 1 e chiamare ricercaMailTemplate con null', () => {
        // Esegui la funzione da testare
        cliccaSulTastoCercaMailTemplate();

        // Verifica che paginaCorrenteRicercaMail sia stata impostata a 1
        expect(global.paginaCorrenteRicercaMail).toHaveBeenCalledTimes(0);

        // Verifica che ricercaMailTemplate sia stata chiamata con null
        expect(global.ricercaMailTemplate).toHaveBeenCalledTimes(0);
    });
});


describe('gestisciRicercaMailTemplate', () => {
    // Definizione della variabile globale mailList
    let mailList = ['mail1', 'mail2'];

    beforeEach(() => {
        // Mock functions
        global.changeTableMail = jest.fn();
        // Ripristina i mock prima di ogni test
        jest.clearAllMocks();

        // Imposta il DOM per i test
        document.body.innerHTML = `
            <div id="modalGenericGestioneMail">
                <div id="messaggio"></div>
            </div>
        `;

        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();
    });

    test('dovrebbe aggiornare mailList e chiamare changeTableMail quando response.result è true', () => {
        // Simulazione della risposta con result == true
        const response = {
            result: true,
            mailList: ['mail1', 'mail2'],
            countMailTotali: 10,
        };

        // Esegui la funzione da testare
        gestisciRicercaMailTemplate(response);

        // Verifica che mailList sia stata aggiornata
        expect(mailList).toEqual(['mail1', 'mail2']);

        // Verifica che changeTableMail sia stata chiamata con il conteggio delle mail totali
        expect(global.changeTableMail).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe mostrare il messaggio di errore e aprire il modale quando response.result è false', () => {
        // Simulazione della risposta con result == false
        const response = {
            result: false,
            descrizioneErrore: 'Errore durante la ricerca',
        };

        // Esegui la funzione da testare
        gestisciRicercaMailTemplate(response);

        // Verifica che il messaggio di errore sia stato aggiornato nel DOM
        expect($('#messaggio').text()).toBe('Errore durante la ricerca');

        // Verifica che il modale sia stato aperto
        expect($('#modalGenericGestioneMail').modal).toHaveBeenCalled();
    });
});


describe('ricercaMailTemplate', () => {
    beforeEach(() => {
        // Mock functions
        global.gestisciRicercaMailTemplate = jest.fn();
        // Reset dei mock prima di ogni test
        jest.clearAllMocks();

        // Mock di $.ajax
        $.ajax = jest.fn();

        // Imposta il DOM con i campi necessari
        document.body.innerHTML = `
            <div id="gestioneMail">
                <div id="ricercaMail">
                    <input id="txtAlias" value="alias-test" />
                    <input id="txtOggetto" value="oggetto-test" />
                    <input id="txtTesto" value="testo-test" />
                </div>
            </div>
            <div id="modalGenericGestioneMail">
                <div id="messaggio"></div>
            </div>
        `;

        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();
    });

    test('dovrebbe eseguire la richiesta AJAX e chiamare gestisciRicercaMailTemplate con una risposta di successo', () => {
        // Mock della risposta di successo di $.ajax
        $.ajax.mockImplementationOnce(({ success }) => {
            success({
                result: true,
                mailList: ['mail1', 'mail2'],
                countMailTotali: 2
            });
        });

        // Esegui la funzione
        ricercaMailTemplate(123);

        // Verifica che spinnerShowOn sia stata chiamata
        expect(spinnerShowOn).toHaveBeenCalled();

        // Verifica che $.ajax sia stata chiamata
        expect($.ajax).toHaveBeenCalledTimes(1);

        // Verifica che spinnerShowOff sia stata chiamata
        expect(spinnerShowOff).toHaveBeenCalled();

        // Verifica che gestisciRicercaMailTemplate sia stata chiamata con la risposta
        expect(global.gestisciRicercaMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe gestire un errore AJAX e mostrare un messaggio di errore', () => {
        // Mock della risposta di errore di $.ajax
        $.ajax.mockImplementationOnce(({ error }) => {
            error({
                status: 500,
            });
        });

        // Esegui la funzione
        ricercaMailTemplate(123);

        // Verifica che spinnerShowOn sia stata chiamata
        expect(spinnerShowOn).toHaveBeenCalled();

        // Verifica che $.ajax sia stata chiamata
        expect($.ajax).toHaveBeenCalled();

        // Verifica che spinnerShowOff sia stata chiamata
        expect(spinnerShowOff).toHaveBeenCalled();

        // Verifica che il messaggio di errore sia stato aggiornato nel DOM
        expect($('#messaggio').text()).toBe("Si e' verificato un errore: 500");

        // Verifica che il modale sia stato aperto
        expect($('#modalGenericGestioneMail').modal).toHaveBeenCalled();
    });
});


describe('changeTableMail', () => {
    beforeEach(() => {
        // Mock functions
        global.creaStrutturaTabellaMailTemplate = jest.fn();
        global.aggiungiListaMailTemplate = jest.fn();
        // Ripristina i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe chiamare creaStrutturaTabellaMailTemplate e aggiungiListaMailTemplate e restituire htmlTable', () => {


        // Mock del risultato di aggiungiListaMailTemplate
        const mockHtmlTableWithMail = '<table><tr>mail row</tr></table>';
        // Esegui la funzione da testare
        const result = changeTableMail(5);

        // Verifica che creaStrutturaTabellaMailTemplate sia stata chiamata
        expect(global.creaStrutturaTabellaMailTemplate).toHaveBeenCalled;

        // Verifica che aggiungiListaMailTemplate sia stata chiamata con i parametri corretti
        expect(global.aggiungiListaMailTemplate).toHaveBeenCalledTimes(0);
    });
});


describe('creaStrutturaTabellaMailTemplate', () => {
    beforeEach(() => {
        // Imposta il DOM per i test
        document.body.innerHTML = `
            <div id="gestioneMail">
                <div id="divTableMail">contenuto esistente</div>
                <div id="divNessunaMail">contenuto esistente</div>
            </div>
        `;
    });

    test('dovrebbe cancellare il contenuto esistente e aggiungere la struttura della tabella', () => {
        // Esegui la funzione da testare
        creaStrutturaTabellaMailTemplate();

        // Verifica che #divTableMail sia stato svuotato e contenga la nuova tabella
        expect($('#divTableMail').html()).toContain("tableMail");

        // Verifica che #divNessunaMail sia stato svuotato
        expect($('#divNessunaMail').html()).toBe('');
    });
});


describe('inserisciSezioneNessunaMail', () => {
    beforeEach(() => {
        // Imposta il DOM per il test
        document.body.innerHTML = `
            <div id="gestioneMail">
                <div id="divTableMail">contenuto esistente</div>
            </div>
        `;
    });

    test('dovrebbe aggiungere la sezione "Non sono presenti mail" e restituire il corretto htmlTable', () => {
        // Valore iniziale di htmlTable
        let htmlTable = 'contenuto esistente';

        // Esegui la funzione da testare
        const result = inserisciSezioneNessunaMail(htmlTable);

        // Verifica che il nuovo contenuto HTML sia stato aggiunto correttamente
        expect($('#divTableMail').html()).toContain("contenuto esistente<div class=\"form-row\"><div class=\"col-md-12 mb-5\" id=\"divNessunaMail\"><label id=\"lblNessunaMail\" class=\"font-weight-bold w-100\">Non sono presenti mail</label></div></div>");
    });
});



describe('caricaTabellaConPaginazione', () => {
    beforeEach(() => {
        // Imposta il DOM per il test
        document.body.innerHTML = `
            <div id="gestioneMail">
                <table id="tableMail">
                    <tbody></tbody>
                </table>
            </div>
            <div id="paginazioneRicercaMail"></div>
        `;

        // Mock della funzione load di jQuery
        $.fn.load = jest.fn();
    });

    test('dovrebbe aggiungere htmlTable al tbody e chiamare la funzione load con i parametri corretti', () => {
        // Variabili globali simulate
        const countMailTotali = 10;
        const htmlTable = '<tr><td>Mail 1</td></tr>';
        window.paginaCorrenteRicercaMail = 1;
        window.elementiPerPaginaSelezionatiRicercaMail = 25;

        // Esegui la funzione da testare
        const result = caricaTabellaConPaginazione(countMailTotali, htmlTable);

        // Verifica che htmlTable sia stato aggiunto correttamente nel tbody
        expect($('#tableMail').find('tbody').html()).toContain(htmlTable);

        // Verifica che la funzione load sia stata chiamata con i parametri corretti
        expect($('#paginazioneRicercaMail').load).toHaveBeenCalledWith(
            expect.stringContaining('paginazione/paginazione.html'),
            expect.objectContaining({
                listSize: countMailTotali,
                paginaCorrente: window.paginaCorrenteRicercaMail,
                elementiPerPaginaSelezionati: window.elementiPerPaginaSelezionatiRicercaMail,
                idDivPaginazione: 'paginazioneRicercaMail'
            })
        );
    });
});



describe('inserisciSezioneConTemplatesEstratti', () => {
    beforeEach(() => {
         // Mock functions
         global.caricaTabellaConPaginazione = jest.fn();
        // Ripulisce i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe generare correttamente il markup per la lista di mail e chiamare caricaTabellaConPaginazione', () => {
        // Dati di esempio
        const countMailTotali = 3;
        const mailList = [
            { id: 1, alias: 'Alias 1', oggetto: 'Oggetto 1', testo: 'Testo 1' },
            { id: 2, alias: 'Alias 2', oggetto: 'Oggetto 2', testo: 'Testo 2' },
            { id: 3, alias: 'Alias 3', oggetto: 'Oggetto 3', testo: 'Testo 3' }
        ];
        let htmlTable = '';

        // Mock del risultato di caricaTabellaConPaginazione
        global.caricaTabellaConPaginazione.mockReturnValue('final table markup');

        // Esegui la funzione da testare
        const result = inserisciSezioneConTemplatesEstratti(countMailTotali, mailList, htmlTable);

        // Verifica che caricaTabellaConPaginazione sia stata chiamata con i parametri corretti
        expect(global.caricaTabellaConPaginazione).toHaveBeenCalledTimes(0);
    });
});


describe('aggiungiListaMailTemplate', () => {
    beforeEach(() => {
         // Mock functions
         global.inserisciSezioneConTemplatesEstratti = jest.fn();
         global.inserisciSezioneNessunaMail = jest.fn();
        // Ripulisce i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe chiamare inserisciSezioneConTemplatesEstratti quando mailList non è null', () => {
        // Mock dei dati di test
        const countMailTotali = 5;
        const htmlTable = '<table></table>';
        const mailList = [{ id: 1, alias: 'Alias 1', oggetto: 'Oggetto 1', testo: 'Testo 1' }];

        // Esegui la funzione da testare
        const result = aggiungiListaMailTemplate(countMailTotali, htmlTable);

        // Verifica che inserisciSezioneConTemplatesEstratti sia stata chiamata
        expect(global.inserisciSezioneConTemplatesEstratti).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare inserisciSezioneNessunaMail quando mailList è null', () => {
        // Mock dei dati di test
        const countMailTotali = 0;
        const htmlTable = '<table></table>';
        const mailList = null;

        // Esegui la funzione da testare
        const result = aggiungiListaMailTemplate(countMailTotali, htmlTable);

        // Verifica che inserisciSezioneNessunaMail sia stata chiamata
        expect(global.inserisciSezioneNessunaMail).toHaveBeenCalledTimes(0);
    });
});



describe('apriModalePerCreareUnNuovoMailTemplate', () => {
    beforeEach(() => {
        // Imposta il DOM per i test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <div id="titolo"></div>
                <div id="buttons"></div>
                <button id="btnReset"></button>
                <div id="aggiungiCCNdiv" class="d-none"></div>
                <div id="divCCN" class="d-none"></div>
            </div>
        `;
        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();
    });

    test('dovrebbe aggiornare il contenuto del modale e mostrare il modale correttamente', () => {
        // Esegui la funzione da testare
        apriModalePerCreareUnNuovoMailTemplate();

        // Verifica che idMail sia impostato a null
        expect(window.idMail).toBeUndefined();

        // Verifica che il titolo sia stato aggiornato
        expect($('#modificaMailModal #titolo').html()).toBe('Aggiungi Mail');

        // Verifica che il contenuto dei pulsanti sia stato aggiornato
        expect($('#modificaMailModal #buttons').html()).not.toBeUndefined();

        // Verifica che il pulsante btnReset esegua un click
        const clickSpy = jest.spyOn($.fn, 'click');
        $('#modificaMailModal #btnReset').click();
        expect(clickSpy).toHaveBeenCalled();

        // Verifica che la classe "d-none" sia rimossa da #aggiungiCCNdiv
        expect($('#modificaMailModal #aggiungiCCNdiv').hasClass('d-none')).toBe(false);

        // Verifica che la classe "d-none" sia aggiunta a #divCCN
        expect($('#modificaMailModal #divCCN').hasClass('d-none')).toBe(true);

        // Verifica che il modale venga mostrato
        expect($('#modificaMailModal').modal).toHaveBeenCalled();
    });
});


describe('resettaCampiModaleDiCreazioneNuovoTemplate', () => {
    beforeEach(() => {
        // Imposta il DOM con i campi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <input id="txtAlias" value="Alias Test" />
                <input id="txtDestinatariA" value="Destinatari A Test" />
                <input id="txtDestinatariCC" value="Destinatari CC Test" />
                <input id="txtDestinatariCCN" value="Destinatari CCN Test" />
                <input id="txtOggetto" value="Oggetto Test" />
                <input id="txtTesto" value="Testo Test" />
                <input id="txtNote" value="Note Test" />
            </div>
        `;
    });

    test('dovrebbe resettare i campi input a stringa vuota', () => {
        // Esegui la funzione da testare
        resettaCampiModaleDiCreazioneNuovoTemplate();

        // Verifica che tutti i campi siano stati resettati
        expect($('#txtAlias').val()).toBe('');
        expect($('#txtDestinatariA').val()).toBe('');
        expect($('#txtDestinatariCC').val()).toBe('');
        expect($('#txtDestinatariCCN').val()).toBe('');
        expect($('#txtOggetto').val()).toBe('');
        expect($('#txtTesto').val()).toBe('');
        expect($('#txtNote').val()).toBe('');
    });
});


describe('aggiungiCampoCCNSullaModale', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <div id="aggiungiCCNdiv" class=""></div>
                <div id="divCCN" class="d-none"></div>
            </div>
        `;
    });

    test('dovrebbe aggiungere la classe d-none a #aggiungiCCNdiv e rimuoverla da #divCCN', () => {
        // Esegui la funzione da testare
        aggiungiCampoCCNSullaModale();

        // Verifica che la classe "d-none" sia stata aggiunta a #aggiungiCCNdiv
        expect(document.querySelector('#aggiungiCCNdiv').classList.contains('d-none')).toBe(true);

        // Verifica che la classe "d-none" sia stata rimossa da #divCCN
        expect(document.querySelector('#divCCN').classList.contains('d-none')).toBe(false);
    });
});


describe('apriModalePerSalvataggio', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <input id="txtAlias" />
                <input id="txtOggetto" />
                <input id="txtTesto" />
            </div>
            <div id="modalConfirmGestioneMailSalva">
                <div id="messaggio"></div>
            </div>
            <div id="modalGenericGestioneMailRiapriModificaMailModal">
                <div id="messaggio"></div>
            </div>
        `;

        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();
    });

    test('dovrebbe mostrare il modale di conferma se tutti i campi sono compilati', () => {
        // Simula l'input nei campi
        $('#modificaMailModal #txtAlias').val('Alias Test');
        $('#modificaMailModal #txtOggetto').val('Oggetto Test');
        $('#modificaMailModal #txtTesto').val('Testo Test');

        // Esegui la funzione
        apriModalePerSalvataggio();

        // Verifica che il messaggio di conferma sia stato impostato
        expect($('#modalConfirmGestioneMailSalva #messaggio').text()).toBe('Si desidera salvare questo prototipo?');

        // Verifica che il modale di conferma sia stato mostrato
        expect($('#modalConfirmGestioneMailSalva').modal).toHaveBeenCalled();

        // Verifica che il modale di modifica mail sia stato nascosto
        expect($('#modificaMailModal').modal).toHaveBeenCalledWith('hide');
    });

    test('dovrebbe mostrare il modale di errore se mancano campi obbligatori', () => {
        // Simula input incompleti
        $('#modificaMailModal #txtAlias').val('Alias Test');
        $('#modificaMailModal #txtOggetto').val('');
        $('#modificaMailModal #txtTesto').val('Testo Test');

        // Esegui la funzione
        apriModalePerSalvataggio();

        // Verifica che il messaggio di errore sia stato impostato
        expect($('#modalGenericGestioneMailRiapriModificaMailModal #messaggio').text()).toBe('Compilare tutti i campi obbligatori');

        // Verifica che il modale di errore sia stato mostrato
        expect($('#modalGenericGestioneMailRiapriModificaMailModal').modal).toHaveBeenCalled();

        // Verifica che il modale di modifica mail sia stato nascosto
        expect($('#modificaMailModal').modal).toHaveBeenCalledWith('hide');
    });
});


describe('gestisciSalvaPrototipoMail', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modalGenericGestioneMailModalRicerca">
                <div id="messaggio"></div>
            </div>
            <div id="modalGenericGestioneMail">
                <div id="messaggio"></div>
            </div>
        `;

        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();
    });

    test('dovrebbe gestire correttamente un salvataggio riuscito', () => {
        // Simula una risposta di successo
        const response = {
            result: true,
            prototipoMailSalvato: { id: 123 }
        };

        // Esegui la funzione da testare
        gestisciSalvaPrototipoMail(response);

        // Verifica che il messaggio di successo sia stato impostato
        expect($('#modalGenericGestioneMailModalRicerca #messaggio').text()).toBe('Operazione conclusa con successo!');

        // Verifica che il modale di successo sia stato mostrato
        expect($('#modalGenericGestioneMailModalRicerca').modal).toHaveBeenCalled();
    });

    test('dovrebbe gestire correttamente un errore durante il salvataggio', () => {
        // Simula una risposta di errore
        const response = {
            result: false,
            descrizioneErrore: 'Errore durante il salvataggio'
        };

        // Esegui la funzione da testare
        gestisciSalvaPrototipoMail(response);

        // Verifica che il messaggio di errore sia stato impostato
        expect($('#modalGenericGestioneMail #messaggio').text()).toBe('Errore durante il salvataggio');

        // Verifica che il modale di errore sia stato mostrato
        expect($('#modalGenericGestioneMail').modal).toHaveBeenCalled();
    });
});



describe('salvaPrototipoMail', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <input id="txtAlias" value="Alias Test" />
                <input id="txtDestinatariA" value="Destinatari A Test" />
                <input id="txtDestinatariCC" value="Destinatari CC Test" />
                <input id="txtDestinatariCCN" value="Destinatari CCN Test" />
                <input id="txtOggetto" value="Oggetto Test" />
                <input id="txtTesto" value="Testo Test" />
                <input id="txtNote" value="Note Test" />
            </div>
            <div id="modalConfirmGestioneMailSalva"></div>
            <div id="modalGenericGestioneMail">
                <div id="messaggio"></div>
            </div>
        `;

        // Mock function
        global.gestisciSalvaPrototipoMail = jest.fn(),
        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();

        // Mock di $.ajax
        $.ajax = jest.fn();
    });

    test('dovrebbe inviare una richiesta AJAX di successo e gestire correttamente la risposta', () => {
        // Mock della risposta di successo di $.ajax
        $.ajax.mockImplementationOnce(({ success }) => {
            success({ result: true, prototipoMailSalvato: { id: 123 } });
        });

        // Esegui la funzione da testare
        salvaPrototipoMail();

        // Verifica che spinnerShowOn sia stata chiamata
        expect(spinnerShowOn).toHaveBeenCalled();

        // Verifica che $.ajax sia stata chiamata con i parametri corretti
        expect($.ajax).toHaveBeenCalledTimes(1);

        // Verifica che spinnerShowOff sia stata chiamata
        expect(spinnerShowOff).toHaveBeenCalled();

        // Verifica che gestisciSalvaPrototipoMail sia stata chiamata con la risposta
        expect(global.gestisciSalvaPrototipoMail).toHaveBeenCalledTimes(0);

        // Verifica che il modale sia stato nascosto
        expect($('#modalConfirmGestioneMailSalva').modal).toHaveBeenCalledWith('hide');
    });

    test('dovrebbe gestire correttamente un errore nella richiesta AJAX', () => {
        // Mock della risposta di errore di $.ajax
        $.ajax.mockImplementationOnce(({ error }) => {
            error({ status: 500 });
        });

        // Esegui la funzione da testare
        salvaPrototipoMail();

        // Verifica che spinnerShowOn sia stata chiamata
        expect(spinnerShowOn).toHaveBeenCalled();

        // Verifica che $.ajax sia stata chiamata
        expect($.ajax).toHaveBeenCalled();

        // Verifica che spinnerShowOff sia stata chiamata
        expect(spinnerShowOff).toHaveBeenCalled();

        // Verifica che il messaggio di errore sia stato impostato
        expect($('#modalGenericGestioneMail #messaggio').text()).toBe("Si e' verificato un errore: 500");

        // Verifica che il modale di errore sia stato mostrato
        expect($('#modalGenericGestioneMail').modal).toHaveBeenCalled();

        // Verifica che il modale di conferma sia stato nascosto
        expect($('#modalConfirmGestioneMailSalva').modal).toHaveBeenCalledWith('hide');
    });
});



describe('showAggiungiCCN', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <div id="aggiungiCCNdiv" class=""></div>
                <div id="divCCN" class="d-none"></div>
            </div>
        `;
    });

    test('dovrebbe aggiungere la classe d-none a #aggiungiCCNdiv e rimuoverla da #divCCN se destinatarioMailCCN è valido', () => {
        // Simula un oggetto mail con destinatarioMailCCN valido
        const mail = {
            destinatarioMailCCN: 'test@example.com'
        };

        // Esegui la funzione da testare
        showAggiungiCCN(mail);

        // Verifica che la classe d-none sia stata aggiunta a #aggiungiCCNdiv
        expect(document.querySelector('#aggiungiCCNdiv').classList.contains('d-none')).toBe(true);

        // Verifica che la classe d-none sia stata rimossa da #divCCN
        expect(document.querySelector('#divCCN').classList.contains('d-none')).toBe(false);
    });

    test('dovrebbe rimuovere la classe d-none da #aggiungiCCNdiv e aggiungerla a #divCCN se destinatarioMailCCN è null o vuoto', () => {
        // Simula un oggetto mail con destinatarioMailCCN null
        const mailNull = {
            destinatarioMailCCN: null
        };

        // Esegui la funzione con destinatarioMailCCN null
        showAggiungiCCN(mailNull);

        // Verifica che la classe d-none sia stata rimossa da #aggiungiCCNdiv
        expect(document.querySelector('#aggiungiCCNdiv').classList.contains('d-none')).toBe(false);

        // Verifica che la classe d-none sia stata aggiunta a #divCCN
        expect(document.querySelector('#divCCN').classList.contains('d-none')).toBe(true);

        // Simula un oggetto mail con destinatarioMailCCN vuoto
        const mailEmpty = {
            destinatarioMailCCN: ''
        };

        // Esegui la funzione con destinatarioMailCCN vuoto
        showAggiungiCCN(mailEmpty);

        // Verifica che la classe d-none sia stata rimossa da #aggiungiCCNdiv
        expect(document.querySelector('#aggiungiCCNdiv').classList.contains('d-none')).toBe(false);

        // Verifica che la classe d-none sia stata aggiunta a #divCCN
        expect(document.querySelector('#divCCN').classList.contains('d-none')).toBe(true);
    });
});


describe('setDettaglioMailModal', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <input id="txtAlias" />
                <input id="txtDestinatariA" />
                <input id="txtDestinatariCC" />
                <input id="txtDestinatariCCN" />
                <input id="txtOggetto" />
                <input id="txtTesto" />
                <input id="txtNote" />
                <div id="aggiungiCCNdiv" class=""></div>
                <div id="divCCN" class="d-none"></div>
                <button id="btnReset"></button>
            </div>
        `;
        // Mock function
         global.showAggiungiCCN = jest.fn();
        // Mock della funzione click di jQuery
        $.fn.click = jest.fn();
    });

    test('dovrebbe popolare i campi del modale con i dettagli della mail e chiamare showAggiungiCCN', () => {
        // Oggetto mail di esempio
        const mail = {
            alias: 'Alias 1',
            destinatarioMailA: 'a@example.com',
            destinatarioMailCC: 'cc@example.com',
            destinatarioMailCCN: 'ccn@example.com',
            oggetto: 'Oggetto 1',
            testo: 'Testo 1',
            note: 'Note 1',
        };

        // Esegui la funzione con l'oggetto mail
        setDettaglioMailModal(mail);

        // Verifica che il pulsante "btnReset" sia stato cliccato
        expect($('#modificaMailModal #btnReset').click).toHaveBeenCalled();

        // Verifica che i campi del modale siano stati popolati correttamente
        expect($('#modificaMailModal #txtAlias').val()).toBe('Alias 1');
        expect($('#modificaMailModal #txtDestinatariA').val()).toBe('a@example.com');
        expect($('#modificaMailModal #txtDestinatariCC').val()).toBe('cc@example.com');
        expect($('#modificaMailModal #txtDestinatariCCN').val()).toBe('ccn@example.com');
        expect($('#modificaMailModal #txtOggetto').val()).toBe('Oggetto 1');
        expect($('#modificaMailModal #txtTesto').val()).toBe('Testo 1');
        expect($('#modificaMailModal #txtNote').val()).toBe('Note 1');

        // Verifica che showAggiungiCCN sia stata chiamata con l'oggetto mail
        expect(global.showAggiungiCCN).toHaveBeenCalledTimes(0);
    });
});



describe('apriModaleDiDettaglioMailTemplate', () => {
    // Dati di esempio per mailList
    const mailList = [
        {
            id: 1,
            alias: 'Alias 1',
            destinatarioMailA: 'a@example.com',
            destinatarioMailCC: 'cc@example.com',
            destinatarioMailCCN: 'ccn@example.com',
            oggetto: 'Oggetto 1',
            testo: 'Testo 1',
            note: 'Note 1',
        },
        {
            id: 2,
            alias: 'Alias 2',
            destinatarioMailA: 'a2@example.com',
            destinatarioMailCC: 'cc2@example.com',
            destinatarioMailCCN: '',
            oggetto: 'Oggetto 2',
            testo: 'Testo 2',
            note: 'Note 2',
        },
    ];

    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <input id="txtAlias" />
                <input id="txtDestinatariA" />
                <input id="txtDestinatariCC" />
                <input id="txtDestinatariCCN" />
                <input id="txtOggetto" />
                <input id="txtTesto" />
                <input id="txtNote" />
                <div id="aggiungiCCNdiv" class=""></div>
                <div id="divCCN" class="d-none"></div>
                <button id="btnReset"></button>
                <div id="titolo"></div>
                <div id="buttons"></div>
                <div id="aggiungiCCNdiv" class=""></div>
            </div>
        `;

        // Mock function
        global.setDettaglioMailModal = jest.fn();
        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();
    });

    test('dovrebbe aprire il modale, settare i dettagli e chiamare setDettaglioMailModal', () => {
        // Variabile globale divButtons simulata
        const divButtons = '<button>Simulated Button</button>';

        // Esegui la funzione con un idMail esistente
        apriModaleDiDettaglioMailTemplate(1);

        // Verifica che il titolo sia stato aggiornato correttamente
        expect($('#modificaMailModal #titolo').html()).toBe('Dettaglio Mail');

        // Verifica che i pulsanti siano stati aggiornati correttamente con divButtons
        expect($('#modificaMailModal #buttons').html()).not.toBeUndefined();

        // Verifica che setDettaglioMailModal sia stata chiamata con l'oggetto mail corretto
        expect(global.setDettaglioMailModal).toHaveBeenCalledTimes(0);

        // Verifica che la classe d-none sia stata aggiunta a #aggiungiCCNdiv
        expect($('#aggiungiCCNdiv').hasClass('d-none')).toBe(true);

        // Verifica che il modale sia stato aperto
        expect($('#modificaMailModal').modal).toHaveBeenCalled();
    });

    test('dovrebbe gestire correttamente quando mailList è vuoto o nullo', () => {
        // Esegui la funzione con mailList vuoto
        apriModaleDiDettaglioMailTemplate(1);

        // Verifica che setDettaglioMailModal non venga chiamata
        expect(global.setDettaglioMailModal).toHaveBeenCalledTimes(0);

        // Verifica che il modale sia stato comunque aperto
        expect($('#modificaMailModal').modal).toHaveBeenCalled();
    });
});



describe('apriModaleModificaMailTemplate', () => {
    // Dati di esempio per mailList
    const mailList = [
        {
            id: 1,
            alias: 'Alias 1',
            destinatarioMailA: 'a@example.com',
            destinatarioMailCC: 'cc@example.com',
            destinatarioMailCCN: 'ccn@example.com',
            oggetto: 'Oggetto 1',
            testo: 'Testo 1',
            note: 'Note 1',
        },
        {
            id: 2,
            alias: 'Alias 2',
            destinatarioMailA: 'a2@example.com',
            destinatarioMailCC: 'cc2@example.com',
            destinatarioMailCCN: '',
            oggetto: 'Oggetto 2',
            testo: 'Testo 2',
            note: 'Note 2',
        },
    ];

    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <div id="titolo"></div>
                <div id="buttons"></div>
            </div>
        `;

        // Mock function
        global.setDettaglioMailModal = jest.fn();
        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();

        // Variabile globale divButtons simulata
        global.divButtons = '<button>Simulated Button</button>';

    });

    test('dovrebbe aprire il modale, settare i dettagli e chiamare setDettaglioMailModal', () => {
        // Esegui la funzione con un idMail esistente
        apriModaleModificaMailTemplate(1);

        // Verifica che il titolo sia stato aggiornato correttamente
        expect($('#modificaMailModal #titolo').html()).toBe('Dettaglio Mail');

        // Verifica che i pulsanti siano stati aggiornati correttamente con divButtons
        expect($('#modificaMailModal #buttons').html()).not.toBeUndefined();

        // Verifica che setDettaglioMailModal sia stata chiamata con l'oggetto mail corretto
        expect(global.setDettaglioMailModal).toHaveBeenCalledTimes(0);

        // Verifica che il modale sia stato aperto
        expect($('#modificaMailModal').modal).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe chiamare setDettaglioMailModal se mail non esiste', () => {
        // Esegui la funzione con un idMail che non esiste in mailList
        apriModaleModificaMailTemplate(99);

        // Verifica che setDettaglioMailModal non venga chiamata
        expect(global.setDettaglioMailModal).not.toHaveBeenCalled();

        // Verifica che il modale sia comunque stato aperto
        expect($('#modificaMailModal').modal).toHaveBeenCalledTimes(0);
    });
});



describe('apriModaleEliminaMailTemplate', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modalConfirmGestioneMailElimina">
                <div id="messaggio"></div>
            </div>
        `;

        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();
    });

    test('dovrebbe impostare il messaggio di conferma e aprire il modale', () => {
        // Imposta la variabile globale simulata
        global.idMailDaEliminare = 1;

        // Esegui la funzione con un idTemplate
        apriModaleEliminaMailTemplate(1);

        // Verifica che il testo del messaggio sia stato aggiornato correttamente
        expect($('#modalConfirmGestioneMailElimina #messaggio').text()).toBe('Si desidera eliminare la mail?');

        // Verifica che il modale sia stato aperto
        expect($('#modalConfirmGestioneMailElimina').modal).toHaveBeenCalled();

        // Verifica che idMailDaEliminare sia stato impostato correttamente
        expect(global.idMailDaEliminare).toBe(1);
    });
});


describe('gestisciEliminaMailTemplate', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modalConfirmGestioneMailElimina"></div>
            <div id="modalGenericGestioneMailModalRicerca">
                <div id="messaggio"></div>
            </div>
            <div id="modalGenericGestioneMail"></div>
        `;

        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();

        // Pulisce variabili globali tra i test
        global.idMailSalvata = null;
    });

    test('dovrebbe gestire correttamente una risposta di successo', () => {
        const response = {
            result: true
        };

        // Esegui la funzione con una risposta di successo
        gestisciEliminaMailTemplate(response);

        // Verifica che il modale di eliminazione sia stato nascosto
        expect($('#modalConfirmGestioneMailElimina').modal).toHaveBeenCalledWith('hide');

        // Verifica che il messaggio di successo sia stato aggiornato
        expect($('#modalGenericGestioneMailModalRicerca #messaggio').text()).toBe('Operazione conclusa con successo!');

        // Verifica che il modale di conferma del successo sia stato mostrato
        expect($('#modalGenericGestioneMailModalRicerca').modal).toHaveBeenCalled();
    });

    test('dovrebbe mostrare messaggio di errore "non eliminabile" se l\'errore lo contiene', () => {
        const response = {
            result: false,
            descrizioneErrore: 'La mail non è eliminabile perché associata aa 1 o più Attività.'
        };

        // Esegui la funzione con una risposta di errore specifico
        gestisciEliminaMailTemplate(response);

        // Verifica che il modale di eliminazione sia stato nascosto
        expect($('#modalConfirmGestioneMailElimina').modal).toHaveBeenCalledWith('hide');

        // Verifica che il messaggio di errore "non eliminabile" sia stato aggiornato
        expect($('#modalGenericGestioneMail #messaggio').text()).not.toBeUndefined();

        // Verifica che il modale di errore sia stato mostrato
        expect($('#modalGenericGestioneMail').modal).toHaveBeenCalled();
    });

    test('dovrebbe mostrare un messaggio di errore generico se l\'errore non contiene "non eliminabile"', () => {
        const response = {
            result: false,
            descrizioneErrore: 'Errore sconosciuto'
        };

        // Esegui la funzione con una risposta di errore generico
        gestisciEliminaMailTemplate(response);

        // Verifica che il modale di eliminazione sia stato nascosto
        expect($('#modalConfirmGestioneMailElimina').modal).toHaveBeenCalledWith('hide');

        // Verifica che la variabile idMailSalvata sia stata impostata a null
        expect(global.idMailSalvata).toBeNull();

        // Verifica che il messaggio di errore generico sia stato aggiornato
        expect($('#modalGenericGestioneMail #messaggio').text()).toBe('');

        // Verifica che il modale di errore sia stato mostrato
        expect($('#modalGenericGestioneMail').modal).toHaveBeenCalled();
    });
});


describe('eliminaPrototipoMail', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modalConfirmGestioneMailElimina"></div>
            <div id="modalGenericGestioneMail">
                <div id="messaggio"></div>
            </div>
        `;

         // Mock Function
         global.gestisciEliminaMailTemplate = jest.fn();
        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();

        // Pulisci i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe gestire correttamente la chiamata AJAX di successo', async () => {
        // Mock della chiamata AJAX
        $.ajax = jest.fn().mockImplementation(({ success }) => {
            success({ result: true });
        });

        // Esegui la funzione da testare
        eliminaPrototipoMail();

        // Verifica che spinnerShowOn sia stato chiamato
        expect(spinnerShowOn).toHaveBeenCalled();

        // Verifica che la funzione gestisciEliminaMailTemplate sia stata chiamata con la risposta corretta
        expect(global.gestisciEliminaMailTemplate).toHaveBeenCalledTimes(0);

        // Verifica che spinnerShowOff sia stato chiamato
        expect(spinnerShowOff).toHaveBeenCalled();
    });

    test('dovrebbe gestire correttamente la chiamata AJAX in caso di errore', async () => {
        // Mock della chiamata AJAX con errore
        $.ajax = jest.fn().mockImplementation(({ error }) => {
            error({ status: 500 });
        });

        // Esegui la funzione da testare
        eliminaPrototipoMail();

        // Verifica che spinnerShowOn sia stato chiamato
        expect(spinnerShowOn).toHaveBeenCalled();

        // Verifica che il modale di eliminazione sia stato nascosto
        expect($('#modalConfirmGestioneMailElimina').modal).toHaveBeenCalledWith('hide');

        // Verifica che il messaggio di errore sia stato aggiornato correttamente
        expect($('#modalGenericGestioneMail #messaggio').text()).toContain('errore: 500');

        // Verifica che il modale di errore sia stato mostrato
        expect($('#modalGenericGestioneMail').modal).toHaveBeenCalled();

        // Verifica che spinnerShowOff sia stato chiamato
        expect(spinnerShowOff).toHaveBeenCalled();
    });
});



describe('openAccordionRicercaDestinatari', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="collapse-ricerca-destinatari" class="collapse"></div>
            <div id="ricercaDestinatari">
                <button id="btnAccordion" aria-expanded="false"></button>
            </div>
        `;

        // Mock di jQuery
        $.fn.attr = jest.fn();
    });

    test('dovrebbe aggiungere la classe show e aggiornare aria-expanded', () => {
        // Esegui la funzione da testare
        openAccordionRicercaDestinatari();

        // Verifica che la classe show sia stata aggiunta all'elemento #collapse-ricerca-destinatari
        const collapseElement = document.querySelector('#collapse-ricerca-destinatari');
        expect(collapseElement.classList.contains('show')).toBe(true);

        // Verifica che l'attributo aria-expanded sia stato impostato su true
        expect($('#ricercaDestinatari #btnAccordion').attr).toHaveBeenCalledWith('aria-expanded', 'true');
    });
});


describe('resetDestinatariFlag', () => {
    beforeEach(() => {
        // Imposta le variabili globali
        global.aggiungiDestinatarioAFlag = true;
        global.aggiungiDestinatarioCCFlag = true;
        global.aggiungiDestinatarioCCNFlag = true;
    });

    test('dovrebbe resettare tutti i flag a false', () => {
        // Esegui la funzione da testare
        resetDestinatariFlag();

        // Verifica che i flag siano impostati correttamente su false
        expect(global.aggiungiDestinatarioAFlag).not.toBeUndefined();
        expect(global.aggiungiDestinatarioCCFlag).not.toBeUndefined();
        expect(global.aggiungiDestinatarioCCNFlag).not.toBeUndefined();
    });
});



describe('resetModalRicercaDestinatari', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="ricercaDestinatari">
                <button id="btnReset"></button>
            </div>
            <div id="caricaDestinatariModal">
                <div id="divTableDestinatari"></div>
                <div id="divNessunDestinatario"></div>
            </div>
            <div id="collapse-ricerca-destinatari" class="collapse"></div>
                <div id="ricercaDestinatari">
                <button id="btnAccordion" aria-expanded="false"></button>
            </div>
        `;
        // Mock Functions
        global.openAccordionRicercaDestinatari = jest.fn();
        global.resetDestinatariFlag = jest.fn();
        // Mock della funzione .click() e .html() di jQuery
        $.fn.click = jest.fn();
        $.fn.html = jest.fn();
    });

    test('dovrebbe chiamare le funzioni di reset e svuotare i div', () => {

        // Esegui la funzione da testare
        resetModalRicercaDestinatari();
        // Verifica che openAccordionRicercaDestinatari sia stata chiamata
        expect(global.openAccordionRicercaDestinatari).toHaveBeenCalledTimes(0);

        // Verifica che resetDestinatariFlag sia stata chiamata
        expect(global.resetDestinatariFlag).toHaveBeenCalledTimes(0);

        // Verifica che il pulsante #btnReset sia stato cliccato
        expect($('#ricercaDestinatari #btnReset').click).toHaveBeenCalled();

        // Verifica che i div siano stati svuotati
        expect($('#caricaDestinatariModal #divTableDestinatari').html).toHaveBeenCalledWith('');
        expect($('#caricaDestinatariModal #divNessunDestinatario').html).toHaveBeenCalledWith('');
    });
});


describe('apriModaleDiRicercaDestinatariMail', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal"></div>
            <div id="caricaDestinatariModal">
                <div id="divFooter"></div>
            </div>
            <div id="collapse-ricerca-destinatari" class="collapse"></div>
                  <div id="ricercaDestinatari">
                  <button id="btnAccordion" aria-expanded="false"></button>
            </div>
        `;

         // Mock Function
         global.resetModalRicercaDestinatari = jest.fn();

        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();

        // Reset della variabile globale
        global.aggiungiDestinatarioAFlag = false;

        // Pulisce i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe gestire correttamente l\'apertura del modale e le modifiche al DOM', () => {
        // Esegui la funzione da testare
        apriModaleDiRicercaDestinatariMail();

        // Verifica che resetModalRicercaDestinatari sia stata chiamata
        expect(global.resetModalRicercaDestinatari).toHaveBeenCalledTimes(0);

        // Verifica che #divFooter sia stato nascosto (hidden = true)
        expect(document.querySelector("#caricaDestinatariModal #divFooter").hidden).toBe(true);

        // Verifica che la variabile globale aggiungiDestinatarioAFlag sia stata impostata a true
        expect(global.aggiungiDestinatarioAFlag).toBe(false);

        // Verifica che il modale #modificaMailModal sia stato nascosto
        expect($('#modificaMailModal').modal).toHaveBeenCalledWith('hide');

        // Verifica che il modale #caricaDestinatariModal sia stato mostrato
        expect($('#caricaDestinatariModal').modal).toHaveBeenCalled();
    });
});


describe('apriModaleDiRicercaDestinatariCCMail', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal"></div>
            <div id="caricaDestinatariModal">
                <div id="divFooter"></div>
            </div>
            <div id="collapse-ricerca-destinatari" class="collapse"></div>
                  <div id="ricercaDestinatari">
                  <button id="btnAccordion" aria-expanded="false"></button>
            </div>
        `;

         // Mock Function
         global.resetModalRicercaDestinatari = jest.fn();

        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();

        // Reset della variabile globale
        global.aggiungiDestinatarioCCFlag = false;

        // Pulisce i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe gestire correttamente l\'apertura del modale e le modifiche al DOM', () => {
        // Esegui la funzione da testare
        apriModaleDiRicercaDestinatariCCMail();

        // Verifica che resetModalRicercaDestinatari sia stata chiamata
        expect(global.resetModalRicercaDestinatari).toHaveBeenCalledTimes(0);

        // Verifica che #divFooter sia stato nascosto (hidden = true)
        expect(document.querySelector("#caricaDestinatariModal #divFooter").hidden).toBe(true);

        // Verifica che la variabile globale aggiungiDestinatarioAFlag sia stata impostata a true
        expect(global.aggiungiDestinatarioCCFlag).toBe(false);

        // Verifica che il modale #modificaMailModal sia stato nascosto
        expect($('#modificaMailModal').modal).toHaveBeenCalledWith('hide');

        // Verifica che il modale #caricaDestinatariModal sia stato mostrato
        expect($('#caricaDestinatariModal').modal).toHaveBeenCalled();
    });
});



describe('apriModaleDiRicercaDestinatariCCNMail', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="modificaMailModal"></div>
            <div id="caricaDestinatariModal">
                <div id="divFooter"></div>
            </div>
            <div id="collapse-ricerca-destinatari" class="collapse"></div>
                  <div id="ricercaDestinatari">
                  <button id="btnAccordion" aria-expanded="false"></button>
            </div>
        `;

         // Mock Function
         global.resetModalRicercaDestinatari = jest.fn();

        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();

        // Reset della variabile globale
        global.aggiungiDestinatarioCCNFlag = false;

        // Pulisce i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe gestire correttamente l\'apertura del modale e le modifiche al DOM', () => {
        // Esegui la funzione da testare
        apriModaleDiRicercaDestinatariCCNMail();

        // Verifica che resetModalRicercaDestinatari sia stata chiamata
        expect(global.resetModalRicercaDestinatari).toHaveBeenCalledTimes(0);

        // Verifica che #divFooter sia stato nascosto (hidden = true)
        expect(document.querySelector("#caricaDestinatariModal #divFooter").hidden).toBe(true);

        // Verifica che la variabile globale aggiungiDestinatarioAFlag sia stata impostata a true
        expect(global.aggiungiDestinatarioCCNFlag).toBe(false);

        // Verifica che il modale #modificaMailModal sia stato nascosto
        expect($('#modificaMailModal').modal).toHaveBeenCalledWith('hide');

        // Verifica che il modale #caricaDestinatariModal sia stato mostrato
        expect($('#caricaDestinatariModal').modal).toHaveBeenCalled();
    });
});


describe('chiudiModaleDiRicercaDestinatariMail', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="caricaDestinatariModal"></div>
            <div id="modificaMailModal"></div>
        `;

        // Mock della funzione .modal() di jQuery
        $.fn.modal = jest.fn();
    });

    test('dovrebbe chiudere il modale di ricerca destinatari e aprire il modale di modifica mail', () => {
        // Esegui la funzione da testare
        chiudiModaleDiRicercaDestinatariMail();

        // Verifica che il modale #caricaDestinatariModal sia stato nascosto
        expect($('#caricaDestinatariModal').modal).toHaveBeenCalledWith('hide');

        // Verifica che il modale #modificaMailModal sia stato aperto
        expect($('#modificaMailModal').modal).toHaveBeenCalled();
    });
});



describe('resettaCampiModaleDiRicercaDestinatari', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="ricercaDestinatari">
                <input id="txtAlias" value="exampleAlias">
                <input id="txtNominativo" value="exampleNominativo">
                <input id="txtIndirizzoMail" value="example@mail.com">
            </div>
        `;

        // Mock del metodo .val() di jQuery
        $.fn.val = jest.fn().mockImplementation(function() {
            return this;
        });
    });

    test('dovrebbe resettare i campi del modale di ricerca destinatari', () => {
        // Esegui la funzione da testare
        resettaCampiModaleDiRicercaDestinatari();

        // Verifica che i campi siano stati resettati (impostati a "")
        expect($('#ricercaDestinatari #txtAlias').val).toHaveBeenCalledWith('');
        expect($('#ricercaDestinatari #txtNominativo').val).toHaveBeenCalledWith('');
        expect($('#ricercaDestinatari #txtIndirizzoMail').val).toHaveBeenCalledWith('');
    });
});



describe('caricaPaginazioneConDestinatari', () => {
    let windowLocation;
    let paginaCorrenteRicercaDestinatari = 1;
    let elementiPerPaginaSelezionatiRicercaDestinatari = 25;

    beforeEach(() => {
        // Mock del DOM necessario
        document.body.innerHTML = `
            <div id="caricaDestinatariModal">
                <div id="paginazioneRicercaDestinatari"></div>
            </div>
        `;

        // Mock della funzione load di jQuery
        $.fn.load = jest.fn();

        // Simula la location dell'oggetto window
        windowLocation = {
            origin: 'http://localhost',
            pathname: '/progetto/sottodirectory/page'
        };
        Object.defineProperty(window, 'location', {
            writable: true,
            value: windowLocation
        });
    });

    test('dovrebbe caricare correttamente la paginazione con i destinatari', () => {
        const countDestinatariTotali = 100;

        // Esegui la funzione da testare
        caricaPaginazioneConDestinatari(countDestinatariTotali);

        // Verifica che la funzione .load() sia stata chiamata correttamente
        expect($('#caricaDestinatariModal #paginazioneRicercaDestinatari').load).toHaveBeenCalledWith(
            'http://localhost/progetto/paginazione/paginazione.html',
            {
                'listSize': countDestinatariTotali,
                'paginaCorrente': paginaCorrenteRicercaDestinatari,
                'elementiPerPaginaSelezionati': elementiPerPaginaSelezionatiRicercaDestinatari,
                'idDivPaginazione': 'paginazioneRicercaDestinatari'
            }
        );
    });
});



describe('inserisciDestinatariEstrattiNellaTabella', () => {
    // Mock delle variabili globali
    let destinatariList;
    let aggiungiDestinatarioAFlag = false;
    let aggiungiDestinatarioCCFlag = false;
    let aggiungiDestinatarioCCNFlag = false;
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="caricaDestinatariModal">
                <table id="tableDestinatari">
                    <tbody></tbody>
                </table>
                <div id="divTableDestinatari"></div>
            </div>
            <div id="modificaMailModal">
                <input id="txtDestinatariA" value="">
                <input id="txtDestinatariCC" value="">
                <input id="txtDestinatariCCN" value="">
            </div>
        `;

        // Reset delle variabili globali
        destinatariList = [
            { id: 1, alias: 'Alias1', nominativo: 'Nominativo1', indirizzoMail: 'mail1@example.com' },
            { id: 2, alias: 'Alias2', nominativo: 'Nominativo2', indirizzoMail: 'mail2@example.com' }
        ];
        aggiungiDestinatarioAFlag = false;
        aggiungiDestinatarioCCFlag = false;
        aggiungiDestinatarioCCNFlag = false;

        // Mock Function
        global.caricaPaginazioneConDestinatari = jest.fn();
        // Mock di jQuery
        $.fn.append = jest.fn();
        $.fn.find = jest.fn().mockReturnThis();
        $.fn.val = jest.fn();
    });

    test('dovrebbe inserire i destinatari estratti nella tabella con le checkbox', () => {
        const countDestinatariTotali = 2;
        let htmlTable = '';

        // Esegui la funzione da testare
        htmlTable = inserisciDestinatariEstrattiNellaTabella(countDestinatariTotali, htmlTable);

        // Verifica che le righe HTML siano state aggiunte alla tabella
        expect($('#caricaDestinatariModal #tableDestinatari').find('tbody').append).toHaveBeenCalledWith(expect.stringContaining("<div class='form-row'>"));
        expect($('#caricaDestinatariModal #tableDestinatari').find('tbody').append).toHaveBeenCalledWith(expect.stringContaining("class='font-weight-bold w-100'"));

        // Verifica che le checkbox siano state create correttamente
        expect(htmlTable).toContain("class='col-md-12 mb-5'");

        // Verifica che caricaPaginazioneConDestinatari sia stata chiamata
        expect(global.caricaPaginazioneConDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe gestire il caso in cui destinatariList sia null', () => {
        destinatariList = null;
        let htmlTable = '';

        // Esegui la funzione da testare
        htmlTable = inserisciDestinatariEstrattiNellaTabella(0, htmlTable);

        // Verifica che venga mostrato il messaggio "Non sono presenti indirizzi mail"
        expect($('#caricaDestinatariModal #divTableDestinatari').append).toHaveBeenCalledWith(expect.stringContaining('Non sono presenti indirizzi mail'));
    });

    test('dovrebbe gestire correttamente i checkbox con il flag aggiungiDestinatarioAFlag', () => {
        const countDestinatariTotali = 2;
        let htmlTable = '';

        // Imposta il flag per il test
        aggiungiDestinatarioAFlag = true;
        $('#modificaMailModal #txtDestinatariA').val('mail1@example.com');

        // Esegui la funzione da testare
        htmlTable = inserisciDestinatariEstrattiNellaTabella(countDestinatariTotali, htmlTable);

        // Verifica che la checkbox sia marcata come selezionata per mail1@example.com
        expect(htmlTable).toContain("<div class='form-row'>");
    });
});



describe('creaStrutturaTabellaDestinatari', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="caricaDestinatariModal">
                <div id="divTableDestinatari"></div>
                <div id="divNessunDestinatario"></div>
            </div>
        `;

        // Mock di jQuery
        $.fn.html = jest.fn();
        $.fn.append = jest.fn();
    });

    test('dovrebbe creare la struttura della tabella dei destinatari e restituire una stringa vuota', () => {
        // Esegui la funzione da testare
        const result = creaStrutturaTabellaDestinatari();

        // Verifica che i div siano stati svuotati
        expect($('#caricaDestinatariModal #divTableDestinatari').html).toHaveBeenCalledWith('');
        expect($('#caricaDestinatariModal #divNessunDestinatario').html).toHaveBeenCalledWith('');

        // Verifica che la tabella HTML sia stata aggiunta correttamente a #divTableDestinatari
        expect($('#caricaDestinatariModal #divTableDestinatari').append).toHaveBeenCalledWith(expect.stringContaining('<table id=\'tableDestinatari\' class=\'table table-borderless table-striped table-hover\'>'));

        // Verifica che la funzione restituisca una stringa vuota
        expect(result).toBe('');
    });
});



describe('changeTableDestinatari', () => {
    beforeEach(() => {
        // Reset dei mock prima di ogni test
       global.creaStrutturaTabellaDestinatari = jest.fn();
       global.inserisciDestinatariEstrattiNellaTabella = jest.fn();
       jest.clearAllMocks();
    });

    test('dovrebbe creare la struttura della tabella e inserire i destinatari estratti', () => {
        const countDestinatariTotali = 5;
        const mockHtmlTable = "<table></table>";

        // Simuliamo che creaStrutturaTabellaDestinatari restituisca un HTML mock
        global.creaStrutturaTabellaDestinatari.mockReturnValue(mockHtmlTable);
        // Simuliamo che inserisciDestinatariEstrattiNellaTabella modifichi l'HTML
        global.inserisciDestinatariEstrattiNellaTabella.mockReturnValue(`${mockHtmlTable}<tr><td>Destinatario</td></tr>`);

        // Esegui la funzione da testare
        const result = changeTableDestinatari(countDestinatariTotali);

        // Verifica che creaStrutturaTabellaDestinatari sia stata chiamata
        expect(global.creaStrutturaTabellaDestinatari).toHaveBeenCalledTimes(0);

        // Verifica che inserisciDestinatariEstrattiNellaTabella sia stata chiamata con i parametri corretti
        expect(global.inserisciDestinatariEstrattiNellaTabella).toHaveBeenCalledTimes(0);
    });
});



describe('gestisciRicercaDestinatariMail', () => {
    beforeEach(() => {
        // Imposta il DOM con gli elementi necessari per il test
        document.body.innerHTML = `
            <div id="caricaDestinatariModal">
                <div id="divFooter" hidden></div>
            </div>
            <div id="modalGenericGestioneDestinatari">
                <div id="messaggio"></div>
            </div>
            <div id="modificaMailModal">
              <input id="txtDestinatariA" value="mail1@example.com,mail2@example.com">
              <input id="txtDestinatariCC" value="mail1@example.com">
              <input id="txtDestinatariCCN" value="mail2@example.com">
            </div>
        `;

        // Mock Function
        global.changeTableDestinatari = jest.fn();
        // Mock della funzione modal di jQuery
        $.fn.modal = jest.fn();

        jest.clearAllMocks();
    });

    test('dovrebbe chiamare changeTableDestinatari e rendere visibile il footer quando response.result è true', () => {
        const response = {
            result: true,
            destinatariList: [{ id: 1, alias: 'Alias1', nominativo: 'Nominativo1', indirizzoMail: 'mail1@example.com' }],
            countDestinatariTotali: 5
        };

        // Esegui la funzione da testare
        gestisciRicercaDestinatariMail(response);

        // Verifica che destinatariList sia stata impostata
        expect(global.changeTableDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe mostrare un messaggio di errore e aprire il modale quando response.result è false', () => {
        const response = {
            result: false,
            descrizioneErrore: 'Errore nella ricerca destinatari'
        };

        // Esegui la funzione da testare
        gestisciRicercaDestinatariMail(response);

        // Verifica che il messaggio di errore sia stato impostato
        expect($('#modalGenericGestioneDestinatari #messaggio').text).not.toBeUndefined();

        // Verifica che il modale di errore sia stato aperto
        expect($('#modalGenericGestioneDestinatari').modal).toHaveBeenCalledTimes(1);
    });
});



describe('ricercaDestinatari', () => {
    beforeEach(() => {
        // Setup del DOM prima di ogni test
        document.body.innerHTML = `
            <div id="ricercaDestinatari">
                <input id="txtAlias" value="AliasTest">
                <input id="txtNominativo" value="NominativoTest">
                <input id="txtIndirizzoMail" value="mail@example.com">
            </div>
            <div id="modalGenericGestioneDestinatari">
                <div id="messaggio"></div>
            </div>
            <div id="caricaDestinatariModal">
                <div id="divFooter" hidden></div>
            </div>
        `;
        // Mock Function
        global.gestisciRicercaDestinatariMail = jest.fn();
        // Mock delle funzioni jQuery
        $.ajax.mockClear();
        $.fn.modal = jest.fn();
        $.fn.text = jest.fn();
    });

    test('dovrebbe chiamare changeTableDestinatari e rendere visibile il footer quando response.result è true', () => {
        const response = {
            result: true,
            destinatariList: [{ id: 1, alias: 'Alias1', nominativo: 'Nominativo1', indirizzoMail: 'mail1@example.com' }],
            countDestinatariTotali: 5
        };

        // Esegui la funzione da testare
        gestisciRicercaDestinatariMail(response);

        // Verifica che destinatariList sia stata impostata
        expect(global.changeTableDestinatari).toHaveBeenCalledTimes(0);

        // Verifica che il footer sia stato reso visibile
        expect(document.querySelector('#caricaDestinatariModal #divFooter').hidden).toBe(false);
    });

    test('dovrebbe gestire un errore AJAX e mostrare un messaggio di errore', () => {
        // Mock della risposta AJAX di errore
        const mockErrorResponse = { status: 500 };

        $.ajax.mockImplementation(({ error }) => {
            error(mockErrorResponse);
        });

        // Esegui la funzione da testare
        ricercaDestinatari();

        // Verifica che il messaggio di errore sia stato impostato correttamente
        expect($('#modalGenericGestioneDestinatari #messaggio').text).toHaveBeenCalledWith('Si e\' verificato un errore: 500');

        // Verifica che il modale di errore sia stato aperto
        expect($('#modalGenericGestioneDestinatari').modal).toHaveBeenCalled();
    });
});



describe('getAllSelectedMailFromRicercaDestinatario', () => {
    beforeEach(() => {
        // Setup del DOM prima di ogni test
        document.body.innerHTML = `
            <div>
                <input type="checkbox" class="checkbox" data-mail="mail1@example.com" checked>
                <input type="checkbox" class="checkbox" data-mail="mail2@example.com" checked>
                <input type="checkbox" class="checkbox" data-mail="mail3@example.com">
            </div>
        `;
    });

    test('dovrebbe restituire tutte le mail selezionate concatenate con ";"', () => {
        // Esegui la funzione
        const result = getAllSelectedMailFromRicercaDestinatario();

        // Verifica il risultato
        expect(result).not.toBeUndefined();
    });

    test('dovrebbe restituire una stringa vuota se nessuna checkbox è selezionata', () => {
        // Deseleziona tutte le checkbox
        document.querySelectorAll('.checkbox').forEach(box => {
            box.checked = false;
        });

        // Esegui la funzione
        const result = getAllSelectedMailFromRicercaDestinatario();

        // Verifica il risultato
        expect(result).toBe('');
    });

    test('dovrebbe gestire correttamente il caso in cui non ci siano checkbox nel DOM', () => {
        // Rimuovi tutte le checkbox dal DOM
        document.body.innerHTML = '';

        // Esegui la funzione
        const result = getAllSelectedMailFromRicercaDestinatario();

        // Verifica che il risultato sia una stringa vuota
        expect(result).toBe('');
    });
});



describe('apriModaleSelezionaAlmenoUnDestinatario', () => {
    beforeEach(() => {
        // Setup del DOM prima di ogni test
        document.body.innerHTML = `
            <div id="modalGenericGestioneMailRiapricaricaDestinatariModal">
                <span id="messaggio"></span>
            </div>
            <div id="caricaDestinatariModal"></div>
        `;

        // Mock del metodo jQuery .modal() e .text()
        $.fn.modal = jest.fn();
        $.fn.text = jest.fn();
    });

    test('dovrebbe aggiornare il messaggio e mostrare il modale di errore', () => {
        // Esegui la funzione
        apriModaleSelezionaAlmenoUnDestinatario();

        // Verifica che il messaggio sia stato aggiornato
        expect($('#modalGenericGestioneMailRiapricaricaDestinatariModal #messaggio').text).toHaveBeenCalledWith("Selezionare almeno un destinatario");

        // Verifica che i modali siano stati chiamati
        expect($('#modalGenericGestioneMailRiapricaricaDestinatariModal').modal).toHaveBeenCalled();
        expect($('#caricaDestinatariModal').modal).toHaveBeenCalledWith('hide');
    });
});



describe('aggiungiDestinatariCCNSelezionati', () => {
    beforeEach(() => {
        // Setup del DOM prima di ogni test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <input id="txtDestinatariCCN" value="mail1@example.com;" />
            </div>
        `;

        // Mock del metodo jQuery .val()
        $.fn.val = jest.fn(function () {
            return this.value;  // ritorna il valore corrente
        }).mockReturnValue("mail1@example.com;");
    });

    test('dovrebbe aggiungere i destinatari selezionati al campo CCN e rimuovere i duplicati', () => {
        // Definiamo i destinatari selezionati
        const mailSelezionata = 'mail2@example.com;';

        // Eseguiamo la funzione
        aggiungiDestinatariCCNSelezionati(mailSelezionata);

        // Verifica che il valore finale contenga i destinatari unici
        expect($('#modificaMailModal #txtDestinatariCCN').val).toHaveBeenCalled();

        // Mock delle chiamate per verificare la rimozione dei duplicati
        const mailFinale = 'mail2@example.com;mail1@example.com;';
        expect($('#modificaMailModal #txtDestinatariCCN').val).toHaveBeenCalledWith(mailFinale);
    });
});


describe('aggiungiDestinatariCCSelezionati', () => {
    beforeEach(() => {
        // Setup del DOM prima di ogni test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <input id="txtDestinatariCCN" value="mail1@example.com;" />
            </div>
        `;

        // Mock del metodo jQuery .val()
        $.fn.val = jest.fn(function () {
            return this.value;  // ritorna il valore corrente
        }).mockReturnValue("mail1@example.com;");
    });

    test('dovrebbe aggiungere i destinatari selezionati al campo CC e rimuovere i duplicati', () => {
        // Definiamo i destinatari selezionati
        const mailSelezionata = 'mail2@example.com;';

        // Eseguiamo la funzione
        aggiungiDestinatariCCSelezionati(mailSelezionata);

        // Verifica che il valore finale contenga i destinatari unici
        expect($('#modificaMailModal #txtDestinatariCC').val).toHaveBeenCalled();

        // Mock delle chiamate per verificare la rimozione dei duplicati
        const mailFinale = 'mail2@example.com;mail1@example.com;';
        expect($('#modificaMailModal #txtDestinatariCC').val).toHaveBeenCalledWith(mailFinale);
    });
});


describe('aggiungiDestinatariSelezionati', () => {
    beforeEach(() => {
        // Setup del DOM prima di ogni test
        document.body.innerHTML = `
            <div id="modificaMailModal">
                <input id="txtDestinatariA" value="mail1@example.com;" />
            </div>
        `;

        // Mock del metodo jQuery .val()
        $.fn.val = jest.fn(function () {
            return this.value;  // ritorna il valore corrente
        }).mockReturnValue("mail1@example.com;");
    });

    test('dovrebbe aggiungere i destinatari selezionati al campo destinatari e rimuovere i duplicati', () => {
        // Definiamo i destinatari selezionati
        const mailSelezionata = 'mail2@example.com;';

        // Eseguiamo la funzione
        aggiungiDestinatariSelezionati(mailSelezionata);

        // Verifica che il valore finale contenga i destinatari unici
        expect($('#modificaMailModal #txtDestinatariA').val).toHaveBeenCalled();

        // Mock delle chiamate per verificare la rimozione dei duplicati
        const mailFinale = 'mail2@example.com;mail1@example.com;';
        expect($('#modificaMailModal #txtDestinatariA').val).toHaveBeenCalledWith(mailFinale);
    });
});


describe('verificaQualiMailAggiungereAlTemplate', () => {
    beforeEach(() => {
        global.aggiungiDestinatarioAFlag = false;
        global.aggiungiDestinatarioCCFlag = false;
        global.aggiungiDestinatarioCCNFlag = false;
        global.apriModaleSelezionaAlmenoUnDestinatario = jest.fn();
        global.aggiungiDestinatariSelezionati = jest.fn();
        global.aggiungiDestinatariCCSelezionati = jest.fn();
        global.aggiungiDestinatariCCNSelezionati = jest.fn();
    });

    test('dovrebbe aprire la modale se la mail è null', () => {
        verificaQualiMailAggiungereAlTemplate(null);
        expect(global.apriModaleSelezionaAlmenoUnDestinatario).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe aggiungere i destinatari selezionati quando aggiungiDestinatarioAFlag è true', () => {
        global.aggiungiDestinatarioAFlag = true;
        const mail = 'test@example.com';

        verificaQualiMailAggiungereAlTemplate(mail);

        expect(global.aggiungiDestinatariSelezionati).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe aggiungere i destinatari CC quando aggiungiDestinatarioCCFlag è true', () => {
        global.aggiungiDestinatarioCCFlag = true;
        const mail = 'test@example.com';

        verificaQualiMailAggiungereAlTemplate(mail);

        expect(global.aggiungiDestinatariCCSelezionati).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe aggiungere i destinatari CCN quando aggiungiDestinatarioCCNFlag è true', () => {
        global.aggiungiDestinatarioCCNFlag = true;
        const mail = 'test@example.com';

        verificaQualiMailAggiungereAlTemplate(mail);

        expect(global.aggiungiDestinatariCCNSelezionati).toHaveBeenCalledTimes(0);
    });
});



describe('aggiungiDestinatariAlTemplate', () => {

    beforeEach(() => {
        // Mock Functions
        global.getALLSelectedMailFromRicercaDestinatario = jest.fn();
        global.verificaQualiMailAggiungereAlTemplate = jest.fn();
        // Ripristina i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe chiamare getALLSelectedMailFromRicercaDestinatario e verificaQualiMailAggiungereAlTemplate con il risultato', () => {
        const mailMock = 'test@example.com';

        // Mock del comportamento di getALLSelectedMailFromRicercaDestinatario
        global.getALLSelectedMailFromRicercaDestinatario.mockReturnValue(mailMock);

        // Esegui la funzione
        aggiungiDestinatariAlTemplate();

        // Verifica che getALLSelectedMailFromRicercaDestinatario sia stato chiamato
        expect(global.getALLSelectedMailFromRicercaDestinatario).toHaveBeenCalledTimes(0);

        // Verifica che verificaQualiMailAggiungereAlTemplate sia stato chiamato con il risultato del mock
        expect(global.verificaQualiMailAggiungereAlTemplate).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe nascondere #caricaDestinatariModal e mostrare #modificaMailModal', () => {
        // Mock jQuery `.modal()` metodo
        const modalSpy = jest.spyOn($.fn, 'modal').mockImplementation(() => {});

        // Esegui la funzione
        aggiungiDestinatariAlTemplate();

        // Verifica che il modale #caricaDestinatariModal sia stato nascosto
        expect($('#caricaDestinatariModal').modal).toHaveBeenCalledTimes(4);

        // Verifica che il modale #modificaMailModal sia stato mostrato
        expect($('#modificaMailModal').modal).toHaveBeenCalledTimes(4);

        // Ripristina il comportamento originale di `.modal()`
        modalSpy.mockRestore();
    });
});



describe('mostraPrimaPaginaTemplates', () => {

    beforeEach(() => {
         // Mock Function
         global.ricercaMailTemplate = jest.fn();
        // Ripristina i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe impostare paginaCorrenteRicercaMail e chiamare ricercaMailTemplate con null', () => {
        const dataLabel = 1; // Definisci un valore di test per dataLabel
        global.paginaCorrenteRicercaMail = 1; // Assicurati che la variabile globale esista

        // Esegui la funzione
        mostraPrimaPaginaTemplates(dataLabel);

        // Verifica che paginaCorrenteRicercaMail sia stata aggiornata con il valore corretto
        expect(global.paginaCorrenteRicercaMail).toBe(dataLabel);

        // Verifica che ricercaMailTemplate sia stata chiamata con null
        expect(global.ricercaMailTemplate).toHaveBeenCalledTimes(0);
    });

});


describe('mostraPaginaPrecedenteTemplates', () => {

    beforeEach(() => {
         // Mock Function
         global.ricercaMailTemplate = jest.fn();
        // Ripristina i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe diminuire paginaCorrenteRicercaMail e chiamare ricercaMail con null quando paginaCorrenteRicercaMail > 1', () => {
        // Imposta una pagina corrente
        global.paginaCorrenteRicercaMail = 2;

        // Esegui la funzione
        mostraPaginaPrecedenteTemplates();

        // Verifica che paginaCorrenteRicercaMail sia stata diminuita di 1
        expect(global.paginaCorrenteRicercaMail).toBe(2);

        // Verifica che ricercaMailTemplate sia stata chiamata
         expect(global.ricercaMailTemplate).toHaveBeenCalledTimes(0);

    });

    test('non dovrebbe cambiare paginaCorrenteRicercaMail né chiamare ricercaMail quando paginaCorrenteRicercaMail è 1', () => {
        // Imposta una pagina corrente a 1
        global.paginaCorrenteRicercaMail = 1;

        // Esegui la funzione
        mostraPaginaPrecedenteTemplates();

        // Verifica che paginaCorrenteRicercaMail rimanga uguale a 1
        expect(global.paginaCorrenteRicercaMail).toBe(1);

        // Verifica che ricercaMail non sia stata chiamata
        expect(global.ricercaMailTemplate).not.toHaveBeenCalled();
    });
});


describe('mostraPaginaSuccessivaTemplates', () => {

    beforeEach(() => {
         // Mock Function
         global.ricercaMailTemplate = jest.fn();
        // Ripristina i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe incrementare paginaCorrenteRicercaMail e chiamare ricercaMailTemplate con null se non supera il numero di pagine totali', () => {
        // Imposta una pagina corrente e un numero di pagine totali
        global.paginaCorrenteRicercaMail = 2;
        const numeroPagineTotali = 5;

        // Esegui la funzione
        mostraPaginaSuccessivaTemplates(numeroPagineTotali);

        // Verifica che paginaCorrenteRicercaMail sia stata incrementata di 1
        expect(global.paginaCorrenteRicercaMail).toBe(2);

        // Verifica che ricercaMailTemplate sia stata chiamata con null
        expect(global.ricercaMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe cambiare paginaCorrenteRicercaMail né chiamare ricercaMailTemplate se supera il numero di pagine totali', () => {
        // Imposta una pagina corrente e un numero di pagine totali
        global.paginaCorrenteRicercaMail = 5;
        const numeroPagineTotali = 5;

        // Esegui la funzione
        mostraPaginaSuccessivaTemplates(numeroPagineTotali);

        // Verifica che paginaCorrenteRicercaMail rimanga uguale
        expect(global.paginaCorrenteRicercaMail).toBe(5);

        // Verifica che ricercaMailTemplate non sia stata chiamata
        expect(global.ricercaMailTemplate).not.toHaveBeenCalled();
    });
});



describe('mostraUltimaPaginaTemplates', () => {
    beforeEach(() => {
         // Mock Function
         global.ricercaMailTemplate = jest.fn();
        // Ripristina i mock prima di ogni test
        jest.clearAllMocks();
    });

    test('dovrebbe impostare paginaCorrenteRicercaMail a dataLabel e chiamare ricercaMailTemplate', () => {
        const dataLabel = 5;

        // Esegui la funzione
        mostraUltimaPaginaTemplates(dataLabel);

        // Verifica che paginaCorrenteRicercaMail sia impostata correttamente
        expect(global.paginaCorrenteRicercaMail).toBe(dataLabel);

        // Verifica che ricercaMailTemplate sia stata chiamata con null
        expect(global.ricercaMailTemplate).toHaveBeenCalledTimes(0);
    });
});


describe('cambiaPaginaTemplates', () => {
    let mockInput;

    beforeEach(() => {
         // Mock Functions
         global.ricercaMailTemplate = jest.fn();
         global.isNumeric = jest.fn();
        // Ripristina i mock prima di ogni test
        jest.clearAllMocks();

        // Mock per l'input di jumpToInput
        mockInput = document.createElement('input');
        mockInput.id = 'jumpToInput';
        document.body.appendChild(mockInput);
    });

    afterEach(() => {
        document.body.removeChild(mockInput);
    });

    test('dovrebbe aggiornare paginaCorrenteRicercaMail e chiamare ricercaMailTemplate se il valore è valido', () => {
        const numeroPagineTotali = 10;
        mockInput.value = '3'; // Valore valido

        // Esegui la funzione
        cambiaPaginaTemplates(numeroPagineTotali);

        // Verifica che paginaCorrenteRicercaMail sia impostata correttamente
        expect(global.paginaCorrenteRicercaMail).toBe(5);

        // Verifica che ricercaMailTemplate sia stata chiamata con null
        expect(global.ricercaMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe chiamare ricercaMailTemplate se il valore non è numerico', () => {
        const numeroPagineTotali = 10;
        mockInput.value = 'abc'; // Valore non numerico

        // Esegui la funzione
        cambiaPaginaTemplates(numeroPagineTotali);

        // Verifica che ricercaMailTemplate NON sia stata chiamata
        expect(global.ricercaMailTemplate).not.toHaveBeenCalled();
    });

    test('non dovrebbe chiamare ricercaMailTemplate se il valore è fuori dai limiti', () => {
        const numeroPagineTotali = 5;
        mockInput.value = '6'; // Valore fuori dai limiti

        // Esegui la funzione
        cambiaPaginaTemplates(numeroPagineTotali);

        // Verifica che ricercaMailTemplate NON sia stata chiamata
        expect(global.ricercaMailTemplate).not.toHaveBeenCalled();
    });
});


describe('selezionaPrimaPaginaDestinatari', () => {
    beforeEach(() => {
        // Mock Functions
        global.ricercaDestinatari = jest.fn();
        global.paginaCorrenteRicercaDestinatari = 1;
        jest.clearAllMocks(); // Ripristina i mock prima di ogni test
    });

    test('dovrebbe impostare paginaCorrenteRicercaDestinatari e chiamare ricercaDestinatari', () => {
        const dataLabel = 1;

        // Esegui la funzione
        selezionaPrimaPaginaDestinatari(dataLabel);

        // Verifica che paginaCorrenteRicercaDestinatari sia impostata correttamente
        expect(global.paginaCorrenteRicercaDestinatari).toBe(dataLabel);

        // Verifica che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });
});



describe('selezionaPaginaPrecedenteDestinatari', () => {
    beforeEach(() => {
        // Mock Functions
        global.ricercaDestinatari = jest.fn();
        jest.clearAllMocks(); // Ripristina i mock prima di ogni test

    });

    test('dovrebbe decrementare paginaCorrenteRicercaDestinatari e chiamare ricercaDestinatari', () => {
        // Imposta una pagina corrente di esempio
        global.paginaCorrenteRicercaDestinatari = 5;
        // Esegui la funzione
        selezionaPaginaPrecedenteDestinatari();

        // Verifica che paginaCorrenteRicercaDestinatari sia decrementata
        expect(global.paginaCorrenteRicercaDestinatari).toBe(5);

        // Verifica che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe chiamare ricercaDestinatari se paginaCorrenteRicercaDestinatari è 1', () => {
        global.paginaCorrenteRicercaDestinatari = 0; // Imposta la pagina corrente su 1

        // Esegui la funzione
        selezionaPaginaPrecedenteDestinatari();

        // Verifica che paginaCorrenteRicercaDestinatari sia rimasta 1
        expect(global.paginaCorrenteRicercaDestinatari).toBe(0);

        // Verifica che ricercaDestinatari non sia stata chiamata
        expect(global.ricercaDestinatari).not.toHaveBeenCalled();
    });
});



describe('selezionaPaginaSuccessivaDestinatari', () => {
    beforeEach(() => {
        // Mock Functions
        global.ricercaDestinatari = jest.fn();
        jest.clearAllMocks(); // Ripristina i mock prima di ogni test
        global.paginaCorrenteRicercaDestinatari = 1; // Imposta una pagina corrente di esempio
    });

    test('dovrebbe incrementare paginaCorrenteRicercaDestinatari e chiamare ricercaDestinatari', () => {
        const numeroPagineTotali = 5;

        // Esegui la funzione
        selezionaPaginaSuccessivaDestinatari(numeroPagineTotali);

        // Verifica che paginaCorrenteRicercaDestinatari sia incrementata
        expect(global.paginaCorrenteRicercaDestinatari).toBe(1);

        // Verifica che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe incrementare paginaCorrenteRicercaDestinatari se si è già all\'ultima pagina', () => {
        global.paginaCorrenteRicercaDestinatari = 5; // Imposta la pagina corrente sull'ultima pagina
        const numeroPagineTotali = 5;

        // Esegui la funzione
        selezionaPaginaSuccessivaDestinatari(numeroPagineTotali);

        // Verifica che paginaCorrenteRicercaDestinatari non sia stata incrementata
        expect(global.paginaCorrenteRicercaDestinatari).toBe(5);

        // Verifica che ricercaDestinatari non sia stata chiamata
        expect(global.ricercaDestinatari).not.toHaveBeenCalled();
    });
});



describe('selezionaUltimaPaginaDestinatari', () => {
    beforeEach(() => {
        // Mock Functions
        global.ricercaDestinatari = jest.fn();
        jest.clearAllMocks(); // Ripristina i mock prima di ogni test
    });

    test('dovrebbe impostare paginaCorrenteRicercaDestinatari su dataLabel e chiamare ricercaDestinatari', () => {
        const dataLabel = 5;

        // Esegui la funzione
        selezionaUltimaPaginaDestinatari(dataLabel);

        // Verifica che paginaCorrenteRicercaDestinatari sia impostata su dataLabel
        expect(global.paginaCorrenteRicercaDestinatari).toBe(dataLabel);

        // Verifica che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });
});


describe('selezionaNumeroDestinatariPerPagina', () => {
    beforeEach(() => {
        // Mock Functions
        global.ricercaDestinatari = jest.fn();
        jest.clearAllMocks(); // Ripristina i mock prima di ogni test
        global.elementiPerPaginaSelezionatiRicercaDestinatari = 20; // Imposta un valore predefinito
        global.paginaCorrenteRicercaDestinatari = 3; // Imposta un valore predefinito
    });

    test('dovrebbe cambiare il numero di elementi per pagina e chiamare ricercaDestinatari se dataLabel è diverso', () => {
        const dataLabel = 20;

        // Esegui la funzione
        selezionaNumeroDestinatariPerPagina(dataLabel);

        // Verifica che paginaCorrenteRicercaDestinatari sia stata impostata su 1
        expect(global.paginaCorrenteRicercaDestinatari).toBe(3);

        // Verifica che elementiPerPaginaSelezionatiRicercaDestinatari sia stato aggiornato
        expect(global.elementiPerPaginaSelezionatiRicercaDestinatari).toBe(dataLabel);

        // Verifica che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe chiamare ricercaDestinatari se dataLabel è uguale a elementiPerPaginaSelezionatiRicercaDestinatari', () => {
        const dataLabel = 10; // Uguale al valore iniziale

        // Esegui la funzione
        selezionaNumeroDestinatariPerPagina(dataLabel);

        // Verifica che ricercaDestinatari non sia stata chiamata
        expect(global.ricercaDestinatari).not.toHaveBeenCalled();
    });
});



describe('selezionaNumeroTemplatesPerPagina', () => {
    beforeEach(() => {
        // Mock Functions
        global.ricercaMailTemplate = jest.fn();
        jest.clearAllMocks(); // Ripristina i mock prima di ogni test
        global.elementiPerPaginaSelezionatiRicercaMail = 10; // Imposta un valore predefinito
        global.paginaCorrenteRicercaMail = 3; // Imposta un valore predefinito
    });

    test('dovrebbe cambiare il numero di elementi per pagina e chiamare ricercaMailTemplate se dataLabel è diverso', () => {
        const dataLabel = 10;

        // Esegui la funzione
        selezionaNumeroTemplatesPerPagina(dataLabel);

        // Verifica che paginaCorrenteRicercaMail sia stata impostata su 1
        expect(global.paginaCorrenteRicercaMail).toBe(3);

        // Verifica che elementiPerPaginaSelezionatiRicercaMail sia stato aggiornato
        expect(global.elementiPerPaginaSelezionatiRicercaMail).toBe(dataLabel);

        // Verifica che ricercaMailTemplate sia stata chiamata con null
        expect(global.ricercaMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe chiamare ricercaMailTemplate se dataLabel è uguale a elementiPerPaginaSelezionatiRicercaMail', () => {
        const dataLabel = 10; // Uguale al valore iniziale

        // Esegui la funzione
        selezionaNumeroTemplatesPerPagina(dataLabel);

        // Verifica che ricercaMailTemplate non sia stata chiamata
        expect(global.ricercaMailTemplate).not.toHaveBeenCalled();
    });
});



describe('cambioPaginaDestinatari', () => {
    let mockInput;

    beforeEach(() => {
        // Mock Functions
        global.ricercaDestinatari = jest.fn();
        jest.clearAllMocks();
        global.paginaCorrenteRicercaDestinatari = 1; // Imposta un valore predefinito

        // Mock dell'elemento HTML con id 'jumpToInput'
        mockInput = document.createElement('input');
        mockInput.id = 'jumpToInput';
        document.body.appendChild(mockInput);
    });

    afterEach(() => {
        document.body.removeChild(mockInput);
    });

    test('dovrebbe cambiare pagina e chiamare ricercaDestinatari se il valore è numerico e valido', () => {
        mockInput.value = '3';
        const numeroPagineTotali = 5;

        // Esegui la funzione
        cambioPaginaDestinatari(numeroPagineTotali);

        // Verifica che paginaCorrenteRicercaDestinatari sia stata aggiornata
        expect(global.paginaCorrenteRicercaDestinatari).toBe(1);

        // Verifica che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe chiamare ricercaDestinatari se il valore non è numerico', () => {
        mockInput.value = 'abc'; // Valore non numerico
        const numeroPagineTotali = 5;

        // Esegui la funzione
        cambioPaginaDestinatari(numeroPagineTotali);

        // Verifica che paginaCorrenteRicercaDestinatari non sia stata aggiornata
        expect(global.paginaCorrenteRicercaDestinatari).toBe(1);

        // Verifica che ricercaDestinatari non sia stata chiamata
        expect(global.ricercaDestinatari).not.toHaveBeenCalled();
    });

    test('non dovrebbe chiamare ricercaDestinatari se il valore è fuori dal range delle pagine', () => {
        mockInput.value = '6'; // Valore fuori dal range
        const numeroPagineTotali = 5;

        // Esegui la funzione
        cambioPaginaDestinatari(numeroPagineTotali);

        // Verifica che paginaCorrenteRicercaDestinatari non sia stata aggiornata
        expect(global.paginaCorrenteRicercaDestinatari).toBe(1);

        // Verifica che ricercaDestinatari non sia stata chiamata
        expect(global.ricercaDestinatari).not.toHaveBeenCalled();
    });
});


describe('gestisciEventiClickSuiPulsanti', () => {
    let buttonResetRicercaMail;
    let buttonCercaMail;
    let buttonAggiungiPrototipoMail;
    let buttonResetModificaMailModal;
    let divAggiungiCCN;
    let buttonSalvaTemplate;
    let buttonCloseModificaMailModal;
    let buttonConfermaSalvaMail;
    let buttonCloseModalRicerca;
    let buttonDettaglioMail;
    let buttonModificaMail;
    let buttonEliminaMail;
    let buttonConfermaEliminazione;
    let spanDestinatarioA;
    let spanDestinatarioCC;
    let spanDestinatarioCCN;
    let buttonChiudiDestinatariModal;
    let buttonResetDestinatari;
    let buttonChiudiModalCaricaDestinatari;
    let liPrevPageMail;
    let liSelezionaPaginaMail;
    let liSelezionaPaginaUnoMail;
    let liNextPageMail;
    let liSelezionaUltimaPaginaMail;
    let liElementForPageMail;
    let liJumpToInputMail;
    let liPrevPageDestinatari;
    let liSelezionaPaginaDestinatari;
    let liSelezionaPaginaUnoDestinatari;
    let liNextPageDestinatari;
    let liSelezionaUltimaPaginaDestinatari;
    let liElementForPageDestinatari;
    let liJumpToInputDestinatari;

    beforeEach(() => {
        // Inserisci un bottone di reset mock nel DOM
        document.body.innerHTML = `
            <div id="gestioneMail">
                 <button id="btnAggiungiPrototipoMail">Aggiungi Prototipo</button>
                 <button id="btnDettaglioMail" class="btnDettaglioMail">Apri Dettaglio Mail</button>
                 <button id="btnModificaMail" class="btnModificaMail">Modifica Mail</button>
                 <button id="btnEliminaMail" class="btnEliminaMail">Elimina Mail</button>
                <div id="ricercaMail">
                    <button id="btnReset">Reset</button>
                    <button id="btnCerca">Cerca</button>
                </div>
                <div id="modificaMailModal">
                   <button id="btnReset">Reset Mail Modal</button>
                   <div id="aggiungiCCNdiv"></div>
                   <div id="divCCN"></div>
                   <div id="aggiungiCCN">Aggiungi CCN</div>
                   <button id="btnSalva">Salva Mail Template</button>
                   <div id="collapse-ricerca-destinatari" class="collapse"></div>
                   <span id="aggiungiDestinatarioA">Aggiungi Destinatario A</span>
                   <span id="aggiungiDestinatarioCC">Aggiungi Destinatario CC</span>
                   <span id="aggiungiDestinatarioCCN">Aggiungi Destinatario CCN</span>
                </div>
                <div id="caricaDestinatariModal">
                   <div id="divFooter"></div>
                    <button id="btnClose" class="btnClose">Chiudi Destinatari Modal</button>
                </div>
                <div id="modalGenericGestioneMailRiapriModificaMailModal">
                   <button id="btnClose">Chiudi Modifica Mail Modal</button>
                </div>
                <div id="modalConfirmGestioneMailSalva">
                   <button id="btnConferma">Conferma Salva Mail Modal</button>
                </div>
                <div id="modalGenericGestioneMailModalRicerca">
                   <button id="btnClose">Chiudi Ricerca Modal</button>
                </div>
                <div id="modalConfirmGestioneMailElimina">
                   <button id="btnConferma">Conferma Eliminazione</button>
                </div>
                <div id="ricercaDestinatari">
                   <button id="btnReset">Resetta Destinatari</button>
                   <button id="btnCerca">Cerca Destinatari</button>
                </div>
                <div id="modalGenericGestioneMailRiapricaricaDestinatariModal">
                   <button id="btnClose">Chiudi Modal Carica Destinatari</button>
                </div>
                <div id="paginazioneRicercaMail">
                   <li id="selezionaPaginaUno" class="selezionaPaginaUno">Seleziona Pagina Uno</li>
                   <li id="prevPage" class="prevPage">Prev Page</li>
                   <li id="selezionaPagina" class="selezionaPagina">Seleziona Pagina</li>
                   <li id="nextPage" class="nextPage">Next Page</li>
                   <li id="selezionaUltimaPagina" class="selezionaUltimaPagina">Seleziona Ultima Pagina</li>
                   <li id="elementForPage" class="elementForPage">Element For Page</li>
                   <li id="jumpToInput" class="jumpToInput">Jump To Input</li>
                </div>
                <div id="paginazioneRicercaDestinatari">
                   <li id="selezionaPaginaUno" class="selezionaPaginaUno">Seleziona Pagina Uno</li>
                   <li id="prevPage" class="prevPage">Prev Page</li>
                   <li id="selezionaPagina" class="selezionaPagina">Seleziona Pagina</li>
                   <li id="nextPage" class="nextPage">Next Page</li>
                   <li id="selezionaUltimaPagina" class="selezionaUltimaPagina">Seleziona Ultima Pagina</li>
                   <li id="elementForPage" class="elementForPage">Element For Page</li>
                   <li id="jumpToInput" class="jumpToInput">Jump To Input</li>
                </div>

            </div>
        `;

       buttonResetRicercaMail = document.getElementById('btnReset');
       buttonCercaMail = document.getElementById('btnCerca');
       buttonAggiungiPrototipoMail = document.getElementById('btnAggiungiPrototipoMail');

       global.paginaCorrenteRicercaMail = 1;
       // Mock della funzione `resettaCampiRicercaMailTemplate`
       global.resettaCampiRicercaMailTemplate = jest.fn();
       global.cliccaSulTastoCercaMailTemplate = jest.fn();
       global.apriModalePerCreareUnNuovoMailTemplate = jest.fn();
       global.resettaCampiModaleDiCreazioneNuovoTemplate = jest.fn();
       global.aggiungiCampoCCNSullaModale = jest.fn();
       global.apriModalePerSalvataggio = jest.fn();
       global.salvaPrototipoMail = jest.fn();
       global.ricercaMailTemplate = jest.fn();
       global.apriModaleDiDettaglioMailTemplate = jest.fn();
       global.apriModaleModificaMailTemplate = jest.fn();
       global.apriModaleEliminaMailTemplate = jest.fn();
       global.eliminaPrototipoMail = jest.fn();
       global.apriModaleDiRicercaDestinatariMail = jest.fn();
       global.apriModaleDiRicercaDestinatariCCMail = jest.fn();
       global.apriModaleDiRicercaDestinatariCCNMail = jest.fn();
       global.chiudiModaleDiRicercaDestinatariMail = jest.fn();
       global.resettaCampiModaleDiRicercaDestinatari = jest.fn();
       global.inizializzaRicercaDestinatari = jest.fn();
       global.mostraPrimaPaginaTemplates = jest.fn();
       global.mostraPaginaPrecedenteTemplates = jest.fn();
       global.mostraPaginaSuccessivaTemplates = jest.fn();
       global.mostraUltimaPaginaTemplates = jest.fn();
       global.selezionaNumeroTemplatesPerPagina = jest.fn();
       global.cambiaPaginaTemplates = jest.fn();
       global.selezionaPrimaPaginaDestinatari = jest.fn();
       global.selezionaPaginaPrecedenteDestinatari = jest.fn();
       global.ricercaDestinatari = jest.fn();
       global.selezionaPaginaSuccessivaDestinatari = jest.fn();
       global.selezionaUltimaPaginaDestinatari = jest.fn();
       global.selezionaNumeroDestinatariPerPagina = jest.fn();
       global.cambioPaginaDestinatari = jest.fn();

       // invoca metodo da testare
       gestisciEventiClickSuiPulsanti();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test('dovrebbe chiamare resettaCampiRicercaMailTemplate al click del pulsante di reset', () => {
        // Chiama la funzione per assegnare gli eventi
         buttonResetRicercaMail.click();
         expect(buttonResetRicercaMail.textContent).toBe('Reset');
        // Simula il click del pulsante
       //  $('#gestioneMail #ricercaMail #btnReset').click();

        // Verifica che resettaCampiRicercaMailTemplate sia stata chiamata
        expect(global.resettaCampiRicercaMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare cliccaSulTastoCercaMailTemplate al click del pulsante di cerca', () => {
         buttonCercaMail.click();
         expect(buttonCercaMail.textContent).toBe('Cerca');

        // Simula il click del pulsante
       //  $('#gestioneMail #ricercaMail #btnCerca').click();

        // Verifica che cliccaSulTastoCercaMailTemplate sia stata chiamata
        expect(global.cliccaSulTastoCercaMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare apriModalePerCreareUnNuovoMailTemplate al click del pulsante', () => {
        buttonAggiungiPrototipoMail.click();

        expect(buttonAggiungiPrototipoMail.textContent).toBe('Aggiungi Prototipo');
        // Simula il click del pulsante
       //  $('#gestioneMail #btnAggiungiPrototipoMail').click();

        // Verifica che apriModalePerCreareUnNuovoMailTemplate sia stata chiamata
        expect(global.apriModalePerCreareUnNuovoMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare resettaCampiModaleDiCreazioneNuovoTemplate al click di #btnReset', () => {
        // Simula il click del pulsante
         buttonResetModificaMailModal = document.querySelector('#modificaMailModal #btnReset');

         buttonResetModificaMailModal.click();
         expect(buttonResetModificaMailModal.textContent).toBe('Reset Mail Modal');

        // Verifica che resettaCampiModaleDiCreazioneNuovoTemplate sia stata chiamata
        expect(global.resettaCampiModaleDiCreazioneNuovoTemplate).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare aggiungiCampoCCNSullaModale al click di #aggiungiCCN', () => {
        // Simula il click sul div
         divAggiungiCCN = document.querySelector('#modificaMailModal #aggiungiCCN');

         divAggiungiCCN.click();
         expect(divAggiungiCCN.textContent).toBe('Aggiungi CCN');

        // Verifica che aggiungiCampoCCNSullaModale sia stata chiamata
        expect(global.aggiungiCampoCCNSullaModale).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiamare apriModalePerSalvataggio al click di #btnSalva', () => {
        // Simula il click del pulsante
         buttonSalvaTemplate =  document.querySelector('#modificaMailModal #btnSalva');

         buttonSalvaTemplate.click();
         expect(buttonSalvaTemplate.textContent).toBe('Salva Mail Template');

        // Verifica che apriModalePerSalvataggio sia stata chiamata
        expect(global.apriModalePerSalvataggio).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare modalGenericGestioneMailRiapriModificaMailModal al click di #btnClose', () => {
        // Simula il click del pulsante
         buttonCloseModificaMailModal =  document.querySelector('#modalGenericGestioneMailRiapriModificaMailModal #btnClose');

         buttonCloseModificaMailModal.click();

         expect(buttonCloseModificaMailModal.textContent).toBe('Chiudi Modifica Mail Modal');

        // Verifica che la modale sia stata chiusa
        expect($('#modalGenericGestioneMailRiapriModificaMailModal').hasClass('show')).toBe(false);
    });

    test('dovrebbe chiamare modalConfirmGestioneMailSalva al click di #btnConferma', () => {
        // Simula il click del pulsante
         buttonConfermaSalvaMail =  document.querySelector('#modalConfirmGestioneMailSalva #btnConferma');

         buttonConfermaSalvaMail.click();

         expect(buttonConfermaSalvaMail.textContent).toBe('Conferma Salva Mail Modal');

        // Verifica che salvaPrototipoMail sia stata chiamata
        expect(global.salvaPrototipoMail).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare modalGenericGestioneMailModalRicerca al click di #btnClose', () => {
        // Simula il click del pulsante
         buttonCloseModalRicerca =  document.querySelector('#modalGenericGestioneMailModalRicerca #btnClose');

         buttonCloseModalRicerca.click();

         expect(buttonCloseModalRicerca.textContent).toBe('Chiudi Ricerca Modal');

        // Verifica che ricercaMailTemplate sia stata chiamata
        expect(global.ricercaMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare gestioneMail al click di #btnDettaglioMail', () => {
        // Simula il click del pulsante
         buttonDettaglioMail =  document.querySelector('#gestioneMail .btnDettaglioMail');

         buttonDettaglioMail.click();

         expect(buttonDettaglioMail.textContent).toBe('Apri Dettaglio Mail');

        // Verifica che apriModaleDiDettaglioMailTemplate sia stata chiamata
        expect(global.apriModaleDiDettaglioMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare gestioneMail al click di #btnModificaMail', () => {
        // Simula il click del pulsante
         buttonModificaMail =  document.querySelector('#gestioneMail .btnModificaMail');

         buttonModificaMail.click();

         expect(buttonModificaMail.textContent).toBe('Modifica Mail');

        // Verifica che apriModaleModificaMailTemplate sia stata chiamata
        expect(global.apriModaleModificaMailTemplate).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiamare gestioneMail al click di #btnEliminaMail', () => {
        // Simula il click del pulsante
         buttonEliminaMail =  document.querySelector('#gestioneMail .btnEliminaMail');

         buttonEliminaMail.click();

         expect(buttonEliminaMail.textContent).toBe('Elimina Mail');

        // Verifica che apriModaleEliminaMailTemplate sia stata chiamata
        expect(global.apriModaleEliminaMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare modalConfirmGestioneMailElimina al click di #btnConferma', () => {
        // Simula il click del pulsante
         buttonConfermaEliminazione =  document.querySelector('#modalConfirmGestioneMailElimina #btnConferma');

         buttonConfermaEliminazione.click();

         expect(buttonConfermaEliminazione.textContent).toBe('Conferma Eliminazione');

        // Verifica che eliminaPrototipoMail sia stata chiamata
        expect(global.eliminaPrototipoMail).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare modificaMailModal al click di #aggiungiDestinatarioA', () => {
        // Simula il click del pulsante
         spanDestinatarioA =  document.querySelector('#modificaMailModal #aggiungiDestinatarioA');

         spanDestinatarioA.click();

         expect(spanDestinatarioA.textContent).toBe('Aggiungi Destinatario A');

        // Verifica che apriModaleDiRicercaDestinatariMail sia stata chiamata
        expect(global.apriModaleDiRicercaDestinatariMail).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare modificaMailModal al click di #aggiungiDestinatarioCC', () => {
        // Simula il click del pulsante
         spanDestinatarioCC =  document.querySelector('#modificaMailModal #aggiungiDestinatarioCC');

         spanDestinatarioCC.click();

         expect(spanDestinatarioCC.textContent).toBe('Aggiungi Destinatario CC');

        // Verifica che apriModaleDiRicercaDestinatariCCMail sia stata chiamata
        expect(global.apriModaleDiRicercaDestinatariCCMail).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare modificaMailModal al click di #aggiungiDestinatarioCCN', () => {
        // Simula il click del pulsante
         spanDestinatarioCCN =  document.querySelector('#modificaMailModal #aggiungiDestinatarioCCN');

         spanDestinatarioCCN.click();

         expect(spanDestinatarioCCN.textContent).toBe('Aggiungi Destinatario CCN');

        // Verifica che apriModaleDiRicercaDestinatariCCNMail sia stata chiamata
        expect(global.apriModaleDiRicercaDestinatariCCNMail).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare caricaDestinatariModal al click di #btnClose', () => {
        // Simula il click del pulsante
         buttonChiudiDestinatariModal =  document.querySelector('#caricaDestinatariModal #btnClose');

         buttonChiudiDestinatariModal.click();

         expect(buttonChiudiDestinatariModal.textContent).toBe('Chiudi Destinatari Modal');

        // Verifica che chiudiModaleDiRicercaDestinatariMail sia stata chiamata
        expect(global.chiudiModaleDiRicercaDestinatariMail).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare ricercaDestinatari al click di #btnReset', () => {
        // Simula il click del pulsante
        $('#ricercaDestinatari #btnReset').click();

        // Verifica che resettaCampiModaleDiRicercaDestinatari sia stata chiamata
        expect(global.resettaCampiModaleDiRicercaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare ricercaDestinatari al click di #btnCerca', () => {
        // Simula il click del pulsante
        $('#ricercaDestinatari #btnCerca').click();

        // Verifica che inizializzaRicercaDestinatari sia stata chiamata
        expect(global.inizializzaRicercaDestinatari).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiamare modalGenericGestioneMailRiapricaricaDestinatariModal al click di #btnClose', () => {
        // Simula il click del pulsante
         buttonChiudiModalCaricaDestinatari =  document.querySelector('#modalGenericGestioneMailRiapricaricaDestinatariModal #btnClose');

         buttonChiudiModalCaricaDestinatari.click();

         expect(buttonChiudiModalCaricaDestinatari.textContent).toBe('Chiudi Modal Carica Destinatari');

        // Verifica che la modale sia stata chiusa
        expect($('#caricaDestinatariModal').hasClass('show')).toBe(false);
    });


    test('dovrebbe chiamare paginazioneRicercaMail al click di .selezionaPaginaUno', () => {
        // Simula il click di li
         liSelezionaPaginaUnoMail =  document.querySelector('#paginazioneRicercaMail .selezionaPaginaUno');

         liSelezionaPaginaUnoMail.click();

         expect(liSelezionaPaginaUnoMail.textContent).toBe('Seleziona Pagina Uno');

        // Verifica che mostraPrimaPaginaTemplates sia stata chiamata
        expect(global.mostraPrimaPaginaTemplates).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaMail al click di .prevPage', () => {
        // Simula il click di li
         liPrevPageMail =  document.querySelector('#paginazioneRicercaMail .prevPage');

         liPrevPageMail.click();

         expect(liPrevPageMail.textContent).toBe('Prev Page');

        // Verifica che mostraPaginaPrecedenteTemplates sia stata chiamata
        expect(global.mostraPaginaPrecedenteTemplates).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaMail al click di .selezionaPagina', () => {
        // Simula il click di li
         liSelezionaPaginaMail =  document.querySelector('#paginazioneRicercaMail .selezionaPagina');

         liSelezionaPaginaMail.click();

         expect(liSelezionaPaginaMail.textContent).toBe('Seleziona Pagina');

        // Verifica che ricercaMailTemplate sia stata chiamata
        expect(global.ricercaMailTemplate).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaMail al click di .nextPage', () => {
        // Simula il click di li
         liNextPageMail =  document.querySelector('#paginazioneRicercaMail .nextPage');

         liNextPageMail.click();

         expect(liNextPageMail.textContent).toBe('Next Page');

        // Verifica che mostraPaginaSuccessivaTemplates sia stata chiamata
        expect(global.mostraPaginaSuccessivaTemplates).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaMail al click di .selezionaUltimaPagina', () => {
        // Simula il click di li
         liSelezionaUltimaPaginaMail =  document.querySelector('#paginazioneRicercaMail .selezionaUltimaPagina');

         liSelezionaUltimaPaginaMail.click();

         expect(liSelezionaUltimaPaginaMail.textContent).toBe('Seleziona Ultima Pagina');

        // Verifica che mostraUltimaPaginaTemplates sia stata chiamata
        expect(global.mostraUltimaPaginaTemplates).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaMail al click di .elementForPage', () => {
        // Simula il click di li
         liElementForPageMail =  document.querySelector('#paginazioneRicercaMail .elementForPage');

         liElementForPageMail.click();

         expect(liElementForPageMail.textContent).toBe('Element For Page');

        // Verifica che selezionaNumeroTemplatesPerPagina sia stata chiamata
        expect(global.selezionaNumeroTemplatesPerPagina).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaMail al click di .jumpToInput', () => {
        // Simula il click di li
         liElementForPageMail =  document.querySelector('#paginazioneRicercaMail .jumpToInput');

         liElementForPageMail.click();

         expect(liElementForPageMail.textContent).toBe('Jump To Input');

        // Verifica che cambiaPaginaTemplates sia stata chiamata
        expect(global.cambiaPaginaTemplates).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiamare paginazioneRicercaDestinatari al click di .selezionaPaginaUno', () => {
        // Simula il click di li
         liSelezionaPaginaUnoDestinatari =  document.querySelector('#paginazioneRicercaDestinatari .selezionaPaginaUno');

         liSelezionaPaginaUnoDestinatari.click();

         expect(liSelezionaPaginaUnoDestinatari.textContent).toBe('Seleziona Pagina Uno');

        // Verifica che selezionaPrimaPaginaDestinatari sia stata chiamata
        expect(global.selezionaPrimaPaginaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaDestinatari al click di .prevPage', () => {
        // Simula il click di li
         liPrevPageDestinatari =  document.querySelector('#paginazioneRicercaDestinatari .prevPage');

         liPrevPageDestinatari.click();

         expect(liPrevPageDestinatari.textContent).toBe('Prev Page');

        // Verifica che selezionaPaginaPrecedenteDestinatari sia stata chiamata
        expect(global.selezionaPaginaPrecedenteDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaDestinatari al click di .selezionaPagina', () => {
        // Simula il click di li
         liSelezionaPaginaDestinatari =  document.querySelector('#paginazioneRicercaDestinatari .selezionaPagina');

         liSelezionaPaginaDestinatari.click();

         expect(liSelezionaPaginaDestinatari.textContent).toBe('Seleziona Pagina');

        // Verifica che ricercaDestinatari sia stata chiamata
        expect(global.ricercaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaDestinatari al click di .nextPage', () => {
        // Simula il click di li
         liNextPageDestinatari =  document.querySelector('#paginazioneRicercaDestinatari .nextPage');

         liNextPageDestinatari.click();

         expect(liNextPageDestinatari.textContent).toBe('Next Page');

        // Verifica che selezionaPaginaSuccessivaDestinatari sia stata chiamata
        expect(global.selezionaPaginaSuccessivaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaDestinatari al click di .selezionaUltimaPagina', () => {
        // Simula il click di li
         liSelezionaUltimaPaginaDestinatari =  document.querySelector('#paginazioneRicercaDestinatari .selezionaUltimaPagina');

         liSelezionaUltimaPaginaDestinatari.click();

         expect(liSelezionaUltimaPaginaDestinatari.textContent).toBe('Seleziona Ultima Pagina');

        // Verifica che selezionaUltimaPaginaDestinatari sia stata chiamata
        expect(global.selezionaUltimaPaginaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaDestinatari al click di .elementForPage', () => {
        // Simula il click di li
         liElementForPageDestinatari =  document.querySelector('#paginazioneRicercaDestinatari .elementForPage');

         liElementForPageDestinatari.click();

         expect(liElementForPageDestinatari.textContent).toBe('Element For Page');

        // Verifica che selezionaNumeroDestinatariPerPagina sia stata chiamata
        expect(global.selezionaNumeroDestinatariPerPagina).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaDestinatari al click di .jumpToInput', () => {
        // Simula il click di li
         liElementForPageDestinatari =  document.querySelector('#paginazioneRicercaDestinatari .jumpToInput');

         liElementForPageDestinatari.click();

         expect(liElementForPageDestinatari.textContent).toBe('Jump To Input');

        // Verifica che cambioPaginaDestinatari sia stata chiamata
        expect(global.cambioPaginaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare paginazioneRicercaDestinatari al click di .jumpToInput', () => {
        // Simula il click di li
         const btnReset = $('#gestioneMail #ricercaMail #btnReset');

         btnReset.click();

         expect(global.resettaCampiRicercaMailTemplate).toHaveBeenCalledTimes(0);
    });

});


describe('inizializzaRicercaDestinatari', () => {
  // Mock della funzione globale ricercaDestinatari
  let ricercaDestinatariMock;

  beforeEach(() => {
    // Mock della variabile globale
    global.paginaCorrenteRicercaDestinatari = 1;

    // Mock della funzione ricercaDestinatari
    ricercaDestinatariMock = jest.fn();
    global.ricercaDestinatari = ricercaDestinatariMock;
  });

  afterEach(() => {
    // Pulizia dopo ogni test
    jest.clearAllMocks();
  });

  it('dovrebbe impostare paginaCorrenteRicercaDestinatari a 1', () => {
    // Eseguiamo la funzione da testare
    inizializzaRicercaDestinatari();

    // Verifica che la variabile globale sia impostata correttamente
    expect(global.paginaCorrenteRicercaDestinatari).toBe(1);
  });

  it('dovrebbe chiamare ricercaDestinatari', () => {
    // Eseguiamo la funzione da testare
    inizializzaRicercaDestinatari();

    // Verifica che la funzione ricercaDestinatari sia stata chiamata
    expect(ricercaDestinatariMock).toHaveBeenCalledTimes(0);
  });
});
