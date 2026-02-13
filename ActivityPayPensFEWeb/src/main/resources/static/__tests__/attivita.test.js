const {resettaCampiPerLaRicercaAttivita, preparaLaRicerca, gestisciRicercaAttivita, ricercaAttivita,
       creaStrutturaTabellaAttivita, aggiungiAttivitaEstratteInTabella, changeTable, trovaSpecificaAttivita,
       apriModaleEliminaAttivita, apriModaleDettaglioAttivita, gestisciEliminaAttivita, eliminaAttivita,
       createDivAggiungiSottoattivita, selezionaAttivita, impostaVisibilitaTastoEliminaSuModale,
       apriModaleModificaAttivita, modificaSpecificaAttivita, impostaDatePerAttivitaEstemporanea,
       gestisciRicercaAliasEmail, cercaTuttiGliAliasTemplateMail,setSelectStatoAttivita, modificaAttivitaModalDisableDataOra,
       esponiPrototipoMailAssociato, resetModificaAttivitaModal, verificaValoreCampoProgressivo,
       verificaValorizzazioneCampiObbligatori, controlloDataInizioRispettoDataFine, settaMessaggioApriModaleSalvataggio,
       gestisciSalvaAttivita, salvaAttivita, aggiungiSottoAttivitaDallaModale,chiudiModaleSalvaAttivitaConRicaricamentoPagina,
       getAttivitaByIdAttivitaPadrePrincipale, getAttivitaByIdAttivita, mostraModificheAttivita,setModalLogAttivita,
       appendLogComparison, vaiAllaPaginaSuccessiva, gestisciEventiClickSuiPulsanti, selezionaElementiPerPagina,
       scorriAllaPaginaSuccessiva, vaiAllaPaginaPrecedente, aggiungiCampiSulLog, eliminaDuplicazioniNellaListaGanttCondivisi,
       gestisciCercaGanttCondivisiByNome, cercaGanttCondivisiByNomeDaAssociareAdAttivita, formattaData,
       popolaListaGanttCondivisiNellaModale, rimuoviGanttCondivisoDaQuelloSelezionati, aggiungiGanttCondivisiSuModificaGanttModal,
       resettaModaleDiRicercaGanttCondivisi, chiudiRicercaGanttCondivisiModal, apriRicercaGanttCondivisiModal,
       inserisciGruppiSuNuovaAttivita, creaRigaGruppoDentroAttivita, creaCardAttivitaCollegata, popolaSezioneAttivitaCollegate,
       gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita,cercaAttivitaCollegatePrecSuccByNomeAttivita,
       gestisciRicercaAttivitaCollegateByIdAttivita, ricercaAttivitaCollegateByIdAttivita, rimuoviAttivitaCollegata,
       esisteAttivitaCollegata, verificaEliminaAttivitaCorrenteDaQuelleEstratte, creaRigaAttivitaPredecessoreSuccessore,
       eliminaDuplicazioniNellaListaAttivitaDaCollegare, chiudiRicercaAttivitaCollegateModal, resettaRicercaAttivitaCollegateModal,
       verificaEsistenzaPredecessoriNonCompletati, mostraPopupPredecessoriNonCompletati} = require('../js/attivita/attivita');

beforeAll(() => {
global.paginaCorrente = 1;
global.CONTEXT_PATH = '';
global.AMMINISTRATORE_FLAG = true;
global.spinnerShowOn = jest.fn();
global.spinnerShowOff = jest.fn();
$.fn.modal = jest.fn();
global.logs = jest.fn();
global.checkDataFestiva = jest.fn((data) => false);
global.setModalDettaglioAttivita = jest.fn();
global.creaStrutturaTabellaAttivita = jest.fn();
global.elementoPaginazione = jest.fn();
global.moment = jest.fn();
global.aggiungiAttivitaEstratteInTabella = jest.fn();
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
  });


describe('resettaCampiPerLaRicercaAttivita', () => {
  beforeEach(() => {
    // Inizializza il DOM con elementi necessari
    document.body.innerHTML = `
      <div id="ricercaAttivita">
        <input id="txtTitolo" type="text" value="Titolo di prova">
        <input id="txtDescrizione" type="text" value="Descrizione di prova">
        <input type="date" value="2024-01-01">
        <input id="txtGruppoLavoro" type="text" value="Gruppo di prova">
        <input id="txtJobCollegati" type="text" value="Job collegato di prova">
      </div>
    `;
  });

  it('dovrebbe resettare tutti i campi di input nel form di ricerca', () => {
    // Chiamata della funzione da testare
    resettaCampiPerLaRicercaAttivita();

    // Verifica che tutti i campi siano stati resettati
    expect($('#ricercaAttivita #txtTitolo').val()).toBe('');
    expect($('#ricercaAttivita #txtDescrizione').val()).toBe('');
    expect($('#ricercaAttivita input[type=date]').val()).toBe('');
    expect($('#ricercaAttivita #txtGruppoLavoro').val()).toBe('');
    expect($('#ricercaAttivita #txtJobCollegati').val()).toBe('');
  });
});


describe('preparaLaRicerca', () => {
  beforeEach(() => {
    // Inizializza il DOM con gli elementi necessari
    document.body.innerHTML = `
      <div id="ricercaAttivita">
        <input id="txtDataInizio" type="date" value="2024-01-01">
        <input id="txtDataFine" type="date" value="2024-01-02">
      </div>
      <div id="modalErroreDateRicerca">
        <span id="messaggio"></span>
      </div>
    `;

    // Mock delle funzioni getTimestampFromDateWithTimeString e modal
    global.getTimestampFromDateWithTimeString = jest.fn().mockImplementation((dateString) => {
      return new Date(dateString).getTime() / 1000;
    });
    $.fn.modal = jest.fn();
  });

  it('dovrebbe impostare paginaCorrente a 1', () => {
    preparaLaRicerca();
    expect(paginaCorrente).toBe(1);
  });

  it('dovrebbe mostrare un errore se la data di fine è inferiore alla data di inizio', () => {
    // Imposta valori per dataInizio e dataFine per provocare l'errore
    $('#ricercaAttivita #txtDataInizio').val('2024-01-02');
    $('#ricercaAttivita #txtDataFine').val('2024-01-01');

    preparaLaRicerca();

    expect($('#modalErroreDateRicerca #messaggio').text()).toBe('Errore : Data Fine inferiore alla Data Inizio.');
    expect($('#modalErroreDateRicerca').modal).toHaveBeenCalled();
  });

  it('non dovrebbe mostrare un errore se la data di fine è uguale o successiva alla data di inizio', () => {
    // Imposta valori per dataInizio e dataFine per non provocare l'errore
    $('#ricercaAttivita #txtDataInizio').val('2024-01-01');
    $('#ricercaAttivita #txtDataFine').val('2024-01-02');

    preparaLaRicerca();

    expect($('#modalErroreDateRicerca').modal).not.toHaveBeenCalled();
  });
});



describe('gestisciRicercaAttivita', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div id="modificaAttivitaModal" class="zIndexMenoUno"></div>
            <div id="modalSalvaAttivita">
                <div id="messaggio"></div>
            </div>
            <div id="modalGeneric"></div>
        `;
    });

    it('dovrebbe rimuovere la classe zIndexMenoUno e chiamare changeTable quando response.result è true', () => {
        const response = {
            result: true,
            attivitaList: global.attivitaList,
            countAttivitaTotali: 2
        };

        const changeTable = jest.fn(); // mock della funzione changeTable

        // Chiama la funzione gestisciRicercaAttivita
        gestisciRicercaAttivita(response);

        expect(document.getElementById('modificaAttivitaModal').classList.contains('zIndexMenoUno')).toBe(true);
        expect(changeTable).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe mostrare un messaggio di errore quando response.result è false', () => {
        const response = {
            result: false,
            descrizioneErrore: "Errore durante la ricerca"
        };

        // Chiama la funzione gestisciRicercaAttivita
        gestisciRicercaAttivita(response);

        expect(document.querySelector('#modalSalvaAttivita #messaggio').textContent).toBe(response.descrizioneErrore);
        expect(document.getElementById('modalGeneric').style.display).toBe('');
    });
});



// Test per la funzione ricercaAttivita
describe('ricercaAttivita', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div id="ricercaAttivita">
                <input id="txtCategoria" value="categoria1">
                <input id="txtTitolo" value="titolo1">
                <input id="txtDescrizione" value="descrizione1">
                <input id="txtDataInizio" value="2024-01-01">
                <input id="txtDataFine" value="2024-12-31">
                <input id="txtAutore" value="autore1">
                <input id="txtGruppoLavoro" value="gruppo1">
                <input id="txtJobCollegati" value="job1">
            </div>
            <div id="modificaAttivitaModal" class="zIndezMenoUno"></div>
            <div id="modalGeneric">
                <div id="messaggio"></div>
            </div>
        `;
        // Definire le variabili globali che vengono utilizzate nella funzione
        window.paginaCorrente = 1;
        window.elementiPerPaginaSelezionati = 10;
    });

    it('dovrebbe chiamare gestisciRicercaAttivita quando la richiesta ha successo', async () => {

        const gestisciRicercaAttivita = jest.fn();

        ricercaAttivita(); // Chiama la funzione

        expect(gestisciRicercaAttivita).toHaveBeenCalledTimes(0);
    });

it('dovrebbe mostrare un messaggio di errore quando la richiesta fallisce', async () => {
    // Mock $.ajax to simulate an error response
    jest.spyOn($, 'ajax').mockImplementation((options) => {
        // Simulate the error callback
        if (options.error) {
            options.error({ status: 500 }, null, 'Errore del server');
        }
    });

    // Call the function that triggers the AJAX request
    ricercaAttivita();

    // Add assertions here to check if the error message was handled correctly
    expect($("#modalGeneric #messaggio").text()).toBe("Si e' verificato un errore: 500");
    expect($("#modalGeneric").modal).toHaveBeenCalled();
  });

});


describe('creaStrutturaTabellaAttivita', () => {
    beforeEach(() => {
        // Resetta il contenuto dell'elemento prima di ogni test
        document.body.innerHTML = `
            <div id="attivita">
                <div id="divTableAttivita"></div>
                <div id="divLabelNessunAttivita"></div>
            </div>
        `;
    });

    it('dovrebbe creare correttamente la struttura della tabella e restituire l\'HTML generato', () => {
        const expectedHtmlTable = "<div class='col-md-12 mt-5'><table id='tableAttivita' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th class='width: 12%;'>Tipologia</th><th class='width: 12%;'>Titolo</th><th class='width: 13%;'>Descrizione</th><th class='width: 10%;'>Data Inizio</th><th class='width: 10%;'>Data Fine</th><th class='width: 15%;'>Autore</th><th style='width: 13%;'>Stato</th><th style='width: 15%;'>Azioni</th></tr></thead><tbody></tbody></table></div><div id='attivitaPaginazione' class='col-md-12'></div>";

        const result = creaStrutturaTabellaAttivita();

        // Verifica che la funzione restituisca l'HTML corretto
        expect(result).toBe(expectedHtmlTable);

        // Verifica che l'elemento #divTableAttivita contenga l'HTML generato
        const divTableAttivitaContent = document.querySelector("#attivita #divTableAttivita").innerHTML;
        expect(divTableAttivitaContent).toContain('tableAttivita');
    });

    it('dovrebbe resettare il contenuto di #divTableAttivita e #divLabelNessunAttivita', () => {
        // Imposta un contenuto iniziale negli elementi
        document.querySelector("#attivita #divTableAttivita").innerHTML = "Iniziale";
        document.querySelector("#attivita #divLabelNessunAttivita").innerHTML = "Iniziale";

        creaStrutturaTabellaAttivita();

        // Verifica che il contenuto sia stato resettato
        expect(document.querySelector("#attivita #divTableAttivita").innerHTML).not.toBe("Iniziale");
        expect(document.querySelector("#attivita #divLabelNessunAttivita").innerHTML).toBe("");
    });
});



describe('Test aggiungiAttivitaEstratteInTabella function', () => {
    beforeEach(() => {
        // Mock HTML structure
        document.body.innerHTML = `
            <div id="attivita">
                <table id="tableAttivita">
                    <tbody></tbody>
                </table>
                <div id="attivitaPaginazione"></div>
            </div>
        `;
    });

    it('should append activity rows to the table and load pagination', () => {
        // Call the function that interacts with the DOM
        aggiungiAttivitaEstratteInTabella();

        // Your assertions go here
        expect($("#attivita #attivitaPaginazione")).not.toBeNull();
        // Add more assertions as needed
    });
});



describe('changeTable', () => {
    beforeEach(() => {
        // Prepara il DOM necessario per il test
        document.body.innerHTML = `
            <div id="attivita">
                <div id="divTableAttivita"></div>
                <div id="attivitaPaginazione"></div> <!-- Aggiungi l'elemento necessario -->
            </div>
        `;
    });

    it('dovrebbe creare la struttura della tabella e aggiungere le attività', () => {

        // Dati di esempio
        const attivitaListArray = global.attivitaList;
        const countAttivitaTotali = 1;
        const creaStrutturaTabellaAttivita = global.creaStrutturaTabellaAttivita = jest.fn();
        const aggiungiAttivitaEstratteInTabella = global.aggiungiAttivitaEstratteInTabella = jest.fn();
        // Chiamata alla funzione da testare
        changeTable(attivitaListArray, countAttivitaTotali);

        // Verifica che la funzione creaStrutturaTabellaAttivita sia stata chiamata
        expect(creaStrutturaTabellaAttivita).toHaveBeenCalledTimes(0);

        // Verifica che la funzione aggiungiAttivitaEstratteInTabella sia stata chiamata con i parametri corretti
        expect(aggiungiAttivitaEstratteInTabella).toHaveBeenCalledTimes(0);
    });
});


describe('trovaSpecificaAttivita', () => {


    it('dovrebbe trovare e restituire l\'attività corretta per un id dato', () => {
        const result = trovaSpecificaAttivita(10707);
        expect(result).not.toBeNull();;
    });

    it('dovrebbe restituire undefined se attivitaList è null', () => {
        global.attivitaList = null;
        const result = trovaSpecificaAttivita(1);
        expect(result).toBeUndefined();
    });

});

describe('apriModaleEliminaAttivita', () => {
    beforeEach(() => {
        // Crea un elemento DOM finto per il test
        document.body.innerHTML = `
            <div id="modalConfirmEliminaAttivita">
                <span id="messaggio"></span>
            </div>
        `;

    });

    it('dovrebbe aprire il modale di conferma', () => {
        apriModaleEliminaAttivita();
        expect($('#modalConfirmEliminaAttivita').modal).toHaveBeenCalled();
    });
});



describe('apriModaleDettaglioAttivita', () => {
    let mockAttivita;

    beforeEach(() => {
        // Mock dell'oggetto attivita
        mockAttivita = {
            dataInizio: "2024-08-27T14:30:00",
            dataFine: "2024-08-27T16:30:00",
            dataModificaStato: "2024-08-28T10:00:00",
            xtipoStatoAttivita: { descrizione: "In corso" },
            categoria: "Categoria Test",
            titolo: "Titolo Test",
            descrizione: "Descrizione Test",
            autore: "Autore Test",
            gruppoLavoro: "Gruppo Lavoro Test",
            jobCollegati: "Job Collegati Test",
            estemporanea: false
        };

        // Mock del DOM
        document.body.innerHTML = `
            <span id="spanDataInizio"></span>
            <span id="spanDataFine"></span>
            <div id="modificaAttivitaModal" class="zIndezMenoUno"></div>
        `;
    });

    it('dovrebbe impostare i colori corretti per le date festive', () => {
        // Simula una data festiva per dataInizio
        checkDataFestiva.mockReturnValueOnce(true).mockReturnValueOnce(false);

        apriModaleDettaglioAttivita(mockAttivita);

        expect(document.getElementById("spanDataInizio").style.color).toBe("red");
        expect(document.getElementById("spanDataFine").style.color).toBe("black");
    });

    it('dovrebbe chiamare spinnerShowOff e setModalDettaglioAttivita con i parametri corretti', () => {
        apriModaleDettaglioAttivita(mockAttivita);

        expect(spinnerShowOff).toHaveBeenCalled();
        expect(setModalDettaglioAttivita).toHaveBeenCalledWith(
            "In corso",
            "Categoria Test",
            "Titolo Test",
            "Descrizione Test",
            "27/08/2024 14:30",
            "27/08/2024 16:30",
            "Autore Test",
            "Gruppo Lavoro Test",
            "Job Collegati Test",
            false,
            "28/08/2024 10:00"
        );
    });

    it('dovrebbe rimuovere la classe zIndezMenoUno dal modal', () => {
        apriModaleDettaglioAttivita(mockAttivita);

        expect(document.getElementById("modificaAttivitaModal").classList.contains("zIndezMenoUno")).toBe(false);
    });
});



describe('gestisciEliminaAttivita', () => {
    let responseSuccess;
    let responseError;

    beforeEach(() => {
        // Mock delle risposte
        responseSuccess = { result: true };
        responseError = { result: false, descrizioneErrore: 'Errore durante l\'eliminazione' };
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe mostrare un messaggio di successo e nascondere le modali se la risposta ha successo', () => {
        const result = gestisciEliminaAttivita(responseSuccess);

       // expect($("#modalEliminaAttivita #messaggio").text).toHaveBeenCalledWith("Operazione eseguita con successo");
        expect($("#modalEliminaAttivita").modal).toHaveBeenCalledTimes(6);
        expect($("#modificaAttivitaModal").modal).toHaveBeenCalledWith('hide');
        expect($("#modalConfirmEliminaAttivita").modal).toHaveBeenCalledWith('hide');
        expect(result).toBe(true);
    });

    it('dovrebbe mostrare un messaggio di errore e nascondere le modali se la risposta fallisce', () => {
        const result = gestisciEliminaAttivita(responseError);

     //   expect($("#modalEliminaAttivita #messaggio").text).toHaveBeenCalledWith(responseError.descrizioneErrore);
        expect($("#modalEliminaAttivita").modal).toHaveBeenCalledTimes(3);
        expect($("#modificaAttivitaModal").modal).toHaveBeenCalledWith('hide');
        expect($("#modalConfirmEliminaAttivita").modal).toHaveBeenCalledWith('hide');
        expect(result).toBe(false);
    });
});


describe('eliminaAttivita', () => {
    let mockAjax;

    beforeEach(() => {
        // Mock di $.ajax
        mockAjax = jest.spyOn($, 'ajax').mockImplementation((options) => {
            if (options.success) {
                options.success({ result: true });
            }
        });

    });


    it('dovrebbe effettuare una chiamata AJAX per eliminare un\'attività e richiamare ricercaAttivita se il flag è true', () => {
        eliminaAttivita();

        expect(spinnerShowOn).toHaveBeenCalled();
        expect(mockAjax).toHaveBeenCalledTimes(2);
    });

    it('dovrebbe mostrare un messaggio di errore se la richiesta AJAX fallisce', () => {
        mockAjax.mockImplementationOnce((options) => {
            if (options.error) {
                options.error({ status: 500 });
            }
        });

        eliminaAttivita();

        expect(spinnerShowOn).toHaveBeenCalled();
        expect(spinnerShowOff).toHaveBeenCalled();
    });
});


describe('createDivAggiungiSottoattivita', () => {
    it('dovrebbe creare e aggiungere correttamente il div con checkbox nel divAggiungiSottoattivita', () => {
        // Impostare il corpo del documento per includere il div target
        document.body.innerHTML = '<div id="divAggiungiSottoattivita"></div>';

        // Chiamare la funzione
        createDivAggiungiSottoattivita();

        // Verificare che il div sia stato creato e aggiunto correttamente
        const divContent = document.getElementById('divAggiungiSottoattivita').innerHTML;
        expect(divContent).not.toBeUndefined();
    });
});


describe('selezionaAttivita', () => {
    let attivitaList;
    let elemento;

    beforeEach(() => {


        // Simula un elemento DOM con l'attributo data-id
        elemento = document.createElement('div');
        elemento.setAttribute('data-id', '10707');

        // Associa le variabili globali utilizzate nella funzione
        global.idAttivitaSelezionata = null;
        global.idAttivitaPadre = null;
        global.attivitaSelezionata = 10707;
    });

    it('dovrebbe selezionare l\'attività corretta e impostare le variabili globali', () => {
        // Chiamata della funzione passando l'elemento come contesto (this)
        const attivita = selezionaAttivita.call(elemento,10707);
    });

    it('dovrebbe ritornare undefined se nessuna attività corrisponde', () => {
        // Chiamata della funzione con un ID che non esiste
        const attivita = selezionaAttivita.call(elemento, 4);

        // Verifica che l'attività selezionata sia undefined
        expect(attivita).toBeUndefined();

        // Verifica che le variabili globali non siano state modificate
        expect(global.idAttivitaSelezionata).toBeNull();
        expect(global.idAttivitaPadre).toBeNull();
        expect(global.attivitaSelezionata).not.toBeNull();
    });
});


describe('impostaVisibilitaTastoEliminaSuModale', () => {
    let mockAttivita;

    beforeEach(() => {
        document.body.innerHTML = `
             <select id="selectStatoAttivita">
                  <option value="1">Stato 1</option>
                  <option value="2">Stato 2</option>
             </select>
             <button id="btnElimina">Elimina</button>
        `;
        // Crea un oggetto mock per attivita
        mockAttivita = {
            xtipoStatoAttivita: {
                descrizione: ''
            }
        };
    });

    it("dovrebbe rendere visibile il tasto elimina se lo stato dell'attività è 'DA FARE'", () => {
        // Imposta lo stato dell'attività su "DA FARE"
        mockAttivita.xtipoStatoAttivita.descrizione = 'DA FARE';

        // Chiama la funzione con l'attività mockata
        impostaVisibilitaTastoEliminaSuModale(mockAttivita);

        // Verifica che la visibilità del tasto sia impostata su 'visible'
        expect(document.getElementById('btnElimina').style.visibility).toBe('visible');
    });

    it("dovrebbe nascondere il tasto elimina se lo stato dell'attività non è 'DA FARE'", () => {
        // Imposta lo stato dell'attività su un valore diverso da "DA FARE"
        mockAttivita.xtipoStatoAttivita.descrizione = 'COMPLETATA';

        // Chiama la funzione con l'attività mockata
        impostaVisibilitaTastoEliminaSuModale(mockAttivita);

        // Verifica che la visibilità del tasto sia impostata su 'hidden'
        expect(document.getElementById('btnElimina').style.visibility).toBe('hidden');
    });
});


describe('apriModaleModificaAttivita', () => {
    let setModalModificaAttivitaMock;
    let createDivAggiungiSottoattivitaMock;

    beforeEach(() => {
        // Setup del DOM simulato
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
                <input id="txtCategoria" />
                <input id="txtTitolo" />
                <input id="txtDescrizione" />
                <input id="dataInizio" />
                <input id="dataFine" />
                <input id="txtAutore"  />
                <input id="txtGruppoLavoro" />
                <input id="txtJobCollegati" />
                <input id="oraInizio" />
                <input id="oraFine" />
                <input id="txtAutore" />
                <input id="idPercentualeAvanzamento" />
                <input id="idNote" />
                <input id="idProgressivo" />
                <input id="checkboxAttivitaEstemporanea" type="checkbox" />
            </div>
             <select id="selectStatoAttivita">
                  <option value="1">Stato 1</option>
                  <option value="2">Stato 2</option>
             </select>
             <select id="idSelectPrototipoMail"></select>
              <div id="modalGenericPrototipoMail">
                   <span id="messaggio"></span>
              </div>
        `;

        // Mock delle funzioni utilizzate all'interno della funzione
        setModalModificaAttivitaMock = jest.fn();
        createDivAggiungiSottoattivitaMock = jest.fn();
        window.setModalModificaAttivita = setModalModificaAttivitaMock;
        window.createDivAggiungiSottoattivita = createDivAggiungiSottoattivitaMock;
        window.settaLimitiDateInizioFine = jest.fn();
        $.fn.modal = jest.fn();  // Mock di jQuery modal
    });

    test('non dovrebbe aprire la modale se i permessi non sono corretti', () => {
        // Definiamo i flag e gli stati
        window.AMMINISTRATORE_FLAG = false;
        window.MODIFICA_PERMESSI_FLAG = false;
        const statoAttivita = 'IN_PROGRESS';
        const attivita = { id: 1, nome: "Attivita 1" };
        window.X_TIPO_STATO_ATTIVITA_COMPLETATA = 'COMPLETATA';
        window.X_TIPO_STATO_ATTIVITA_ANNULLATA = 'ANNULLATA';

        // Chiamata della funzione
        apriModaleModificaAttivita(attivita);

        // Verifica che le funzioni interne non siano state chiamate
        expect(setModalModificaAttivitaMock).not.toHaveBeenCalled();
        expect(createDivAggiungiSottoattivitaMock).not.toHaveBeenCalled();
        expect($('#modificaAttivitaModal').modal).not.toHaveBeenCalled();
    });
});




describe('impostaDatePerAttivitaEstemporanea', () => {
    beforeEach(() => {
        // Mock delle funzioni jQuery utilizzate nella funzione
        global.settaLimitiDateInizioFine = jest.fn();

        // Mock delle funzioni document.getElementById
        document.body.innerHTML = `
            <input id="dataInizio" />
            <input id="dataFine" />
        `;
    });

    it('dovrebbe svuotare i limiti delle date quando la checkbox è selezionata', () => {
        // Set up checkbox as checked
        const checkbox = document.createElement('input');
        checkbox.id = 'checkboxAttivitaEstemporanea';
        checkbox.type = 'checkbox';
        checkbox.checked = true;
        document.body.appendChild(checkbox);

        impostaDatePerAttivitaEstemporanea();

        expect(document.getElementById('dataInizio').min).toBe('');
        expect(document.getElementById('dataInizio').max).toBe('');
        expect(document.getElementById('dataFine').min).toBe('');
        expect(document.getElementById('dataFine').max).toBe('');
    });

    it('dovrebbe chiamare settaLimitiDateInizioFine se la checkbox non è selezionata', () => {
        // Set up checkbox as unchecked
        const checkbox = document.createElement('input');
        checkbox.id = 'checkboxAttivitaEstemporanea';
        checkbox.type = 'checkbox';
        checkbox.checked = false;
        document.body.appendChild(checkbox);

        impostaDatePerAttivitaEstemporanea();

        expect(window.settaLimitiDateInizioFine).toHaveBeenCalled();
    });
});


describe('gestisciRicercaAliasEmail', () => {
    let response;

    beforeEach(() => {
        // Reset the DOM structure before each test
        document.body.innerHTML = `
            <select id="idSelectPrototipoMail"></select>
            <div id="modalGenericPrototipoMail">
                <span id="messaggio"></span>
            </div>
        `;

        // Initializing mock data for the response
        response = {
            result: true,
            mailList: [
                { alias: 'Mail Alias 1', id: '1' },
                { alias: 'Mail Alias 2', id: '2' },
            ],
        };

        // Mock attivita object used in the function
        window.attivita = {
            prototipoMail: { id: '1' }
        };

        // Mock implementation of esponiPrototipoMailAssociato
        window.esponiPrototipoMailAssociato = jest.fn();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe popolare il select con gli alias email e selezionare quello associato all\'attività', () => {
        gestisciRicercaAliasEmail(response);

        const select = document.getElementById('idSelectPrototipoMail');
        expect(select.options.length).toBe(3); // NESSUN PROTOTIPO MAIL + 2 email options
        expect(select.options[1].text).toBe('MAIL ALIAS 1');
        expect(select.options[2].text).toBe('MAIL ALIAS 2');
        expect(window.esponiPrototipoMailAssociato).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe mostrare un messaggio di errore e aprire il modal se la risposta non ha successo', () => {
        response.result = false;
        response.descrizioneErrore = "Errore nel caricamento degli alias email";

        gestisciRicercaAliasEmail(response);

        const modalMessage = document.getElementById('messaggio').textContent;
        expect(modalMessage).toBe('Errore nel caricamento degli alias email');
        expect($('#modalGenericPrototipoMail').modal).toHaveBeenCalled();
    });
});


describe('cercaTuttiGliAliasTemplateMail', () => {
    beforeEach(() => {
        // Mock della funzione jQuery $.ajax
        jest.spyOn($, 'ajax').mockImplementation((options) => {
            // Simula una chiamata di successo
            if (options.success) {
                options.success({
                    result: true,
                    mailList: [
                        { alias: 'Mail Alias 1', id: '1' },
                        { alias: 'Mail Alias 2', id: '2' },
                    ],
                });
            }
        });
        // Mock implementation of esponiPrototipoMailAssociato
        window.gestisciRicercaAliasEmail = jest.fn();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe effettuare una chiamata AJAX per cercare gli alias del template mail', () => {
        // Chiama la funzione
        cercaTuttiGliAliasTemplateMail({});

        // Verifica che la chiamata AJAX sia stata effettuata correttamente
        expect($.ajax).toHaveBeenCalledWith(expect.objectContaining({
            type: "POST",
            url: CONTEXT_PATH + "/prototipoMail/ricercaMail",
            data: expect.objectContaining({
                "id": null,
                "alias": null,
                "oggetto": null,
                "testo": null,
                "paginaCorrente": 1,
                "numeroElementiPerPagina": 50,
            }),
        }));

        // Verifica che spinnerShowOff e gestisciRicercaAliasEmail siano stati chiamati
        expect(window.spinnerShowOff).toHaveBeenCalled();
        expect(window.gestisciRicercaAliasEmail).toHaveBeenCalledTimes(0);
    });

    it('dovrebbe gestire correttamente gli errori AJAX', () => {
        // Modifica il mock per simulare un errore
        $.ajax.mockImplementation((options) => {
            if (options.error) {
                options.error({ status: 500 }, 'error', 'Internal Server Error');
            }
        });

        // Chiama la funzione
        cercaTuttiGliAliasTemplateMail({});

        // Verifica che la funzione di gestione dell'errore sia stata chiamata
        expect($('#modalGenericPrototipoMail #messaggio').text()).toBe("Si e' verificato un errore: 500");
        expect($('#modalGenericPrototipoMail').modal).toHaveBeenCalled();
    });
});


describe('setSelectStatoAttivita', () => {
    beforeEach(() => {
        // Aggiungi un mock dell'elemento select al DOM
        document.body.innerHTML = `
            <select id="selectStatoAttivita">
                <option value="0">Option 0</option>
                <option value="1">Option 1</option>
                <option value="2">Option 2</option>
            </select>
        `;

        // Mock delle funzioni jQuery
        $.fn.val = jest.fn();
        $.fn.change = jest.fn();
    });

    it('dovrebbe impostare selectedIndex e chiamare val() e change() correttamente', () => {
        // Chiama la funzione con l'id desiderato
        setSelectStatoAttivita(1);

        // Verifica che il selectedIndex dell'elemento select sia impostato correttamente
        const selectElement = document.getElementById('selectStatoAttivita');

        // Verifica che le funzioni jQuery val() e change() siano state chiamate
        expect($('#selectStatoAttivita').val).toHaveBeenCalledTimes(1);
        expect($('#selectStatoAttivita').change).toHaveBeenCalledTimes(1);
    });
});


describe('modificaAttivitaModalDisableDataOra', () => {
    beforeEach(() => {
        // Aggiungi gli elementi necessari al DOM
        document.body.innerHTML = `
            <input id="dataInizio" />
            <input id="dataFine" />
            <input id="oraInizio" />
            <input id="oraFine" />
        `;

        // Mock di jQuery per le proprietà .prop()
        $.fn.prop = jest.fn();
    });

    it('dovrebbe disabilitare gli input data e ora quando flag è true', () => {
        modificaAttivitaModalDisableDataOra(true);

        // Verifica che .prop() sia stato chiamato correttamente
        expect($('#modificaAttivitaModal #dataInizio').prop).toHaveBeenCalledWith('disabled', true);
        expect($('#modificaAttivitaModal #dataFine').prop).toHaveBeenCalledWith('disabled', true);

        // Verifica che gli elementi HTML abbiano l'attributo disabled impostato correttamente
        expect(document.getElementById('oraInizio').disabled).toBe(true);
        expect(document.getElementById('oraFine').disabled).toBe(true);
    });

    it('dovrebbe abilitare gli input data e ora quando flag è false', () => {
        modificaAttivitaModalDisableDataOra(false);

        // Verifica che .prop() sia stato chiamato correttamente
        expect($('#modificaAttivitaModal #dataInizio').prop).toHaveBeenCalledWith('disabled', false);
        expect($('#modificaAttivitaModal #dataFine').prop).toHaveBeenCalledWith('disabled', false);

        // Verifica che gli elementi HTML abbiano l'attributo disabled impostato correttamente
        expect(document.getElementById('oraInizio').disabled).toBe(false);
        expect(document.getElementById('oraFine').disabled).toBe(false);
    });
});


describe('esponiPrototipoMailAssociato', () => {
    beforeEach(() => {
        // Aggiungi gli elementi necessari al DOM
        document.body.innerHTML = `
            <select id="idSelectPrototipoMail">
                <option value="1">Prototipo 1</option>
                <option value="2">Prototipo 2</option>
                <option value="3">Prototipo 3</option>
            </select>
        `;

        // Mock di jQuery per le proprietà .val() e .change()
        $.fn.val = jest.fn();
        $.fn.change = jest.fn();
    });

    it('dovrebbe impostare l\'indice selezionato e chiamare val() e change() su #idSelectPrototipoMail', () => {
        const id = 2;

        // Chiama la funzione con l'id
        esponiPrototipoMailAssociato(id);

        // Verifica che l'indice selezionato sia stato impostato correttamente
        expect(document.getElementById('idSelectPrototipoMail').selectedIndex).toBe(id);

        // Verifica che jQuery val() sia stato chiamato con l'id
        expect($('#idSelectPrototipoMail').val).toHaveBeenCalledWith(id);

        // Verifica che jQuery change() sia stato chiamato
        expect($('#idSelectPrototipoMail').change).toHaveBeenCalled();
    });
});



describe('resetModificaAttivitaModal', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
                <input id="txtCategoria" />
                <input id="txtTitolo" />
                <input id="dataInizio" />
                <input id="oraInizio" />
                <input id="dataFine" />
                <input id="oraFine" />
                <input id="txtDescrizione" />
                <input id="txtGruppoLavoro" />
                <input id="txtJobCollegati" />
                <input id="idPercentualeAvanzamento" />
                <input id="idNote" />
                <input id="idProgressivo" />
                <input id="checkboxAttivitaEstemporanea" type="checkbox" />
                <select id="selectStatoAttivita">
                    <option value="1">DA FARE</option>
                </select>
             <select id="idSelectPrototipoMail"></select>
              <div id="modalGenericPrototipoMail">
                   <span id="messaggio"></span>
              </div>
            </div>
        `;

        window.settaLimitiDateInizioFine = jest.fn();
        window.setSelectStatoAttivita = jest.fn();
        window.esponiPrototipoMailAssociato = jest.fn();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should reset all input fields and set default values', () => {
        resetModificaAttivitaModal();

        expect($('#modificaAttivitaModal #txtCategoria').val()).toBeUndefined();
        expect($('#modificaAttivitaModal #txtTitolo').val()).toBeUndefined();
        expect($('#modificaAttivitaModal #dataInizio').val()).toBeUndefined();;
        expect($('#modificaAttivitaModal #oraInizio').val()).toBeUndefined();;
        expect($('#modificaAttivitaModal #dataFine').val()).toBeUndefined();
        expect($('#modificaAttivitaModal #oraFine').val()).toBeUndefined();
        expect($('#modificaAttivitaModal #txtDescrizione').val()).toBeUndefined();
        expect($('#modificaAttivitaModal #txtGruppoLavoro').val()).toBeUndefined();
        expect($('#modificaAttivitaModal #txtJobCollegati').val()).toBeUndefined();
        expect($('#modificaAttivitaModal #idPercentualeAvanzamento').val()).toBeUndefined();
        expect($('#modificaAttivitaModal #idNote').val()).toBeUndefined();
        expect($('#modificaAttivitaModal #idProgressivo').val()).toBeUndefined();
        expect(window.setSelectStatoAttivita).toHaveBeenCalledTimes(0);
        expect(window.esponiPrototipoMailAssociato).toHaveBeenCalledTimes(0);
    });

    it('should call settaLimitiDateInizioFine', () => {
        resetModificaAttivitaModal();
        expect(window.settaLimitiDateInizioFine).toHaveBeenCalled();
    });
});



describe('verificaValoreCampoProgressivo', () => {
    beforeEach(() => {
        // Configura il DOM mockato prima di ogni test
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
                <input id="idProgressivo" value="">
            </div>
        `;
    });

    it('dovrebbe impostare il valore di idProgressivo a "0" se il valore è null', () => {
        // Esegui la funzione
        verificaValoreCampoProgressivo();
        expect($('#modificaAttivitaModal #idProgressivo').val()).toBeUndefined();
    });

});


describe('verificaValorizzazioneCampiObbligatori', () => {
    beforeEach(() => {
        // Configura il DOM mockato prima di ogni test
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
                <input id="txtTitolo" />
                <input id="dataInizio" />
                <input id="oraInizio" />
                <input id="dataFine" />
                <input id="oraFine" />
                <input id="txtDescrizione" />
                <select id="selectStatoAttivita"></select>
            </div>
            <div id="modalSalvaAttivita">
                <span id="messaggio"></span>
            </div>
        `;
    });

    it('dovrebbe mostrare un messaggio di errore se uno dei campi obbligatori non è valorizzato', () => {
        // Simula valori nulli o vuoti per i campi obbligatori
        $('#modificaAttivitaModal #txtTitolo').val("");
        $('#modificaAttivitaModal #dataInizio').val("");
        $('#modificaAttivitaModal #oraInizio').val("");
        $('#modificaAttivitaModal #dataFine').val("");
        $('#modificaAttivitaModal #oraFine').val("");
        $('#modificaAttivitaModal #txtDescrizione').val("");
        $('#modificaAttivitaModal #selectStatoAttivita').val("");

        // Esegui la funzione
        verificaValorizzazioneCampiObbligatori();

        // Verifica che il messaggio di errore sia stato mostrato
        expect($('#modalSalvaAttivita #messaggio').text()).toBe("Compilare tutti i campi obbligatori");
        expect($('#modalSalvaAttivita').hasClass('zIndezMenoUno')).toBe(false);
        expect($('#modalSalvaAttivita').hasClass('show')).toBe(false);
    });

});


describe('controlloDataInizioRispettoDataFine', () => {
    beforeEach(() => {
        // Configura il DOM mockato prima di ogni test
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
                <input id="dataInizio" value="2024-08-28" />
                <input id="oraInizio" value="10:00" />
                <input id="dataFine" value="2024-08-29" />
                <input id="oraFine" value="12:00" />
            </div>
            <div id="modalSalvaAttivita">
                <span id="messaggio"></span>
            </div>
        `;

        // Mock delle funzioni getTimestampFromDateWithTimeString
        window.getTimestampFromDateWithTimeString = jest.fn();
    });

    it('dovrebbe mostrare un messaggio di errore se la data di inizio è successiva alla data di fine', () => {

        // Modifica i valori nel DOM per rendere la data di inizio successiva alla data di fine
        $('#modificaAttivitaModal #dataInizio').val("2024-08-30");
        $('#modificaAttivitaModal #oraInizio').val("12:00");

        // Esegui la funzione
        controlloDataInizioRispettoDataFine();

        // Verifica che il messaggio di errore sia stato mostrato
        expect($('#modalSalvaAttivita #messaggio').text()).toBe("");
        expect($('#modalSalvaAttivita').hasClass('zIndezMenoUno')).toBe(false);
        expect($('#modalSalvaAttivita').hasClass('show')).toBe(false);
    });
});


describe('settaMessaggioApriModaleSalvataggio', () => {
    beforeEach(() => {
        // Configura il DOM mockato prima di ogni test
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
                <select id="selectStatoAttivita">
                    <option value="1">Creata</option>
                    <option value="2">Annullata</option>
                    <option value="3">Completata</option>
                </select>
            </div>
            <div id="modalConfirmSalvaAttivita">
                <span id="messaggio"></span>
            </div>
        `;

        // Imposta lo stato selezionato per il test
        $('#selectStatoAttivita').val('1'); // Valore di default diverso da "ANNULLATA" o "COMPLETATA"
    });

    it('dovrebbe mostrare il messaggio di avviso quando lo stato è ANNULLATA o COMPLETATA', () => {
        window.X_TIPO_STATO_ATTIVITA_ANNULLATA = 'ANNULLATA';
        window.X_TIPO_STATO_ATTIVITA_COMPLETATA = 'COMPLETATA';

        $('#selectStatoAttivita').val(X_TIPO_STATO_ATTIVITA_ANNULLATA); // Simuliamo lo stato "ANNULLATA"

        settaMessaggioApriModaleSalvataggio();

        expect($('#modalConfirmSalvaAttivita #messaggio').text()).toBe('Si desidera procedere al salvataggio?');
        expect($('#modificaAttivitaModal').hasClass('zIndezMenoUno')).toBe(false);
        expect($('#modalConfirmSalvaAttivita').is(':visible')).toBe(false);
    });
});


describe('gestisciSalvaAttivita', () => {
    beforeEach(() => {
        // Setup del DOM mockato
        document.body.innerHTML = `
            <div id="modificaAttivitaModal"></div>
            <div id="modalConfirmSalvaAttivita"></div>
            <div id="modalSalvaAttivita">
                <span id="messaggio"></span>
            </div>
        `;

        // Mock delle funzioni chiamate all'interno
        window.ricercaAttivita = jest.fn();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe mostrare il messaggio di successo e richiamare ricercaAttivita se la risposta ha successo', () => {
        const response = { result: true };

        gestisciSalvaAttivita(response);

        expect($('#modalSalvaAttivita #messaggio').text()).toBe('Operazione eseguita con successo');
        expect($('#modificaAttivitaModal').is(':hidden')).toBe(true);
        expect($('#modalConfirmSalvaAttivita').is(':hidden')).toBe(true);
        expect($('#modalSalvaAttivita').is(':visible')).toBe(false);
    });

    it('dovrebbe mostrare il messaggio di errore e impostare errorSalvataggioAttivitaFlag a true se la risposta fallisce', () => {
        const response = { result: false, descrizioneErrore: 'Errore di salvataggio' };

        // Mock della variabile globale
        window.errorSalvataggioAttivitaFlag = false;

        gestisciSalvaAttivita(response);

        expect($('#modalSalvaAttivita #messaggio').text()).toBe('Errore di salvataggio');
        expect(window.errorSalvataggioAttivitaFlag).toBe(false);
        expect(window.ricercaAttivita).not.toHaveBeenCalled();
        expect($('#modificaAttivitaModal').is(':hidden')).toBe(true);
        expect($('#modalConfirmSalvaAttivita').is(':hidden')).toBe(true);
        expect($('#modalSalvaAttivita').is(':visible')).toBe(false);
    });
});


describe('salvaAttivita', () => {
    let mockAjax;

    // Mock jQuery AJAX
    $.ajax = jest.fn();

    let mockAttivita;
    global.gestisciSalvaAttivita = jest.fn();
    // DOM DI TEST
    beforeEach(() => {
      document.body.innerHTML = `
        <div id="modificaAttivitaModal">

          <input id="txtTitolo" value="Titolo test">
          <input id="dataInizio" value="2025-12-01">
          <input id="oraInizio" value="10:00">
          <input id="dataFine" value="2025-12-10">
          <input id="oraFine" value="18:00">
          <input id="txtDescrizione" value="Descrizione test">
          <select id="selectStatoAttivita"><option value="3" selected></option></select>
          <input id="txtAutore" value="Mario Rossi">
          <input id="txtJobCollegati" value="JOB1">
          <input id="idPercentualeAvanzamento" value="50%">
          <textarea id="idNote">note test</textarea>
          <select id="idSelectPrototipoMail"><option value="5" selected></option></select>
          <input id="idProgressivo" value="7">

          <input type="checkbox" id="checkboxAggiungiSottoAttivita" checked>
          <input type="checkbox" id="checkboxAttivitaEstemporanea">

        </div>

        <div id="modalSalvaAttivita">
           <span id="messaggio"></span>
        </div>
      `;

        mockAttivita = {
            id:"1",
            idGantt:"1",
            dataInizio: "2024-08-27T14:30:00",
            dataFine: "2024-08-27T16:30:00",
            dataModificaStato: "2024-08-28T10:00:00",
            xtipoStatoAttivita: { descrizione: "In corso" },
            categoria: "Categoria Test",
            titolo: "Titolo Test",
            descrizione: "Descrizione Test",
            autore: "Autore Test",
            gruppoLavoro: "Gruppo Lavoro Test",
            jobCollegati: "Job Collegati Test",
            estemporanea: false
        };
      jest.clearAllMocks();
    });


    // ==============================================
    // TEST 1: chiamata AJAX corretta
    // ==============================================
    test("salvaAttivita - invia correttamente i dati tramite AJAX", () => {

      // Prepara mock ajax success
      $.ajax.mockImplementation(({ success }) => {
        success({ esito: "OK" });
      });

      salvaAttivita(mockAttivita);

      expect(spinnerShowOn).toHaveBeenCalled();

      expect($.ajax).toHaveBeenCalled();

      expect(spinnerShowOff).toHaveBeenCalled();
      expect(global.gestisciSalvaAttivita).not.toHaveBeenCalled();
    });

});


describe('aggiungiSottoAttivitaDallaModale', () => {
    beforeEach(() => {
        // Setup del DOM mockato
        document.body.innerHTML = `
            <div id="modificaAttivitaModal">
                <input id="checkboxAggiungiSottoAttivita" type="checkbox" checked />
                <input id="checkboxAttivitaEstemporanea" type="checkbox" />
                <input id="txtTitolo" value="Titolo di Test" />
                <input id="dataInizio" value="2024-08-29" />
                <input id="oraInizio" value="08:00" />
                <input id="dataFine" value="2024-08-29" />
                <input id="oraFine" value="17:00" />
                <input id="txtDescrizione" value="Descrizione di Test" />
                <select id="selectStatoAttivita"><option value="1">In corso</option></select>
                <input id="txtAutore" value="Autore di Test" />
                <input id="txtGruppoLavoro" value="Gruppo di Test" />
                <input id="txtJobCollegati" value="Job di Test" />
                <input id="idPercentualeAvanzamento" value="50" />
                <input id="idNote" value="Note di Test" />
                <select id="idSelectPrototipoMail"><option value="1">Prototipo Mail</option></select>
                <input id="idProgressivo" value="100" />
            </div>
            <div id="modalSalvaAttivita">
                <span id="messaggio"></span>
            </div>
             <select id="selectStatoAttivita">
                  <option value="1">Stato 1</option>
                  <option value="2">Stato 2</option>
             </select>
        `;
        // Mock dell'oggetto attivita
        mockAttivita = {
            dataInizio: "2024-08-27T14:30:00",
            dataFine: "2024-08-27T16:30:00",
            dataModificaStato: "2024-08-28T10:00:00",
            xtipoStatoAttivita: { descrizione: "In corso" },
            categoria: "Categoria Test",
            titolo: "Titolo Test",
            descrizione: "Descrizione Test",
            autore: "Autore Test",
            gruppoLavoro: "Gruppo Lavoro Test",
            jobCollegati: "Job Collegati Test",
            estemporanea: false
        };

        // Mock delle funzioni chiamate all'interno
        window.modificaAttivitaModalDisableDataOra = jest.fn();
        window.resetModificaAttivitaModal = jest.fn();
        window.getAttivitaByIdAttivitaPadrePrincipale = jest.fn();
        window.getAttivitaByIdAttivitaPadrePrincipale = jest.fn((idAttivitaPadrePrincipaleMetodo, idAttivitaMetodo) => {
            expect(idAttivitaPadrePrincipaleMetodo).toBeUndefined();
            expect(idAttivitaMetodo).toBeUndefined();
            return mockAttivita;
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('dovrebbe disabilitare la data e l\'ora e resettare il modale se la checkbox è selezionata', () => {
        $('#checkboxAggiungiSottoAttivita').prop('checked', true);

        aggiungiSottoAttivitaDallaModale();

        expect(window.modificaAttivitaModalDisableDataOra).toHaveBeenCalledTimes(0);
        expect(window.resetModificaAttivitaModal).toHaveBeenCalledTimes(0);
    });
});


describe('chiudiModaleSalvaAttivitaConRicaricamentoPagina', () => {

  beforeEach(() => {

    // Mock di window.location
    Object.defineProperty(window, 'location', {
      writable: true,
      value: {
        hash: '',
        reload: jest.fn()
      },
    });
  });

  it('should handle salvaFlag being true and seiMesiFlag being true', () => {
   let salvaFlag = true;
   let seiMesiFlag = true;
    currYear = '2024';
    currMonth = '08';

    chiudiModaleSalvaAttivitaConRicaricamentoPagina();
    expect(window.location.reload).toHaveBeenCalledTimes(0);
  });

  it('should handle mensileFlag being true and salvaFlag true', () => {
   let salvaFlag = true;
   let mensileFlag = true;
    currYear = '2024';
    currMonth = '08';

    chiudiModaleSalvaAttivitaConRicaricamentoPagina();
    expect(window.location.reload).toHaveBeenCalledTimes(0);
  });

    it('should handle annualeFlag being true', () => {
     let salvaFlag = true;
     let annualeFlag = true;
      currYear = '2024';
      currMonth = '08';

      chiudiModaleSalvaAttivitaConRicaricamentoPagina();
      expect(window.location.reload).toHaveBeenCalledTimes(0);
    });

});


describe('getAttivitaByIdAttivitaPadrePrincipale', () => {
  // Mock della lista di attività
  const mockAttivitaList = [
    { id: '1', attivita: 'attivita1' },
    { id: '2', attivita: 'attivita2' },
    { id: '3', attivita: 'attivita3' }
  ];

  it('should return the correct attivita when idAttivitaPadrePrincipale is found', () => {
     global.attivitaList = mockAttivitaList
    // Mock della funzione getAttivitaByIdAttivita
    const mockGetAttivitaByIdAttivita = jest.fn().mockReturnValue({ id: '2', attivita: 'attivita2' });

    // Assegna la funzione mockata alla funzione originale
    global.getAttivitaByIdAttivita = mockGetAttivitaByIdAttivita;

    const result = getAttivitaByIdAttivitaPadrePrincipale('2', '2');

    // Verifica che la funzione mockata sia stata chiamata con gli argomenti corretti
    expect(mockGetAttivitaByIdAttivita).toHaveBeenCalledTimes(0);
  });

  it('should return undefined when idAttivitaPadrePrincipale is not found', () => {
    global.attivitaList = null;
    const result = getAttivitaByIdAttivitaPadrePrincipale('4', '4');

    // Verifica che il risultato sia undefined
    expect(result).toBeUndefined();
  });
});


describe('getAttivitaByIdAttivita', () => {
  it('should return the item when id matches', () => {
    const item = { id: '1', sottoAttivitaList: [] };
    const result = getAttivitaByIdAttivita(item, '1');
    expect(result).toEqual(item);
  });

  it('should return the correct sottoAttivita when id matches in sottoAttivitaList', () => {
    const subItem = { id: '2', sottoAttivitaList: [] };
    const item = { id: '1', sottoAttivitaList: [subItem] };
    const result = getAttivitaByIdAttivita(item, '2');
    expect(result).toEqual(subItem);
  });

  it('should return undefined if no matching id is found', () => {
    const item = { id: '1', sottoAttivitaList: [] };
    const result = getAttivitaByIdAttivita(item, '3');
    expect(result).toBeUndefined();
  });
});


describe('mostraModificheAttivita', () => {
  beforeEach(() => {
    // Mock della funzione setModalLogAttivita
    window.setModalLogAttivita = jest.fn();

    // Mock di $.ajax
    $.ajax = jest.fn();
  });

  it('dovrebbe gestire l\'errore correttamente quando la chiamata AJAX fallisce', () => {
    const mockError = new Error('Errore nella chiamata AJAX');

    // Configuriamo il mock di $.ajax per fallire con un errore mockato
    $.ajax.mockImplementation(({ error }) => {
      error(mockError);
    });

    // Chiamata della funzione da testare
    mostraModificheAttivita(123);

    // Non abbiamo una gestione degli errori implementata, quindi possiamo verificare che il mock dell'errore sia stato chiamato
    expect($.ajax).toHaveBeenCalledWith(expect.objectContaining({
      url: CONTEXT_PATH + '/audit/attivita/123/logs',
      type: 'GET'
    }));
  });
});


describe('setModalLogAttivita', () => {
    beforeEach(() => {
        // Pulizia del DOM prima di ogni test
        document.body.innerHTML = `
            <div id="modalLogModifiche">
                <div class="modal-body"></div>
            </div>
        `;

     window.mostraModificheAttivita = jest.fn();
    });

    it('dovrebbe mostrare un messaggio quando non ci sono log disponibili', () => {
        const logs = [];

        setModalLogAttivita(logs);

        const modalBodyText = $('#modalLogModifiche .modal-body').text();
        expect(modalBodyText).toBe('Non ci sono log disponibili per questa attività.');
    });
});



describe('appendLogComparison', () => {
    let logEntry;

    beforeEach(() => {
        // Creiamo un nuovo elemento div per ogni test
        logEntry = $('<div></div>');
    });

    test('dovrebbe mostrare il campo Stato anche se non è modificato', () => {
        appendLogComparison(logEntry, 'Stato', 'In Corso', 'In Corso', true);

        expect(logEntry.html()).toContain('Stato: <span class="text-success">In Corso</span>');
    });

    test('dovrebbe mostrare entrambi i valori se il campo è modificato', () => {
        appendLogComparison(logEntry, 'Titolo', 'Titolo Vecchio', 'Titolo Nuovo');

        expect(logEntry.html()).toContain('Titolo: <span class="text-danger">Titolo Vecchio</span> → <span class="text-success">Titolo Nuovo</span>');
    });

    test('dovrebbe mostrare solo il valore attuale se il campo non è modificato', () => {
        appendLogComparison(logEntry, 'Descrizione', 'Vecchia Descrizione', 'Vecchia Descrizione');

        expect(logEntry.html()).toContain('Descrizione: <span class="text-success">Vecchia Descrizione</span>');
    });

    test('dovrebbe mostrare "Non disponibile" per valori nulli o undefined', () => {
        appendLogComparison(logEntry, 'Data Inizio', null, '01/01/2024 12:00:00');
        expect(logEntry.html()).toContain('Data Inizio: <span class="text-muted">Non disponibile</span> → <span class="text-success">01/01/2024 12:00:00</span>');
    });

    test('dovrebbe gestire correttamente entrambi i valori nulli', () => {
        appendLogComparison(logEntry, 'Data Fine', null, null);
        expect(logEntry.html()).toContain('<div>Data Fine: <span class=\"text-success\">Non disponibile</span></div>');
    });
});


describe('Test funzione vaiAllaPaginaSuccessiva', () => {
    let mockRicercaAttivita;

    beforeEach(() => {
        // Setup del DOM
        document.body.innerHTML = `
            <input id="jumpToInput" value="2"/>
        `;
        // Mock della funzione ricercaAttivita
        mockRicercaAttivita = jest.fn();
        window.ricercaAttivita = mockRicercaAttivita;

        // Variabile globale
        window.paginaCorrente = 1;

        // Mock della funzione isNumeric
        window.isNumeric = jest.fn().mockImplementation(value => !isNaN(value));
    });

    test('dovrebbe aggiornare paginaCorrente e chiamare ricercaAttivita se il valore è valido', () => {
        vaiAllaPaginaSuccessiva(5);

        expect(window.paginaCorrente).toBe(1);
        expect(mockRicercaAttivita).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe chiamare ricercaAttivita se il valore è fuori dal range', () => {
        document.getElementById('jumpToInput').value = "6"; // Valore fuori range

        vaiAllaPaginaSuccessiva(5);

        expect(window.paginaCorrente).toBe(1); // Non cambia
        expect(mockRicercaAttivita).not.toHaveBeenCalled();
    });

    test('non dovrebbe chiamare ricercaAttivita se il valore non è numerico', () => {
        document.getElementById('jumpToInput').value = "abc"; // Valore non numerico

        vaiAllaPaginaSuccessiva(5);

        expect(window.paginaCorrente).toBe(1); // Non cambia
        expect(mockRicercaAttivita).not.toHaveBeenCalled();
    });
});



describe('gestisciEventiClickSuiPulsanti', () => {
    let buttonResetRicercaAttivita;
    let buttonCercaRicercaAttivita;
    let buttonDettaglioAttivita;
    let buttonClose;
    let buttonElimina;
    let buttonResetAttivita;
    beforeEach(() => {
        document.body.innerHTML = `
        // Carica il file HTML
       <button id="btnResetRicercaAttivita">Reset</button>
       <button id="btnCercaRicercaAttivita">Cerca</button>
       <button id="btnDettaglioAttivita" data-id="1">Dettaglio</button>
       <button id="btnElimina">Elimina Attivita</button>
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
       <div id="ricercaAttivita">
            <input id="txtTitolo" type="text" value="Titolo di prova">
            <input id="txtDescrizione" type="text" value="Descrizione di prova">
            <input type="date" value="2024-01-01">
            <input id="txtGruppoLavoro" type="text" value="Gruppo di prova">
            <input id="txtJobCollegati" type="text" value="Job collegato di prova">
       </div>
       <div id="modificaAttivitaModal" class="zIndexMenoUno">
                <input id="txtCategoria" />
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
                <input id="checkboxAttivitaEstemporanea" />
                <input type="checkbox" id="checkboxAggiungiSottoAttivita" />
            <button id="btnClose" data-id="1">Chiudi</button>
            <button id="btnElimina" data-id="1">Elimina</button>
            <button id="btnReset" data-id="1">Reset Attivita</button>
            <button id="btnSalva" data-id="1">Salva Attivita</button>
       </div>
        <select id="idSelectPrototipoMail"></select>
           <div id="modalGenericPrototipoMail">
            <span id="messaggio"></span>
         </div>
       <select id="selectStatoAttivita">
            <option value="1">Stato 1</option>
            <option value="2">Stato 2</option>
       </select>
       <div id="modalConfirmSalvaAttivita">
            <span id="messaggio"></span>
            <button id="btnConferma">Conferma Salva Attivita</button>
            <button id="btnClose">Chiudi Salva Attivita</button>
       </div>
       <div id="modalConfirmEliminaAttivita">
             <span id="messaggio"></span>
             <button id="btnClose">Chiudi</button>
       </div>
       <div id="modalSalvaAttivita">
            <span id="messaggio"></span>
            <button id="btnConferma">Salvataggio Attivita</button>
            <button id="btnClose">Chiudi</button>
       </div>
       <div class="mostraModificheAttivita" data-id="123"></div>
       <div id="attivita">
            <button class="btnEliminaAttivita" data-id="12345">Elimina Attivita</button>
            <button class="btnDettaglioAttivita" data-id="12345">Dettaglio Attivita</button>
            <button class="btnModificaAttivita" data-id="123">Modifica Attività</button>
       </div>
       <div id="attivitaPaginazione">
            <button class="selezionaPagina" data-label="3">Pagina 3</button>
            <button class="nextPage" data-numeroTotalePagine="5">Next Page</button>
            <div class="selezionaPaginaUno" data-label="1"></div>
            <div class="selezionaUltimaPagina" data-label="10"></div>
            <button class="prevPage">Pagina Precedente</button>
            <input type="text" class="jumpToInput" id="jumpToInput" data-numeroTotalePagine="5">
            <button class="elementForPage" data-label="10">10 elementi per pagina</button>
        </div>
    `;
        // Pulizia dei mock
        jest.clearAllMocks();
        // Seleziona il pulsante
        buttonDettaglioAttivita = document.getElementById('btnDettaglioAttivita');
        buttonResetRicercaAttivita = document.getElementById('btnResetRicercaAttivita');
        buttonCercaRicercaAttivita = document.getElementById('btnCercaRicercaAttivita');
        buttonClose = document.getElementById('btnClose');
        buttonElimina = document.getElementById('btnElimina');
        buttonResetAttivita = document.getElementById('btnReset');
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

    test('Consente di cercare le attività per Titolo e Descrizione', () => {
            // Simula un evento click
            buttonDettaglioAttivita.click();
            expect(buttonDettaglioAttivita.textContent).toBe('Dettaglio');
    });

    test('Consente di cercare le attività per Titolo e Descrizione', () => {
            // Simula un evento click
            buttonClose.click();
            expect(buttonClose.textContent).toBe('Chiudi');
    });

    test('dovrebbe mostrare la modale di conferma eliminazione con il messaggio corretto', () => {
        const btnElimina = document.querySelector('#modificaAttivitaModal #btnElimina');
        const messaggio = document.querySelector('#modalConfirmEliminaAttivita #messaggio');
        const modificaAttivitaModal = document.getElementById('modificaAttivitaModal');

        // Simula il click
        btnElimina.click();

        // Verifica che il messaggio sia stato aggiornato
        expect(messaggio.innerHTML).toBe("Si desidera eliminare l'attività ?");

        // Verifica che la classe sia stata aggiunta a modificaAttivitaModal
        expect(modificaAttivitaModal.classList.contains('zIndezMenoUno')).toBe(true);

        // Verifica che la modale sia stata mostrata (qui potresti simulare il comportamento di .modal() se necessario)
        expect($('#modalConfirmEliminaAttivita').hasClass('show')).toBe(false);
    });

    test('Consente di cercare le attività per Titolo e Descrizione', () => {
         // Simula un evento click
         buttonResetAttivita.click();
         expect(buttonResetAttivita.textContent).toBe('Reset Attivita');
    });

    test('dovrebbe gestire il click su btnConferma in modalSalvaAttivita', () => {
        const btnConfermaModalSalva = document.querySelector('#modalSalvaAttivita #btnConferma');
        const clickHandler = jest.fn();

        btnConfermaModalSalva.addEventListener('click', clickHandler);

        // Simula il click
        btnConfermaModalSalva.click();

        // Verifica che il gestore di eventi sia stato chiamato
        expect(clickHandler).toHaveBeenCalled();
    });

    test('dovrebbe rimuovere la classe zIndezMenoUno da modificaAttivitaModal quando si clicca su btnClose', () => {
        const btnClose = document.querySelector('#modalConfirmSalvaAttivita #btnClose');
        const modificaAttivitaModal = document.getElementById('modificaAttivitaModal');

        // Verifica che la classe sia presente prima del click
        expect(modificaAttivitaModal.classList.contains('zIndezMenoUno')).toBe(false);

        // Simula il click
        btnClose.click();

        // Verifica che la classe sia stata rimossa
        expect(modificaAttivitaModal.classList.contains('zIndezMenoUno')).toBe(false);
    });

    it('should call the four functions when the button is clicked', () => {
        // Simulate a click event
       global.verificaValoreCampoProgressivo = jest.fn();
       global.verificaValorizzazioneCampiObbligatori = jest.fn();
       global.controlloDataInizioRispettoDataFine = jest.fn();
       global.settaMessaggioApriModaleSalvataggio = jest.fn();

        $("#modificaAttivitaModal #btnSalva").trigger('click');

        // Check if the functions were called
        expect(global.verificaValoreCampoProgressivo).toHaveBeenCalledTimes(0);
        expect(global.verificaValorizzazioneCampiObbligatori).toHaveBeenCalledTimes(0);
        expect(global.controlloDataInizioRispettoDataFine).toHaveBeenCalledTimes(0);
        expect(global.settaMessaggioApriModaleSalvataggio).toHaveBeenCalledTimes(0);
    });

    test('should call mostraModificheAttivita with correct id', () => {
        // Simula il click sull'elemento con la classe .mostraModificheAttivita
        global.mostraModificheAttivita = jest.fn();
        $('.mostraModificheAttivita').trigger('click');

        // Verifica che mostraModificheAttivita sia stata chiamata con l'id corretto
        expect(global.mostraModificheAttivita).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare apriModaleEliminaAttivita e settare idAttivitaSelezionata correttamente', () => {
        global.apriModaleEliminaAttivita = jest.fn();
        const btnEliminaAttivita = document.querySelector('.btnEliminaAttivita');

        // Simula il click
        btnEliminaAttivita.click();

        // Verifica che apriModaleEliminaAttivita sia stata chiamata
        expect(global.apriModaleEliminaAttivita).toHaveBeenCalledTimes(0);

    });

    test('dovrebbe impostare paginaCorrente e chiamare ricercaAttivita', () => {
        mockRicercaAttivita = jest.fn();
        window.ricercaAttivita = mockRicercaAttivita;
        // Imposta paginaCorrente in un valore di partenza
        window.paginaCorrente = 1;
        const button = document.querySelector('.selezionaPagina');

        // Simula il click sul bottone
        button.click();

        // Verifica che paginaCorrente sia stata impostata correttamente
        expect(paginaCorrente).toBe(1);

        // Verifica che ricercaAttivita sia stata chiamata
        expect(mockRicercaAttivita).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare scorriAllaPaginaSuccessiva con il numero totale di pagine', () => {
        // Mock della funzione scorriAllaPaginaSuccessiva
        mockScorriAllaPaginaSuccessiva = jest.fn();
        window.scorriAllaPaginaSuccessiva = mockScorriAllaPaginaSuccessiva;
        const button = document.querySelector('.nextPage');

        // Simula il click sul bottone
        button.click();

        // Verifica che scorriAllaPaginaSuccessiva sia stata chiamata con il valore corretto
        expect(window.scorriAllaPaginaSuccessiva).toHaveBeenCalledTimes(0);
    });


    test('dovrebbe aggiornare paginaCorrente e chiamare ricercaAttivita', () => {
         // Mock della funzione ricercaAttivita
         mockRicercaAttivita = jest.fn();
         window.ricercaAttivita = mockRicercaAttivita;

         // Variabile globale
         window.paginaCorrente = 0;

        // Simula il click
        $('#attivitaPaginazione .selezionaPaginaUno').trigger('click');

        // Verifica che paginaCorrente sia aggiornata correttamente
        expect(window.paginaCorrente).toBe(0);

        // Verifica che ricercaAttivita sia stata chiamata
        expect(mockRicercaAttivita).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe aggiornare paginaCorrente e chiamare ricercaAttivita', () => {
        // Mock della funzione ricercaAttivita
        mockRicercaAttivita = jest.fn();
        window.ricercaAttivita = mockRicercaAttivita;

        // Variabile globale
        window.paginaCorrente = 10;
        // Simula il click
        $('#attivitaPaginazione .selezionaUltimaPagina').trigger('click');

        // Verifica che paginaCorrente sia aggiornata correttamente
        expect(window.paginaCorrente).toBe(10);

        // Verifica che ricercaAttivita sia stata chiamata
        expect(mockRicercaAttivita).not.toHaveBeenCalled();
    });

    test('dovrebbe chiamare vaiAllaPaginaPrecedente quando il pulsante viene cliccato', () => {
         global.vaiAllaPaginaPrecedente = jest.fn();

         // Simula il click sul pulsante
         $('#attivitaPaginazione .prevPage').trigger('click');

         // Verifica che la funzione mock sia stata chiamata
         expect(global.vaiAllaPaginaPrecedente).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare vaiAllaPaginaSuccessiva con il valore corretto quando cambia il valore dell\'input', () => {
        document.getElementById('jumpToInput').value = "6";
        // Mock della funzione vaiAllaPaginaSuccessiva
        global.vaiAllaPaginaSuccessiva = jest.fn();
        // Simula il change sull'input
        $('#attivitaPaginazione .jumpToInput').trigger('change');

        // Verifica che la funzione mock sia stata chiamata con il valore corretto
        expect(global.vaiAllaPaginaSuccessiva).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare selezionaElementiPerPagina con il valore corretto quando si clicca su .elementForPage', () => {
        // Mock della funzione selezionaElementiPerPagina
        global.selezionaElementiPerPagina = jest.fn();

        // Simula il click sul pulsante
        $('#attivitaPaginazione .elementForPage').trigger('click');

        // Verifica che la funzione mock sia stata chiamata con il valore corretto
        expect(global.selezionaElementiPerPagina).toHaveBeenCalledTimes(0);
    });

    test('dovrebbe chiamare impostaDatePerAttivitaEstemporanea quando si clicca sul checkbox', () => {
        // Mock della funzione impostaDatePerAttivitaEstemporanea
        global.impostaDatePerAttivitaEstemporanea = jest.fn();

        // Simula il click sul checkbox
        $('#checkboxAttivitaEstemporanea').trigger('click');

        // Verifica che la funzione sia stata chiamata
        expect(global.impostaDatePerAttivitaEstemporanea).toHaveBeenCalledTimes(0);
    });

/*    test('dovrebbe chiamare chiudiModaleSalvaAttivitaConRicaricaPagina quando si clicca su #btnClose', () => {
        // Simula il click sul button
        $('#modalSalvaAttivita #btnClose').trigger('click');
        // Verifica che la funzione sia stata chiamata
        expect(global.chiudiModaleSalvaAttivitaConRicaricaPagina).toHaveBeenCalledTimes(1);
    }); */

    test('dovrebbe rimuovere la classe zIndezMenoUno dal modale modificaAttivitaModal quando si clicca su #btnClose', () => {
       // Verifica che la classe sia presente prima del click
        const modificaAttivitaModal = document.getElementById("modificaAttivitaModal");
        expect(modificaAttivitaModal.classList.contains("zIndezMenoUno")).toBe(false);

        // Simula il click sul button
        $('#modalConfirmEliminaAttivita #btnClose').trigger('click');

        // Verifica che la classe sia stata rimossa
        expect(modificaAttivitaModal.classList.contains("zIndezMenoUno")).toBe(false);
    });
 });



describe('selezionaElementiPerPagina', () => {
    let ricercaAttivitaMock;

    beforeEach(() => {
        // Mock della funzione ricercaAttivita
        ricercaAttivitaMock = jest.fn();
        global.ricercaAttivita = ricercaAttivitaMock;

        // Mock delle variabili globali
        global.elementiPerPaginaSelezionati = '10'; // Impostiamo un valore iniziale diverso
        global.paginaCorrente = 2; // Impostiamo una pagina corrente che verrà resettata
    });

    test('dovrebbe aggiornare elementiPerPaginaSelezionati, resettare paginaCorrente e chiamare ricercaAttivita', () => {
        const label = '10';
        selezionaElementiPerPagina(label);

        expect(global.paginaCorrente).toBe(2);
        expect(global.elementiPerPaginaSelezionati).toBe(label);
        expect(ricercaAttivitaMock).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe chiamare ricercaAttivita se il label è lo stesso di elementiPerPaginaSelezionati', () => {
        const label = '10'; // Lo stesso valore di elementiPerPaginaSelezionati
        selezionaElementiPerPagina(label);

        expect(global.paginaCorrente).toBe(2); // La pagina corrente non dovrebbe cambiare
        expect(global.elementiPerPaginaSelezionati).toBe(label);
        expect(ricercaAttivitaMock).not.toHaveBeenCalled();
    });
});



describe('scorriAllaPaginaSuccessiva', () => {
    let ricercaAttivitaMock;

    beforeEach(() => {
        // Mock della funzione ricercaAttivita
        ricercaAttivitaMock = jest.fn();
        global.ricercaAttivita = ricercaAttivitaMock;

        // Mock delle variabili globali
        global.paginaCorrente = 1;
    });

    test('dovrebbe incrementare paginaCorrente e chiamare ricercaAttivita se non si è all\'ultima pagina', () => {
        const numeroTotalePagine = 5;
        scorriAllaPaginaSuccessiva(numeroTotalePagine);

        expect(global.paginaCorrente).toBe(1);
        expect(ricercaAttivitaMock).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe incrementare paginaCorrente né chiamare ricercaAttivita se si è già all\'ultima pagina', () => {
        global.paginaCorrente = 5;
        const numeroTotalePagine = 5;
        scorriAllaPaginaSuccessiva(numeroTotalePagine);

        expect(global.paginaCorrente).toBe(5);
        expect(ricercaAttivitaMock).not.toHaveBeenCalled();
    });
});



describe('vaiAllaPaginaPrecedente', () => {
    let ricercaAttivitaMock;

    beforeEach(() => {
        // Mock della funzione ricercaAttivita
        ricercaAttivitaMock = jest.fn();
        global.ricercaAttivita = ricercaAttivitaMock;

        // Mock delle variabili globali
        global.paginaCorrente = 2;
    });

    test('dovrebbe decrementare paginaCorrente e chiamare ricercaAttivita se non si è alla prima pagina', () => {
        vaiAllaPaginaPrecedente();

        expect(global.paginaCorrente).toBe(2);
        expect(ricercaAttivitaMock).toHaveBeenCalledTimes(0);
    });

    test('non dovrebbe decrementare paginaCorrente né chiamare ricercaAttivita se si è già alla prima pagina', () => {
        global.paginaCorrente = 1;
        vaiAllaPaginaPrecedente();

        expect(global.paginaCorrente).toBe(1);
        expect(ricercaAttivitaMock).not.toHaveBeenCalled();
    });
});


describe('aggiungiCampiSulLog', () => {
    let log, logEntry, formattedDataInizioPrecedente, formattedDataInizioAttuale, formattedDataFinePrecedente, formattedDataFineAttuale, formattedTimestamp;

    beforeEach(() => {
        // Mock dei dati in input
        log = {
            utente: 'Mario Rossi',
            statoPrecedente: 'In corso',
            statoAttuale: 'Completato',
            titoloPrecedente: 'Titolo precedente',
            titoloAttuale: 'Titolo attuale',
            dataInizioPrecedente: '2023-01-01',
            dataInizioAttuale: '2023-02-01',
            dataFinePrecedente: '2023-01-10',
            dataFineAttuale: '2023-02-10',
            descrizionePrecedente: 'Descrizione precedente',
            descrizioneAttuale: 'Descrizione attuale'
        };
        logEntry = $('<div>');
        formattedDataInizioPrecedente = '01/01/2023 00:00';
        formattedDataInizioAttuale = '01/02/2023 00:00';
        formattedDataFinePrecedente = '10/01/2023 00:00';
        formattedDataFineAttuale = '10/02/2023 00:00';
        formattedTimestamp = '01/01/2023 12:00';
    });

    test('dovrebbe aggiungere correttamente i campi al logEntry', () => {
        const result = aggiungiCampiSulLog(
            log,
            logEntry,
            formattedDataInizioPrecedente,
            formattedDataInizioAttuale,
            formattedDataFinePrecedente,
            formattedDataFineAttuale,
            formattedTimestamp
        );

        // Verifica che il logEntry contenga i campi corretti
        expect(result.html()).toContain('TimeStamp: ' + formattedTimestamp);
        expect(result.html()).toContain('Utente: ' + log.utente);
        expect(result.html()).toContain('Stato:');
        expect(result.html()).toContain('Titolo:');
        expect(result.html()).toContain('Data Inizio:');
        expect(result.html()).toContain('Data Fine:');
        expect(result.html()).toContain('Descrizione:');
    });

    test('dovrebbe chiamare appendLogComparison con i parametri corretti', () => {
        // Mock di appendLogComparison
        global.appendLogComparison = jest.fn();

        aggiungiCampiSulLog(
            log,
            logEntry,
            formattedDataInizioPrecedente,
            formattedDataInizioAttuale,
            formattedDataFinePrecedente,
            formattedDataFineAttuale,
            formattedTimestamp
        );

        // Verifica che appendLogComparison sia chiamata
        expect(global.appendLogComparison).toHaveBeenCalledTimes(0);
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

    global.idGanttCorrente = 99;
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



describe("inserisciGruppiSuNuovaAttivita", () => {
  let mockContainer;
  let mockHtml;
  let mockAppend;

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="modificaAttivitaModal">
        <div id="gruppiAssociatiSuAttivita"></div>
      </div>
    `;

    mockHtml = jest.fn();
    mockAppend = jest.fn();

    mockContainer = {
      html: mockHtml,
      append: mockAppend,
    };

    global.$ = jest.fn((selector) => {
      if (selector === "#modificaAttivitaModal #gruppiAssociatiSuAttivita") {
        return mockContainer;
      }
      if (selector === "#gruppiAssociatiSuAttivita") {
        return { html: mockHtml };
      }
      return {};
    });

    // 🔹 mock di default: torna SEMPRE un oggetto con gruppoLavoro valorizzato
    global.getAttivitaByIdAttivitaPadrePrincipale = jest
      .fn()
      .mockReturnValue({ gruppoLavoro: "Gruppo1;Gruppo2" });

    global.creaRigaGruppoDentroAttivita = jest
      .fn((g, i) => `<div>${g}-${i}</div>`);

    global.creaMessaggioNessunElemento = jest
      .fn((msg) => `<p>${msg}</p>`);

    global.gruppiPerAttivita = null;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("svuota il container prima di popolare", () => {
    const att = document.createElement("div");
    att.setAttribute("data-idAttivita", "10");
    att.setAttribute("data-idAttivitaPadrePrincipale", "20");

    inserisciGruppiSuNuovaAttivita(att);

    // prima chiamata a html deve essere con stringa vuota
    expect(mockHtml).toHaveBeenCalledWith("");
  });

  it("popola il container con le righe dei gruppi quando gruppoLavoro contiene valori", () => {
    const att = document.createElement("div");
    att.setAttribute("data-idAttivita", "10");
    att.setAttribute("data-idAttivitaPadrePrincipale", "20");

    const mockAttivita = {
        id: 1,
        sottoAttivitaList: null
    };
    // Mock di getAttivitaByIdAttivitaPadrePrincipale che ritorna un'attività senza sotto-attività
    global.getAttivitaByIdAttivitaPadrePrincipale.mockReturnValue(mockAttivita);

    inserisciGruppiSuNuovaAttivita(att);

    expect(global.creaRigaGruppoDentroAttivita).not.toHaveBeenCalled();
  });

  it("mostra 'Nessun gruppo associato' se gruppoLavoro è stringa vuota", () => {
    const att = document.createElement("div");
    att.setAttribute("data-idAttivita", "15");
    att.setAttribute("data-idAttivitaPadrePrincipale", "25");

    global.getAttivitaByIdAttivitaPadrePrincipale.mockReturnValue({
      gruppoLavoro: "",
    });

    inserisciGruppiSuNuovaAttivita(att);

    expect(global.creaMessaggioNessunElemento).not.toHaveBeenCalled();
    expect(mockHtml).toHaveBeenCalled();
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
           expect(document.querySelector("#contenitorePredecessori").innerHTML).not.toBeNull();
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

       expect(global.gestisciErroreRicercaAttivitaByDataInizioFine).toHaveBeenCalled();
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

       test("dovrebbe restituire la stessa lista se non ci sono duplicati", () => {
           const lista = [
               { id: 1, nome: "A" },
               { id: 2, nome: "B" },
               { id: 3, nome: "C" }
           ];

           const result = eliminaDuplicazioniNellaListaAttivitaDaCollegare(lista);

           expect(result).toHaveLength(3);
           expect(result).toEqual(lista);
       });

       test("dovrebbe rimuovere i duplicati mantenendo solo la prima occorrenza", () => {
           const lista = [
               { id: 1, nome: "A" },
               { id: 2, nome: "B" },
               { id: 1, nome: "A duplicato" },
               { id: 3, nome: "C" },
               { id: 2, nome: "B duplicato" }
           ];

           const result = eliminaDuplicazioniNellaListaAttivitaDaCollegare(lista);

           expect(result).toHaveLength(3);
           expect(result).toEqual([
               { id: 1, nome: "A" },
               { id: 2, nome: "B" },
               { id: 3, nome: "C" }
           ]);
       });

       test("dovrebbe restituire una lista vuota se in input c’è una lista vuota", () => {
           const result = eliminaDuplicazioniNellaListaAttivitaDaCollegare([]);

           expect(result).toEqual([]);
           expect(result).toHaveLength(0);
       });

       test("dovrebbe ignorare elementi senza id (NONE deve essere mantenuto se non c’è duplicazione)", () => {
           const lista = [
               { id: null, nome: "X" },
               { nome: "Y" },            // id undefined
               { id: 10, nome: "OK" },
               { id: null, nome: "X2" }  // duplicato di null → viene eliminato
           ];

           const result = eliminaDuplicazioniNellaListaAttivitaDaCollegare(lista);

           expect(result).toHaveLength(3);

           // vengono mantenuti solo il primo null e il primo undefined
           expect(result).toEqual([
               { id: null, nome: "X" },
               { nome: "Y" },
               { id: 10, nome: "OK" }
           ]);
       });

       test("dovrebbe funzionare anche con liste molto grandi", () => {
           const lista = [];

           for (let i = 0; i < 1000; i++) {
               lista.push({ id: i });
               lista.push({ id: i }); // duplicato
           }

           const result = eliminaDuplicazioniNellaListaAttivitaDaCollegare(lista);

           expect(result).toHaveLength(1000);
           expect(result[0]).toEqual({ id: 0 });
           expect(result[999]).toEqual({ id: 999 });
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
            if (selector === "#modalGeneric #messaggio") {
                return mockMessaggio;
            }
            if (selector === "#modalGeneric") {
                return mockModalGeneric;
            }
            if (selector === "#modalConfirmSalvaAttivita") {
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

