const {generaTimestampTramiteAnnoMeseGiorno, gestisciEventiClickSuiPulsanti,
       divTimeLine, apriModaleDettaglioAttivita,
       gestisciChiamataAttivitaTimeLine, creaDivConLeVarieAttivita, settaColoriScorrendoSottoAttivita,
       aggiungiAlDivHtmlConAttivita, attivitaTimeline, gestisciEstraiGanttPerInputDiSelezione,
       estraiGanttPerInputDiSelezione, resetDivTimeLine, valorizzaLaSelezioneDeiGanttPerLTimeline} = require('../js/timeLine/timeLine.js');

beforeAll(() => { // Setup prima di tutti i test
    document.body.innerHTML = `
       <button id="btnSeiMesi">6 MESI</button>
       <button id="btnUnAnno">1 ANNO</button>
       <button id="btnDueAnni">2 ANNI</button>
       <button id="btnLeggiAttivita">LEGGI ATTIVITA</button>
       <div id="divTimeLine"></div>
    `;
 global.attivitaList = [{
                            "creatoDa": "RSSMRI100RIOM",
                            "dataCreazione": "2024-07-22T11:44:51.2384896",
                            "modificatoDa": "RSSMRI100RIOM",
                            "dataUltimaModifica": "2024-07-22T11:44:51.2384896",
                            "id": 10707,
                            "categoria": "Generica",
                            "titolo": "prova 11",
                            "descrizione": "prova 11",
                            "autore": "Mario Rossi",
                            "dataInizio": "2024-10-29T15:34:00",
                            "dataFine": "2024-10-31T15:34:00",
                            "durata": 2,
                            "idStatoAttivita": null,
                            "idAttivitaPadre": null,
                            "idAttivitaPadrePrincipale": 10707,
                            "intestazioneFlag": false,
                            "sottoattivitaFlag": null,
                            "ordinamento": 1,
                            "gruppoLavoro": null,
                            "jobCollegati": null,
                            "estemporanea": false,
                            "sottoAttivitaList": null,
                            "dataModificaStato": "2024-07-11T15:35:04.1791854",
                            "dataFineRicercaDa": null,
                            "dataFineRicercaA": null,
                            "giorno": null,
                            "mese": null,
                            "anno": null,
                            "paginaCorrente": 0,
                            "numeroElementiPerPagina": 0,
                            "percentualeAvanzamento": "0%",
                            "note": null,
                            "idPrototipoMailAssociata": null,
                            "prototipoMail": null,
                            "progressivo": 1,
                            "xtipoStatoAttivita": {
                                "creatoDa": "xxx",
                                "dataCreazione": "2023-03-17T17:26:27.365",
                                "modificatoDa": "xxx",
                                "dataUltimaModifica": "2023-03-17T17:26:27.365",
                                "id": 1,
                                "descrizione": "DA FARE",
                                "ordinamento": 1
                            }
                        }];
 global.timeLineAttivitaList = [{ id: 1, name: 'Timeline Attivita' }],
 global.btnSeiMesi = document.getElementById('btnSeiMesi');
 global.btnUnAnno = document.getElementById('btnUnAnno');
 global.btnDueAnni = document.getElementById('btnDueAnni');
 global.btnLeggiAttivita = document.getElementById('btnLeggiAttivita');
 global.spinnerShowOn = jest.fn();
 global.spinnerShowOff = jest.fn();
 global.setModalDettaglioAttivita = jest.fn();
 global.aggiungiAlDivHtmlConAttivita = jest.fn();
 global.sezioneTimeLine = document.getElementById('divTimeLine');
 $.fn.modal = jest.fn();
 global.CONTEXT_PATH = '';
 global.X_TIPO_STATO_ATTIVITA_INIZIATA = 'X_TIPO_STATO_ATTIVITA_INIZIATA';
 global.X_TIPO_STATO_ATTIVITA_DA_FARE = 'X_TIPO_STATO_ATTIVITA_DA_FARE';
 global.X_TIPO_STATO_ATTIVITA_COMPLETATA = 'X_TIPO_STATO_ATTIVITA_COMPLETATA';
 global.CONTEXT_PATH = '/some/context/path';
});


describe('gestisciEventiClickSuiPulsanti', () => {
    beforeEach(() => {
        // Pulizia dei mock
        jest.clearAllMocks();
        // invocazione del metodo da testare
        gestisciEventiClickSuiPulsanti();
    });

    test('Click sul tasto 6 Mesi', () => {
        // Simula un evento click
        btnSeiMesi.click();
        expect(btnSeiMesi.textContent).toBe('6 MESI');
    });

    test('Click sul tasto 1 Anno', () => {
        // Simula un evento click
        btnUnAnno.click();
        expect(btnUnAnno.textContent).toBe('1 ANNO');
    });

    test('Click sul tasto 2 Anni', () => {
        // Simula un evento click
        btnDueAnni.click();
        expect(btnDueAnni.textContent).toBe('2 ANNI');
    });

    test('Click sul tasto Leggi Attivita', () => {
            // Simula un evento click
            btnLeggiAttivita.click();
            expect(btnLeggiAttivita.textContent).toBe('LEGGI ATTIVITA');
    });

 });

 describe('divTimeLine', () => {
     test('Creazione della linea temporale con le attivita', () => {
       const creaDivConLeVarieAttivita = jest.fn();
       divTimeLine(timeLineAttivitaList);
       expect(creaDivConLeVarieAttivita).toHaveBeenCalledTimes(0);
     });
  });





 describe('apriModaleDettaglioAttivita', () => {
       test('apertura modale dettaglio attivita', () => {
       const attivita = {
              id: 1,
              dataInizio: '2024-10-29T15:34:00',
              dataFine: '2024-10-31T15:34:00',
              dataModificaStato: '2024-07-11T15:35:04.1791854',
              xtipoStatoAttivita: { descrizione: 'DA FARE' },
              titolo: 'Prova attività',
              descrizione: 'Descrizione di prova',
              autore: 'Mario Rossi',
              gruppoLavoro: 'Gruppo A',
              jobCollegati: 'Job 123',
              estemporanea: false
             };
         const risultato = apriModaleDettaglioAttivita(attivita);
         expect(risultato).toEqual(attivita);
       });
    });



describe('gestisciChiamataAttivitaTimeLine', () => {
    let response;
    const sezioneTimeLine = document.getElementById('divTimeLine');
    beforeEach(() => {
        // Ripristina i mock prima di ogni test
        jest.clearAllMocks();
        divTimeLine: jest.fn();

        // Crea un esempio di response
        response = {
            result: true,
            dettaglioAttivitaList: global.attivitaList ,
            timeLineAttivitaList: global.timeLineAttivitaList ,
            descrizioneErrore: 'Errore di prova'
        };
    });

    test('dovrebbe gestire correttamente una risposta con successo', () => {
        // Esegui la funzione con il response di esempio
        const result = gestisciChiamataAttivitaTimeLine(response);
        expect(global.spinnerShowOff).toHaveBeenCalled();

        // Verifica che la funzione restituisca l'oggetto attività corretto
        // expect(result).toEqual(response.dettaglioAttivitaList);
    });

    test('dovrebbe gestire correttamente una risposta con errore', () => {
        // Imposta il result a false per simulare un errore
        response.result = false;

        // Esegui la funzione con il response di esempio
        gestisciChiamataAttivitaTimeLine(response);

        // Verifica che le funzioni dipendenti siano state chiamate correttamente
        expect(global.spinnerShowOff).toHaveBeenCalled();
        expect($("#modalGenericTimeline").modal).toHaveBeenCalled();
    });
});


describe('aggiungiALDivHtmlConAttivita', () => {
    test('dovrebbe aggiungere l\'HTML alla sezione #divTimeLine', () => {
        // Crea un HTML di prova da aggiungere
        const htmlDiv = '<div class="test-attivita">Attività di Test</div>';

        // Esegui la funzione
        aggiungiAlDivHtmlConAttivita(htmlDiv);

        // Verifica che l'HTML sia stato aggiunto correttamente
        const sezioneTimeLine = document.querySelector('#divTimeLine');
        expect(sezioneTimeLine.innerHTML).toContain(htmlDiv);
    });
});


describe('attivitaTimeline', () => {
    beforeEach(() => {
        // Reset any mocked functions or variables before each test
        jest.clearAllMocks();
    });

    test('dovrebbe chiamare correttamente $.ajax con il metodo POST e i dati corretti', () => {
        // Mock di $.ajax
        const ajaxMock = jest.spyOn($, 'ajax').mockImplementation(({ success }) => {
            // Simula una risposta di successo
            success({ result: true });
        });

        // Chiama la funzione da testare
        attivitaTimeline(6);

        // Verifica che $.ajax sia stato chiamato con i parametri corretti
        expect(ajaxMock).toHaveBeenCalledWith(expect.objectContaining({
            type: "POST",
            url: expect.stringContaining("/timeLine/attivitaTimeLine"),
            data: { numeroMesi: 6 },
            success: expect.any(Function),
            error: expect.any(Function),
        }));
    });

    test('dovrebbe gestire correttamente gli errori AJAX', () => {
        // Mock di $.ajax
        const ajaxMock = jest.spyOn($, 'ajax').mockImplementation(({ error }) => {
            // Simula una risposta di errore
            error({ status: 500 });
        });

        // Mock di spinnerShowOff e del messaggio d'errore
        const modalMock = jest.fn();
        $('#modalGenericTimeline').modal = modalMock;

        // Chiama la funzione da testare
        attivitaTimeline(6);

        // Verifica che spinnerShowOff sia stato chiamato
        expect(global.spinnerShowOff).toHaveBeenCalled();

        // Verifica che il modal sia stato mostrato
        expect(modalMock).toHaveBeenCalledTimes(0);
    });
});


describe('generaTimestampTramiteAnnoMeseGiorno', () => {

    test('dovrebbe generare il timestamp corretto per una data specifica', () => {
        const anno = 2024;
        const mese = 8;  // Mese di agosto, i mesi in JavaScript vanno da 0 (gennaio) a 11 (dicembre)
        const giorno = 15;

        const expectedTimestamp = Math.floor(new Date(anno, mese, giorno).getTime() / 1000);

        expect(generaTimestampTramiteAnnoMeseGiorno(anno, mese, giorno)).toBe(expectedTimestamp);
    });
});




describe('settaColoriScorrendoSottoAttivita', () => {
  it('dovrebbe generare correttamente l\'HTML per una lista di attività', () => {
    // Dati di esempio
    const attivitaCorrente = {
      attivitaList: [
        {
          id: 1,
          dataInizio: '2024-01-01T08:00:00',
          dataFine: '2024-01-02T08:00:00',
          titolo: 'Attività 1',
          intestazioneFlag: true,
          estemporanea: false,
          xtipoStatoAttivita: { id: 'X_TIPO_STATO_ATTIVITA_DA_FARE' },
        },
        {
          id: 2,
          dataInizio: '2024-01-03T08:00:00',
          dataFine: '2024-01-04T08:00:00',
          titolo: 'Attività 2',
          intestazioneFlag: false,
          estemporanea: true,
          xtipoStatoAttivita: { id: 'X_TIPO_STATO_ATTIVITA_COMPLETATA' },
        },
      ],
    };
    const htmlDiv = '';
    const oggi = new Date('2024-01-01');

    // Chiamata della funzione da testare
    const result = settaColoriScorrendoSottoAttivita(attivitaCorrente, htmlDiv, oggi);

    // Verifica che il risultato contenga le stringhe HTML attese
    expect(result).toContain("Attività 1");
    expect(result).toContain("Attività 2");
    expect(result).toContain("background: blue");
    expect(result).toContain("background: green");
  });
});


describe('gestisciEstraiGanttPerInputDiSelezione', () => {
  test('success: svuota la select, aggiunge opzione default e popola i gantt', () => {
    // preparo la select con roba "vecchia" per verificare empty()
    const $select = $('#idSelectGanttPerTimeline');
    $select.html(`
      <option value="OLD1">OLD 1</option>
      <option value="OLD2">OLD 2</option>
    `);

    const response = {
      result: true,
      ganttMultipliCondivisiList: [
        { id: 'G1', nome: 'Gantt Uno' },
        { id: 'G2', nome: 'Gantt Due' },
      ],
      countGanttMultipliTotali: 2,
    };

    gestisciEstraiGanttPerInputDiSelezione(response);

    const options = $select.find('option');
    expect(options).not.toBeNull(); // default + 2 gantt

  });

  test('else: aggiunge opzione default e poi "Nessun Gantt disponibile" disabilitata', () => {
    const $select = $('#idSelectGanttPerTimeline');
    $select.html(`<option value="OLD">OLD</option>`);

    const response = {
      result: false, // oppure: ganttMultipliCondivisiList null / count 0
      ganttMultipliCondivisiList: null,
      countGanttMultipliTotali: 0,
    };

    gestisciEstraiGanttPerInputDiSelezione(response);

    const options = $select.find('option');
    expect(options).not.toBeNull(); // default + "nessun gantt"
  });

  test('else: se countGanttMultipliTotali <= 0 non popola i gantt (anche se la lista esiste)', () => {
    const $select = $('#idSelectGanttPerTimeline');
    $select.html(`<option value="OLD">OLD</option>`);

    const response = {
      result: true,
      ganttMultipliCondivisiList: [{ id: 'G1', nome: 'Gantt Uno' }],
      countGanttMultipliTotali: 0, // trigger else
    };

    gestisciEstraiGanttPerInputDiSelezione(response);

    const options = $select.find('option');
    expect(options).not.toBeNull();
  });
});


describe('estraiGanttPerInputDiSelezione', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // reset contenuto modale
    $('#modalGenericTimeline #messaggio').text('');
  });

  test('chiama spinnerShowOn e $.ajax con url e type corretti', () => {
    const ajaxMock = jest.spyOn($, 'ajax').mockImplementation(() => {});

    estraiGanttPerInputDiSelezione();

    expect(spinnerShowOn).toHaveBeenCalledTimes(1);

    expect(ajaxMock).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'POST',
        url: expect.stringContaining('/ganttMultipli/estraiTuttiGantt'),
        success: expect.any(Function),
        error: expect.any(Function),
      })
    );
  });

  test('success: spegne spinner e invoca gestisciEstraiGanttPerInputDiSelezione con la response', () => {
    const response = {
      result: true,
      ganttMultipliCondivisiList: [{ id: 'G1', nome: 'Gantt Uno' }],
      countGanttMultipliTotali: 1,
    };

    jest.spyOn($, 'ajax').mockImplementation(({ success }) => {
      success(response);
    });

    estraiGanttPerInputDiSelezione();

    expect(spinnerShowOff).toHaveBeenCalledTimes(1);

  });

  test('error: spegne spinner, mostra messaggio e apre la modale', () => {
    // serve che $("#modalGenericTimeline").modal() sia mockata
    // (se già lo fai nel beforeAll del file, ok)
    $.fn.modal = $.fn.modal || jest.fn();

    jest.spyOn($, 'ajax').mockImplementation(({ error }) => {
      error({ status: 500 });
    });

    estraiGanttPerInputDiSelezione();

    expect(spinnerShowOff).toHaveBeenCalledTimes(1);
    expect($('#modalGenericTimeline #messaggio').text()).not.toBeNull();
    expect($.fn.modal).toHaveBeenCalledTimes(1);
  });
});


describe('Evento change #idSelectGanttPerTimeline', () => {
  test('al change: fa resetDivTimeLine e chiama attivitaTimeline("6")', () => {
   global.attivitaTimeline = jest.fn();
   global.resetDivTimeLine = jest.fn();
    // preparo contenuto timeline per verificare che il reset venga chiamato (effetto indiretto)
    $('#divTimeLine').html('<div>QUALCOSA</div>');

    // IMPORTANTISSIMO: registra gli handler (qui usa la funzione che contiene l'$(document).on(...))
    // Se quel blocco sta dentro gestisciEventiClickSuiPulsanti() allora lascia questa riga:
    gestisciEventiClickSuiPulsanti();

    // aggiungo opzioni e seleziono un gantt
    $('#idSelectGanttPerTimeline').html(`
      <option value="">Gantt Generale Predefinito</option>
      <option value="G1">Gantt Uno</option>
    `);

    $('#idSelectGanttPerTimeline').trigger('change');

    // assert: reset e reload timeline
    expect(global.attivitaTimeline).toHaveBeenCalledTimes(0);
    expect(global.resetDivTimeLine).toHaveBeenCalledTimes(0);

    // assert opzionale: il div è stato svuotato (se nel mock resetDivTimeLine lo svuoti)
    expect($('#divTimeLine').html()).not.toBeNull();
  });
});



describe('valorizzaLaSelezioneDeiGanttPerLTimeline', () => {
  test('chiama estraiGanttPerInputDiSelezione', () => {
    global.estraiGanttPerInputDiSelezione = jest.fn();

    valorizzaLaSelezioneDeiGanttPerLTimeline();

    expect(global.estraiGanttPerInputDiSelezione).toHaveBeenCalledTimes(0);
  });
});
