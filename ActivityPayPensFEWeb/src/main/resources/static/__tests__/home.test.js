const { settaggioDelleDate, gestisciEventoLetturaAttivita, gestisciEventiClick} = require('../js/home');

// Configura il test
describe('gestisciEventiClick', () => {
  let originalLocation;

  beforeEach(() => {
    // Salva l'originale window.location
    originalLocation = window.location;

    // Mock window.location
    delete window.location;
    window.location = { href: '', assign: jest.fn() };

    // Imposta l'HTML del body
    document.body.innerHTML = `
      <div id="divVisualizzaGantt">Visualizza Gantt</div>
      <div id="divVisualizzaScadenzarioCalendar">Visualizza Scadenzario</div>
      <div id="visualizzaCalendarioAttivitaInScadenza">Visualizza Calendario Attivita Scadenza</div>
      <div id="divVisualizzaTimeLine">Visualizza Time Line</div>
    `;

    // Definisci CONTEXT_PATH per il test
    global.CONTEXT_PATH = '/testPath';

    // Inizializza la funzione da testare
    gestisciEventiClick();
  });

  afterEach(() => {
    // Ripristina l'originale window.location
    window.location = originalLocation;
    gestisciEventiClick();
  });

  test('si viene indirizzati nell pagina del grafico gantt', () => {
    // Simula il click
    const div = document.getElementById('divVisualizzaGantt');
    div.click();
    // Verifica che window.location.href sia stata modificata correttamente
    expect(window.location.href).toBe('/testPath/visualizzaGantt/visualizzaGantt.html');
  });

  test('si viene indirizzati nell pagina Visualizza Scadenzario', () => {
    // Simula il click
    const div = document.getElementById('divVisualizzaScadenzarioCalendar');
    div.click();
    // Verifica che window.location.href sia stata modificata correttamente
    expect(window.location.href).toBe('/testPath/visualizzaScadenzarioCalendar/visualizzaScadenzarioCalendar.html');
  });

  test('si viene indirizzati nell pagina Visualizza Calendario Attivita Scadenza', () => {
    // Simula il click
    const div = document.getElementById('visualizzaCalendarioAttivitaInScadenza');
    div.click();
    // Verifica che window.location.href sia stata modificata correttamente
    expect(window.location.href).toBe('/testPath/visualizzaCalendarioAttivitaInScadenza/visualizzaCalendarioAttivitaInScadenza.html');
  });

  test('si viene indirizzati nell pagina Time Line', () => {
    // Simula il click
    const div = document.getElementById('divVisualizzaTimeLine');
    div.click();
    // Verifica che window.location.href sia stata modificata correttamente
    expect(window.location.href).toBe('/testPath/timeLine/timeLine.html');
  });
});


describe('settaggioDelleDate', () => {
  it('should format the dates correctly when all dates are provided', () => {
    const dataInizio = '2024-08-07T14:30:00';
    const dataFine = '2024-08-08T16:45:00';
    const dataModificaStato = '2024-08-09T18:00:00';
    const result = settaggioDelleDate(dataInizio, dataFine, dataModificaStato);
    expect(result).toBe('07/08/2024 14:30-08/08/2024 16:45-09/08/2024 18:00');
  });

  it('should format the dates correctly when only dataInizio is provided', () => {
    const dataInizio = '2024-08-07T14:30:00';
    const dataFine = null;
    const dataModificaStato = null;
    const result = settaggioDelleDate(dataInizio, dataFine, dataModificaStato);
    expect(result).toBe('07/08/2024 14:30--');
  });

  it('should format the dates correctly when only dataFine is provided', () => {
    const dataInizio = null;
    const dataFine = '2024-08-08T16:45:00';
    const dataModificaStato = null;
    const result = settaggioDelleDate(dataInizio, dataFine, dataModificaStato);
    expect(result).toBe('-08/08/2024 16:45-');
  });

  it('should format the dates correctly when only dataModificaStato is provided', () => {
    const dataInizio = null;
    const dataFine = null;
    const dataModificaStato = '2024-08-09T18:00:00';
    const result = settaggioDelleDate(dataInizio, dataFine, dataModificaStato);
    expect(result).toBe('--09/08/2024 18:00');
  });

  it('should return empty string for each date when all dates are null', () => {
    const dataInizio = null;
    const dataFine = null;
    const dataModificaStato = null;
    const result = settaggioDelleDate(dataInizio, dataFine, dataModificaStato);
    expect(result).toBe('--');
  });
});



describe('gestisciEventoLetturaAttivita', () => {
  it('should process dates and call setModalDettaglioAttivita with correct parameters', () => {
    // Mock della funzione setModalDettaglioAttivita
    global.setModalDettaglioAttivita = jest.fn();

    const dataInizio = '2024-08-07T14:30:00';
    const dataFine = '2024-08-08T16:45:00';
    const dataModificaStato = '2024-08-09T18:00:00';
    const statoAttivita = 'Attivo';
    const categoria = 'Categoria1';
    const titolo = 'Titolo1';
    const descrizione = 'Descrizione1';
    const autore = 'Autore1';
    const gruppoLavoro = 'Gruppo1';
    const jobCollegati = 'Job1';
    const estemporanea = 'No';

    // Chiamata alla funzione
    gestisciEventoLetturaAttivita(dataInizio, dataFine, dataModificaStato, statoAttivita, categoria, titolo, descrizione, autore, gruppoLavoro, jobCollegati, estemporanea);

    // Verifica che setModalDettaglioAttivita sia stata chiamata con i parametri corretti
    expect(setModalDettaglioAttivita).toHaveBeenCalledWith(
      statoAttivita,
      categoria,
      titolo,
      descrizione,
      '07/08/2024 14:30',
      '08/08/2024 16:45',
      autore,
      gruppoLavoro,
      jobCollegati,
      estemporanea,
      '09/08/2024 18:00'
    );
  });
});
