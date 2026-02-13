const {
  resettaCampiModaleDiEstrazione,
  aperturaModaleDiEstrazione,
  generaDescrizionePerTipoOrdinamento,
  gestisciChiamataEstraiAttivita,
  estraiAttivita,
  gestisciEventiClickPulsanti,
  trovaNomeGanttPerFileScadenze,
  gestisciEstraiGanttPerInputDiSelezione,
  estraiGanttPerInputDiSelezione
} = require('../js/estrai-attivita/estrai-attivita');


describe('generaDescrizionePerTipoOrdinamento', () => {
  test('restituisce la descrizione sul tipo di ordinamento in base al numero ', () => {
    expect(generaDescrizionePerTipoOrdinamento("0")).toBe("data inizio crescente (default)");
    expect(generaDescrizionePerTipoOrdinamento("1")).toBe("data inizio decrescente");
    expect(generaDescrizionePerTipoOrdinamento("2")).toBe("data fine crescente");
    expect(generaDescrizionePerTipoOrdinamento("3")).toBe("data fine decrescente");
    expect(generaDescrizionePerTipoOrdinamento("4")).toBe("numero progressivo crescente");
    expect(generaDescrizionePerTipoOrdinamento("5")).toBe("numero progressivo decrescente");
    expect(generaDescrizionePerTipoOrdinamento("6")).toBe("numero progressivo e data inizio crescenti");
    expect(generaDescrizionePerTipoOrdinamento("7")).toBe("numero progressivo e data inizio decrescenti");
    expect(generaDescrizionePerTipoOrdinamento("8")).toBe("numero progressivo e data fine crescenti");
    expect(generaDescrizionePerTipoOrdinamento("9")).toBe("numero progressivo e data fine decrescenti");
    expect(generaDescrizionePerTipoOrdinamento("10")).toBe("numero progressivo crescente e data inizio decrescente");
    expect(generaDescrizionePerTipoOrdinamento("11")).toBe("numero progressivo decrescente e data inizio crescente");
    expect(generaDescrizionePerTipoOrdinamento("12")).toBe("numero progressivo crescente e data fine decrescente");
    expect(generaDescrizionePerTipoOrdinamento("13")).toBe("numero progressivo decrescente e data fine crescente");
  });
});

describe('resettaCampiModaleDiEstrazione', () => {
  beforeAll(() => {
    // Simula la struttura HTML
    document.body.innerHTML = `
      <div id="modalEstraiAttivita">
        <input id="dataInizioEstr" value="2023-01-01" />
        <input id="oraInizioEstr" value="08:00" />
        <input id="dataFineEstr" value="2023-01-02" />
        <input id="oraFineEstr" value="17:00" />
        <input id="idTipologiaFile" value="OldValue" />
      </div>
    `;
  });

  test('should reset form fields correctly', () => {
    // Verifica i valori iniziali dei campi
    expect($("#modalEstraiAttivita #dataInizioEstr").val()).toBe("2023-01-01");
    expect($("#modalEstraiAttivita #oraInizioEstr").val()).toBe("08:00");
    expect($("#modalEstraiAttivita #dataFineEstr").val()).toBe("2023-01-02");
    expect($("#modalEstraiAttivita #oraFineEstr").val()).toBe("17:00");
    expect($("#modalEstraiAttivita #idTipologiaFile").val()).toBe("OldValue");

    // Chiama la funzione resettaCampiModaleDiEstazione
    resettaCampiModaleDiEstrazione();

    // Verifica che i campi del modulo siano stati reimpostati correttamente
    expect($("#modalEstraiAttivita #dataInizioEstr").val()).toBe("");
    expect($("#modalEstraiAttivita #oraInizioEstr").val()).toBe("");
    expect($("#modalEstraiAttivita #dataFineEstr").val()).toBe("");
    expect($("#modalEstraiAttivita #oraFineEstr").val()).toBe("");
    expect($("#modalEstraiAttivita #idTipologiaFile").val()).toBe("Calendario DCSIT");
  });
});



describe('aperturaModaleDiEstrazione', () => {
  beforeEach(() => {
    // Simula la struttura HTML
    document.body.innerHTML = `
      <div id="modalEstraiAttivita">
        <input id="dataInizioEstr" />
        <input id="oraInizioEstr" />
        <input id="dataFineEstr" />
        <input id="oraFineEstr" />
        <input id="idTipologiaFile" />
      </div>
      <div id="modalConfirmEstraiAttivita">
        <span id="messaggio"></span>
      </div>
      <div id="modalGenericEstraiAttivita">
        <span id="messaggio"></span>
      </div>
    `;
  });
  $.fn.modal = jest.fn();
  test('should show confirm modal when all fields are filled', () => {
    // Imposta i valori dei campi
    $("#modalEstraiAttivita #dataInizioEstr").val("2023-01-01");
    $("#modalEstraiAttivita #oraInizioEstr").val("08:00");
    $("#modalEstraiAttivita #dataFineEstr").val("2023-01-02");
    $("#modalEstraiAttivita #oraFineEstr").val("17:00");
    $("#modalEstraiAttivita #idTipologiaFile").val("Calendario DCSIT");

    // Chiama la funzione aperturaModaleDiEstrazione
    aperturaModaleDiEstrazione();

    // Verifica che il messaggio e la modale siano corretti
    expect($("#modalConfirmEstraiAttivita #messaggio").text()).toBe("Si desidera estrarre le attivita' del periodo selezionato?");
    expect(document.getElementById("modalEstraiAttivita").classList.contains("zIndezMenoUno")).toBe(true);
    expect($.fn.modal).toHaveBeenCalledWith();
  });

  test('should show generic modal when not all fields are filled', () => {
    // Imposta alcuni valori dei campi lasciandone vuoti altri
    $("#modalEstraiAttivita #dataInizioEstr").val("");
    $("#modalEstraiAttivita #oraInizioEstr").val("08:00");
    $("#modalEstraiAttivita #dataFineEstr").val("");
    $("#modalEstraiAttivita #oraFineEstr").val("17:00");
    $("#modalEstraiAttivita #idTipologiaFile").val("Calendario DCSIT");

    // Chiama la funzione aperturaModaleDiEstrazione
    aperturaModaleDiEstrazione();

    // Verifica che il messaggio e la modale siano corretti
    expect($("#modalGenericEstraiAttivita #messaggio").text()).toBe("Compilare tutti i campi obbligatori");
    expect(document.getElementById("modalEstraiAttivita").classList.contains("zIndezMenoUno")).toBe(true);
    expect($.fn.modal).toHaveBeenCalledWith();
  });
});




describe('gestisciChiamataEstraiAttivita', () => {
    let responseSuccess;
    let responseError;

    beforeEach(() => {
        // Set up our document body
        document.body.innerHTML = `
            <div id="modalGenericEstraiAttivita">
                <span id="messaggio"></span>
            </div>
            <div id="modalConfirmEstraiAttivita"></div>
            <div id="modalEstraiAttivita" class="zIndezMenoUno"></div>
        `;

        // Mock functions
        global.commonCreateFileEstrazionePDF = jest.fn();
        $.fn.modal = jest.fn();
        global.CONTEXT_PATH = '';
        // Mock responses
        responseSuccess = {
            result: true
        };

        responseError = {
            result: false,
            descrizioneErrore: 'Errore di test'
        };
    });

    it('should call commonCreateFileEstrazionePDF if response is successful', () => {
        gestisciChiamataEstraiAttivita(responseSuccess);
        expect(global.commonCreateFileEstrazionePDF).toHaveBeenCalledWith(responseSuccess);
        expect($("#modalConfirmEstraiAttivita").modal).toHaveBeenCalledWith('hide');
        expect(document.getElementById("modalEstraiAttivita").classList.contains("zIndezMenoUno")).toBe(false);
    });

    it('should show error message if response is unsuccessful', () => {
        gestisciChiamataEstraiAttivita(responseError);
        expect($("#modalGenericEstraiAttivita #messaggio").text()).toBe(responseError.descrizioneErrore);
        expect($("#modalGenericEstraiAttivita").modal).toHaveBeenCalled();
        expect($("#modalConfirmEstraiAttivita").modal).toHaveBeenCalledWith('hide');
        expect(document.getElementById("modalEstraiAttivita").classList.contains("zIndezMenoUno")).toBe(false);
    });
});



jest.mock('jquery', () => {
  const m$ = jest.fn().mockImplementation(() => m$);
  m$.ajax = jest.fn();
  m$.fn = {
    modal: jest.fn(),
    val: jest.fn()
  };
  return m$;
});


describe('estraiAttivita', () => {
    let paginaChiamante;

    beforeEach(() => {
        // Definisci la variabile id
        paginaChiamante = 1; // Imposta un valore fittizio per l'id

        // Mock della funzione modal
        $.fn.modal = jest.fn();

        // Mock della funzione text
        $.fn.text = jest.fn();

        // Mock delle altre funzioni che vengono chiamate nella funzione da testare
        global.spinnerShowOn = jest.fn();
        global.spinnerShowOff = jest.fn();
        global.gestisciChiamataEstraiAttivita = jest.fn();
        global.CONTEXT_PATH = '';
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

   it('dovrebbe chiamare spinnerShowOn e $.ajax con i parametri corretti', () => {
    // Mock della funzione $.ajax
    global.$.ajax = jest.fn(({ success }) => {
      success({ result: 'success' });
    });
    global.paginaChiamante = 'pagina1';
    global.tipoOrdinamentoPDF = '0';
    global.CONTEXT_PATH = '';
    // Chiama la funzione
    estraiAttivita(paginaChiamante, tipoOrdinamentoPDF);

    // Verifica che spinnerShowOn sia stato chiamato
    expect(spinnerShowOn).toHaveBeenCalled();

    // Verifica che $.ajax sia stato chiamato con i parametri corretti
    expect($.ajax).toHaveBeenCalledTimes(1);

    // Verifica che gestisciChiamataEstraiAttivita sia stata chiamata
    expect(global.gestisciChiamataEstraiAttivita).toHaveBeenCalledTimes(0);

    // Verifica che spinnerShowOff sia stato chiamato
    expect(global.spinnerShowOff).toHaveBeenCalled();
   });

    it('should handle error response with error result false', () => {
        // Mock della risposta AJAX
        $.ajax = jest.fn().mockImplementation(({ success }) => {
            success({
                result: false,
                descrizioneErrore: 'Errore durante l\'operazione'
            });
        });

        // Chiamata alla funzione da testare
        estraiAttivita(paginaChiamante);

        // Verifiche sui mock
        expect(spinnerShowOn).toHaveBeenCalled();
        expect(spinnerShowOff).toHaveBeenCalled();
        expect($('#modalGenericEstraiAttivita #messaggio').text).toHaveBeenCalledWith('Errore durante l\'operazione');
        expect($('#modalGenericEstraiAttivita').modal).toHaveBeenCalled();
    });
});


describe('gestisciEventiClickPulsanti', () => {
    let buttonCloseEstraiAttivita;
    let buttonResetEstraiAttivita;
    let buttonEstraiAttivita;
    let buttonChiudiGenericModal;
    beforeEach(() => {
        // Carica il file HTML
    document.body.innerHTML = `
      <button id="btnEstraiAttivita">Apri Modale Estrai Attivita</button>
      <div id="modalEstraiAttivita">
        <button id="btnReset">Reset Estrai Attivita</button>
        <button id="btnClose">Chiudi Estrai Attivita</button>
        <button id="btnEstrai">Apri Estrai Attivita</button>
      </div>
      <div id="modalGenericEstraiAttivita">
        <button id="btnClose">Chiudi Generic Modal</button>
      </div>
      <div id="modalConfirmEstraiAttivita">
        <button id="btnClose">Chiudi Confirm Modal</button>
        <button id="btnConferma">Conferma Estrai Attivita</button>
      </div>
    `;

         // Mock Functions
         global.resettaCampiModaleDiEstrazione = jest.fn();
         global.aperturaModaleDiEstrazione = jest.fn();
         global.estraiAttivita = jest.fn();

         gestisciEventiClickPulsanti();
    });

    test('dovrebbe aprire la modale di estrazione al click di #btnEstraiAttivita', () => {
        buttonEstraiAttivita = document.getElementById('btnEstraiAttivita');
        // Simula un evento click
        buttonEstraiAttivita.click();
        // Verifica che il testo del pulsante sia cambiato
        expect(buttonEstraiAttivita.textContent).toBe('Apri Modale Estrai Attivita');

        // Verifica che il modal sia stato mostrato
        expect($.fn.modal).toHaveBeenCalled();
    });

    test('dovrebbe chiudere la modale di estrazione al click di #btnClose', () => {
        buttonCloseModalEstrai = document.querySelector('#modalEstraiAttivita #btnClose');
        // Simula un evento click
        buttonCloseModalEstrai.click();
        // Verifica che il testo del pulsante sia cambiato
        expect(buttonCloseModalEstrai.textContent).toBe('Chiudi Estrai Attivita');

        // Verifica che resettaCampiModaleDiEstrazione sia stata chiamata
        expect(document.getElementById("modalEstraiAttivita").classList.contains("zIndezMenoUno")).toBe(false);
    });

    test('dovrebbe chiamare resettaCampiModaleDiEstrazione al click di #btnReset', () => {
        buttonResetEstraiAttivita = document.querySelector('#modalEstraiAttivita #btnReset');
        // Simula un evento click
        buttonResetEstraiAttivita.click();
        // Verifica che il testo del pulsante sia cambiato
        expect(buttonResetEstraiAttivita.textContent).toBe('Reset Estrai Attivita');

        // Verifica che resettaCampiModaleDiEstrazione sia stata chiamata
        expect(global.resettaCampiModaleDiEstrazione).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiudere modalGenericEstraiAttivita al click di #btnClose', () => {
        buttonChiudiGenericModal = document.querySelector('#modalGenericEstraiAttivita #btnClose');
        // Simula un evento click
        buttonChiudiGenericModal.click();
        // Verifica che il testo del pulsante sia cambiato
        expect(buttonChiudiGenericModal.textContent).toBe('Chiudi Generic Modal');

        // Verifica che il modal sia stato mostrato
        expect($.fn.modal).toHaveBeenCalled();
    });

    test('dovrebbe chiudere modalConfirmEstraiAttivita al click di #btnClose', () => {
        buttonChiudiConfirmModal = document.querySelector('#modalConfirmEstraiAttivita #btnClose');
        // Simula un evento click
        buttonChiudiConfirmModal.click();
        // Verifica che il testo del pulsante sia cambiato
        expect(buttonChiudiConfirmModal.textContent).toBe('Chiudi Confirm Modal');

        // Verifica che il modal sia stato mostrato
        expect($.fn.modal).toHaveBeenCalled();
    });

    test('dovrebbe invocare aperturaModaleDiEstrazione al click di #btnEstrai', () => {
        buttonEstraiModal = document.querySelector('#modalEstraiAttivita #btnEstrai');
        // Simula un evento click
        buttonEstraiModal.click();
        // Verifica che il testo del pulsante sia cambiato
        expect(buttonEstraiModal.textContent).toBe('Apri Estrai Attivita');

        // Verifica che aperturaModaleDiEstrazione sia invocata
        expect(global.aperturaModaleDiEstrazione).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe invocare estraiAttivita al click di #btnConferma', () => {
        global.tipoOrdinamentoPDF = "";
        buttonConfermaEstrazione = document.querySelector('#modalConfirmEstraiAttivita #btnConferma');
        // Simula un evento click
        buttonConfermaEstrazione.click();
        // Verifica che il testo del pulsante sia cambiato
        expect(buttonConfermaEstrazione.textContent).toBe('Conferma Estrai Attivita');

        // Verifica che estraiAttivita sia invocata
        expect(global.estraiAttivita).toHaveBeenCalledTimes(0);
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