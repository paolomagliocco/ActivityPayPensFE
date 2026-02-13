const {inizializzaVariabili, gestisciEventiClickPulsanti, resettaFormRicerca,
       creaElementoPaginazione, creaIntestazioneTabella, verificaPresenzaAllegatoConInserimentoAllaMail,
       riempiTabellaConListaDiEmail, aggiornaTabellaStoricoEmail, ricercaStoricoEmail, aggiungiControlliPaginazione} = require('../js/amministratore/gestione-storico-email/gestione-storico-email');

// Configura il test
describe('inizializzaVariabili', () => {
  beforeEach(() => {
    // Imposta l'HTML del body
    document.body.innerHTML = `
      <div id="contextPathHolder" data-contextPath="/testPath"></div>
    `;

    // Inizializza le variabili globali
    global.contextPath = '/testPath';
    global.paginaCorrenteStoricoEmail = 1;
    global.elementiPerPaginaSelezionatiStoricoEmail = 10;
  });

  it('dovrebbe inizializzare le variabili correttamente', () => {
    // Chiama la funzione
    inizializzaVariabili();

    // Verifica che le variabili siano state inizializzate correttamente
    expect(global.contextPath).toBe('/testPath');
    expect(global.paginaCorrenteStoricoEmail).toBe(1);
    expect(global.elementiPerPaginaSelezionatiStoricoEmail).toBe(10);
  });
});



describe('gestisciEventiClickPulsanti', () => {
    let buttonResetStoricoMail;
    let buttonRicercaStoricoMail;

    beforeEach(() => {
        // Carica il file HTML
    document.body.innerHTML = `
       <button id="btnRicercaStoricoEmail">Cerca</button>
       <button id="btnResetStoricoEmail">Reset</button>
       <div id="collapse-ricerca-mail">
           <div id="txtMittenteStoricoMail">Paolo</div>
           <div id="txtDestinatarioAStoricoMail"></div>
           <div id="txtDestinatarioCCStoricoMail"></div>
           <div id="txtDestinatarioCCNStoricoMail"></div>
           <div id="txtOggettoStoricoMail"></div>
           <div id="txtTestoStoricoMail"></div>
           <div id="txtTimestampInizioStoricoMail"></div>
           <div id="selectEsitoInvioStoricoMail"></div>
       </div>
    `;
        // Pulizia dei mock
        jest.clearAllMocks();
        buttonResetStoricoMail = document.getElementById('btnResetStoricoEmail');
        buttonRicercaStoricoMail = document.getElementById('btnRicercaStoricoEmail');
        gestisciEventiClickPulsanti();
    });

    test('Resetta i campi del filtro di ricerca per le mail', () => {
        // Simula un evento click
        buttonResetStoricoMail.click();
        expect(buttonResetStoricoMail.textContent).toBe('Reset');
        expect($("#collapse-ricerca-mail #txtMittenteStoricoMail").val()).toBe("");
    });

    test('Consente di cercare le attività per Titolo e Descrizione', () => {
        // Mock delle altre funzioni che vengono chiamate nella funzione da testare
        global.spinnerShowOn = jest.fn();
        global.spinnerShowOff = jest.fn();
        global.CONTEXT_PATH = '';

        // Simula un evento click
        buttonRicercaStoricoMail.click();
        expect(buttonRicercaStoricoMail.textContent).toBe('Cerca');
    });

 });



 // Configura il test
 describe('resettaFormRicerca', () => {
   beforeEach(() => {
     // Imposta l'HTML del body
     document.body.innerHTML = `
       <input id="txtMittenteStoricoMail" value="test1">
       <input id="txtDestinatarioAStoricoMail" value="test2">
       <input id="txtDestinatarioCCStoricoMail" value="test3">
       <input id="txtDestinatarioCCNStoricoMail" value="test4">
       <input id="txtOggettoStoricoMail" value="test5">
       <input id="txtTestoStoricoMail" value="test6">
     `;
   });

   it('dovrebbe resettare tutti i campi del form', () => {
     // Chiama la funzione
     resettaFormRicerca();

     // Verifica che i campi siano stati resettati correttamente
     expect($("#txtMittenteStoricoMail").val()).toBe('');
     expect($("#txtDestinatarioAStoricoMail").val()).toBe('');
     expect($("#txtDestinatarioCCStoricoMail").val()).toBe('');
     expect($("#txtDestinatarioCCNStoricoMail").val()).toBe('');
     expect($("#txtOggettoStoricoMail").val()).toBe('');
     expect($("#txtTestoStoricoMail").val()).toBe('');
   });
 });


describe('creaElementoPaginazione', () => {
  it('dovrebbe creare un elemento di paginazione attivo', () => {
    const result = creaElementoPaginazione(true, 1, '1');
    const expected = '<li class="page-item "> <a class="page-link" href="#" data-page="1">1</a> </li>';
    expect(result.replace(/\s+/g, ' ')).toEqual(expected.replace(/\s+/g, ' '));
  });
 });


 describe('creaIntestazioneTabella', () => {
   it('dovrebbe creare una tabella con intestazioni specifiche', () => {
     const expected = `
       <table class="table">
         <thead class="bg-primary">
           <tr>
             <th>Mittente</th>
             <th>Destinatario A</th>
             <th>Destinatario CC</th>
             <th>Destinatario CCN</th>
             <th>Oggetto</th>
             <th>Testo</th>
             <th>Data Invio</th>
             <th>Esito Invio</th>
             <th>Allegati</th>
           </tr>
         </thead><tbody>
       `.replace(/\s+/g, ''); // Rimuovi gli spazi bianchi per confronto

     const result = creaIntestazioneTabella().replace(/\s+/g, ''); // Rimuovi gli spazi bianchi per confronto
     expect(result).toEqual(expected);
   });
 });



 // Mock del metodo atob per decodificare base64
 global.atob = (str) => Buffer.from(str, 'base64').toString('binary');

 // Mock del metodo URL.createObjectURL
 global.URL.createObjectURL = jest.fn(() => 'mockedUrl');

 describe('verificaPresenzaAllegatoConInserimentoAllaMail', () => {
   it('dovrebbe aggiungere link per gli allegati se presenti', () => {
     const email = {
       allegatoList: [
         {
           byteArray: 'SGVsbG8gV29ybGQ=', // "Hello World" in base64
           contentType: 'text/plain',
           nomeFile: 'test.txt'
         }
       ]
     };
     let tableHtml = '';

     const result = verificaPresenzaAllegatoConInserimentoAllaMail(email, tableHtml);
     expect(result).toContain('<a href="mockedUrl" download="test.txt">Allegato 1</a><br>');
   });

   it('dovrebbe restituire "Nessun allegato" se non ci sono allegati', () => {
     const email = {
       allegatoList: []
     };
     let tableHtml = '';

     const result = verificaPresenzaAllegatoConInserimentoAllaMail(email, tableHtml);
     expect(result).toBe('Nessun allegato');
   });
 });


 describe('riempiTabellaConListaDiEmail', () => {
   it('dovrebbe generare correttamente l\'HTML della tabella per una lista di email', () => {
     const emailList = [
       {
         mittente: 'test@example.com',
         destinatarioMailA: 'dest1@example.com',
         destinatarioMailCC: 'cc1@example.com',
         destinatarioMailCCN: 'ccn1@example.com',
         oggetto: 'Test Email',
         testo: 'Questo è un testo di test',
         esitoInvio: true,
         allegatoList: [{ byteArray: 'base64data', contentType: 'text/plain', nomeFile: 'test.txt' }]
       },
       {
         mittente: 'test2@example.com',
         destinatarioMailA: 'dest2@example.com',
         destinatarioMailCC: 'cc2@example.com',
         destinatarioMailCCN: 'ccn2@example.com',
         oggetto: 'Seconda Email',
         testo: 'Questo è un altro testo di test',
         esitoInvio: false,
         allegatoList: []
       }
     ];

     let tableHtml = '';
     const result = riempiTabellaConListaDiEmail(emailList, tableHtml);

     expect(result).toContain('<td>test@example.com</td>');
     expect(result).toContain('<td>dest1@example.com</td>');
     expect(result).toContain('<td>cc1@example.com</td>');
     expect(result).toContain('<td>ccn1@example.com</td>');
     expect(result).toContain('<td>Test Email</td>');
     expect(result).toContain('<td>Questo è un testo di test</td>');
     expect(result).toContain('<td>Successo</td>');

     expect(result).toContain('<td>test2@example.com</td>');
     expect(result).toContain('<td>dest2@example.com</td>');
     expect(result).toContain('<td>cc2@example.com</td>');
     expect(result).toContain('<td>ccn2@example.com</td>');
     expect(result).toContain('<td>Seconda Email</td>');
     expect(result).toContain('<td>Questo è un altro testo di test</td>');
     expect(result).toContain('<td>Fallito</td>');
     expect(result).toContain('Nessun allegato');
   });
 });


 global.aggiungiControlliPaginazione = jest.fn();

 describe('aggiornaTabellaStoricoEmail', () => {
   beforeEach(() => {
     document.body.innerHTML = '<div id="listaStoricoMail"></div>';
   });

   it('dovrebbe aggiornare correttamente la tabella con le email', () => {
     const paginatedResponse = {
       content: [
         { mittente: 'test1@example.com' },
         { mittente: 'test2@example.com' }
       ],
       totalPages: 5
     };

     aggiornaTabellaStoricoEmail(paginatedResponse);

     const tableHtml = $('#listaStoricoMail').html();
     expect(tableHtml).toContain('table');
     expect(tableHtml).toContain('</tbody></table>');
     expect(tableHtml).toContain('<td>test1@example.com</td>');
     expect(tableHtml).toContain('<td>test2@example.com</td>');
   });
 });


describe('ricercaStoricoEmail', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <input id="txtMittenteStoricoMail" value="mittente">
      <input id="txtDestinatarioAStoricoMail" value="destinatarioA">
      <input id="txtDestinatarioCCStoricoMail" value="destinatarioCC">
      <input id="txtDestinatarioCCNStoricoMail" value="destinatarioCCN">
      <input id="txtOggettoStoricoMail" value="oggetto">
      <input id="txtTestoStoricoMail" value="testo">
      <input id="txtTimestampInizioStoricoMail" value="2022-01-01">
      <input id="txtTimestampFineStoricoMail" value="2022-12-31">
      <select id="selectEsitoInvioStoricoMail">
        <option value="SUCCESS">Success</option>
      </select>
      <div id="listaStoricoMail"></div>
    `;
    global.paginaCorrenteStoricoEmail = 1;
    global.elementiPerPaginaSelezionatiStoricoEmail = 10;
    global.spinnerShowOn = jest.fn();
    global.spinnerShowOff = jest.fn();
    global.aggiornaTabellaStoricoEmail = jest.fn();
    global.CONTEXT_PATH = '/testPath';
  });

  it('dovrebbe fare una chiamata AJAX e aggiornare la tabella', async () => {
    const mockResponse = { content: [], totalPages: 1 };

    jest.spyOn($, 'ajax').mockImplementation(({ success }) => {
      success(mockResponse);
    });

    ricercaStoricoEmail();

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();
  });

  it('dovrebbe gestire un errore nella chiamata AJAX', async () => {
    const mockError = new Error('Errore nella ricerca');

    jest.spyOn($, 'ajax').mockImplementation(({ error }) => {
      error(null, 'error', mockError.message);
    });

    console.error = jest.fn();

    ricercaStoricoEmail();

    expect(spinnerShowOn).toHaveBeenCalled();
    expect(spinnerShowOff).toHaveBeenCalled();
    expect(console.error).toHaveBeenCalledWith('Errore nella ricerca: Errore nella ricerca');
  });
});



describe('aggiungiControlliPaginazione', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="paginationControls"></div>';
    global.creaElementoPaginazione = jest.fn((attivo, pagina, testo, corrente) => {
      return `<li class="page-item ${!attivo ? 'disabled' : ''} ${corrente ? 'active' : ''}">
                <a class="page-link" href="#" data-page="${pagina}">${testo}</a>
              </li>`;
    });
    global.ricercaStoricoEmail = jest.fn();
    global.paginaCorrenteStoricoEmail = 3;
  });

  it('dovrebbe creare correttamente l\'HTML di paginazione', () => {
    aggiungiControlliPaginazione(5, 2);

    expect($('#paginationControls').html()).toContain('<ul class="pagination justify-content-center">');
    expect($('#paginationControls').html()).toContain('data-page="2"');
    expect($('#paginationControls').html()).toContain('data-page="0"');
    expect($('#paginationControls').html()).toContain('data-page="4"');
  });

  it('dovrebbe gestire correttamente il click sugli elementi di paginazione', () => {
    aggiungiControlliPaginazione(5, 2);

    $('.pagination a[data-page="3"]').trigger('click');

    expect(paginaCorrenteStoricoEmail).toBe(3);
  });
});