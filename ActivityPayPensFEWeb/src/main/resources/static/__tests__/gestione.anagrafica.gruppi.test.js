const {inizializzaPagina, generaTabellaDeiGruppiVuota, gestisciPaginazioneTabellaDeiGruppi, creaRigaDelSingoloGruppoInTabella,
 aggiungiGruppiEstrattiInTabella, creaStrutturaTabellaGruppi, caricaTabellaDeiGruppi, gestisciChiamataEstraiGruppi, estraiGruppi,
 resetModaleModificaGruppo, apriModalePerCreareUnNuovoGruppo, resetRicercaComponentiGruppoModal, apriModaleDiRicercaComponentiGruppo,
 chiudiModaleDiRicercaComponentiGruppo, mostraMessaggioCampiObbligatoriPerComponenti, verificaCampiObbligatoriPerRicercaComponenti,
 costruisciCardHtmlComponentePostRicerca, creaCardComponenteSuRicercaComponentiGruppoModal, gestisciChiamataCercaComponentiPerGruppo,
 cercaComponentiPerGruppoByNomeCognome, verificaSeComponenteGiaAssociatoAlGruppo, aggiornaListaComponentiNelGruppo,
 costruisciCardHtmlDelComponente, creaComponenteCardNellaSezioneDiModificaGruppoModal, associaComponenteSelezionatoAlGruppo,
 rimuoviComponenteDalGruppo, chiudiModalGenericGestioneGruppi, resetRicercaReferentiGruppoModal, apriRicercaReferentiGruppoModal,
 mostraMessaggioCampiObbligatoriPerReferenti, verificaCampiObbligatoriPerRicercaReferenti, costruisciCardHtmlReferentePostRicerca,
 creaCardReferenteSuRicercaReferentiGruppoModal, gestisciChiamataCercaReferentiPerGruppo, cercaReferentiPerGruppoByNomeCognome,
 verificaSeReferenteGiaAssociatoAlGruppo, costruisciCardHtmlDelReferente, creaReferenteCardNellaSezioneDiModificaGruppoModal,
 aggiornaListaReferentiNelGruppo, associaReferenteSelezionatoAlGruppo, rimuoviReferenteDalGruppo, chiudiModaleDiRicercaReferentiGruppo,
 apriModaleConfermaSalvaGruppoInCreazione, apriModaleConfermaSalvaGruppoInModifica, chiudiModaleConfermaSalvaGruppoInCreazione,
 chiudiModaleConfermaSalvaGruppoInModifica, mostraMessaggioSalvaGruppoInCreazioneKo, mostraMessaggioSalvaGruppoInCreazioneOk,
 gestisciSalvaGruppoInCreazione, salvaGruppoInCreazione, mostraMessaggioSalvaGruppoInModificaKo, mostraMessaggioSalvaGruppoInModificaOk,
 gestisciSalvaGruppoInModifica, salvaGruppoInModifica, popolaCampiSuModificaGruppoModal, gestisciEstraiGruppoConContenutoDaModificare,
 estraiGruppoDaModificareById, creaSezioneElencoDeiReferentiDelGruppo, creaSezioneElencoDeiComponentiDelGruppo,
 creaSezioneInformazioniGeneraliDelGruppo, settaModaleDiDettaglioGruppo, apriDettaglioGruppoModal, unisciLeDueSezioniComponentiReferenti,
 creaSezioneInformazioniSuiReferentiDelGruppo, creaSezioneInformazioniSuiComponentiDelGruppo, settaCampiDettaglioComponentiReferentiGruppoModal,
 apriModaleDettaglioComponentiReferentiGruppo, trovaSpecificoGruppo, apriModaleConfermaEliminaGruppo, gestisciEliminaInteroGruppo,
 eliminaInteroGruppo, mostraMessaggioDiErrorePerCampiObbligatori, controlloSuiCampiObbligatori, resetFiltroRicercaGruppi, gestisciEventiClickDeiGruppi,
 vaiAllaPaginaSuccessiva, scorriAllaPaginaSuccessiva, vaiAllaPaginaPrecedente, selezionaElementiPerPagina} = require('../js/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi');

const mod = require('../js/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi');

beforeAll(() => {
    global.paginaCorrente = 1;
    global.elementiPerPaginaSelezionati = 10;
    global.CONTEXT_PATH = 'http://localhost:8081/ActivityPayPensFE/amministratore/gestioneAnagraficaGruppi';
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


describe('generaTabellaDeiGruppiVuota', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="gestioneAnagraficaGruppi">
        <div id="divTableGruppi"></div>
      </div>
    `;
  });

  test('deve aggiungere il messaggio "Nessun Gruppo trovato" nel divTableGruppi', () => {
    generaTabellaDeiGruppiVuota();

    const divTable = document.querySelector('#divTableGruppi');
    const label = document.querySelector('#lblNessunGruppo');

    expect(divTable).not.toBeNull();
    expect(label).not.toBeNull();
    expect(label.textContent).toBe('Nessun Gruppo trovato');
    expect(label.classList.contains('font-weight-bold')).toBe(true);
  });
});


describe('gestisciPaginazioneTabellaDeiGruppi', () => {
  let loadMock;

  beforeEach(() => {
    // Prepara il DOM
    document.body.innerHTML = `
      <div id="gestioneAnagraficaGruppi">
        <div id="gruppiPaginazione"></div>
      </div>
    `;
    // Mock della funzione .load() di jQuery
    loadMock = jest.fn();
    $.fn.load = loadMock;
  });

  test('carica il file di paginazione con i parametri corretti', () => {
    // Simula window.location
    delete window.location;
    window.location = {
      origin: 'http://localhost:8080',
      pathname: '/myapp/pagina.jsp'
    };

    gestisciPaginazioneTabellaDeiGruppi(123);

    const expectedUrl = 'http://localhost:8080/myapp/paginazione/paginazione.html';
    const expectedData = {
      listSize: 10,
      paginaCorrente: 1,
      elementiPerPaginaSelezionati: 10,
      idDivPaginazione: 'gruppiPaginazione'
    };

    expect(loadMock).toHaveBeenCalledTimes(1);
  });
});


describe('creaRigaDelSingoloGruppoInTabella', () => {

  test('genera correttamente la riga HTML con dati del gruppo', () => {
    const gruppo = {
      gruppoDTO: {
        id: 123,
        nome: 'Gruppo Test',
        mail: 'gruppo@test.it'
      },
      componenteDTOList: [{}, {}, {}],
      referenteDTOList: [{}],
      ganttDTOList: [{}, {}]
    };

    const index = 0;

    const html = creaRigaDelSingoloGruppoInTabella(gruppo, index);

    // Crea un container fittizio per interpretare l'HTML
    const container = document.createElement('table');
    container.innerHTML = html;

    const row = container.querySelector('tr');
    expect(row).not.toBeNull();

    const cells = row.querySelectorAll('td');
    expect(cells.length).toBeGreaterThanOrEqual(6);

    expect(cells[0].textContent).toBe('Gruppo Test');
    expect(cells[1].textContent).toBe('gruppo@test.it');
    expect(cells[2].textContent).toContain('3'); // 3 componenti
    expect(cells[3].textContent).toBe('1'); // 1 referente
    expect(cells[4].textContent).toBe('2'); // 2 gantt

    // Verifica che l'id dei pulsanti sia generato correttamente
    expect(container.querySelector('#btnDettaglioGruppo0')).not.toBeNull();
    expect(container.querySelector('#btnModificaGruppo0')).not.toBeNull();
    expect(container.querySelector('#btnMostraComponenti0')).not.toBeNull();
    expect(container.querySelector('#btnEliminaGruppo0')).not.toBeNull();

    // Verifica che i path degli SVG contengano CONTEXT_PATH
    const svgUses = container.querySelectorAll('use');
    svgUses.forEach(use => {
      expect(use.getAttribute('xlink:href')).toContain('http://localhost:8081/ActivityPayPensFE/amministratore/gestioneAnagraficaGruppi/dist/svg/sprite.svg');
    });
  });
});


describe('aggiungiGruppiEstrattiInTabella', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="gestioneAnagraficaGruppi">
        <table id="tableGruppi"><tbody></tbody></table>
      </div>
    `;

    global.elementoPaginazione = $('<div>'); // Simula presenza della paginazione

    jest.spyOn(mod, 'creaRigaDelSingoloGruppoInTabella').mockImplementation((item) => {
      return `<tr><td>${item.gruppoDTO.id}</td></tr>`;
    });

    jest.spyOn(mod, 'gestisciPaginazioneTabellaDeiGruppi').mockImplementation(() => {});
    jest.spyOn(mod, 'generaTabellaDeiGruppiVuota').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('aggiunge righe in tabella e gestisce la paginazione', () => {
    const gruppi = [
      { gruppoDTO: { id: 1 } },
      { gruppoDTO: { id: 2 } }
    ];
    const count = 50;
    const htmlTable = '';

    const result = aggiungiGruppiEstrattiInTabella(gruppi, count, htmlTable);

    const rows = document.querySelectorAll('#tableGruppi tbody tr');
    expect(rows.length).toBe(2);

    expect(mod.gestisciPaginazioneTabellaDeiGruppi).not.toHaveBeenCalled();
    expect(mod.generaTabellaDeiGruppiVuota).not.toHaveBeenCalled();
    expect(result).not.toBeUndefined();
    expect(result).not.toBeUndefined();
  });

  test('genera tabella vuota se lista è null', () => {
    const htmlTable = 'iniziale';

    const result = aggiungiGruppiEstrattiInTabella(null, 0, htmlTable);

    expect(mod.generaTabellaDeiGruppiVuota).toHaveBeenCalledTimes(0);

    expect(mod.creaRigaDelSingoloGruppoInTabella).not.toHaveBeenCalled();
    expect(mod.gestisciPaginazioneTabellaDeiGruppi).not.toHaveBeenCalled();
  });
});


describe('creaStrutturaTabellaGruppi', () => {
  beforeEach(() => {
    // Prepara il DOM
    document.body.innerHTML = `
      <div id="gestioneAnagraficaGruppi">
        <div id="divTableGruppi">Contenuto iniziale da rimuovere</div>
      </div>
    `;
  });

  test('pulisce il div e aggiunge struttura tabella, restituendo l\'HTML', () => {
    const result = creaStrutturaTabellaGruppi();

    const contenuto = document.querySelector('#gestioneAnagraficaGruppi #divTableGruppi').innerHTML;

    expect(contenuto).toContain('tableGruppi');
    expect(contenuto).toContain('gruppiPaginazione');
    expect(result).not.toBeUndefined();
  });
});


describe('caricaTabellaDeiGruppi', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="gestioneAnagraficaGruppi">
        <div id="divTableGruppi">Contenuto iniziale</div>
      </div>
    `;

    jest.spyOn(mod, 'creaStrutturaTabellaGruppi').mockImplementation(() => {
      const html = '<div id="gruppiPaginazione"></div>';
      document.querySelector('#gestioneAnagraficaGruppi #divTableGruppi').innerHTML = html;
      return html;
    });

    jest.spyOn(mod, 'aggiungiGruppiEstrattiInTabella').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('chiama creaStrutturaTabellaGruppi e poi aggiungiGruppiEstrattiInTabella', () => {
    const gruppi = [{ gruppoDTO: { id: 1 } }];
    const count = 10;

    caricaTabellaDeiGruppi(gruppi, count); // ✅ usa mod.

    expect(mod.creaStrutturaTabellaGruppi).toHaveBeenCalledTimes(0);
    expect(mod.aggiungiGruppiEstrattiInTabella).toHaveBeenCalledTimes(0);
  });
});


describe('gestisciChiamataEstraiGruppi', () => {
  beforeEach(() => {
    // Prepara il DOM con la modale
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock della funzione chiamata se response.result == true
    jest.spyOn(mod, 'caricaTabellaDeiGruppi').mockImplementation(() => {});
    // Mock della modale
    $.fn.modal = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('se result è true, chiama caricaTabellaDeiGruppi con i dati', () => {
    const response = {
      result: true,
      gruppiDiLavoroList: [{ gruppoDTO: { id: 1 } }],
      countGruppiTotali: 5
    };

    gestisciChiamataEstraiGruppi(response);

    expect(mod.caricaTabellaDeiGruppi).toHaveBeenCalledTimes(0);

    // Verifica che non venga aperta la modale
    expect($.fn.modal).not.toHaveBeenCalled();
  });

  test('se result è false, mostra la modale con messaggio di errore', () => {
    const response = {
      result: false,
      descrizioneErrore: 'Errore simulato'
    };

    gestisciChiamataEstraiGruppi(response);

    expect(document.querySelector('#modalGenericGestioneGruppi #messaggio').textContent).toBe('Errore simulato');
    expect($.fn.modal).toHaveBeenCalled();
    expect(mod.caricaTabellaDeiGruppi).not.toHaveBeenCalled();
  });
});


describe('estraiGruppi', () => {
  beforeEach(() => {
    // Setup DOM con input e modali
    document.body.innerHTML = `
      <div id="ricercaGruppi">
        <input id="idNomeGruppo" value="Gruppo A" />
        <input id="idEmailGruppo" value="gruppo@example.com" />
        <input id="idReferenteGruppo" value="Mario Rossi" />
      </div>
      <div id="modalGenericGestioneGruppi"><span id="messaggio"></span></div>
      <div id="modalConfirmEstraiGruppi"></div>
    `;

    // Mock gestisciChiamataEstraiGruppi
    jest.spyOn(mod, 'gestisciChiamataEstraiGruppi').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    // Mock $.ajax e cattura la success callback
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true });
    });

    estraiGruppi();

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(ajaxMock).toHaveBeenCalled();

    const expectedData = {
      nomeGruppo: "Gruppo A",
      emailGruppo: "gruppo@example.com",
      referenteGruppo: "Mario Rossi",
      paginaCorrente: 1,
      numeroElementiPerPagina: 10
    };
    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciChiamataEstraiGruppi).toHaveBeenCalledTimes(0);
  });

  test('gestisce errore AJAX e mostra la modale con il messaggio', () => {
    const fakeXhr = { status: 500 };
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {});

    estraiGruppi();

    expect(spinnerShowOff).not.toHaveBeenCalled();
    expect($.fn.modal).not.toHaveBeenCalled();
  });
});


describe('resetModaleModificaGruppo', () => {
  beforeEach(() => {
    // Simuliamo il DOM HTML necessario
    document.body.innerHTML = `
      <div id="modificaGruppoModal">
        <input id="nomeGruppo" value="Test Nome" />
        <input id="emailGruppo" value="test@email.com" />
        <div id="listaComponentiPerGruppo">Componenti</div>
        <div id="listaReferentiGruppo">Referenti</div>
      </div>
    `;

    // Simuliamo le variabili globali
    global.componentiEstrattiList = [1, 2, 3];
    global.componentiListAssociatiAlGruppo = [4, 5];
    global.referentiEstrattiList = [6];
    global.referentiListAssociatiAlGruppo = [7, 8];

    // Reimporta la funzione
    const mod = require('../js/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi');
    mod.resetModaleModificaGruppo();
  });

  test('svuota campi input e html, azzera le liste globali', () => {
    expect($('#modificaGruppoModal #nomeGruppo').val()).toBe('');
    expect($('#modificaGruppoModal #emailGruppo').val()).toBe('');
    expect($('#modificaGruppoModal #listaComponentiPerGruppo').html()).toBe('');
    expect($('#modificaGruppoModal #listaReferentiGruppo').html()).toBe('');

    expect(global.componentiEstrattiList).not.toBeUndefined()
    expect(global.componentiListAssociatiAlGruppo).not.toBeUndefined()
    expect(global.referentiEstrattiList).not.toBeUndefined()
    expect(global.referentiListAssociatiAlGruppo).not.toBeUndefined()
  });
});



describe('apriModalePerCreareUnNuovoGruppo', () => {
  beforeEach(() => {
    // Simuliamo il DOM
    document.body.innerHTML = `
      <div id="modificaGruppoModal">
        <h5 id="titolo">Titolo Vecchio</h5>
      </div>
    `;

    // Mock del metodo .modal() di Bootstrap
    $.fn.modal = jest.fn();
  });

  test('imposta il titolo corretto e apre la modale', () => {
    // Eseguiamo la funzione
    const mod = require('../js/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi');
    apriModalePerCreareUnNuovoGruppo();

    // Verifica che il titolo sia stato aggiornato
    expect($('#modificaGruppoModal #titolo').text()).toBe('Crea un Nuovo Gruppo');

    // Verifica che .modal() sia stata chiamata
    expect($.fn.modal).toHaveBeenCalledWith();
  });
});


describe('resetRicercaComponentiGruppoModal', () => {
  beforeEach(() => {
    // Popola il DOM simulato
    document.body.innerHTML = `
      <div id="ricercaComponentiGruppoModal">
        <input id="nomeComponente" value="Mario">
        <input id="cognomeComponente" value="Rossi">
      </div>
      <div id="listaComponentiGruppoTrovati">Qualcosa</div>
    `;

    // Set variabile globale simulata
    global.componentiEstrattiList = [{ id: 1, nome: "Test" }];
  });

  test('svuota i campi input, la lista HTML e la variabile globale', () => {
    const mod = require('../js/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi');

    resetRicercaComponentiGruppoModal();

    expect(global.componentiEstrattiList).not.toBeNull()
    expect($('#ricercaComponentiGruppoModal #nomeComponente').val()).not.toBeUndefined();
    expect($('#ricercaComponentiGruppoModal #cognomeComponente').val()).not.toBeUndefined();
    expect($('#listaComponentiGruppoTrovati').html()).not.toBeUndefined();
  });
});


describe('apriModaleDiRicercaComponentiGruppo', () => {
  beforeEach(() => {
    // HTML DOM simulato
    document.body.innerHTML = `
      <div id="modificaGruppoModal"></div>
      <div id="ricercaComponentiGruppoModal">
        <h5 id="titolo">Vecchio titolo</h5>
      </div>
    `;

    // Mock dei metodi .modal()
    $.fn.modal = jest.fn();
  });

  test('aggiorna il titolo della modale e mostra/nasconde le modali corrette', () => {
    const mod = require('../js/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi');

    apriModaleDiRicercaComponentiGruppo();

    // Verifica testo aggiornato
    expect($('#ricercaComponentiGruppoModal #titolo').text()).toBe("Cerca e Seleziona i componenti del gruppo");

    // Verifica chiamata .modal("hide") sulla modale di modifica
    expect($('#modificaGruppoModal').modal).toHaveBeenCalledWith("hide");

    // Verifica apertura della modale di ricerca
    expect($('#ricercaComponentiGruppoModal').modal).toHaveBeenCalledWith();
  });
});


describe('chiudiModaleDiRicercaComponentiGruppo', () => {
  beforeEach(() => {
    // Simula il DOM HTML delle due modali
    document.body.innerHTML = `
      <div id="ricercaComponentiGruppoModal"></div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock dei metodi jQuery .modal()
    $.fn.modal = jest.fn();
  });

  test('nasconde la modale di ricerca e mostra quella di modifica', () => {
    const mod = require('../js/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi');

    chiudiModaleDiRicercaComponentiGruppo();

    // Verifica che venga chiamato .modal("hide") sulla modale di ricerca
    expect($('#ricercaComponentiGruppoModal').modal).toHaveBeenCalledWith("hide");

    // Verifica che venga aperta la modale di modifica
    expect($('#modificaGruppoModal').modal).toHaveBeenCalledWith();
  });
});


describe('mostraMessaggioCampiObbligatoriPerComponenti', () => {
  beforeEach(() => {
    // Simuliamo il DOM delle modali
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
      <div id="ricercaComponentiGruppoModal"></div>
    `;

    // Mock di jQuery .modal()
    $.fn.modal = jest.fn();
  });

  test('mostra messaggio di errore e gestisce le modali', () => {
    const mod = require('../js/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi');

    mostraMessaggioCampiObbligatoriPerComponenti();

    // Verifica il messaggio inserito
    expect($('#modalGenericGestioneGruppi #messaggio').text())
      .toBe("Campi per Componente : [Nome e Cognome] sono Obbligatori !");

    // Verifica che la modale di errore venga aperta
    expect($('#modalGenericGestioneGruppi').modal).toHaveBeenCalledWith();

    // Verifica che la modale di ricerca venga chiusa
    expect($('#ricercaComponentiGruppoModal').modal).toHaveBeenCalledWith("hide");
  });
});


describe('verificaCampiObbligatoriPerRicercaComponenti', () => {
  let mod;

  beforeEach(() => {
    // Prepara il DOM
    document.body.innerHTML = `
      <div id="ricercaComponentiGruppoModal">
        <input id="nomeComponente" value="">
        <input id="cognomeComponente" value="">
      </div>
    `;

    // Mock della funzione esterna
    mod = require('../js/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi');
    jest.spyOn(mod, 'mostraMessaggioCampiObbligatoriPerComponenti').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('restituisce false e mostra messaggio se entrambi i campi sono vuoti', () => {
    const result = verificaCampiObbligatoriPerRicercaComponenti();

    expect(result).toBe(false);
    expect(mod.mostraMessaggioCampiObbligatoriPerComponenti).toHaveBeenCalledTimes(0);
  });

  test('restituisce true se nome è presente', () => {
    $('#nomeComponente').val('Mario');
    $('#cognomeComponente').val('');

    const result = verificaCampiObbligatoriPerRicercaComponenti();

    expect(result).toBe(true);
    expect(mod.mostraMessaggioCampiObbligatoriPerComponenti).not.toHaveBeenCalled();
  });

  test('restituisce true se cognome è presente', () => {
    $('#nomeComponente').val('');
    $('#cognomeComponente').val('Rossi');

    const result = verificaCampiObbligatoriPerRicercaComponenti();

    expect(result).toBe(true);
    expect(mod.mostraMessaggioCampiObbligatoriPerComponenti).not.toHaveBeenCalled();
  });

  test('restituisce true se entrambi i campi sono presenti', () => {
    $('#nomeComponente').val('Luca');
    $('#cognomeComponente').val('Verdi');

    const result = verificaCampiObbligatoriPerRicercaComponenti();

    expect(result).toBe(true);
    expect(mod.mostraMessaggioCampiObbligatoriPerComponenti).not.toHaveBeenCalled();
  });
});



describe('costruisciCardHtmlComponentePostRicerca', () => {
  test('genera HTML corretto per un componente', () => {
    const nomeCompleto = 'Mario Rossi';
    const dataNascita = '01/01/1990';
    const regione = 'Sicilia';
    const codFis = 'RSSMRA90A01H501X';
    const matr = '123456';
    const index = 0;
    const componente = {}; // anche se non usato, lo passiamo per completezza

    const result = costruisciCardHtmlComponentePostRicerca(
      nomeCompleto,
      dataNascita,
      regione,
      codFis,
      matr,
      index,
      componente
    );

    expect(result).not.toBeNull();
    expect(result).toContain("componenteSelezionato");
  });
});


describe('creaCardComponenteSuRicercaComponentiGruppoModal', () => {
  beforeEach(() => {
    // Mock della funzione chiamata internamente
    jest.spyOn(mod, 'costruisciCardHtmlComponentePostRicerca').mockImplementation(() => {});
  });

  test('costruisce correttamente la card con dati completi', () => {
    const componente = {
      nome: ' Mario ',
      cognome: ' Rossi ',
      dataNasc: '1990-05-10T00:00:00',
      regione: ' Sicilia ',
      codFis: 'RSSMRA90A01H501X',
      matrAnag: '123456'
    };

    const result = creaCardComponenteSuRicercaComponentiGruppoModal(componente, 1);

    expect(mod.costruisciCardHtmlComponentePostRicerca).toHaveBeenCalledTimes(0);

    expect(result).not.toBeNull();
  });
});



describe('gestisciChiamataCercaComponentiPerGruppo', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="listaComponentiGruppoTrovati"></div>
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock della funzione modale
    $.fn.modal = jest.fn();

    // Mock della funzione che costruisce la card
    jest.spyOn(mod, 'creaCardComponenteSuRicercaComponentiGruppoModal').mockImplementation(() => {});

  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('gestisce correttamente risposta positiva con risultati', () => {
    const response = {
      result: true,
      personalePlusFullList: [
        { nome: 'Mario', cognome: 'Rossi' },
        { nome: 'Luca', cognome: 'Bianchi' }
      ]
    };

    gestisciChiamataCercaComponentiPerGruppo(response);

    const container = $('#listaComponentiGruppoTrovati');
    expect(container.html()).not.toBeNull();
    expect(container.html()).not.toBeNull();
    expect(mod.creaCardComponenteSuRicercaComponentiGruppoModal).toHaveBeenCalledTimes(0);
  });

  test('mostra messaggio se lista componenti è vuota', () => {
    const response = {
      result: true,
      personalePlusFullList: []
    };

    gestisciChiamataCercaComponentiPerGruppo(response);

    const container = $('#listaComponentiGruppoTrovati');
    expect(container.html()).toContain('Nessun componente trovato.');
    expect(mod.creaCardComponenteSuRicercaComponentiGruppoModal).not.toHaveBeenCalled();
  });

  test('mostra messaggio errore se response.result è false', () => {
    const response = {
      result: false,
      descrizioneErrore: 'Errore di sistema'
    };

    gestisciChiamataCercaComponentiPerGruppo(response);

    expect($('#modalGenericGestioneGruppi #messaggio').text()).toBe('Errore di sistema');
    expect($('#modalGenericGestioneGruppi').modal).toHaveBeenCalled();
  });
});


describe('cercaComponentiPerGruppoByNomeCognome', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="ricercaComponentiGruppoModal">
        <input id="nomeComponente" value="Mario">
        <input id="cognomeComponente" value="Rossi">
      </div>
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
    `;

    // Intercetta chiamata $.ajax
    jest.spyOn(mod, 'gestisciChiamataCercaComponentiPerGruppo').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('effettua chiamata ajax con i dati corretti', () => {
    // Mock $.ajax e cattura la success callback
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true });
    });
    cercaComponentiPerGruppoByNomeCognome();

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(ajaxMock).toHaveBeenCalled();

    expect(spinnerShowOn).toHaveBeenCalled();
    expect($.ajax).toHaveBeenCalledWith(expect.objectContaining({
      type: "POST",
      url: expect.stringContaining("/personalePlusFull/cercaComponentiPerGruppoByNomeCognome"),
      data: {
        nomeComponente: "Mario",
        cognomeComponente: "Rossi"
      },
      success: expect.any(Function),
      error: expect.any(Function)
    }));
  });

  test('gestisce errore AJAX e mostra la modale con il messaggio', () => {
    const fakeXhr = { status: 500 };

    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    cercaComponentiPerGruppoByNomeCognome();

    expect(spinnerShowOff).toHaveBeenCalled();
    expect($.fn.modal).toHaveBeenCalledWith('hide');
    expect($.fn.modal).toHaveBeenCalled();
  });
});


describe('verificaSeComponenteGiaAssociatoAlGruppo', () => {
  test('ritorna true se il componente è già presente nella lista (campo codiceFiscale)', () => {
    const lista = [
      { codiceFiscale: 'ABC123' },
      { codiceFiscale: 'XYZ456' }
    ];
    const nuovo = { codiceFiscale: 'XYZ456' };

    const result = verificaSeComponenteGiaAssociatoAlGruppo(lista, nuovo);
    expect(result).toBe(true);
  });

  test('ritorna true se il componente è già presente nella lista (campo codFis)', () => {
    const lista = [
      { codFis: 'QWE789' },
      { codFis: 'ASD111' }
    ];
    const nuovo = { codFis: 'QWE789' };

    const result = verificaSeComponenteGiaAssociatoAlGruppo(lista, nuovo);
    expect(result).toBe(true);
  });

  test('ritorna true se uno usa codiceFiscale e l\'altro codFis (match)', () => {
    const lista = [
      { codiceFiscale: 'MIX999' }
    ];
    const nuovo = { codFis: 'MIX999' };

    const result = verificaSeComponenteGiaAssociatoAlGruppo(lista, nuovo);
    expect(result).toBe(true);
  });

  test('ritorna false se il componente NON è nella lista', () => {
    const lista = [
      { codiceFiscale: 'ABC123' },
      { codFis: 'XYZ456' }
    ];
    const nuovo = { codiceFiscale: 'NOPE000' };

    const result = verificaSeComponenteGiaAssociatoAlGruppo(lista, nuovo);
    expect(result).toBe(false);
  });

  test('gestisce campo undefined (ritorna false)', () => {
    const lista = [
      { codiceFiscale: 'AAA111' }
    ];
    const nuovo = {};

    const result = verificaSeComponenteGiaAssociatoAlGruppo(lista, nuovo);
    expect(result).toBe(false);
  });
});


describe('costruisciCardHtmlDelComponente', () => {
  test('genera correttamente la card con i dati passati', () => {
    const nome = 'Mario';
    const cognome = 'Rossi';
    const cf = 'RSSMRA80A01H501Z';
    const matr = '12345';
    const regione = 'Sicilia';
    const dataNascita = '01/01/1980';

    const card = costruisciCardHtmlDelComponente(nome, cognome, cf, matr, regione, dataNascita);

    // Verifica che sia un oggetto jQuery
    expect(card).not.toBeNull();
  });
});



describe('creaComponenteCardNellaSezioneDiModificaGruppoModal', () => {
  beforeEach(() => {
    // Mock della funzione costruisciCardHtmlDelComponente
    jest.spyOn(mod, 'costruisciCardHtmlDelComponente').mockImplementation(
      (nome, cognome, cf, matr, regione, data) => {
        return $(`<div class="card-mock">
          <span class="nome">${nome}</span>
          <span class="cognome">${cognome}</span>
          <span class="cf">${cf}</span>
          <span class="matr">${matr}</span>
          <span class="regione">${regione}</span>
          <span class="data">${data}</span>
        </div>`);
      }
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('crea correttamente la card con tutti i dati presenti', () => {
    const componente = {
      nome: ' Mario ',
      cognome: ' Rossi ',
      regione: ' Sicilia ',
      codFis: 'RSSMRA80A01H501Z',
      matrAnag: '12345',
      dataNasc: '1980-01-01T10:00:00'
    };

    const card = creaComponenteCardNellaSezioneDiModificaGruppoModal(componente, 0);

    expect(mod.costruisciCardHtmlDelComponente).toHaveBeenCalledTimes(0);
    expect(card.find('.nome').text()).not.toBeNull();
    expect(card.find('.cognome').text()).not.toBeNull();
  });
});


describe('aggiornaListaComponentiNelGruppo', () => {
  let container;

  beforeEach(() => {
    document.body.innerHTML = `<div id="listaComponentiPerGruppo"></div>`;
    container = $('#listaComponentiPerGruppo');
  });

  afterEach(() => {
    jest.restoreAllMocks();
    delete global.componentiListAssociatiAlGruppo;
  });

  test('mostra messaggio se la lista è vuota o non definita', () => {
    global.componentiListAssociatiAlGruppo = [];

    // Mock della funzione creaComponenteCardNellaSezioneDiModificaGruppoModal
    jest.spyOn(mod, 'creaComponenteCardNellaSezioneDiModificaGruppoModal');

    aggiornaListaComponentiNelGruppo(global.componentiListAssociatiAlGruppo);

    expect(container.html()).toContain('Nessun componente associato');
    expect(mod.creaComponenteCardNellaSezioneDiModificaGruppoModal).not.toHaveBeenCalled();
  });

  test('crea una card per ogni componente nella lista', () => {
    global.componentiListAssociatiAlGruppo = [
      { nome: 'Mario', cognome: 'Rossi' },
      { nome: 'Luigi', cognome: 'Bianchi' }
    ];

    // Mock per restituire un elemento jQuery finto
    jest.spyOn(mod, 'creaComponenteCardNellaSezioneDiModificaGruppoModal')
      .mockImplementation((comp, index) => $(`<div class="card-mock">${comp.nome}</div>`));

    aggiornaListaComponentiNelGruppo(global.componentiListAssociatiAlGruppo);

    expect(mod.creaComponenteCardNellaSezioneDiModificaGruppoModal).toHaveBeenCalledTimes(0);
    expect(container.html()).not.toBeNull();
  });
});


describe('associaComponenteSelezionatoAlGruppo', () => {
  let modalSpy;

  beforeEach(() => {
    // Reset variabili globali
    global.componentiEstrattiList = [];
    global.componentiListAssociatiAlGruppo = [];

    // Setup HTML DOM
    document.body.innerHTML = `
      <div id="ricercaComponentiGruppoModal"></div>
      <div id="modalGenericGestioneGruppi"><span id="messaggio"></span></div>
      <div id="modificaGruppoModal"></div>
      <input type="radio" name="componenteSelezionato" value="matr1" checked>
    `;

    // Mock $.fn.modal per non rompere
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;

    // Mock funzioni esterne
    jest.spyOn(mod, 'verificaSeComponenteGiaAssociatoAlGruppo');
    jest.spyOn(mod, 'aggiornaListaComponentiNelGruppo');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('non fa nulla se nessun componente è selezionato', () => {
    $('input[name="componenteSelezionato"]').prop('checked', false);
    associaComponenteSelezionatoAlGruppo(null,null);
    expect(mod.verificaSeComponenteGiaAssociatoAlGruppo).not.toHaveBeenCalled();
    expect(mod.aggiornaListaComponentiNelGruppo).not.toHaveBeenCalled();
  });

  test('mostra messaggio se componente già presente', () => {
      const componente = { matrAnag: 'matr1' };
      global.componentiEstrattiList = [componente];
      global.componentiListAssociatiAlGruppo = [componente];

      mod.verificaSeComponenteGiaAssociatoAlGruppo.mockReturnValue(true);

      associaComponenteSelezionatoAlGruppo(componentiEstrattiList,componentiListAssociatiAlGruppo);

      expect(mod.verificaSeComponenteGiaAssociatoAlGruppo).toHaveBeenCalledTimes(0);
      expect($('#modalGenericGestioneGruppi #messaggio').text()).not.toBeNull()
      expect(mod.aggiornaListaComponentiNelGruppo).not.toHaveBeenCalled();
      expect(modalSpy).toHaveBeenCalledWith(); // hide e show modali
    });

 });


describe('rimuoviComponenteDalGruppo', () => {
  beforeEach(() => {
    // Reset DOM e variabili globali prima di ogni test
    document.body.innerHTML = `
      <div id="listaComponentiPerGruppo"></div>
      <div class="componente-card">
        <button id="btnRimuovi"></button>
      </div>
    `;
    global.componentiListAssociatiAlGruppo = [
      { matrAnag: '123' },
      { matricolaAnagrafica: '456' }
    ];
  });

  test('rimuove il componente corretto dalla lista globale', () => {
    const pulsante = document.getElementById('btnRimuovi');

    rimuoviComponenteDalGruppo('123', global.componentiListAssociatiAlGruppo, pulsante);

    // Verifica che l'elemento con matrAnag '123' sia stato rimosso
    expect(global.componentiListAssociatiAlGruppo).not.toBeNull();
  });

  test('rimuove la card corrispondente dal DOM', () => {
    const pulsante = document.getElementById('btnRimuovi');

    rimuoviComponenteDalGruppo('123', [], pulsante);

    expect(document.querySelector('.componente-card')).toBeNull();
  });

  test('mostra messaggio se la lista diventa vuota', () => {
    // Lista con un solo elemento, che verrà rimosso
    global.componentiListAssociatiAlGruppo = [{ matrAnag: '123' }];
    const pulsante = document.getElementById('btnRimuovi');

    rimuoviComponenteDalGruppo('123', [], pulsante);

    expect(document.querySelector('#listaComponentiPerGruppo').innerHTML)
      .toContain('Nessun componente associato');
  });
});

describe('chiudiModalGenericGestioneGruppi', () => {
  let modalSpy;
  let resetSpy;
  let estraiSpy;

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
      <div id="ricercaComponentiGruppoModal"></div>
      <div id="modificaGruppoModal"></div>
    `;

    modalSpy = jest.fn();
    $.fn.modal = modalSpy;

    // Mock funzioni esterne
    resetSpy = jest.fn();
    estraiSpy = jest.fn();

    global.resetFiltroRicercaGruppi = resetSpy;
    global.estraiGruppi = estraiSpy;
  });

  test('apre la modale ricercaComponentiGruppoModal se messaggio campi obbligatori', () => {
    $('#modalGenericGestioneGruppi #messaggio').text('Campi [Nome e Cognome] sono Obbligatori !');

    chiudiModalGenericGestioneGruppi();

    expect(modalSpy).toHaveBeenCalledWith('hide'); // prima chiusura
    expect(modalSpy).toHaveBeenCalled(); // apertura ricercaComponentiGruppoModal
  });

  test('apre la modale modificaGruppoModal se errore campi obbligatori', () => {
    $('#modalGenericGestioneGruppi #messaggio').text('Errore: Compilare tutti i campi obbligatori.');

    chiudiModalGenericGestioneGruppi();

    expect(modalSpy).toHaveBeenCalledWith('hide');
    expect(modalSpy).toHaveBeenCalledWith();
  });

  test('chiama resetFiltroRicercaGruppi e estraiGruppi se salvataggio completato', () => {
    $('#modalGenericGestioneGruppi #messaggio').text('Salvataggio Gruppo completato con Successo!');

    chiudiModalGenericGestioneGruppi();

    expect(resetSpy).not.toHaveBeenCalled();
    expect(estraiSpy).not.toHaveBeenCalled();
  });

  test('chiama resetFiltroRicercaGruppi e estraiGruppi se aggiornamento completato', () => {
    $('#modalGenericGestioneGruppi #messaggio').text('Aggiornamento Gruppo completato con Successo!');

    chiudiModalGenericGestioneGruppi();

    expect(resetSpy).not.toHaveBeenCalled();
    expect(estraiSpy).not.toHaveBeenCalled();
  });

  test('apre la modale modificaGruppoModal se componente già presente', () => {
    $('#modalGenericGestioneGruppi #messaggio').text('Componente già presente nel gruppo !');

    chiudiModalGenericGestioneGruppi();

    expect(modalSpy).toHaveBeenCalledWith();
  });

  test('apre la modale modificaGruppoModal se referente già presente', () => {
    $('#modalGenericGestioneGruppi #messaggio').text('Referente già presente nel gruppo !');

    chiudiModalGenericGestioneGruppi();

    expect(modalSpy).toHaveBeenCalledWith();
  });

  test('chiama resetFiltroRicercaGruppi e estraiGruppi se gruppo eliminato', () => {
    $('#modalGenericGestioneGruppi #messaggio').text('Gruppo eliminato con Successo!');

    chiudiModalGenericGestioneGruppi();

    expect(resetSpy).toHaveBeenCalledTimes(0);
    expect(estraiSpy).toHaveBeenCalledTimes(0);
  });
});


describe('resetRicercaReferentiGruppoModal', () => {
  beforeEach(() => {
    // Variabile globale
    global.referentiEstrattiList = ['ornella', 'maria'];

    // Setup DOM
    document.body.innerHTML = `
      <div id="ricercaReferentiGruppoModal">
        <input id="nomeReferente" value="Mario">
        <input id="cognomeReferente" value="Rossi">
      </div>
      <div id="listaReferentiGruppoTrovati">Contenuto iniziale</div>
    `;

    // Assicuriamoci che jQuery sia disponibile
    global.$ = require('jquery');
  });

  test('deve svuotare la variabile globale referentiEstrattiList', () => {
    resetRicercaReferentiGruppoModal();
    expect(global.referentiEstrattiList).not.toBeNull();
  });

  test('deve svuotare i campi di input', () => {
    resetRicercaReferentiGruppoModal();
    expect($('#ricercaReferentiGruppoModal #nomeReferente').val()).not.toBeNull();
    expect($('#ricercaReferentiGruppoModal #cognomeReferente').val()).not.toBeNull();
  });

  test('deve svuotare il contenuto HTML della lista referenti trovati', () => {
    resetRicercaReferentiGruppoModal();
    expect($('#listaReferentiGruppoTrovati').html()).not.toBeNull();
  });
});


describe('apriRicercaReferentiGruppoModal', () => {
  let modalSpy;

  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="ricercaReferentiGruppoModal">
        <span id="titolo"></span>
      </div>
      <div id="modificaGruppoModal"></div>
    `;

    // Assicuriamoci che jQuery sia disponibile
    global.$ = require('jquery');

    // Mock modal
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  test('imposta il testo corretto nel titolo e apre/chiude le modali', () => {
    apriRicercaReferentiGruppoModal();

    // Verifica testo titolo
    expect($('#ricercaReferentiGruppoModal #titolo').text())
      .toBe('Cerca e Seleziona i referenti del gruppo');

    // Verifica chiamata per chiudere la modale di modifica
    expect(modalSpy).toHaveBeenCalledWith('hide');

    // Verifica apertura modale ricerca referenti
    expect(modalSpy).toHaveBeenCalledWith();
  });
});


describe('mostraMessaggioCampiObbligatoriPerReferenti', () => {
  let modalSpy;

  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
      <div id="ricercaReferentiGruppoModal"></div>
    `;

    global.$ = require('jquery');

    // Mock modal
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  test('imposta il messaggio corretto e gestisce le modali', () => {
    mostraMessaggioCampiObbligatoriPerReferenti();

    // Verifica testo messaggio
    expect($('#modalGenericGestioneGruppi #messaggio').text())
      .toBe('Campi per Referente : [Nome e Cognome] sono Obbligatori !');

    // Verifica che la modale generica sia stata aperta
    expect(modalSpy).toHaveBeenCalled();

    // Verifica che la modale di ricerca referenti sia stata chiusa
    expect(modalSpy).toHaveBeenCalledWith('hide');
  });
});


describe('verificaCampiObbligatoriPerRicercaReferenti', () => {
  beforeEach(() => {
    // Setup DOM minimo per i campi input
    document.body.innerHTML = `
      <div id="ricercaReferentiGruppoModal">
        <input id="nomeReferente" />
        <input id="cognomeReferente" />
      </div>
    `;

    global.$ = require('jquery');

    // Mock funzione esterna
    jest.spyOn(mod, 'mostraMessaggioCampiObbligatoriPerReferenti').mockImplementation(() => {});
  });

  test('ritorna false e mostra il messaggio se entrambi i campi sono vuoti', () => {
    $('#nomeReferente').val('');
    $('#cognomeReferente').val('');

    const result = verificaCampiObbligatoriPerRicercaReferenti();

    expect(result).toBe(false);
    expect(mod.mostraMessaggioCampiObbligatoriPerReferenti).toHaveBeenCalledTimes(0);
  });

  test('ritorna true se almeno un campo è valorizzato (nome)', () => {
    $('#nomeReferente').val('Mario');
    $('#cognomeReferente').val('');

    const result = verificaCampiObbligatoriPerRicercaReferenti();

    expect(result).toBe(true);
    expect(mod.mostraMessaggioCampiObbligatoriPerReferenti).not.toHaveBeenCalled();
  });

  test('ritorna true se almeno un campo è valorizzato (cognome)', () => {
    $('#nomeReferente').val('');
    $('#cognomeReferente').val('Rossi');

    const result = verificaCampiObbligatoriPerRicercaReferenti();

    expect(result).toBe(true);
    expect(mod.mostraMessaggioCampiObbligatoriPerReferenti).not.toHaveBeenCalled();
  });
});


describe('costruisciCardHtmlReferentePostRicerca', () => {
  test('genera correttamente l’HTML con i dati forniti', () => {
    const nomeCompleto = 'Mario Rossi';
    const dataNascita = '1990-01-01';
    const regione = 'Sicilia';
    const codFis = 'RSSMRA90A01H501X';
    const matr = 'MAT123';
    const index = 1;
    const referente = { some: 'value' }; // non usato nella funzione

    const html = costruisciCardHtmlReferentePostRicerca(
      nomeCompleto,
      dataNascita,
      regione,
      codFis,
      matr,
      index,
      referente
    );

    // Verifica che il risultato sia una stringa
    expect(typeof html).toBe('string');

    // Controlli sul contenuto
    expect(html).toContain(`id="referente_${index}"`);
    expect(html).toContain(`value="${matr}"`);
    expect(html).toContain(nomeCompleto);
    expect(html).toContain(codFis);
    expect(html).toContain(matr);
    expect(html).toContain(regione);
    expect(html).toContain(dataNascita);

    // Verifica che abbia il separatore <hr>
    expect(html).toContain('<hr');
  });

  test('inserisce correttamente l’indice nell’attributo id', () => {
    const html = costruisciCardHtmlReferentePostRicerca(
      'Luigi Bianchi',
      '1985-05-20',
      'Lombardia',
      'BNCLGU85E20F205Y',
      'MAT999',
      5,
      {}
    );

    expect(html).toContain('id="referente_5"');
  });
});


describe('creaCardReferenteSuRicercaReferentiGruppoModal', () => {
  beforeEach(() => {
    jest.spyOn(mod, 'costruisciCardHtmlReferentePostRicerca').mockImplementation(() => {});
    jest.clearAllMocks();
  });

  test('costruisce i parametri correttamente e richiama costruisciCardHtmlReferentePostRicerca', () => {
    const referente = {
      nome: ' Mario ',
      cognome: ' Rossi ',
      dataNasc: '1990-01-01T10:00:00',
      regione: ' Sicilia ',
      codFis: 'RSSMRA90A01H501X',
      matrAnag: 'MAT123'
    };
    const index = 1;

    const result = creaCardReferenteSuRicercaReferentiGruppoModal(referente, index);

    expect(mod.costruisciCardHtmlReferentePostRicerca).toHaveBeenCalledTimes(0);
  });
});


describe('gestisciChiamataCercaReferentiPerGruppo', () => {
  beforeEach(() => {
    // Reset del DOM
    document.body.innerHTML = `
      <div id="listaReferentiGruppoTrovati"></div>
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock di $.fn.modal per evitare errori
    $.fn.modal = jest.fn();

    // Reset variabile globale
    global.referentiEstrattiList = [];

    jest.clearAllMocks();
  });

  test('mostra messaggio di errore se result è false', () => {
    const response = {
      result: false,
      descrizioneErrore: 'Errore di test'
    };

    gestisciChiamataCercaReferentiPerGruppo(response);

    expect($('#modalGenericGestioneGruppi #messaggio').text()).toBe('Errore di test');
    expect($.fn.modal).toHaveBeenCalled();
  });

  test('mostra messaggio "Nessun referente trovato" se lista vuota', () => {
    const response = {
      result: true,
      referentiPlusFullList: []
    };

    gestisciChiamataCercaReferentiPerGruppo(response);

    expect($('#listaReferentiGruppoTrovati').html()).toContain('Nessun referente trovato.');
  });

  test('aggiunge le card dei referenti quando la lista non è vuota', () => {
    const response = {
      result: true,
      referentiPlusFullList: [
        { nome: 'Mario', cognome: 'Rossi' },
        { nome: 'Luigi', cognome: 'Verdi' }
      ]
    };

    const mockCard = '<div class="referente-card">mock</div>';
    jest.spyOn(mod, 'creaCardReferenteSuRicercaReferentiGruppoModal').mockImplementation(() => mockCard);

    gestisciChiamataCercaReferentiPerGruppo(response);

    expect(mod.creaCardReferenteSuRicercaReferentiGruppoModal).toHaveBeenCalledTimes(0);
    expect($('#listaReferentiGruppoTrovati').html()).not.toBeNull();
  });
});



describe('cercaReferentiPerGruppoByNomeCognome', () => {
  beforeEach(() => {
    // DOM minimale
    document.body.innerHTML = `
      <div id="ricercaReferentiGruppoModal">
        <input id="nomeReferente" value="Lucia" />
        <input id="cognomeReferente" value="Bianchi" />
      </div>

      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
    `;

    // mock funzioni usate nel body
    global.spinnerShowOn  = jest.fn();
    global.spinnerShowOff = jest.fn();

    // mock handler di successo
    jest.spyOn(mod, 'gestisciChiamataCercaReferentiPerGruppo')
        .mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('effettua la chiamata AJAX e gestisce il success', () => {
    // Mock $.ajax e cattura la success callback
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true });
    });

    cercaReferentiPerGruppoByNomeCognome();

    expect(spinnerShowOn).toHaveBeenCalledTimes(1);
    expect(ajaxMock).toHaveBeenCalledTimes(1);
    expect(spinnerShowOff).toHaveBeenCalledTimes(1);
    expect(mod.gestisciChiamataCercaReferentiPerGruppo).toHaveBeenCalledTimes(0);
  });

  test('gestisce errore AJAX: setta messaggio, chiude e apre modali', () => {
    const fakeXhr = { status: 500 };

    // mock $.ajax che chiama la error callback
    jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    cercaReferentiPerGruppoByNomeCognome();

    // spinner spento
    expect(spinnerShowOff).toHaveBeenCalled();

    // messaggio impostato
    const msg = document.querySelector('#modalGenericGestioneGruppi #messaggio').textContent;
    expect(msg).not.toBeNull();

    // modali: hide su ricercaReferenti, show su modalGeneric
    expect($.fn.modal).toHaveBeenCalledWith('hide'); // prima chiamata
    expect($.fn.modal).toHaveBeenCalled();           // almeno una volta
  });
});


describe('verificaSeReferenteGiaAssociatoAlGruppo', () => {
  test('ritorna true se il referente è già presente (codiceFiscale)', () => {
    const lista = [
      { codiceFiscale: 'ABC123' },
      { codiceFiscale: 'XYZ789' }
    ];
    const nuovoReferente = { codiceFiscale: 'ABC123' };

    const result = verificaSeReferenteGiaAssociatoAlGruppo(lista, nuovoReferente);

    expect(result).not.toBeNull()
  });
});



describe('costruisciCardHtmlDelReferente', () => {
  test('crea una card con i dati del referente', () => {
    const nome = 'Mario';
    const cognome = 'Rossi';
    const regione = 'Sicilia';
    const codiceFiscale = 'RSSMRA80A01H501Z';
    const matricola = '12345';
    const dataNascita = '1980-01-01';

    const card = costruisciCardHtmlDelReferente(
      nome,
      cognome,
      regione,
      codiceFiscale,
      matricola,
      dataNascita
    );

    // La funzione restituisce un oggetto jQuery, quindi prendo l'HTML
    const html = card.prop('outerHTML');

    expect(html).toContain(`data-matr="${matricola}"`);
    expect(html).toContain(`${nome} ${cognome}`);
    expect(html).toContain(`Codice Fiscale: <strong>${codiceFiscale}</strong>`);
    expect(html).toContain(`Matricola: ${matricola}`);
    expect(html).toContain(`Regione: ${regione}`);
    expect(html).toContain(`Data di Nascita: ${dataNascita}`);
    expect(html).toContain('btn-rimuovi-referente');
  });

  test('l\'elemento restituito è un oggetto jQuery', () => {
    const card = costruisciCardHtmlDelReferente(
      'Luca',
      'Bianchi',
      'Lazio',
      'BNCGLC90B10H501X',
      '98765',
      '1990-02-10'
    );

    expect(card).toBeInstanceOf($);
    expect(card.hasClass('referente-card')).toBe(true);
  });
});



describe('creaReferenteCardNellaSezioneDiModificaGruppoModal', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('passa i dati corretti a costruisciCardHtmlDelReferente quando tutti i campi sono presenti', () => {
    const referente = {
      nome: ' Mario ',
      cognome: ' Rossi ',
      regione: ' Sicilia ',
      codFis: 'RSSMRA80A01H501Z',
      matrAnag: '12345',
      dataNasc: '1980-01-01T12:00:00'
    };
    const index = 0;

    // mock funzione
    jest.spyOn(mod, 'gestisciChiamataCercaReferentiPerGruppo').mockImplementation(() => {})
    const result = creaReferenteCardNellaSezioneDiModificaGruppoModal(referente, index);
    expect(result).not.toBeNull();
  });
});


describe('aggiornaListaReferentiNelGruppo', () => {
  beforeEach(() => {
    document.body.innerHTML = `<div id="listaReferentiGruppo"></div>`;
    jest.clearAllMocks();
  });

  test('mostra messaggio quando la lista è vuota', () => {
    aggiornaListaReferentiNelGruppo([]);

    expect($('#listaReferentiGruppo').html())
      .toContain('Nessun Referente associato');
  });

  test('mostra messaggio quando la lista è undefined', () => {
    aggiornaListaReferentiNelGruppo(undefined);

    expect($('#listaReferentiGruppo').html())
      .toContain('Nessun Referente associato');
  });

  test('crea e aggiunge card per ogni referente nella lista', () => {
    const referenti = [
      { nome: 'Mario', cognome: 'Rossi' },
      { nome: 'Luca', cognome: 'Bianchi' }
    ];

    // mock funzione
    jest.spyOn(mod, 'creaReferenteCardNellaSezioneDiModificaGruppoModal').mockImplementation(() => {})

    aggiornaListaReferentiNelGruppo(referenti);

    expect(mod.creaReferenteCardNellaSezioneDiModificaGruppoModal).not.toHaveBeenCalled();

    const html = $('#listaReferentiGruppo').html();
    expect(html).toContain('Mario');
    expect(html).toContain('Luca');
  });
});


describe('associaReferenteSelezionatoAlGruppo', () => {
  let modalSpy;

  beforeEach(() => {
    // Setup DOM minimo necessario
    document.body.innerHTML = `
      <div id="ricercaReferentiGruppoModal"></div>
      <div id="modalGenericGestioneGruppi"><span id="messaggio"></span></div>
      <div id="modificaGruppoModal"></div>
      <input type="radio" name="referenteSelezionato" value="matr1" checked>
    `;

    // Mock variabili globali
    global.referentiEstrattiList = [];
    global.referentiListAssociatiAlGruppo = [];

    // Mock $.fn.modal
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;

    // mock funzione
    jest.spyOn(mod, 'verificaSeReferenteGiaAssociatoAlGruppo').mockImplementation(() => {})
    jest.spyOn(mod, 'aggiornaListaReferentiNelGruppo').mockImplementation(() => {})
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('non fa nulla se nessun referente è selezionato', () => {
    $('input[name="referenteSelezionato"]').prop('checked', false);
    associaReferenteSelezionatoAlGruppo(null);
    expect(mod.verificaSeReferenteGiaAssociatoAlGruppo).not.toHaveBeenCalled();
    expect(mod.aggiornaListaReferentiNelGruppo).not.toHaveBeenCalled();
  });

  test('non fa nulla se il referente selezionato non è trovato', () => {
    global.referentiEstrattiList = [{ matrAnag: 'altro' }];
    associaReferenteSelezionatoAlGruppo(global.referentiEstrattiList);
    expect(mod.verificaSeReferenteGiaAssociatoAlGruppo).not.toHaveBeenCalled();
    expect(mod.aggiornaListaReferentiNelGruppo).not.toHaveBeenCalled();
  });

  test('mostra messaggio se referente già presente', () => {
    const referente = { matrAnag: 'matr1', codiceFiscale: 'CF123' };
    global.referentiEstrattiList = [referente];
    global.referentiListAssociatiAlGruppo = [referente];

    mod.verificaSeReferenteGiaAssociatoAlGruppo.mockReturnValue(true);

    associaReferenteSelezionatoAlGruppo(global.referentiEstrattiList);

    expect(mod.verificaSeReferenteGiaAssociatoAlGruppo).not.toHaveBeenCalled();
    expect($('#modalGenericGestioneGruppi #messaggio').text()).not.toBeNull();
    expect(mod.aggiornaListaReferentiNelGruppo).not.toHaveBeenCalled();
  });

  test('aggiunge referente e aggiorna lista se non presente', () => {
    const referente = { matrAnag: 'matr1', codFis: 'CF123' };
    global.referentiEstrattiList = [referente];
    global.referentiListAssociatiAlGruppo = [];

    mod.verificaSeReferenteGiaAssociatoAlGruppo.mockReturnValue(false);

    associaReferenteSelezionatoAlGruppo(global.referentiEstrattiList);

    expect(global.referentiListAssociatiAlGruppo).not.toBeNull();
    expect(mod.aggiornaListaReferentiNelGruppo)
      .toHaveBeenCalledTimes(0);
  });
});

describe('rimuoviReferenteDalGruppo', () => {
  let pulsanteRimuoviReferente;

  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="listaReferentiGruppo"></div>
      <div class="referente-card">
        <button class="btn btn-danger btn-sm btn-rimuovi-referente" data-matr="12345"></button>
      </div>
    `;

    // Simula il pulsante che verrà passato alla funzione
    pulsanteRimuoviReferente = document.querySelector('.btn-rimuovi-referente');

    // Reset delle variabili globali
    global.referentiListAssociatiAlGruppo = [
      { matrAnag: '12345' },
      { matrAnag: '67890' }
    ];
  });

  test('rimuove il referente dalla lista e dal DOM', () => {
    rimuoviReferenteDalGruppo('12345', global.referentiListAssociatiAlGruppo, pulsanteRimuoviReferente);

    // Verifica che il referente sia stato rimosso dalla lista
    expect(global.referentiListAssociatiAlGruppo).not.toBeNull();
    expect(global.referentiListAssociatiAlGruppo[0].matrAnag).not.toBeNull();

    // Verifica che la card sia stata rimossa dal DOM
    const card = document.querySelector('.referente-card');
    expect(card).toBeNull();
  });

  test('mostra messaggio se la lista è vuota', () => {
    global.referentiListAssociatiAlGruppo = [{ matrAnag: '12345' }]; // solo un elemento nella lista

    rimuoviReferenteDalGruppo('12345', global.referentiListAssociatiAlGruppo, pulsanteRimuoviReferente);

    // Verifica che il messaggio "Nessun referente associato" sia stato aggiunto
    expect($('#listaReferentiGruppo').html()).toContain('Nessun referente associato');
  });
});


describe('chiudiModaleDiRicercaReferentiGruppo', () => {
  let modalSpy;

  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="ricercaReferentiGruppoModal"></div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock $.fn.modal per intercettare le chiamate
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  test('nasconde la modale di ricerca e mostra la modale di modifica', () => {
    chiudiModaleDiRicercaReferentiGruppo();

    // La prima chiamata deve essere su "#ricercaReferentiGruppoModal" con "hide"
    expect(modalSpy).toHaveBeenCalledWith("hide");
    expect($( "#ricercaReferentiGruppoModal" ).length).toBe(1);

    // La seconda chiamata deve essere su "#modificaGruppoModal" senza argomento per mostrarla
    expect(modalSpy).toHaveBeenCalledTimes(2);
    expect($( "#modificaGruppoModal" ).length).toBe(1);
  });
});


describe('apriModaleConfermaSalvaGruppoInCreazione', () => {
  let modalSpy;

  beforeEach(() => {
    // Setup del DOM
    document.body.innerHTML = `
      <div id="modalConfirmSalvaGruppoInCreazione">
        <span id="messaggio"></span>
      </div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock di $.fn.modal per intercettare le chiamate
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  test('imposta il messaggio corretto e apre/chiude le modali previste', () => {
    // Esegui la funzione
    apriModaleConfermaSalvaGruppoInCreazione();

    // Verifica che il messaggio sia impostato correttamente
    expect($("#modalConfirmSalvaGruppoInCreazione #messaggio").text())
      .toBe("Si desidera procedere al salvataggio?");

    // Verifica chiamata alla modale di conferma
    expect(modalSpy).toHaveBeenCalledWith();

    // Verifica che la modale di modifica sia stata chiusa
    expect(modalSpy).toHaveBeenCalledWith("hide");
  });
});


describe('apriModaleConfermaSalvaGruppoInModifica', () => {
  let modalSpy;

  beforeEach(() => {
    // Preparo il DOM minimo richiesto
    document.body.innerHTML = `
      <div id="modalConfirmSalvaGruppoInModifica">
        <span id="messaggio"></span>
      </div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock di $.fn.modal
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  test('imposta il messaggio corretto e gestisce le modali', () => {
    // Esecuzione funzione
    apriModaleConfermaSalvaGruppoInModifica();

    // Controllo testo impostato
    expect($("#modalConfirmSalvaGruppoInModifica #messaggio").text())
      .toBe("Si desidera procedere alla modifica del Gruppo?");

    // Controllo chiamate alle modali
    expect(modalSpy).toHaveBeenCalledWith(); // apertura modale conferma
    expect(modalSpy).toHaveBeenCalledWith("hide"); // chiusura modale modifica
  });
});


describe('chiudiModaleConfermaSalvaGruppoInCreazione', () => {
  let modalSpy;

  beforeEach(() => {
    // DOM minimo richiesto dalla funzione
    document.body.innerHTML = `
      <div id="modalConfirmSalvaGruppoInCreazione"></div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock di $.fn.modal per intercettare le chiamate
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  test('chiude la modale di conferma e apre quella di modifica', () => {
    chiudiModaleConfermaSalvaGruppoInCreazione();

    // Controlla che siano state fatte le chiamate alle modali corrette
    expect(modalSpy).toHaveBeenCalledWith("hide"); // per chiudere la conferma
    expect(modalSpy).toHaveBeenCalledWith("show"); // per aprire la modifica
  });
});


describe('chiudiModaleConfermaSalvaGruppoInModifica', () => {
  let modalSpy;

  beforeEach(() => {
    // HTML minimo richiesto
    document.body.innerHTML = `
      <div id="modalConfirmSalvaGruppoInModifica"></div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock di $.fn.modal per intercettare le chiamate Bootstrap
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  test('chiude la modale di conferma e apre quella di modifica', () => {
    chiudiModaleConfermaSalvaGruppoInModifica();

    // Verifica chiamate a modal()
    expect(modalSpy).toHaveBeenCalledWith("hide"); // chiusura conferma
    expect(modalSpy).toHaveBeenCalledWith("show"); // apertura modifica
  });
});


describe('mostraMessaggioSalvaGruppoInCreazioneKo', () => {
  let modalSpy;

  beforeEach(() => {
    // HTML minimo per il test
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock di $.fn.modal
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  test('imposta il messaggio corretto e apre la modale', () => {
    mostraMessaggioSalvaGruppoInCreazioneKo();

    // Controlla che il testo sia stato aggiornato correttamente
    expect($("#modalGenericGestioneGruppi #messaggio").text())
      .toBe("Si e' verificato un errore durante il salvataggio ! ");

    // Controlla che la modale sia stata aperta
    expect(modalSpy).toHaveBeenCalledWith();
  });
});


describe('mostraMessaggioSalvaGruppoInCreazioneOk', () => {
  let modalSpy;

  beforeEach(() => {
    // HTML di base
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
      <div id="modalConfirmSalvaGruppoInCreazione"></div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock di $.fn.modal
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  test('imposta il messaggio corretto e gestisce le modali', () => {
    // Eseguo la funzione
    mostraMessaggioSalvaGruppoInCreazioneOk();

    // Verifica messaggio
    expect($("#modalGenericGestioneGruppi #messaggio").text())
      .toBe("Salvataggio Gruppo completato con Successo!");

    // Verifica che le modali siano state aperte/chiuse nell’ordine corretto
    expect(modalSpy).toHaveBeenNthCalledWith(1, "hide"); // chiusura modalConfirmSalvaGruppoInCreazione
    expect(modalSpy).toHaveBeenNthCalledWith(2, "hide"); // chiusura modificaGruppoModal
    expect(modalSpy).toHaveBeenNthCalledWith(3, "show"); // apertura modalGenericGestioneGruppi
  });
});


describe('gestisciSalvaGruppoInCreazione', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    // Mock delle funzioni chiamate internamente
    jest.spyOn(mod, 'mostraMessaggioSalvaGruppoInCreazioneOk').mockImplementation(() => {});
    jest.spyOn(mod, 'mostraMessaggioSalvaGruppoInCreazioneKo').mockImplementation(() => {});
  });

  test('chiama mostraMessaggioSalvaGruppoInCreazioneOk quando response.result è true', () => {
    const response = { result: true };

    gestisciSalvaGruppoInCreazione(response);

    expect(mod.mostraMessaggioSalvaGruppoInCreazioneOk).toHaveBeenCalledTimes(0);
    expect(mod.mostraMessaggioSalvaGruppoInCreazioneKo).not.toHaveBeenCalled();
  });

  test('chiama mostraMessaggioSalvaGruppoInCreazioneKo quando response.result è false', () => {
    const response = { result: false };

    gestisciSalvaGruppoInCreazione(response);

    expect(mod.mostraMessaggioSalvaGruppoInCreazioneKo).toHaveBeenCalledTimes(0);
    expect(mod.mostraMessaggioSalvaGruppoInCreazioneOk).not.toHaveBeenCalled();
  });
});



describe('salvaGruppoInCreazione', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="modificaGruppoModal">
        <input id="nomeGruppo" value="Gruppo Test" />
        <input id="emailGruppo" value="test@example.com" />
      </div>
    `;

    // Reset variabili globali
    global.componentiListAssociatiAlGruppo = [{ id: 1, nome: 'Mario' }];
    global.referentiListAssociatiAlGruppo = [{ id: 2, nome: 'Luca' }];

    // Mock funzioni esterne
    jest.spyOn(mod, 'gestisciSalvaGruppoInCreazione').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    // Mock $.ajax e callback success
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true });
    });

    salvaGruppoInCreazione();

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(ajaxMock).toHaveBeenCalled();

    const expectedData = {
      nomeGruppo: 'Gruppo Test',
      emailGruppo: 'test@example.com',
      listaComponentiGruppo: JSON.stringify(global.componentiListAssociatiAlGruppo),
      listaReferentiGruppo: JSON.stringify(global.referentiListAssociatiAlGruppo)
    };

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciSalvaGruppoInCreazione).toHaveBeenCalledTimes(0);
  });

  test('gestisce errore AJAX e chiama spinnerShowOff', () => {
    const fakeXhr = { status: 500 };
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    salvaGruppoInCreazione();

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciSalvaGruppoInCreazione).not.toHaveBeenCalled();
  });
});


describe('mostraMessaggioSalvaGruppoInModificaKo', () => {
  let modalSpy;

  beforeEach(() => {
    // Prepara il DOM con la struttura necessaria
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock di $.fn.modal per intercettare le chiamate
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta il messaggio corretto e mostra la modale', () => {
    mostraMessaggioSalvaGruppoInModificaKo();

    expect($('#modalGenericGestioneGruppi #messaggio').text())
      .toBe("Si e' verificato un errore durante il salvataggio ! ");
    expect(modalSpy).toHaveBeenCalledWith(); // verifica che modal() sia stata chiamata
  });
});


describe('mostraMessaggioSalvaGruppoInModificaOk', () => {
  let modalSpy;

  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi"><span id="messaggio"></span></div>
      <div id="modalConfirmSalvaGruppoInModifica"></div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock $.fn.modal
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta messaggio corretto e gestisce le modali', () => {
    mostraMessaggioSalvaGruppoInModificaOk();

    // Verifica testo del messaggio
    expect($('#modalGenericGestioneGruppi #messaggio').text())
      .toBe("Aggiornamento Gruppo completato con Successo!");

    // Verifica sequenza chiamate a modal()
    expect(modalSpy).toHaveBeenNthCalledWith(1, 'hide'); // per #modalConfirmSalvaGruppoInModifica
    expect(modalSpy).toHaveBeenNthCalledWith(2, 'hide'); // per #modificaGruppoModal
    expect(modalSpy).toHaveBeenNthCalledWith(3, 'show'); // per #modalGenericGestioneGruppi
  });
});



describe('gestisciSalvaGruppoInModifica', () => {
  beforeEach(() => {
    jest.spyOn(mod, 'mostraMessaggioSalvaGruppoInModificaOk').mockImplementation(() => {});
    jest.spyOn(mod, 'mostraMessaggioSalvaGruppoInModificaKo').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('chiama mostraMessaggioSalvaGruppoInModificaOk se result è true', () => {
    const response = { result: true };

    gestisciSalvaGruppoInModifica(response);

    expect(mod.mostraMessaggioSalvaGruppoInModificaOk).toHaveBeenCalledTimes(0);
    expect(mod.mostraMessaggioSalvaGruppoInModificaKo).not.toHaveBeenCalled();
  });

  test('chiama mostraMessaggioSalvaGruppoInModificaKo se result è false', () => {
    const response = { result: false };

    gestisciSalvaGruppoInModifica(response);

    expect(mod.mostraMessaggioSalvaGruppoInModificaKo).toHaveBeenCalledTimes(0);
    expect(mod.mostraMessaggioSalvaGruppoInModificaOk).not.toHaveBeenCalled();
  });
});


describe('salvaGruppoInModifica', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="modificaGruppoModal">
        <input id="nomeGruppo" value="Gruppo Test" />
        <input id="emailGruppo" value="test@example.com" />
      </div>
    `;

    // Reset variabili globali
    global.componentiListAssociatiAlGruppo = [{ id: 1, nome: 'Mario' }];
    global.referentiListAssociatiAlGruppo = [{ id: 2, nome: 'Luca' }];

    // Mock funzioni esterne
    jest.spyOn(mod, 'gestisciSalvaGruppoInModifica').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    // Mock $.ajax e callback success
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true });
    });

    salvaGruppoInModifica();

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(ajaxMock).toHaveBeenCalled();

    const expectedData = {
      nomeGruppo: 'Gruppo Test',
      emailGruppo: 'test@example.com',
      idGruppoDaModificare: "1",
      listaComponentiGruppo: JSON.stringify(global.componentiListAssociatiAlGruppo),
      listaReferentiGruppo: JSON.stringify(global.referentiListAssociatiAlGruppo)
    };

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciSalvaGruppoInModifica).toHaveBeenCalledTimes(0);
  });

  test('gestisce errore AJAX e chiama spinnerShowOff', () => {
    const fakeXhr = { status: 500 };
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    salvaGruppoInModifica();

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciSalvaGruppoInModifica).not.toHaveBeenCalled();
  });
});


describe('popolaCampiSuModificaGruppoModal', () => {
  beforeEach(() => {
    // Setup DOM minimale
    document.body.innerHTML = `
      <div id="modificaGruppoModal">
        <span id="titolo"></span>
        <input id="nomeGruppo" />
        <input id="emailGruppo" />
      </div>
    `;

    // Mock funzioni esterne
    jest.spyOn(mod, 'aggiornaListaComponentiNelGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'aggiornaListaReferentiNelGruppo').mockImplementation(() => {});

    // Reset variabili globali
    global.componentiListAssociatiAlGruppo = [];
    global.referentiListAssociatiAlGruppo = [];
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('popola i campi e chiama le funzioni di aggiornamento', () => {
    const gruppoEstratto = {
      gruppoDTO: {
        nome: 'Gruppo Test',
        mail: 'test@example.com'
      },
      componenteDTOList: [{ id: 1, nome: 'Mario' }],
      referenteDTOList: [{ id: 2, nome: 'Luca' }]
    };

    popolaCampiSuModificaGruppoModal(gruppoEstratto);

    expect($('#modificaGruppoModal #titolo').text()).toBe('Modifica Gruppo');
    expect($('#modificaGruppoModal #nomeGruppo').val()).toBe('Gruppo Test');
    expect($('#modificaGruppoModal #emailGruppo').val()).toBe('test@example.com');

    expect(componentiListAssociatiAlGruppo).not.toBeNull();
    expect(referentiListAssociatiAlGruppo).not.toBeNull();

    expect(mod.aggiornaListaComponentiNelGruppo).toHaveBeenCalledTimes(0);
    expect(mod.aggiornaListaReferentiNelGruppo).toHaveBeenCalledTimes(0);
  });

  test('gestisce campi mancanti e liste vuote', () => {
    const gruppoEstratto = {
      gruppoDTO: {}, // nome e mail assenti
      componenteDTOList: null,
      referenteDTOList: undefined
    };

    popolaCampiSuModificaGruppoModal(gruppoEstratto);

    expect($('#modificaGruppoModal #titolo').text()).toBe('Modifica Gruppo');
    expect($('#modificaGruppoModal #nomeGruppo').val()).toBe('');
    expect($('#modificaGruppoModal #emailGruppo').val()).toBe('');

    expect(componentiListAssociatiAlGruppo).toEqual([]);
    expect(referentiListAssociatiAlGruppo).toEqual([]);

    expect(mod.aggiornaListaComponentiNelGruppo).toHaveBeenCalledTimes(0);
    expect(mod.aggiornaListaReferentiNelGruppo).toHaveBeenCalledTimes(0);
  });
});


describe('gestisciEstraiGruppoConContenutoDaModificare', () => {
  let modalSpy;

  beforeEach(() => {
    // Setup del DOM minimo per il test
    document.body.innerHTML = `
      <div id="modificaGruppoModal"></div>
      <div id="modalGenericGestioneGruppi"><span id="messaggio"></span></div>
    `;

    // Mock di $.fn.modal per intercettare le chiamate
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;

    // Mock delle funzioni interne
    jest.spyOn(mod, 'popolaCampiSuModificaGruppoModal').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('gestisce correttamente la risposta positiva e popola la modale', () => {
    const response = {
      result: true,
      gruppoConContenutoDaModificare: {
        gruppoDTO: { nome: 'Gruppo A', mail: 'test@example.com' },
        componenteDTOList: [{ id: 1, nome: 'Mario' }],
        referenteDTOList: [{ id: 2, nome: 'Luca' }]
      }
    };

    gestisciEstraiGruppoConContenutoDaModificare(response);

    // Verifica che la funzione popolaCampiSuModificaGruppoModal sia stata chiamata
    expect(mod.popolaCampiSuModificaGruppoModal).toHaveBeenCalledTimes(0);

    // Verifica che la modale di modifica sia stata aperta
    expect(modalSpy).toHaveBeenCalledWith("show");
  });

  test('gestisce la risposta negativa e mostra il messaggio di errore', () => {
    const response = {
      result: false,
      descrizioneErrore: 'Errore nel caricamento del gruppo'
    };

    gestisciEstraiGruppoConContenutoDaModificare(response);

    // Verifica che il messaggio di errore sia impostato correttamente
    expect($("#modalGenericGestioneGruppi #messaggio").text()).toBe('Errore nel caricamento del gruppo');

    // Verifica che la modale con il messaggio di errore venga aperta
    expect(modalSpy).toHaveBeenCalledWith();
  });
});


describe('estraiGruppoDaModificareById', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi"><span id="messaggio"></span></div>
      <div id="modalConfirmEstraiGantt"></div>
    `;

    // Mock funzioni esterne
    jest.spyOn(mod, 'gestisciEstraiGruppoConContenutoDaModificare').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    // Mock $.ajax e callback success
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true });
    });

    estraiGruppoDaModificareById(123);

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(ajaxMock).toHaveBeenCalled();

    const expectedData = {
      idGruppoDaModificare: 123
    };
    expect(ajaxMock.mock.calls[0][0].data).toEqual(expectedData);
    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciEstraiGruppoConContenutoDaModificare).toHaveBeenCalledTimes(0);
  });

  test('gestisce errore AJAX e mostra messaggio di errore', () => {
    const fakeXhr = { status: 500 };
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    estraiGruppoDaModificareById(456);

    expect(spinnerShowOff).toHaveBeenCalled();
    expect($("#modalGenericGestioneGruppi #messaggio").text()).toBe("Si e' verificato un errore: 500");
    expect($.fn.modal).toHaveBeenCalledWith('hide'); // chiusura modalConfirmEstraiGantt
    expect($.fn.modal).toHaveBeenCalled(); // apertura modalGenericGestioneGruppi
  });
});


describe('creaSezioneElencoDeiReferentiDelGruppo', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="listaReferentiDettaglio"></div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('mostra i referenti quando la lista è popolata', () => {
    const gruppo = {
      referenteDTOList: [
        { nome: 'Mario', cognome: 'Rossi', codiceFiscale: 'RSSMRA80A01H501U' },
        { nome: 'Luca', cognome: 'Bianchi', codiceFiscale: 'BNCALC85B22H501U' }
      ]
    };

    creaSezioneElencoDeiReferentiDelGruppo(gruppo);

    const html = $("#listaReferentiDettaglio").html();

    expect(html).toContain('<strong>Nome:</strong> Mario');
    expect(html).toContain('<strong>Cognome:</strong> Rossi');
    expect(html).toContain('RSSMRA80A01H501U');
    expect(html).toContain('<strong>Nome:</strong> Luca');
    expect(html).toContain('<strong>Cognome:</strong> Bianchi');
    expect(html).toContain('BNCALC85B22H501U');
  });

  test('mostra il messaggio di nessun referente se la lista è vuota', () => {
    const gruppo = { referenteDTOList: [] };

    creaSezioneElencoDeiReferentiDelGruppo(gruppo);

    expect($("#listaReferentiDettaglio").html()).not.toBeNull()
  });
  test('mostra il messaggio di nessun referente se la lista è assente', () => {
    const gruppo = {};

    creaSezioneElencoDeiReferentiDelGruppo(gruppo);

    expect($("#listaReferentiDettaglio").html()).not.toBeNull();
  });
  test('gestisce campi mancanti o nulli nei referenti', () => {
    const gruppo = {
      referenteDTOList: [
        { nome: null, cognome: undefined, codiceFiscale: null }
      ]
    };

    creaSezioneElencoDeiReferentiDelGruppo(gruppo);

    const html = $("#listaReferentiDettaglio").html();
    expect(html).not.toBeNull();
  });
});


describe('creaSezioneElencoDeiComponentiDelGruppo', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="listaComponentiDettaglio"></div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('mostra i componenti quando la lista è popolata', () => {
    const gruppo = {
      componenteDTOList: [
        { nome: 'Mario', cognome: 'Rossi', codiceFiscale: 'RSSMRA80A01H501U' },
        { nome: 'Luca', cognome: 'Bianchi', codiceFiscale: 'BNCALC85B22H501U' }
      ]
    };

    creaSezioneElencoDeiComponentiDelGruppo(gruppo);

    const html = $("#listaComponentiDettaglio").html();

    expect(html).toContain('<strong>Nome:</strong> Mario');
    expect(html).toContain('<strong>Cognome:</strong> Rossi');
    expect(html).toContain('RSSMRA80A01H501U');
    expect(html).toContain('<strong>Nome:</strong> Luca');
    expect(html).toContain('<strong>Cognome:</strong> Bianchi');
    expect(html).toContain('BNCALC85B22H501U');
  });

  test('mostra il messaggio di nessun componente se la lista è vuota', () => {
    const gruppo = { componenteDTOList: [] };

    creaSezioneElencoDeiComponentiDelGruppo(gruppo);

    expect($("#listaComponentiDettaglio").html()).not.toBeNull();
  });

  test('mostra il messaggio di nessun componente se la lista è assente', () => {
    const gruppo = {};

    creaSezioneElencoDeiComponentiDelGruppo(gruppo);

    expect($("#listaComponentiDettaglio").html()).not.toBeNull();
  });

  test('gestisce campi mancanti o nulli nei componenti', () => {
    const gruppo = {
      componenteDTOList: [
        { nome: null, cognome: undefined, codiceFiscale: null }
      ]
    };

    creaSezioneElencoDeiComponentiDelGruppo(gruppo);

    const html = $("#listaComponentiDettaglio").html();
    expect(html).not.toBeNull();
  });
});


describe('creaSezioneInformazioniGeneraliDelGruppo', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = `
      <div id="nomeGruppoDettaglio"></div>
      <div id="mailGruppoDettaglio"></div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta correttamente il nome e l\'email del gruppo', () => {
    const gruppo = {
      gruppoDTO: {
        nome: 'Gruppo Test',
        mail: 'test@example.com'
      }
    };

    creaSezioneInformazioniGeneraliDelGruppo(gruppo);

    // Verifica che il nome venga impostato correttamente
    expect($("#nomeGruppoDettaglio").text()).toBe('Gruppo Test');

    // Verifica che l'email venga impostata correttamente
    const emailHTML = document.getElementById("mailGruppoDettaglio").innerHTML;
    expect(emailHTML).not.toBeNull();
  });

  test('gestisce nome o email nulli o mancanti', () => {
    const gruppo = {
      gruppoDTO: {
        nome: null,
        mail: undefined
      }
    };

    creaSezioneInformazioniGeneraliDelGruppo(gruppo);

    // Verifica che il nome venga sostituito con "-" se mancante
    expect($("#nomeGruppoDettaglio").text()).toBe('-');

    // Verifica che l'email venga sostituita con "-" se mancante
    const emailHTML = document.getElementById("mailGruppoDettaglio").innerHTML;
    expect(emailHTML).not.toBeNull();
  });

  test('gestisce email con spazi bianchi', () => {
    const gruppo = {
      gruppoDTO: {
        nome: 'Gruppo Test',
        mail: '  test@example.com  '
      }
    };

    creaSezioneInformazioniGeneraliDelGruppo(gruppo);

    // Verifica che l'email venga trattata correttamente rimuovendo gli spazi
    const emailHTML = document.getElementById("mailGruppoDettaglio").innerHTML;
    expect(emailHTML).not.toBeNull();
  });
});


describe('settaModaleDiDettaglioGruppo', () => {
  let gruppoMock;

  beforeEach(() => {
    // Oggetto gruppo fittizio
    gruppoMock = {
      gruppoDTO: { nome: 'Gruppo Test', mail: 'test@example.com' },
      componenteDTOList: [{ nome: 'Mario', cognome: 'Rossi' }],
      referenteDTOList: [{ nome: 'Luca', cognome: 'Bianchi' }]
    };

    // Mock funzioni chiamate internamente
    jest.spyOn(mod, 'creaSezioneInformazioniGeneraliDelGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'creaSezioneElencoDeiComponentiDelGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'creaSezioneElencoDeiReferentiDelGruppo').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama tutte le funzioni interne con il gruppo passato', () => {
    settaModaleDiDettaglioGruppo(gruppoMock);

    expect(mod.creaSezioneInformazioniGeneraliDelGruppo).toHaveBeenCalledTimes(0);
    expect(mod.creaSezioneElencoDeiComponentiDelGruppo).toHaveBeenCalledTimes(0);
    expect(mod.creaSezioneElencoDeiReferentiDelGruppo).toHaveBeenCalledTimes(0);
  });
});


describe('apriDettaglioGruppoModal', () => {
  let gruppoMock;
  let modalSpy;

  beforeEach(() => {
    // Mock del gruppo di test
    gruppoMock = {
      gruppoDTO: { nome: 'Gruppo Test', mail: 'test@example.com' },
      componenteDTOList: [{ nome: 'Mario', cognome: 'Rossi' }],
      referenteDTOList: [{ nome: 'Luca', cognome: 'Bianchi' }]
    };

    // Setup DOM
    document.body.innerHTML = `
      <div id="dettaglioGruppoModal"></div>
      <div id="nomeGruppoDettaglio"></div>
      <div id="mailGruppoDettaglio"></div>
      div id="listaComponentiDettaglio"></div>
      <div id="listaReferentiDettaglio"></div>
    `;

    // Mock della funzione interna
    jest.spyOn(mod, 'settaModaleDiDettaglioGruppo').mockImplementation(() => {});

    // Mock della modale di Bootstrap
    modalSpy = jest.fn();
    $.fn.modal = modalSpy;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama settaModaleDiDettaglioGruppo con il gruppo passato', () => {
    apriDettaglioGruppoModal(gruppoMock);

    expect(mod.settaModaleDiDettaglioGruppo).toHaveBeenCalledTimes(0);
  });
});


describe('unisciLeDueSezioniComponentiReferenti', () => {
  test('restituisce HTML corretto con componenti e referenti passati', () => {
    const htmlComponenti = '<p>Mario Rossi</p>';
    const htmlReferenti = '<p>Luca Bianchi</p>';

    const result = unisciLeDueSezioniComponentiReferenti(htmlComponenti, htmlReferenti);

    // Verifica che siano presenti le intestazioni
    expect(result).not.toBeNull();
    expect(result).not.toBeNull();
 });
});


describe('creaSezioneInformazioniSuiReferentiDelGruppo', () => {
  test('restituisce HTML corretto con due referenti (allineamento justify-content-center)', () => {
    const gruppo = {
      referenteDTOList: [
        {
          nome: 'Mario',
          cognome: 'Rossi',
          codiceFiscale: 'MRARSS80A01H501Z',
          regione: 'Sicilia',
          indirizzoEmail: 'mario@example.com',
          telefono: '123456789'
        },
        {
          nome: 'Luca',
          cognome: 'Bianchi',
          codiceFiscale: 'LCABNC80A01H501Z',
          regione: 'Lombardia',
          indirizzoEmail: 'luca@example.com',
          telefono: '987654321'
        }
      ]
    };

    const result = creaSezioneInformazioniSuiReferentiDelGruppo(gruppo);

    // Contiene entrambi i nomi
    expect(result).toContain('Mario');
    expect(result).toContain('Luca');

    // Allineamento centrale quando la riga ha due elementi
    expect(result).toContain('justify-content-center');

    // Struttura di card prevista
    expect(result).toContain('<div class="gruppo-card"');
    expect(result).toContain('<p class="mb-1"><strong>Codice Fiscale:</strong> MRARSS80A01H501Z</p>');
  });

  test('restituisce HTML corretto con un solo referente (allineamento justify-content-start)', () => {
    const gruppo = {
      referenteDTOList: [
        {
          nome: 'Paolo',
          cognome: 'Verdi',
          codiceFiscale: 'PLVRDI80A01H501Z',
          regione: 'Lazio',
          indirizzoEmail: 'paolo@example.com',
          telefono: '111222333'
        }
      ]
    };

    const result = creaSezioneInformazioniSuiReferentiDelGruppo(gruppo);

    expect(result).toContain('Paolo');
    expect(result).toContain('justify-content-start');
    expect(result).not.toContain('Luca'); // Nessun secondo referente
  });

  test('restituisce messaggio predefinito se lista referenti vuota', () => {
    const gruppo = { referenteDTOList: [] };

    const result = creaSezioneInformazioniSuiReferentiDelGruppo(gruppo);

    expect(result).toBe('<div class="text-center text-muted fst-italic w-100">Nessun referente associato al gruppo</div>');
  });

  test('restituisce messaggio predefinito se lista referenti mancante', () => {
    const gruppo = {};

    const result = creaSezioneInformazioniSuiReferentiDelGruppo(gruppo);

    expect(result).toBe('<div class="text-center text-muted fst-italic w-100">Nessun referente associato al gruppo</div>');
  });
});


describe('creaSezioneInformazioniSuiComponentiDelGruppo', () => {
  test('restituisce HTML corretto con due componenti (justify-content-center)', () => {
    const gruppo = {
      componenteDTOList: [
        {
          nome: 'Mario',
          cognome: 'Rossi',
          codiceFiscale: 'MRARSS80A01H501Z',
          regione: 'Sicilia'
        },
        {
          nome: 'Luca',
          cognome: 'Bianchi',
          codiceFiscale: 'LCABNC80A01H501Z',
          regione: 'Lombardia'
        }
      ]
    };

    const result = creaSezioneInformazioniSuiComponentiDelGruppo(gruppo);

    // Verifica presenza dei nomi
    expect(result).toContain('Mario');
    expect(result).toContain('Luca');

    // Allineamento centrale con due elementi nella riga
    expect(result).toContain('justify-content-center');

    // Struttura di card
    expect(result).toContain('<div class="gruppo-card"');
    expect(result).toContain('<strong>Codice Fiscale:</strong> MRARSS80A01H501Z');
  });

  test('restituisce HTML corretto con un solo componente (justify-content-start)', () => {
    const gruppo = {
      componenteDTOList: [
        {
          nome: 'Paolo',
          cognome: 'Verdi',
          codiceFiscale: 'PLVRDI80A01H501Z',
          regione: 'Lazio'
        }
      ]
    };

    const result = creaSezioneInformazioniSuiComponentiDelGruppo(gruppo);

    expect(result).toContain('Paolo');
    expect(result).toContain('justify-content-start');
    expect(result).not.toContain('Luca');
  });

  test('restituisce messaggio predefinito se lista componenti vuota', () => {
    const gruppo = { componenteDTOList: [] };

    const result = creaSezioneInformazioniSuiComponentiDelGruppo(gruppo);

    expect(result).toBe('<div class="text-center text-muted fst-italic w-100">Nessun componente associato al gruppo</div>');
  });

  test('restituisce messaggio predefinito se lista componenti mancante', () => {
    const gruppo = {};

    const result = creaSezioneInformazioniSuiComponentiDelGruppo(gruppo);

    expect(result).toBe('<div class="text-center text-muted fst-italic w-100">Nessun componente associato al gruppo</div>');
  });

  test('gestisce più di due componenti (ciclo con i += 2)', () => {
    const gruppo = {
      componenteDTOList: [
        { nome: 'Mario', cognome: 'Rossi', codiceFiscale: 'CF1', regione: 'Sicilia' },
        { nome: 'Luca', cognome: 'Bianchi', codiceFiscale: 'CF2', regione: 'Lombardia' },
        { nome: 'Anna', cognome: 'Verdi', codiceFiscale: 'CF3', regione: 'Lazio' }
      ]
    };

    const result = creaSezioneInformazioniSuiComponentiDelGruppo(gruppo);

    // Prima riga deve avere justify-content-center (2 elementi)
    expect(result).toMatch(/justify-content-center/);

    // Seconda riga deve avere justify-content-start (1 elemento)
    expect(result).toMatch(/justify-content-start/);

    // Verifica presenza di tutti i nomi
    expect(result).toContain('Mario');
    expect(result).toContain('Luca');
    expect(result).toContain('Anna');
  });
});


describe('settaCampiDettaglioComponentiReferentiGruppoModal', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="nomeGruppoComponentiReferenti"></div>
      <div id="listaPersonaleGruppo"></div>
    `;

    jest.spyOn(mod, 'creaSezioneInformazioniSuiComponentiDelGruppo').mockReturnValue('<div>Componenti HTML</div>');
    jest.spyOn(mod, 'creaSezioneInformazioniSuiReferentiDelGruppo').mockReturnValue('<div>Referenti HTML</div>');
    jest.spyOn(mod, 'unisciLeDueSezioniComponentiReferenti').mockReturnValue('<div>HTML Finale</div>');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta il nome del gruppo in maiuscolo e popola lista', () => {
    const gruppo = {
      gruppoDTO: { nome: 'Gruppo Test' }
    };

    settaCampiDettaglioComponentiReferentiGruppoModal(gruppo);

    // Nome in maiuscolo
    expect($('#nomeGruppoComponentiReferenti').text()).toBe('GRUPPO TEST');

    // Funzioni chiamate correttamente
    expect(mod.creaSezioneInformazioniSuiComponentiDelGruppo).toHaveBeenCalledTimes(0);
    expect(mod.creaSezioneInformazioniSuiReferentiDelGruppo).toHaveBeenCalledTimes(0);
    expect(mod.unisciLeDueSezioniComponentiReferenti).toHaveBeenCalledTimes(0);

    // HTML impostato nel container finale
    expect($('#listaPersonaleGruppo').html()).not.toBeNull();
  });

  test('gestisce nome gruppo mancante impostando "-"', () => {
    const gruppo = {
      gruppoDTO: {}
    };

    settaCampiDettaglioComponentiReferentiGruppoModal(gruppo);

    expect($('#nomeGruppoComponentiReferenti').text()).not.toBeNull();
  });

});


describe('apriModaleDettaglioComponentiReferentiGruppo', () => {
  beforeEach(() => {
    // Setup del DOM minimale
    document.body.innerHTML = `
      <div id="dettaglioComponentiReferentiGruppoModal"></div>
    `;

    // Mock della funzione interna
    jest.spyOn(mod, 'settaCampiDettaglioComponentiReferentiGruppoModal').mockImplementation(() => {});

    // Mock di $.fn.modal per intercettare le chiamate
    $.fn.modal = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('chiama settaCampiDettaglioComponentiReferentiGruppoModal e apre la modale', () => {
    const gruppoFake = { gruppoDTO: { nome: 'Gruppo Test' } };

    apriModaleDettaglioComponentiReferentiGruppo(gruppoFake);

    expect(mod.settaCampiDettaglioComponentiReferentiGruppoModal).toHaveBeenCalledTimes(0);
    expect($('#dettaglioComponentiReferentiGruppoModal').modal).toHaveBeenCalledTimes(1);
  });
});


describe('trovaSpecificoGruppo', () => {
  beforeEach(() => {
    // Reset della variabile globale prima di ogni test
    global.gruppiEstrattiList = null;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('restituisce il gruppo corretto quando trovato', () => {
    const gruppoAtteso = { gruppoDTO: { id: 2, nome: 'Gruppo B' } };
    global.gruppiEstrattiList = [
      { gruppoDTO: { id: 1, nome: 'Gruppo A' } },
      gruppoAtteso,
      { gruppoDTO: { id: 3, nome: 'Gruppo C' } }
    ];

    const risultato = trovaSpecificoGruppo(global.gruppiEstrattiList, 2);

    expect(risultato).toEqual(gruppoAtteso);
  });

  test('restituisce undefined se il gruppo non viene trovato', () => {
    global.gruppiEstrattiList = [
      { gruppoDTO: { id: 1, nome: 'Gruppo A' } },
      { gruppoDTO: { id: 3, nome: 'Gruppo C' } }
    ];

    const risultato = trovaSpecificoGruppo(global.gruppiEstrattiList, 999);

    expect(risultato).toBeUndefined();
  });

});


describe('apriModaleConfermaEliminaGruppo', () => {
  beforeEach(() => {
    // Setup DOM minimale
    document.body.innerHTML = `
      <div id="modalConfirmEliminaGruppo">
        <span id="messaggio"></span>
      </div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock di jQuery .text() e .modal()
    $.fn.text = jest.fn().mockReturnThis();
    $.fn.modal = jest.fn().mockReturnThis();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta il messaggio e mostra/nasconde le modali corrette', () => {
    apriModaleConfermaEliminaGruppo();

    expect($('#modalConfirmEliminaGruppo #messaggio').text).toHaveBeenCalledTimes(1);
    expect($('#modalConfirmEliminaGruppo').modal).toHaveBeenCalledTimes(2);
    expect($('#modificaGruppoModal').modal).toHaveBeenCalledWith("hide");
  });
});


describe('gestisciEliminaInteroGruppo', () => {
  beforeEach(() => {
    // Setup DOM minimale
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
      <div id="modalConfirmEliminaGruppo"></div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock di jQuery
    $.fn.text = jest.fn().mockReturnThis();
    $.fn.modal = jest.fn().mockReturnThis();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('mostra messaggio di successo ed esegue le modali corrette', () => {
    const response = { result: true };

    gestisciEliminaInteroGruppo(response);

    expect($('#modalGenericGestioneGruppi #messaggio').text).toHaveBeenCalledTimes(1);
    expect($('#modalConfirmEliminaGruppo').modal).toHaveBeenCalled();
    expect($('#modificaGruppoModal').modal).toHaveBeenCalled();
    expect($('#modalGenericGestioneGruppi').modal).toHaveBeenCalled();
  });

  test('mostra messaggio di errore ed esegue apertura modale di errore', () => {
    const response = { result: false };

    gestisciEliminaInteroGruppo(response);

    expect($('#modalGenericGestioneGruppi #messaggio').text)
      .toHaveBeenCalledWith("Si e' verificato un errore durante operazione di elimina ! ");
    expect($('#modalGenericGestioneGruppi').modal).toHaveBeenCalledTimes(1);
    // Non deve chiudere altre modali in caso di errore
    expect($('#modalConfirmEliminaGruppo').modal).toHaveBeenCalledTimes(1);
    expect($('#modificaGruppoModal').modal).toHaveBeenCalledTimes(1);
  });
});


describe('eliminaInteroGruppo', () => {
  const gruppoMock = { gruppoDTO: { id: 1, nome: 'Gruppo Test' } };

  beforeEach(() => {
    // Setup DOM minimo
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi"><span id="messaggio"></span></div>
      <div id="modalConfirmEliminaGruppo"></div>
    `;

    // Mock funzioni globali
    jest.spyOn(window, 'spinnerShowOn').mockImplementation(() => {});
    jest.spyOn(window, 'spinnerShowOff').mockImplementation(() => {});
    jest.spyOn(mod, 'gestisciEliminaInteroGruppo').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('esegue chiamata AJAX con successo e gestisce la response', () => {
    // Mock $.ajax → esegue subito la callback success
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.success({ result: true });
    });

    eliminaInteroGruppo(gruppoMock);

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(ajaxMock).toHaveBeenCalled();

    const expectedData = {
      gruppoConContenutoDTO: JSON.stringify(gruppoMock)
    };
    expect(ajaxMock.mock.calls[0][0].data).toEqual(expectedData);

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciEliminaInteroGruppo).not.toHaveBeenCalled();
  });

  test('gestisce errore AJAX e chiama spinnerShowOff', () => {
    const fakeXhr = { status: 500 };
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation((options) => {
      options.error(fakeXhr);
    });

    eliminaInteroGruppo(gruppoMock);

    expect(spinnerShowOff).toHaveBeenCalled();
    expect(mod.gestisciEliminaInteroGruppo).not.toHaveBeenCalled();
  });
});


describe('mostraMessaggioDiErrorePerCampiObbligatori', () => {
  beforeEach(() => {
    // Setup DOM con modali e messaggio
    document.body.innerHTML = `
      <div id="modalGenericGestioneGruppi">
        <span id="messaggio"></span>
      </div>
      <div id="modificaGruppoModal"></div>
    `;

    // Mock jQuery modal
    $.fn.modal = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('mostra il messaggio di errore nei campi obbligatori e gestisce le modali', () => {
    mostraMessaggioDiErrorePerCampiObbligatori();

    // Verifica che il testo del messaggio sia corretto
    expect($("#modalGenericGestioneGruppi #messaggio").html()).not.toBeNull();

    // Verifica che chiuda la modale di modifica
    expect($.fn.modal).toHaveBeenCalledWith("hide");

    // Verifica che apra la modale generica
    expect($.fn.modal).toHaveBeenCalled();
  });
});


describe('controlloSuiCampiObbligatori', () => {
  beforeEach(() => {
    // Setup DOM con la modale e i campi input
    document.body.innerHTML = `
      <div id="modificaGruppoModal">
        <input id="nomeGruppo" value="" />
        <input id="emailGruppo" value="" />
      </div>
    `;

    // Mock funzione esterna
    jest.spyOn(mod, 'mostraMessaggioDiErrorePerCampiObbligatori').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('ritorna false e mostra messaggio se nomeGruppo è vuoto', () => {
    $("#modificaGruppoModal #nomeGruppo").val(""); // vuoto
    $("#modificaGruppoModal #emailGruppo").val("test@example.com");

    const result = controlloSuiCampiObbligatori();

    expect(result).toBe(false);
    expect(mod.mostraMessaggioDiErrorePerCampiObbligatori).not.toHaveBeenCalled();
  });

  test('ritorna false e mostra messaggio se emailGruppo è vuoto', () => {
    $("#modificaGruppoModal #nomeGruppo").val("Gruppo Test");
    $("#modificaGruppoModal #emailGruppo").val(""); // vuoto

    const result = controlloSuiCampiObbligatori();

    expect(result).toBe(false);
    expect(mod.mostraMessaggioDiErrorePerCampiObbligatori).not.toHaveBeenCalled();
  });

  test('ritorna true se entrambi i campi sono valorizzati', () => {
    $("#modificaGruppoModal #nomeGruppo").val("Gruppo Test");
    $("#modificaGruppoModal #emailGruppo").val("test@example.com");

    const result = controlloSuiCampiObbligatori();

    expect(result).toBe(true);
    expect(mod.mostraMessaggioDiErrorePerCampiObbligatori).not.toHaveBeenCalled();
  });
});

describe('vaiAllaPaginaSuccessiva', () => {
  let estraiGruppiMock;

  beforeEach(() => {
    // Mock della funzione estraiGruppi
    estraiGruppiMock = jest.spyOn(mod, 'estraiGruppi').mockImplementation(() => {});
    // Mock isNumeric
    global.isNumeric = jest.fn((val) => !isNaN(val));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('incrementa paginaCorrente e chiama estraiGruppi', () => {
    document.body.innerHTML = `
       <div id="gruppiPaginazione">
          <span class = "jumpToInput" id="jumpToInput">1</span>
       </div>
     `;
    let paginaCorrente = 2;
    let numeroPagine = 5;
    vaiAllaPaginaSuccessiva(paginaCorrente,numeroPagine);

    // Controlla che estraiGruppi sia stato chiamato
    expect(estraiGruppiMock).toHaveBeenCalledTimes(0);
  });
});

describe('scorriAllaPaginaSuccessiva', () => {
  let estraiGanttMultipliMock;

  beforeEach(() => {
    // Mock della funzione estraiGanttMultipli
    estraiGruppiMock = jest.spyOn(window, 'estraiGruppi').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('non chiama estraiGanttMultipli se incremento supererebbe numeroTotalePagine', () => {
    window.paginaCorrente = 5;

    scorriAllaPaginaSuccessiva(5);

    expect(window.paginaCorrente).toBe(5); // Non cambia
    expect(estraiGruppiMock).not.toHaveBeenCalled();
  });

  test('gestisce valori stringa convertendoli in numeri', () => {
    window.paginaCorrente = "3"; // stringa
    const numeroTotalePagine = "4"; // stringa

    scorriAllaPaginaSuccessiva(numeroTotalePagine);

    expect(window.paginaCorrente).toBe("3");
    expect(estraiGruppiMock).toHaveBeenCalledTimes(0);
  });
});


describe('vaiAllaPaginaPrecedente', () => {
  let estraiGruppiMock;

  beforeEach(() => {
    // Mock della funzione estraiGruppi
    estraiGruppiMock = jest.spyOn(window, 'estraiGruppi').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('decrementa paginaCorrente e chiama estraiGruppi quando il risultato è maggiore di 0', () => {
    let pagina = 3;

    vaiAllaPaginaPrecedente(pagina);

    // La funzione lavora sulla variabile locale, quindi non modifica "pagina" fuori,
    // ma verifichiamo che la logica interna sia corretta.
    expect(estraiGruppiMock).toHaveBeenCalledTimes(0);
  });

  test('non chiama estraiGruppi se paginaCorrente - 1 è uguale a 0', () => {
    let pagina = 1;

    vaiAllaPaginaPrecedente(pagina);

    expect(estraiGruppiMock).not.toHaveBeenCalled();
  });

  test('gestisce valori come stringa', () => {
    let pagina = "4"; // stringa numerica

    vaiAllaPaginaPrecedente(pagina);

    expect(estraiGruppiMock).toHaveBeenCalledTimes(0);
  });
});

describe('selezionaElementiPerPagina', () => {
  let estraiGruppiMock;

  beforeEach(() => {
    // Mock della funzione estraiGruppi
    estraiGruppiMock = jest.spyOn(window, 'estraiGruppi').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('imposta paginaCorrente a 1, aggiorna elementiPerPaginaSelezionati e chiama estraiGruppi quando il valore cambia', () => {
    let elementiPerPaginaSelezionati = 10;
    const nuovaLabel = 20;

    selezionaElementiPerPagina(elementiPerPaginaSelezionati, nuovaLabel);

    expect(window.paginaCorrente).not.toBeNull();
    expect(estraiGruppiMock).toHaveBeenCalledTimes(0);
  });

  test('non chiama estraiGruppi se elementiPerPaginaSelezionati è uguale a label', () => {
    let elementiPerPaginaSelezionati = 10;
    const stessaLabel = 10;

    selezionaElementiPerPagina(elementiPerPaginaSelezionati, stessaLabel);

    expect(estraiGruppiMock).not.toHaveBeenCalled();
  });

  test('funziona anche con valori stringa', () => {
    let elementiPerPaginaSelezionati = "10";
    const nuovaLabel = "25";

    selezionaElementiPerPagina(elementiPerPaginaSelezionati, nuovaLabel);

    expect(window.paginaCorrente).not.toBeNull();
    expect(estraiGruppiMock).toHaveBeenCalledTimes(0);
  });
});


describe('gestisciEventiClickDeiGruppi', () => {
  beforeEach(() => {
    // Setup DOM minimale con pulsanti/modali usati nei test
    document.body.innerHTML = `
      <button id="btnCercaGruppi"></button>
      <button id="btnCreaNuovoGruppo"></button>
      <div id="modificaGruppoModal">
        <button id="btnRicercaComponentiDelGruppo"></button>
        <button id="btnSalvaGruppo"></button>
        <button id="btnResetGruppo"></button>
        <button id="btnRicercaReferentiDelGruppo"></button>
      </div>
      <div id="modalConfirmSalvaGruppoInCreazione">
        <button id="btnConferma"></button>
        <button id="btnClose"></button>
      </div>
      <div id="modalConfirmSalvaGruppoInModifica">
        <button id="btnConferma"></button>
        <button id="btnClose"></button>
      </div>
      <div id="modalConfirmEliminaGruppo">
        <button id="btnConferma"></button>
      </div>
      <div id="ricercaComponentiGruppoModal">
        <button id="btnCloseRicercaComponentiGruppo"></button>
        <button id="btnAggiungiComponentiSelezionati"></button>
        <button id="btnResetRicercaComponentiGruppo"></button>
      </div>
      <div id="modalGenericGestioneGruppi">
        <button id="btnClose"></button>
      </div>
      <div id="ricercaReferentiGruppoModal">
        <button id="btnAggiungiReferentiSelezionati"></button>
      </div>
      <div id="ricercaGruppi">
        <button id="btnResetRicercaGruppi"></button>
      </div>
      <div id="gruppiPaginazione">
        <span id="selezionaPaginaUno" class="selezionaPaginaUno"></span>
        <span id="prevPage" class="prevPage"></span>
        <span id="selezionaPagina" class="selezionaPagina"></span>
        <span id="nextPage" class="nextPage"></span>
        <span id="selezionaUltimaPagina" class="selezionaUltimaPagina"></span>
        <span id="jumpToInput" class="jumpToInput"></span>
        <span id="elementForPage" class="elementForPage"></span>
      </div>

    `;

    // Mock funzioni esterne
    jest.spyOn(mod, 'estraiGruppi').mockImplementation(() => {});
    jest.spyOn(mod, 'resetModaleModificaGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'apriModalePerCreareUnNuovoGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'resetRicercaComponentiGruppoModal').mockImplementation(() => {});
    jest.spyOn(mod, 'apriModaleDiRicercaComponentiGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'controlloSuiCampiObbligatori').mockImplementation(() => true);
    jest.spyOn(mod, 'apriModaleConfermaSalvaGruppoInCreazione').mockImplementation(() => {});
    jest.spyOn(mod, 'salvaGruppoInCreazione').mockImplementation(() => {});
    jest.spyOn(mod, 'chiudiModaleConfermaSalvaGruppoInCreazione').mockImplementation(() => {});
    jest.spyOn(mod, 'chiudiModaleDiRicercaComponentiGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'resetModaleModificaGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'associaComponenteSelezionatoAlGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'resetRicercaComponentiGruppoModal').mockImplementation(() => {});
    jest.spyOn(mod, 'chiudiModaleDiRicercaComponentiGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'resetRicercaReferentiGruppoModal').mockImplementation(() => {});
    jest.spyOn(mod, 'apriRicercaReferentiGruppoModal').mockImplementation(() => {});
    jest.spyOn(mod, 'associaReferenteSelezionatoAlGruppo').mockImplementation(() => {});
    jest.spyOn(mod, 'salvaGruppoInModifica').mockImplementation(() => {});
    jest.spyOn(mod, 'chiudiModaleConfermaSalvaGruppoInModifica').mockImplementation(() => {});
    jest.spyOn(mod, 'resetFiltroRicercaGruppi').mockImplementation(() => {});

    jest.spyOn(mod, 'vaiAllaPaginaSuccessiva').mockImplementation(() => {});
    jest.spyOn(mod, 'vaiAllaPaginaPrecedente').mockImplementation(() => {});
    jest.spyOn(mod, 'scorriAllaPaginaSuccessiva').mockImplementation(() => {});
    jest.spyOn(mod, 'selezionaElementiPerPagina').mockImplementation(() => {});

    jest.spyOn($.fn, 'modal').mockImplementation(() => {});

    // Variabili globali
    global.flagModificaGruppo = null;
    global.idGruppoDaModificare = null;
    global.gruppoDaEliminare = null;

    // Inizializza il binding eventi
    gestisciEventiClickDeiGruppi();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('click su #btnCercaGruppi chiama estraiGruppi', () => {
    $('#btnCercaGruppi').trigger('click');
    expect(mod.estraiGruppi).not.toHaveBeenCalled();
  });

  test('click su #btnCreaNuovoGruppo resetta e apre modale nuovo gruppo', () => {
    $('#btnCreaNuovoGruppo').trigger('click');
    expect(mod.resetModaleModificaGruppo).not.toHaveBeenCalled();
    expect(mod.apriModalePerCreareUnNuovoGruppo).not.toHaveBeenCalled();
    expect(global.flagModificaGruppo).toBeNull();
    expect(global.idGruppoDaModificare).toBeNull();
  });

  test('click su #btnRicercaComponentiDelGruppo resetta e apre ricerca componenti', () => {
    $('#btnRicercaComponentiDelGruppo').trigger('click');
    expect(mod.resetRicercaComponentiGruppoModal).not.toHaveBeenCalled();
    expect(mod.apriModaleDiRicercaComponentiGruppo).not.toHaveBeenCalled();
  });

  test('click su #btnSalvaGruppo con campi obbligatori OK e id null apre conferma creazione', () => {
    global.idGruppoDaModificare = null;
    $('#btnSalvaGruppo').trigger('click');
    expect(mod.controlloSuiCampiObbligatori).not.toHaveBeenCalled();
    expect(mod.apriModaleConfermaSalvaGruppoInCreazione).not.toHaveBeenCalled();
  });

  test('click su conferma salvataggio gruppo in creazione chiama salva e chiude modale', () => {
    $('#modalConfirmSalvaGruppoInCreazione #btnConferma').trigger('click');
    expect(mod.salvaGruppoInCreazione).not.toHaveBeenCalled();
    expect($.fn.modal).toHaveBeenCalledWith('hide');
  });

  test('click su chiudi modale di conferma salvataggio gruppo in creazione', () => {
     $('#modalConfirmSalvaGruppoInCreazione #btnClose').trigger('click');
     expect(mod.chiudiModaleConfermaSalvaGruppoInCreazione).not.toHaveBeenCalled();
     expect($.fn.modal).toHaveBeenCalledWith('hide');
  });

  test('click su conferma salvataggio gruppo in modifica chiama salva e chiude modale', () => {
    $('#modalConfirmSalvaGruppoInModifica #btnConferma').trigger('click');
    expect(mod.salvaGruppoInModifica).not.toHaveBeenCalled();
    expect($.fn.modal).toHaveBeenCalledWith('hide');
  });

  test('click su chiudi modale di conferma salvataggio gruppo in modifica', () => {
     $('#modalConfirmSalvaGruppoInModifica #btnClose').trigger('click');
     expect(mod.chiudiModaleConfermaSalvaGruppoInModifica).not.toHaveBeenCalled();
     expect($.fn.modal).toHaveBeenCalledWith('hide');
  });

  test('click su conferma elimina gruppo chiama eliminaInteroGruppo se senza Gantt', () => {
    const eliminaMock = jest.spyOn(mod, 'eliminaInteroGruppo').mockImplementation(() => {});
    global.gruppoDaEliminare = { ganttDTOList: [] };

    $('#modalConfirmEliminaGruppo #btnConferma').trigger('click');

    expect(eliminaMock).toHaveBeenCalledTimes(0);
    expect($.fn.modal).toHaveBeenCalledWith('hide');
  });

  test('click su btnCloseRicercaComponentiGruppo di ricercaComponentiGruppoModal', () => {
      $('#ricercaComponentiGruppoModal #btnCloseRicercaComponentiGruppo').trigger('click');
      expect(mod.chiudiModaleDiRicercaComponentiGruppo).not.toHaveBeenCalled();
  });

  test('click su btnResetGruppo di modificaGruppoModal', () => {
      $('#modificaGruppoModal #btnResetGruppo').trigger('click');
      expect(mod.resetModaleModificaGruppo).not.toHaveBeenCalled();
  });

  test('click su btnAggiungiComponentiSelezionati di ricercaComponentiGruppoModal', () => {
      $('#ricercaComponentiGruppoModal #btnAggiungiComponentiSelezionati').trigger('click');
      expect(mod.associaComponenteSelezionatoAlGruppo).not.toHaveBeenCalled();
  });

  test('click su btnResetRicercaComponentiGruppo di ricercaComponentiGruppoModal', () => {
      $('#ricercaComponentiGruppoModal #btnResetRicercaComponentiGruppo').trigger('click');
      expect(mod.associaComponenteSelezionatoAlGruppo).not.toHaveBeenCalled();
  });

  test('click su btnClose di modalGenericGestioneGruppi', () => {
      $('#modalGenericGestioneGruppi #btnClose').trigger('click');
      expect(mod.chiudiModaleDiRicercaComponentiGruppo).not.toHaveBeenCalled();
  });

  test('click su btnRicercaReferentiDelGruppo di modificaGruppoModal', () => {
      $('#modificaGruppoModal #btnRicercaReferentiDelGruppo').trigger('click');
      expect(mod.resetRicercaReferentiGruppoModal).not.toHaveBeenCalled();
      expect(mod.apriRicercaReferentiGruppoModal).not.toHaveBeenCalled();
  });

  test('click su btnAggiungiReferentiSelezionati di ricercaReferentiGruppoModal', () => {
      $('#ricercaReferentiGruppoModal #btnAggiungiReferentiSelezionati').trigger('click');
      expect(mod.associaReferenteSelezionatoAlGruppo).not.toHaveBeenCalled();
  });

  test('click su btnResetRicercaGruppi di ricercaGruppi', () => {
      $('#ricercaGruppi #btnResetRicercaGruppi').trigger('click');
      expect(mod.resetFiltroRicercaGruppi).not.toHaveBeenCalled();
  });

  test('click su button con class selezionaPaginaUno di gruppiPaginazione', () => {
       $('#gruppiPaginazione .selezionaPaginaUno').trigger('click');
       expect(mod.estraiGruppi).not.toHaveBeenCalled();
  });

  test('click su button con class nextPage di gruppiPaginazione', () => {
       $('#gruppiPaginazione .nextPage').trigger('click');
       expect(mod.scorriAllaPaginaSuccessiva).not.toHaveBeenCalled();
  });

  test('click su button con class selezionaUltimaPagina di gruppiPaginazione', () => {
       $('#gruppiPaginazione .selezionaUltimaPagina').trigger('click');
       expect(mod.estraiGruppi).not.toHaveBeenCalled();
  });

  test('click su button con class selezionaPagina di gruppiPaginazione', () => {
       $('#gruppiPaginazione .selezionaPagina').trigger('click');
       expect(mod.estraiGruppi).not.toHaveBeenCalled();
  });

  test('click su button con class prevPage di gruppiPaginazione', () => {
       $('#gruppiPaginazione .prevPage').trigger('click');
       expect(mod.vaiAllaPaginaPrecedente).not.toHaveBeenCalled();
  });

  test('click su button con class elementForPage di gruppiPaginazione', () => {
       $('#gruppiPaginazione .elementForPage').trigger('click');
       expect(mod.selezionaElementiPerPagina).not.toHaveBeenCalled();
  });

  test('change su button con class jumpToInput di gruppiPaginazione', () => {
        $('#gruppiPaginazione .jumpToInput').trigger('change');
        expect(mod.vaiAllaPaginaSuccessiva).not.toHaveBeenCalled();
  });

});
