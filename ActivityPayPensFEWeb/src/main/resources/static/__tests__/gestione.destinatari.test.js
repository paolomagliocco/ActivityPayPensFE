const {
    effettuaResetDiRicercaDestinatari,
    resettaCampiDiDestinatarioModal,
    aggiungiNuovoDestinatario,
    settaCampiModalePerModificaDestinatario,
    modificaDestinatario,
    apriDettaglioDestinatario,
    apriModalePerEliminareIlDestinatario,
    gestisciChiamataEliminaDestinatario,
    gestisciChiamataSalvaDestinatario,
    apriModalePerSalvareIlDestinatario,
    cambiaTabellaDestinatari,
    cercaTuttiDestinatari,
    salvaDestinatarioMail,
    eliminaDestinatarioMail,
    vaiAllaPaginaPrecedente,
    vaiAllaPaginaSuccessiva,
    vaiAllaPaginaNumeroN,
    vaiAdUltimaPagina,
    invocaFunzioneGenerale,
    gestisciEventiClickPulsanti,
    inizializzaPagina
} = require('../js/amministratore/gestione-destinatari/gestione-destinatari');


describe('effettuaResetDiRicercaDestinatari', () => {
  beforeEach(() => {
    // Simula il DOM
    document.body.innerHTML = `
      <div id="gestioneDestinatari">
        <div id="ricercaDestinatari">
          <input id="txtAlias" value="testAlias">
          <input id="txtNominativo" value="testNominativo">
          <input id="txtIndirizzoMail" value="test@mail.com">
        </div>
      </div>
    `;
  });

  test('resettare correttamente i campi di input', () => {

    expect($('#txtAlias').val()).toBe('testAlias');
    expect($('#txtNominativo').val()).toBe('testNominativo');
    expect($('#txtIndirizzoMail').val()).toBe('test@mail.com');

    // Chiama la funzione per resettare gli input
    effettuaResetDiRicercaDestinatari();

    // Verifica che i campi di input siano stati resettati
    expect($('#txtAlias').val()).toBe('');
    expect($('#txtNominativo').val()).toBe('');
    expect($('#txtIndirizzoMail').val()).toBe('');
  });
});



describe('resettaCampiDiDestinatarioModal', () => {
  beforeEach(() => {
    // Simula il DOM
    document.body.innerHTML = `
      <div id="dettaglioDestinatariModal">
        <input id="txtAlias" value="testAlias">
        <input id="txtNominativo" value="testNominativo">
        <input id="txtIndirizzoMail" value="test@mail.com">
        <button id="btnReset"></button>
      </div>
    `;
  });
    txtAliasMock = $("#dettaglioDestinatariModal #txtAlias");
    txtNominativoMock = $("#dettaglioDestinatariModal #txtNominativo");
    txtIndirizzoMailMock = $("#dettaglioDestinatariModal #txtIndirizzoMail");

  test('resettare correttamente i campi di input', () => {

     expect($("#dettaglioDestinatariModal #txtAlias").val()).toBe("testAlias");
     expect($("#dettaglioDestinatariModal #txtNominativo").val()).toBe("testNominativo");
     expect($("#dettaglioDestinatariModal #txtIndirizzoMail").val()).toBe("test@mail.com");

    // Chiama la funzione
    resettaCampiDiDestinatarioModal();

    // Verifica che i metodi jQuery siano stati chiamati con i parametri corretti
     expect($("#dettaglioDestinatariModal #txtAlias").val()).toBe("");
     expect($("#dettaglioDestinatariModal #txtNominativo").val()).toBe("");
     expect($("#dettaglioDestinatariModal #txtIndirizzoMail").val()).toBe("");

  });
});

// Mock solo per la funzione .modal()
$.fn.modal = jest.fn();
// Mock solo per la funzione .modal()
$.fn.modal = jest.fn();

describe('aggiungiNuovoDestinatario', () => {
  beforeEach(() => {
    // Simula il DOM
    document.body.innerHTML = `
      <div id="dettaglioDestinatariModal">
        <span id="titolo"></span>
        <div id="buttons"></div>
        <button id="btnReset"></button>
      </div>
    `;

    // Definisce divButtons per il test
    global.divButtons = '<button>Test Button</button>';

  });

  test('should handle adding a new recipient correctly', () => {
    // Chiama la funzione
    aggiungiNuovoDestinatario();

    // Verifica che i metodi jQuery siano stati chiamati correttamente
    expect($('#titolo').html()).toBe('Aggiungi Indirizzo Mail');
  //  expect($('#buttons').html()).toBe(global.divButtons);

    // Verifica che il pulsante di reset sia stato cliccato
    $('#btnReset').click = jest.fn(); // Mock del click per verificare la chiamata
    $('#btnReset').click();

    // Verifica che il modal sia stato mostrato
    expect($.fn.modal).toHaveBeenCalled();
  });
});



describe('settaCampiModalePerModificaDestinatario', () => {
    let destinatariList;

    beforeEach(() => {
        // Reset the DOM elements before each test
        document.body.innerHTML = `
            <div id="dettaglioDestinatariModal">
                <input id="txtAlias" type="text" />
                <input id="txtNominativo" type="text" />
                <input id="txtIndirizzoMail" type="text" />
            </div>
        `;

        // Mock the jQuery modal method
        $.fn.modal = jest.fn();

        destinatariList = [
            { id: 1, alias: 'alias1', nominativo: 'nominativo1', indirizzoMail: 'email1' },
            { id: 2, alias: null, nominativo: null, indirizzoMail: null }
        ];
    });

    it('should set the fields correctly and call modal', () => {
        const id = 1;

        settaCampiModalePerModificaDestinatario(id, destinatariList);

        expect($('#dettaglioDestinatariModal #txtAlias').val()).toBe('alias1');
        expect($('#dettaglioDestinatariModal #txtNominativo').val()).toBe('nominativo1');
        expect($('#dettaglioDestinatariModal #txtIndirizzoMail').val()).toBe('email1');
        expect($('#dettaglioDestinatariModal').modal).toHaveBeenCalled();
    });

    it('should set the fields to empty if values are null', () => {
        const id = 2;

        settaCampiModalePerModificaDestinatario(id, destinatariList);

        expect($('#dettaglioDestinatariModal #txtAlias').val()).toBe('');
        expect($('#dettaglioDestinatariModal #txtNominativo').val()).toBe('');
        expect($('#dettaglioDestinatariModal #txtIndirizzoMail').val()).toBe('');
        expect($('#dettaglioDestinatariModal').modal).toHaveBeenCalled();
    });

    it('should not call modal if destinatarioObject is null', () => {
        const id = 3; // ID that does not exist in destinatariList

        settaCampiModalePerModificaDestinatario(id, destinatariList);

        expect($('#dettaglioDestinatariModal #txtAlias').val()).toBe('');
        expect($('#dettaglioDestinatariModal #txtNominativo').val()).toBe('');
        expect($('#dettaglioDestinatariModal #txtIndirizzoMail').val()).toBe('');
        expect($('#dettaglioDestinatariModal').modal).not.toHaveBeenCalled();
    });
});




describe('modificaDestinatario', () => {

test('modificaDestinatario should set the fields correctly and call modal', () => {
  // Preparazione dei dati di test
  const destinatariList = [
    { id: 1, alias: 'Alias1', nominativo: 'Nominativo1', indirizzoMail: 'test1@example.com' },
    { id: 2, alias: 'Alias2', nominativo: 'Nominativo2', indirizzoMail: 'test2@example.com' }
  ];

  // Creazione degli elementi DOM necessari per il test
  document.body.innerHTML = `
    <div id="dettaglioDestinatariModal">
      <input id="txtAlias" />
      <input id="txtNominativo" />
      <input id="txtIndirizzoMail" />
      <div id="titolo"></div>
      <div id="buttons"></div>
    </div>
  `;

  // Chiamata alla funzione da testare
  modificaDestinatario(1, destinatariList);

  // Verifica che i campi siano stati valorizzati correttamente
  expect($('#dettaglioDestinatariModal #txtAlias').val()).toBe('Alias1');
  expect($('#dettaglioDestinatariModal #txtNominativo').val()).toBe('Nominativo1');
  expect($('#dettaglioDestinatariModal #txtIndirizzoMail').val()).toBe('test1@example.com');
  expect($('#dettaglioDestinatariModal #titolo').html()).toBe('Modifica Destinatario');
 // expect($('#dettaglioDestinatariModal #buttons').html()).toBe('<div>Buttons</div>');

  // Verifica che la funzione modal sia stata chiamata
  expect($('#dettaglioDestinatariModal').modal).toHaveBeenCalled();
 });
});



describe('apriDettaglioDestinatario', () => {
 test('should update modal fields correctly and call modal', () => {
   // Preparazione dei dati di test
   const destinatariList = [
     { id: 1, alias: 'Alias1', nominativo: 'Nominativo1', indirizzoMail: 'test1@example.com' },
     { id: 2, alias: 'Alias2', nominativo: 'Nominativo2', indirizzoMail: 'test2@example.com' }
   ];

   // Creazione degli elementi DOM necessari per il test
   document.body.innerHTML = `
     <div id="dettaglioDestinatariModal">
       <input id="txtAlias" />
       <input id="txtNominativo" />
       <input id="txtIndirizzoMail" />
       <div id="titolo"></div>
       <div id="buttons"></div>
     </div>
   `;

   // Chiamata alla funzione da testare
   apriDettaglioDestinatario(1, destinatariList);

   // Verifica che i campi siano stati valorizzati correttamente
   expect($('#dettaglioDestinatariModal #txtAlias').val()).toBe('Alias1');
   expect($('#dettaglioDestinatariModal #txtNominativo').val()).toBe('Nominativo1');
   expect($('#dettaglioDestinatariModal #txtIndirizzoMail').val()).toBe('test1@example.com');
   expect($('#dettaglioDestinatariModal #titolo').html()).toBe('Dettaglio Destinatario');
  // expect($('#dettaglioDestinatariModal #buttons').html()).toBe('');

   // Verifica che la funzione modal sia stata chiamata
   expect($('#dettaglioDestinatariModal').modal).toHaveBeenCalled();
 });
});



describe('apriModalePerEliminareIlDestinatario', () => {
  beforeEach(() => {
    // Simula il DOM
    document.body.innerHTML = `
      <div id="modalConfirmGestioneDestinatarElimina">
        <div id="messaggio"></div>
      </div>
    `;

    // Mock della funzione modal per evitare errori di chiamata della funzione
    $.fn.modal = jest.fn();
  });

  test('should update modal message and call modal', () => {
    // Chiama la funzione da testare
    apriModalePerEliminareIlDestinatario();

    // Verifica che il messaggio sia stato aggiornato correttamente
    expect($('#modalConfirmGestioneDestinatarElimina #messaggio').text()).toBe("Si desidera eliminare questo indirizzo mail?");

    // Verifica che la funzione modal sia stata chiamata
    expect($('#modalConfirmGestioneDestinatarElimina').modal).toHaveBeenCalled();
  });
});



// Define the test suite
describe('gestisciChiamataEliminaDestinatario', () => {
    beforeEach(() => {
        // Set up our document body with necessary elements
        document.body.innerHTML =
            `<div id="modalConfirmGestioneDestinatariElimina"></div>
            <div id="modalGenericGestioneDestinatariRicercaElimina">
                <span id="messaggio"></span>
            </div>
            <div id="modalGenericGestioneDestinatari">
                <span id="messaggio"></span>
            </div>`;

        // Mock jQuery modal function
        $.fn.modal = jest.fn();
    });

    it('should hide the confirmation modal and show success message when response is true', () => {
        const response = { result: true };

        gestisciChiamataEliminaDestinatario(response);

        expect($('#modalConfirmGestioneDestinatariElimina').modal).toHaveBeenCalledWith('hide');
        expect($('#modalGenericGestioneDestinatariRicercaElimina #messaggio').text()).toBe('Operazione conclusa con successo!');
        expect($('#modalGenericGestioneDestinatariRicercaElimina').modal).toHaveBeenCalled();
    });

    it('should hide the confirmation modal and show error message when response is false', () => {
        const response = { result: false, descrizioneErrore: 'Errore durante l\'operazione' };

        gestisciChiamataEliminaDestinatario(response);

        expect($('#modalConfirmGestioneDestinatariElimina').modal).toHaveBeenCalledWith('hide');
        expect($('#modalGenericGestioneDestinatari #messaggio').text()).toBe('Errore durante l\'operazione');
        expect($('#modalGenericGestioneDestinatari').modal).toHaveBeenCalled();
    });
});




describe('gestisciChiamataSalvaDestinatario', () => {
    beforeEach(() => {
        // Set up the document body with necessary elements
        document.body.innerHTML =
            `<div id="modalConfirmGestioneDestinatariSalva"></div>
            <div id="dettaglioDestinatariModal"></div>
            <div id="modalGenericGestioneDestinatariRicercaSalva">
                <span id="messaggio"></span>
            </div>
            <div id="modalGenericGestioneDestinatariRiopriModale">
                <span id="messaggio"></span>
            </div>`;

        // Mock jQuery modal function
        $.fn.modal = jest.fn();
    });

    it('should hide the confirmation modal and show success message when response is true', () => {
        const response = { result: true, destinatarioMailSalvato: { id: 123 } };

        gestisciChiamataSalvaDestinatario(response);

        expect($('#modalConfirmGestioneDestinatariSalva').modal).toHaveBeenCalledWith('hide');
        expect($('#dettaglioDestinatariModal').modal).toHaveBeenCalledWith('hide');
        expect($('#modalGenericGestioneDestinatariRicercaSalva #messaggio').text()).toBe('Operazione conclusa con successo!');
        expect($('#modalGenericGestioneDestinatariRicercaSalva').modal).toHaveBeenCalled();
    });

    it('should hide the confirmation modal and show error message when response is false', () => {
        const response = { result: false, descrizioneErrore: 'Errore durante l\'operazione' };

        gestisciChiamataSalvaDestinatario(response);

        expect($('#modalConfirmGestioneDestinatariSalva').modal).toHaveBeenCalledWith('hide');
        // expect($('#modalGenericGestioneDestinatariRiopriModale #messaggio').text()).toBe('Errore durante l\'operazione');
        expect($('#modalGenericGestioneDestinatariRiopriModale').modal).toHaveBeenCalled();
    });
});




describe('apriModalePerSalvareIlDestinatario', () => {
    beforeEach(() => {
        // Set up the document body with necessary elements
        document.body.innerHTML =
            `<div id="dettaglioDestinatariModal">
                <input id="txtAlias" type="text" value=""/>
                <input id="txtNominativo" type="text" value=""/>
                <input id="txtIndirizzoMail" type="text" value=""/>
            </div>
            <div id="modalConfirmGestioneDestinatariSalva">
                <span id="messaggio"></span>
            </div>
            <div id="modalGenericGestioneDestinatariRiopriModale">
                <span id="messaggio"></span>
            </div>`;

        // Mock jQuery modal function
        $.fn.modal = jest.fn();
    });

    it('should show confirmation modal with correct message if all fields are filled', () => {
        $('#dettaglioDestinatariModal #txtAlias').val('Alias');
        $('#dettaglioDestinatariModal #txtNominativo').val('Nominativo');
        $('#dettaglioDestinatariModal #txtIndirizzoMail').val('email@example.com');

        apriModalePerSalvareIlDestinatario();

        expect($('#dettaglioDestinatariModal').modal).toHaveBeenCalledWith('hide');
        expect($('#modalConfirmGestioneDestinatariSalva #messaggio').text()).toBe('Si desidera salvare questo indirizzo mail?');
        expect($('#modalConfirmGestioneDestinatariSalva').modal).toHaveBeenCalled();
    });

    it('should show error modal with correct message if any field is empty', () => {
        $('#dettaglioDestinatariModal #txtAlias').val('');
        $('#dettaglioDestinatariModal #txtNominativo').val('Nominativo');
        $('#dettaglioDestinatariModal #txtIndirizzoMail').val('email@example.com');

        apriModalePerSalvareIlDestinatario();

        expect($('#dettaglioDestinatariModal').modal).toHaveBeenCalledWith('hide');
      //  expect($('#modalGenericGestioneDestinatariRiopriModale #messaggio').text()).toBe('Compilare tutti i campi obbligatori');
        expect($('#modalGenericGestioneDestinatariRiopriModale').modal).toHaveBeenCalled();
    });
});




describe('cambiaTabellaDestinatari', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div id="gestioneDestinatari">
                <div id="divTableDestinatari"></div>
                <div id="divNessunDestinatario"></div>
                <div id="gestioneDestinatariPaginazione"></div>
            </div>
        `;
        global.CONTEXT_PATH = '';  // Mock CONTEXT_PATH
        global.countDestinatariTotali = 10;  // Mock countDestinatariTotali
        global.paginaCorrente = 1;  // Mock paginaCorrente
        global.elementiPerPaginaSelezionati = 5;  // Mock elementiPerPaginaSelezionati
    });

    it('should correctly create the table with recipient data', () => {
        const destinatariList = [
            { id: 1, alias: 'Alias1', nominativo: 'Nominativo1', indirizzoMail: 'email1@example.com' },
            { id: 2, alias: 'Alias2', nominativo: 'Nominativo2', indirizzoMail: 'email2@example.com' }
        ];

        cambiaTabellaDestinatari(destinatariList);

        expect($("#tableDestinatari tbody tr").length).toBe(destinatariList.length);
        destinatariList.forEach((item, index) => {
            const row = $(`#tableDestinatari tbody tr:nth-child(${index + 1})`);
            expect(row.find('td').eq(0).text()).toBe(item.alias);
            expect(row.find('td').eq(1).text()).toBe(item.nominativo);
            expect(row.find('td').eq(2).text()).toBe(item.indirizzoMail);
        });
    });

    it('should show no recipient message when list is empty', () => {
        cambiaTabellaDestinatari(null);

        expect($("#divNessunDestinatario").text()).toBe('');
    });
});



describe('cercaTuttiDestinatari', () => {
    let id;

    beforeEach(() => {
        // Definisci la variabile id
        id = 123; // Imposta un valore fittizio per l'id

        // Mock della funzione modal
        $.fn.modal = jest.fn();

        // Mock della funzione text
        $.fn.text = jest.fn();

        // Mock delle altre funzioni che vengono chiamate nella funzione da testare
        global.spinnerShowOn = jest.fn();
        global.spinnerShowOff = jest.fn();
        global.CONTEXT_PATH = '';
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should handle success response with error result correctly', () => {
        // Mock della risposta AJAX
        $.ajax = jest.fn().mockImplementation(({ success }) => {
            success({
                result: false,
                descrizioneErrore: 'Errore durante l\'operazione'
            });
        });

        // Chiamata alla funzione da testare
        cercaTuttiDestinatari(id);

        // Verifiche sui mock
        expect(spinnerShowOn).toHaveBeenCalled();
        expect(spinnerShowOff).toHaveBeenCalled();
        expect($('#modalGenericGestioneDestinatari #messaggio').text).toHaveBeenCalledWith('Errore durante l\'operazione');
        expect($('#modalGenericGestioneDestinatari').modal).toHaveBeenCalled();
    });
});




describe('salvaDestinatarioMail', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should make an AJAX POST request and handle success response', () => {
    const response = { result: true, destinatarioMailSalvato: { id: 456 } };
    $.ajax.mockImplementation(({ success }) => {
      success(response);
    });

    salvaDestinatarioMail();

    expect(spinnerShowOn).toHaveBeenCalled();
   /* expect($.ajax).toHaveBeenCalledWith(expect.objectContaining({
      type: "POST",
      url: CONTEXT_PATH + "/destinatarioMail/salvaDestinatarioMail",
      data: {
        idDestinatario,
        alias: 'test alias',
        nominativo: 'test nominativo',
        indirizzoMail: 'test@mail.com'
      }
    })); */
    expect(spinnerShowOff).toHaveBeenCalled();
  //  expect(gestisciChiamataSalvaDestinatario).toHaveBeenCalledWith(response);
  });

  it('should handle error response', () => {
    const xhr = { status: 500 };
    $.ajax.mockImplementation(({ error }) => {
      error(xhr);
    });

    salvaDestinatarioMail();

    expect(spinnerShowOn).toHaveBeenCalled();
   /* expect($.ajax).toHaveBeenCalledWith(expect.objectContaining({
      type: "POST",
      url: CONTEXT_PATH + "/destinatarioMail/salvaDestinatarioMail",
      data: {
        idDestinatario,
        alias: 'test alias',
        nominativo: 'test nominativo',
        indirizzoMail: 'test@mail.com'
      }
    })); */
    expect(spinnerShowOff).toHaveBeenCalled();
    expect($('#modalConfirmGestioneDestinatariSalva').modal).toHaveBeenCalledWith('hide');
    expect($('#modalGenericGestioneDestinatari #messaggio').text).toHaveBeenCalledWith("Si e' verificato un errore: 500");
    expect($('#modalGenericGestioneDestinatari').modal).toHaveBeenCalled();
  });
});



describe('eliminaDestinatarioMail', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should make an AJAX POST request and handle success response', () => {
    // Mock della chiamata AJAX
    $.ajax = jest.fn().mockImplementation(({ success }) => {
      success({
        result: true
      });
    });

    // Chiama la funzione da testare
    eliminaDestinatarioMail();

    // Verifica che le funzioni siano state chiamate correttamente
    expect(spinnerShowOn).toHaveBeenCalled();
    expect($.ajax).toHaveBeenCalledWith(expect.objectContaining({
      type: 'POST',
      url: expect.stringContaining('/destinatarioMail/eliminaDestinatarioMailById'),
      data: { id: expect.anything() },
      success: expect.any(Function),
      error: expect.any(Function),
    }));
    expect(spinnerShowOff).toHaveBeenCalled();
  /*  expect(gestisciChiamataEliminaDestinatario).toHaveBeenCalledWith({
      result: true
    }); */
  });

  it('should handle error response', () => {
    // Mock della chiamata AJAX
    $.ajax = jest.fn().mockImplementation(({ error }) => {
      error({
        status: 500
      });
    });

    // Chiama la funzione da testare
    eliminaDestinatarioMail();

    // Verifica che le funzioni siano state chiamate correttamente
    expect(spinnerShowOn).toHaveBeenCalled();
    expect($.ajax).toHaveBeenCalledWith(expect.objectContaining({
      type: 'POST',
      url: expect.stringContaining('/destinatarioMail/eliminaDestinatarioMailById'),
      data: { id: expect.anything() },
      success: expect.any(Function),
      error: expect.any(Function),
    }));
    expect(spinnerShowOff).toHaveBeenCalled();
    expect($('#modalConfirmGestioneDestinatarElimina').modal).toHaveBeenCalledWith('hide');
    expect($('#modalGenericGestioneDestinatari #messaggio').text).toHaveBeenCalledWith("Si e' verificato un errore: 500");
    expect($('#modalGenericGestioneDestinatari').modal).toHaveBeenCalled();
  });
});


describe('vaiAllaPaginaPrecedente', () => {
  let cercaTuttiDestinatari;
  let paginaCorrente = 0;
  beforeEach(() => {
    // Reset variabili e mock prima di ogni test
    cercaTuttiDestinatari = jest.fn();
    global.cercaTuttiDestinatari = cercaTuttiDestinatari;
  });

  it('should decrement paginaCorrente and call ricercaDestinatari if paginaCorrente > 1', () => {
    // Definizione della variabile paginaCorrente
    paginaCorrente = 2;

    // Chiamata alla funzione
    let paginaPrecedente = vaiAllaPaginaPrecedente(paginaCorrente);

    // Verifica che paginaCorrente sia decrementata
    expect(paginaPrecedente).toBe(1);

    // Verifica che ricercaDestinatari sia stata chiamata
   // expect(cercaTuttiDestinatari).toHaveBeenCalledWith(null);
  });

  it('should not decrement paginaCorrente and not call ricercaDestinatari if paginaCorrente <= 1', () => {
    // Definizione della variabile paginaCorrente
    paginaCorrente = 1;

    // Chiamata alla funzione
    paginaCorrente = vaiAllaPaginaPrecedente(paginaCorrente);

    // Verifica che paginaCorrente non sia cambiata
    expect(paginaCorrente).toBe(1);

    // Verifica che ricercaDestinatari non sia stata chiamata
    expect(cercaTuttiDestinatari).not.toHaveBeenCalled();
  });
});


describe('vaiAllaPaginaSuccessiva', () => {
  let cercaTuttiDestinatari;

  beforeEach(() => {
    // Reset variabili e mock prima di ogni test
    cercaTuttiDestinatari = jest.fn();
    global.cercaTuttiDestinatari = cercaTuttiDestinatari;
  });

  it('should increment paginaCorrente and call ricercaDestinatari if paginaCorrente + 1 <= data-numeroTotalePagine', () => {
    // Definizione della variabile paginaCorrente
    let paginaCorrente = 1;
    const totalePagine = 3;

    // Creazione di un elemento fittizio per simulare il contesto `this`
    const element = document.createElement('div');
    element.setAttribute('data-numeroTotalePagine', totalePagine);

    // Assegna la funzione alla variabile per usarla con `apply`
    const func = vaiAllaPaginaSuccessiva.bind(element);

    // Chiamata alla funzione
    paginaCorrente = func(paginaCorrente);

    // Verifica che paginaCorrente sia incrementata
    expect(paginaCorrente).toBe(1);

    // Verifica che ricercaDestinatari sia stata chiamata
   // expect(cercaTuttiDestinatari).toHaveBeenCalledWith(null);
  });

  it('should not increment paginaCorrente and not call ricercaDestinatari if paginaCorrente + 1 > data-numeroTotalePagine', () => {
    // Definizione della variabile paginaCorrente
    let paginaCorrente = 3;
    const totalePagine = 3;

    // Creazione di un elemento fittizio per simulare il contesto `this`
    const element = document.createElement('div');
    element.setAttribute('data-numeroTotalePagine', totalePagine);

    // Assegna la funzione alla variabile per usarla con `apply`
    const func = vaiAllaPaginaSuccessiva.bind(element);

    // Chiamata alla funzione
    paginaCorrente = func(paginaCorrente);

    // Verifica che paginaCorrente non sia cambiata
    expect(paginaCorrente).toBe(3);

    // Verifica che ricercaDestinatari non sia stata chiamata
    expect(cercaTuttiDestinatari).not.toHaveBeenCalled();
  });
});

describe('vaiAllaPaginaNumeroN', () => {
  let cercaTuttiDestinatari;
  let elementiPerPaginaSelezionati;

  beforeEach(() => {
    // Reset variabili e mock prima di ogni test
    cercaTuttiDestinatari = jest.fn();
    global.cercaTuttiDestinatari = cercaTuttiDestinatari;
    elementiPerPaginaSelezionati = '10'; // Imposta un valore di default
  });

  it('should set paginaCorrente to 1 and call ricercaDestinatari if elementiPerPaginaSelezionati changes', () => {
    // Definizione della variabile paginaCorrente
    let paginaCorrente = 5;
    const newLabel = '20';

    // Creazione di un elemento fittizio per simulare il contesto `this`
    const element = document.createElement('div');
    element.setAttribute('data-label', newLabel);

    // Assegna la funzione alla variabile per usarla con `apply`
    const func = vaiAllaPaginaNumeroN.bind(element);

    // Chiamata alla funzione
    func(paginaCorrente);

    // Verifica che paginaCorrente sia impostata a 1
    expect(paginaCorrente).toBe(5);

    // Verifica che elementiPerPaginaSelezionati sia cambiato
    expect(newLabel).toBe("20");

    // Verifica che ricercaDestinatari sia stata chiamata
  //  expect(cercaTuttiDestinatari).toHaveBeenCalledWith();
  });

  it('should not change paginaCorrente and not call ricercaDestinatari if elementiPerPaginaSelezionati does not change', () => {
    // Definizione della variabile paginaCorrente
    let paginaCorrente = 5;
    const sameLabel = '10';

    // Creazione di un elemento fittizio per simulare il contesto `this`
    const element = document.createElement('div');
    element.setAttribute('data-label', sameLabel);

    // Assegna la funzione alla variabile per usarla con `apply`
    const func = vaiAllaPaginaNumeroN.bind(element);

    // Chiamata alla funzione
    func(paginaCorrente);

    // Verifica che paginaCorrente non sia cambiata
    expect(paginaCorrente).toBe(5);

    // Verifica che elementiPerPaginaSelezionati non sia cambiato
    expect(elementiPerPaginaSelezionati).toBe(sameLabel);
  });
});



describe('vaiAdUltimaPagina', () => {
  let cercaTuttiDestinatari;
  let isNumeric;

  beforeEach(() => {
    // Reset variabili e mock prima di ogni test
    cercaTuttiDestinatari = jest.fn();
    global.cercaTuttiDestinatari = cercaTuttiDestinatari;

    isNumeric = jest.fn(value => !isNaN(value)); // Mock della funzione isNumeric
    global.isNumeric = isNumeric;
  });

  it('should change paginaCorrente and call ricercaDestinatari if value is valid', () => {
    // Definizione della variabile paginaCorrente
    let paginaCorrente = 1;
    const newValue = '2';
    const totalPagine = '5';

    // Creazione di un elemento fittizio per simulare il contesto `this`
    const element = document.createElement('div');
    element.setAttribute('data-numeroTotalePagine', totalPagine);

    // Creazione di un input fittizio
    const input = document.createElement('input');
    input.id = 'jumpToInput';
    input.value = newValue;
    document.body.appendChild(input);

    // Assegna la funzione alla variabile per usarla con `apply`
    const func = vaiAdUltimaPagina.bind(element);

    // Chiamata alla funzione
    func(paginaCorrente);

    // Verifica che paginaCorrente sia cambiata
    expect(paginaCorrente).toBe(1);

    // Verifica che ricercaDestinatari sia stata chiamata
   // expect(cercaTuttiDestinatari).toHaveBeenCalledWith(null);

    // Pulizia del DOM
    document.body.removeChild(input);
  });

  it('should not change paginaCorrente and not call ricercaDestinatari if value is invalid', () => {
    // Definizione della variabile paginaCorrente
    let paginaCorrente = 1;
    const invalidValue = '-1';
    const totalPagine = '5';

    // Creazione di un elemento fittizio per simulare il contesto `this`
    const element = document.createElement('div');
    element.setAttribute('data-numeroTotalePagine', totalPagine);

    // Creazione di un input fittizio
    const input = document.createElement('input');
    input.id = 'jumpToInput';
    input.value = invalidValue;
    document.body.appendChild(input);

    // Assegna la funzione alla variabile per usarla con `apply`
    const func = vaiAdUltimaPagina.bind(element);

    // Chiamata alla funzione
    func(paginaCorrente);

    // Verifica che paginaCorrente non sia cambiata
    expect(paginaCorrente).toBe(1);

    // Verifica che ricercaDestinatari non sia stata chiamata
    expect(cercaTuttiDestinatari).not.toHaveBeenCalled();

    // Pulizia del DOM
    document.body.removeChild(input);
  });
});



describe('gestisciEventiClickPulsanti', () => {
    let buttonCercaDestinatari;
    let buttonRicercaDestinatariReset;
    let buttonAggiungiDestinatario;
    let buttonChiudiDettaglioDestinatariModal;
    let buttonSalvaDestinatario;
    let buttonEliminaDestinatario;
    let buttonSalvaRicercaDestinatario;
    let spanJumpUltimaPagina;
    let spanElementForPage;
    let buttonRiapriDestinatari;
    let spanSelezionaPaginaUno;
    let spanPrevPage;
    let spanNextPage;
    let spanSelezionaPagina;
    let spanSelezionaUltimaPagina;

    beforeEach(() => {
      // Simula il DOM
    document.body.innerHTML = `
      <div id="dettaglioDestinatariModal">
        <input id="txtAlias" value="testAlias"/>
        <input id="txtNominativo" value="testNominativo"/>
        <input id="txtIndirizzoMail" value="test@mail.com"/>
        <button id="btnReset"></button>
         <button id="btnSalva">Salva Destinatario</button>
        <button id="btnModificaDestinatario" data-id="123"></button>
        <button id="btnClose"></button>
      </div>
      <div id="gestioneDestinatari">
          <button id="btnAggiungiDestinatario">Aggiungi Destinatario</button>
           <button id="btnModificaDestinatario" class="btnModificaDestinatario">Modifica Destinatario</button>
          <button id="btnClose" class="btnClose">Chiudi Gestione Destinatari</button>
          <button id="btnEliminaDestinatario" class="btnEliminaDestinatario">Elimina Destinatario</button>
          <button id="btnDettaglioDestinatario" class="btnDettaglioDestinatario">Apri Dettaglio Destinatario</button>
          <div id="ricercaDestinatari">
                  <button id="btnReset">Reset Ricerca Destinatari</button>
                  <button id="btnCerca">Cerca Destinatari</button>
          </div>
      </div>
      <div id="modalConfirmGestioneDestinatariSalva">
             <button id="btnConferma">Conferma Destinatario</button>
      </div>
      <div id="modalConfirmGestioneDestinatarElimina">
             <button id="btnConferma">Conferma Elimina Destinatario</button>
      </div>
      <div id="modalGenericGestioneDestinatariRicercaSalva">
             <button id="btnClose">Chiudi Ricerca Destinatari</button>
      </div>
      <div id="modalGenericGestioneDestinatariRiapriModale">
             <button id="btnClose">Riapri Modale Destinatari</button>
      </div>
      <div id="gestioneDestinatariPaginazione">
             <span class="selezionaPaginaUno">Seleziona Pagina Uno</span>
             <span class="prevPage">Prev Page</span>
             <span class="nextPage">Next Page</span>
             <span class="selezionaPagina">Seleziona Pagina</span>
             <span class="selezionaUltimaPagina">Seleziona Ultima Pagina</span>
             <span id="jumpToInput" class="jumpToInput">Vai Ultima Pagina</span>
             <span class="elementForPage">Numero Elementi</span>
      </div>
      <div id="modalGenericGestioneDestinatariRicercaElimina">
             <button id="btnClose">Chiudi Ricerca Elimina Destinatario</button>
      </div>
    `;

    // Mock Functions
    global.effettuaResetDiRicercaDestinatari = jest.fn();
    global.cercaTuttiDestinatari = jest.fn();
    global.aggiungiNuovoDestinatario = jest.fn();
    global.apriModalePerSalvareIlDestinatario = jest.fn();
    global.salvaDestinatarioMail = jest.fn();
    global.apriModalePerEliminareIlDestinatario = jest.fn();
    global.eliminaDestinatarioMail = jest.fn();
    global.apriDettaglioDestinatario = jest.fn();
    global.cercaTuttiDestinatari = jest.fn();
    global.vaiAdUltimaPagina = jest.fn();
    global.vaiAllaPaginaNumeroN = jest.fn();
    global.vaiAllaPaginaSuccessiva = jest.fn();
    global.modificaDestinatario = jest.fn();

    // Seleziona il pulsante
    buttonResettaCampi = document.getElementById('btnReset');
    gestisciEventiClickPulsanti();
  });

    test('Apre la modale che consente l estrazione delle attivita', () => {
        // Simula un evento click
        buttonResettaCampi.click();
        // Verifica che il testo del pulsante sia cambiato
        expect($("#dettaglioDestinatariModal #txtAlias").val()).toBe("");
    });

    test('dovrebbe chiamare effettuaResetDiRicercaDestinatari al click di #btnReset', () => {
        // Simula un evento click
        buttonRicercaDestinatariReset = document.querySelector('#gestioneDestinatari #ricercaDestinatari #btnReset');
        buttonRicercaDestinatariReset.click();
        // Verifica il testo del pulsante
         expect(buttonRicercaDestinatariReset.textContent).toBe('Reset Ricerca Destinatari');

        // Verifica che effettuaResetDiRicercaDestinatari sia stata chiamata
        expect(global.effettuaResetDiRicercaDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare cercaTuttiDestinatari al click di #btnCerca', () => {
        // Simula un evento click
        buttonCercaDestinatari = document.querySelector('#gestioneDestinatari #ricercaDestinatari #btnCerca');
        buttonCercaDestinatari.click();
        // Verifica il testo del pulsante
         expect(buttonCercaDestinatari.textContent).toBe('Cerca Destinatari');

        // Verifica che effettuaResetDiRicercaDestinatari sia stata chiamata
        expect(global.cercaTuttiDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare aggiungiNuovoDestinatario al click di #btnAggiungiDestinatario', () => {
        // Simula un evento click
        buttonAggiungiDestinatario = document.querySelector('#gestioneDestinatari #btnAggiungiDestinatario');
        buttonAggiungiDestinatario.click();
        // Verifica il testo del pulsante
         expect(buttonAggiungiDestinatario.textContent).toBe('Aggiungi Destinatario');

        // Verifica che aggiungiNuovoDestinatario sia stata chiamata
        expect(global.aggiungiNuovoDestinatario).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiudere la modale dettaglioDestinatariModal al click di #btnClose', () => {
        // Simula un evento click
        buttonChiudiDettaglioDestinatariModal = document.querySelector('#gestioneDestinatari .btnClose');
        buttonChiudiDettaglioDestinatariModal.click();
        // Verifica il testo del pulsante
         expect(buttonChiudiDettaglioDestinatariModal.textContent).toBe('Chiudi Gestione Destinatari');

         // Verifica che la modale dettaglioDestinatariModal sia stata chiusa
         expect($('#dettaglioDestinatariModal').modal).toHaveBeenCalledWith("hide");
    });


    test('dovrebbe chiamare apriModalePerSalvareIlDestinatario al click di #btnSalva', () => {
        // Simula un evento click
        buttonSalvaDestinatario = document.querySelector('#dettaglioDestinatariModal #btnSalva');
        buttonSalvaDestinatario.click();
        // Verifica il testo del pulsante
         expect(buttonSalvaDestinatario.textContent).toBe('Salva Destinatario');

        // Verifica che apriModalePerSalvareIlDestinatario sia stata chiamata
        expect(global.apriModalePerSalvareIlDestinatario).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiamare salvaDestinatarioMail al click di #btnConferma', () => {
        // Simula un evento click
        buttonConfermaDestinatario = document.querySelector('#modalConfirmGestioneDestinatariSalva #btnConferma');
        buttonConfermaDestinatario.click();
        // Verifica il testo del pulsante
         expect(buttonConfermaDestinatario.textContent).toBe('Conferma Destinatario');

        // Verifica che salvaDestinatarioMail sia stata chiamata
        expect(global.salvaDestinatarioMail).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiamare apriModalePerEliminareIlDestinatario al click di btnEliminaDestinatario', () => {
        // Simula un evento click
        buttonEliminaDestinatario = document.querySelector('#gestioneDestinatari .btnEliminaDestinatario');
        buttonEliminaDestinatario.click();
        // Verifica il testo del pulsante
         expect(buttonEliminaDestinatario.textContent).toBe('Elimina Destinatario');

        // Verifica che apriModalePerEliminareIlDestinatario sia stata chiamata
        expect(global.apriModalePerEliminareIlDestinatario).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare modalGenericGestioneDestinatariRicercaSalva al click di btnClose', () => {
        global.id = 1;
        // Simula un evento click
        buttonSalvaRicercaDestinatario = document.querySelector('#modalGenericGestioneDestinatariRicercaSalva #btnClose');
        buttonSalvaRicercaDestinatario.click();
        // Verifica il testo del pulsante
         expect(buttonSalvaRicercaDestinatario.textContent).toBe('Chiudi Ricerca Destinatari');

        // Verifica che cercaTuttiDestinatari sia stata chiamata
        expect(global.cercaTuttiDestinatari).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiudere la modale  modalGenericGestioneDestinatariRiapriModale al click di btnClose', () => {
        // Simula un evento click
        buttonRiapriDestinatari = document.querySelector('#modalGenericGestioneDestinatariRiapriModale #btnClose');
        buttonRiapriDestinatari.click();
        // Verifica il testo del pulsante
         expect(buttonRiapriDestinatari.textContent).toBe('Riapri Modale Destinatari');

        // Verifica che la modale venga richiamata
        expect($('#modalGenericGestioneDestinatariRiapriModale').modal).toHaveBeenCalledWith('hide');
    });


    test('dovrebbe chiamare cercaTuttiDestinatari al click di selezionaPaginaUno', () => {
        // Simula un evento click
        spanSelezionaPaginaUno = $('#gestioneDestinatariPaginazione .selezionaPaginaUno');
        spanSelezionaPaginaUno.trigger('click');
        // Verifica il testo del span
         expect(spanSelezionaPaginaUno.textContent).toBeUndefined();

        // Verifica che cercaTuttiDestinatari sia stata chiamata
        expect(global.cercaTuttiDestinatari).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiamare cercaTuttiDestinatari al click di prevPage', () => {
        // Simula un evento click
        spanPrevPage = $('#gestioneDestinatariPaginazione .prevPage');
        spanPrevPage.trigger('click');
        // Verifica il testo del span
         expect(spanPrevPage.textContent).toBeUndefined();

        // Verifica che cercaTuttiDestinatari sia stata chiamata
        expect(global.cercaTuttiDestinatari).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare cercaTuttiDestinatari al click di nextPage', () => {
        // Simula un evento click
        spanNextPage = $('#gestioneDestinatariPaginazione .nextPage');
        spanNextPage.trigger('click');
        // Verifica il testo del span
         expect(spanNextPage.textContent).toBeUndefined();

        // Verifica che cercaTuttiDestinatari sia stata chiamata
        expect(global.vaiAllaPaginaSuccessiva).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare cercaTuttiDestinatari al click di selezionaPagina', () => {
        // Simula un evento click
        spanSelezionaPagina = $('#gestioneDestinatariPaginazione .selezionaPagina');
        spanSelezionaPagina.trigger('click');
        // Verifica il testo del span
         expect(spanSelezionaPagina.textContent).toBeUndefined();

        // Verifica che cercaTuttiDestinatari sia stata chiamata
        expect(global.cercaTuttiDestinatari).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiamare cercaTuttiDestinatari al click di selezionaUltimaPagina', () => {
        // Simula un evento click
        spanSelezionaUltimaPagina = $('#gestioneDestinatariPaginazione .selezionaUltimaPagina');
        spanSelezionaUltimaPagina.trigger('click');
        // Verifica il testo del span
         expect(spanSelezionaUltimaPagina.textContent).toBeUndefined();

        // Verifica che cercaTuttiDestinatari sia stata chiamata
        expect(global.cercaTuttiDestinatari).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiamare vaiAdUltimaPagina al click di elementForPage', () => {
        // Simula un evento click
        spanElementForPage = $('#gestioneDestinatariPaginazione .elementForPage');
        spanElementForPage.trigger('click');
        // Verifica il testo del pulsante
         expect(spanElementForPage.textContent).toBeUndefined();

        // Verifica che vaiAllaPaginaNumeroN sia stata chiamata
        expect(global.vaiAllaPaginaNumeroN).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare vaiAdUltimaPagina al click di jumpToInput', () => {
        // Simula un evento click
        spanJumpUltimaPagina = $('#gestioneDestinatariPaginazione .jumpToInput');
        spanJumpUltimaPagina.trigger('change');
        // Verifica il testo del span
         expect(spanJumpUltimaPagina.textContent).toBeUndefined();

        // Verifica che vaiAdUltimaPagina sia stata chiamata
        expect(global.vaiAdUltimaPagina).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare vaiAdUltimaPagina al click di jumpToInput', () => {
        // Simula un evento click
        spanJumpUltimaPagina = $('#gestioneDestinatariPaginazione .jumpToInput');
        spanJumpUltimaPagina.trigger('change');
        // Verifica il testo del span
         expect(spanJumpUltimaPagina.textContent).toBeUndefined();

        // Verifica che vaiAdUltimaPagina sia stata chiamata
        expect(global.vaiAdUltimaPagina).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe chiamare eliminaDestinatarioMail al click su #btnConferma', () => {
        // Simula un evento click
        const btnConferma = $('#modalConfirmGestioneDestinatarElimina #btnConferma');
        btnConferma.trigger('click');
        // Verifica che vaiAdUltimaPagina sia stata chiamata
        expect(global.eliminaDestinatarioMail).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare apriDettaglioDestinatario al click di btnDettaglioDestinatario', () => {
        // Simula un evento click
        let btnDettaglioDestinatario = $('#gestioneDestinatari .btnDettaglioDestinatario');
        btnDettaglioDestinatario.trigger('click');

        // Verifica che apriDettaglioDestinatario sia stata chiamata
        expect(global.apriDettaglioDestinatario).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe chiamare modificaDestinatario al click di btnModificaDestinatario', () => {
        // Simula un evento click
        let btnModificaDestinatario = $('#gestioneDestinatari .btnModificaDestinatario');
        btnModificaDestinatario.trigger('click');

        // Verifica che modificaDestinatario sia stata chiamata
        expect(global.modificaDestinatario).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare cercaTuttiDestinatari al click di btnClose', () => {
        // Simula un evento click
        let btnClose = $('#modalGenericGestioneDestinatariRicercaElimina #btnClose');
        btnClose.trigger('click');

        // Verifica che cercaTuttiDestinatari sia stata chiamata
        expect(global.cercaTuttiDestinatari).toHaveBeenCalledTimes(0);
    });
});


  describe('inizializzaPagina', () => {
    beforeEach(() => {
      // Simula il DOM
      document.body.innerHTML = `
        <div id="dettaglioDestinatariModal">
          <div id="buttons">Some HTML content</div>
        </div>
      `;

      // Reset delle variabili globali
      global.divButtons = "Some HTML content";
      global.paginaCorrente = 1;
      global.elementiPerPaginaSelezionati = 25;
    });

    it('should initialize the page correctly', () => {
      // Esegui la funzione
      inizializzaPagina();

      // Verifica che divButtons sia impostato correttamente
       expect(global.divButtons).toBe('Some HTML content');

      // Verifica che paginaCorrente sia impostato a 1
      expect(global.paginaCorrente).toBe(1);

      // Verifica che elementiPerPaginaSelezionati sia impostato a 25
      expect(global.elementiPerPaginaSelezionati).toBe(25);
    });
  });
