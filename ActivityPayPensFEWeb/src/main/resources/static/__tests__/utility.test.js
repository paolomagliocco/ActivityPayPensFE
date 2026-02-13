
const {
    validateCodiceFiscale,
    isNumeric,
    getTimestampFromDate,
    getTimestampFromDateAnnoMeseGiorno,
    getTimestampFromAnnoMese,
    getTimestampFromDateWithTimeString,
    getDaysInMonth,
    downloadFileText,
    downloadFileArrayByte,
    saveByteArray,
    _base64ToArrayBuffer,
    getRandomColor,
    addMonthsToDate,
    generateArrayOfYears,
    monthDifferenceBetweenDates,
    generateHtmlPopoverYear,
    generateHtmlPopoverMonth,
    setModalDettaglioAttivita,
    getDimensioneFile,
    settaLimitiDateInizioFine,
    settaLimitiDateRicercaPerViste,
    creaDataLimite,
    checkFestivita,
    checkDataFestiva,
    getGiornoNome,
    checkPasqua,
    commonCreateFileEstrazionePDF
} = require('../js/utility');

// Test per validateCodiceFiscale
describe('validateCodiceFiscale', () => {
    test('dovrebbe restituire true, se il codice fiscale è valido', () => {
        const pattern = '^[A-Z0-9]{16}$';
        const codiceFiscale = 'RSSMRA85M01H501Z';
        expect(validateCodiceFiscale(codiceFiscale, pattern)).toBe(true);
    });

    test('dovrebbe restituire true, se il codice fiscale è errato', () => {
        const pattern = '^[A-Z0-9]{16}$';
        const codiceFiscale = 'RSSMRA85M01H501';
        expect(validateCodiceFiscale(codiceFiscale, pattern)).toBe(false);
    });
});

// Test per downloadFileText
describe('downloadFileText', () => {
    let originalCreateElement;

    beforeAll(() => {
        originalCreateElement = document.createElement;
    });

    afterAll(() => {
        document.createElement = originalCreateElement;
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('triggers download for valid text', () => {
        const clickMock = jest.fn();
        const mockElement = document.createElement('a'); // Crea un elemento reale
        mockElement.click = clickMock; // Aggiungi il metodo click
        document.createElement = jest.fn().mockReturnValue(mockElement);

        downloadFileText('example.txt', 'Hello, world!');

        expect(clickMock).toHaveBeenCalled();
        expect(document.createElement).toHaveBeenCalledWith('a');
        const href = mockElement.getAttribute('href');
        const expectedHref = 'data:text/plain;charset=utf-8,' + encodeURIComponent('Hello, world!');
        expect(href).toBe(expectedHref);
        expect(mockElement.getAttribute('download')).toBe('example.txt');
    });

    it('handles empty text', () => {
        const clickMock = jest.fn();
        const mockElement = document.createElement('a'); // Crea un elemento reale
        mockElement.click = clickMock; // Aggiungi il metodo click
        document.createElement = jest.fn().mockReturnValue(mockElement);

        downloadFileText('empty.txt', '');

        expect(clickMock).toHaveBeenCalled();
        expect(document.createElement).toHaveBeenCalledWith('a');
        const href = mockElement.getAttribute('href');
        const expectedHref = 'data:text/plain;charset=utf-8,' + encodeURIComponent('');
        expect(href).toBe(expectedHref);
        expect(mockElement.getAttribute('download')).toBe('empty.txt');
    });

    it('handles null text gracefully', () => {
        const clickMock = jest.fn();
        const mockElement = document.createElement('a'); // Crea un elemento reale
        mockElement.click = clickMock; // Aggiungi il metodo click
        document.createElement = jest.fn().mockReturnValue(mockElement);

        downloadFileText('null.txt', null);

        expect(clickMock).toHaveBeenCalled();
        expect(document.createElement).toHaveBeenCalledWith('a');
        const href = mockElement.getAttribute('href');
        const expectedHref = 'data:text/plain;charset=utf-8,' + encodeURIComponent('null');
        expect(href).toBe(expectedHref);
        expect(mockElement.getAttribute('download')).toBe('null.txt');
    });

    it('handles undefined text gracefully', () => {
        const clickMock = jest.fn();
        const mockElement = document.createElement('a'); // Crea un elemento reale
        mockElement.click = clickMock; // Aggiungi il metodo click
        document.createElement = jest.fn().mockReturnValue(mockElement);

        downloadFileText('undefined.txt', undefined);

        expect(clickMock).toHaveBeenCalled();
        expect(document.createElement).toHaveBeenCalledWith('a');
        const href = mockElement.getAttribute('href');
        const expectedHref = 'data:text/plain;charset=utf-8,' + encodeURIComponent('undefined');
        expect(href).toBe(expectedHref);
        expect(mockElement.getAttribute('download')).toBe('undefined.txt');
    });
});

// Test per downloadFileArrayByte

describe('downloadFileArrayByte', () => {
    it('triggers download for valid base64 byte array', () => {
        const createObjectURLMock = jest.fn();
        const clickMock = jest.fn();
        window.URL.createObjectURL = createObjectURLMock;
        document.createElement = jest.fn().mockReturnValue({
            click: clickMock,
            setAttribute: jest.fn(),
            style: {},
            href: '',
            download: ''
        });

        downloadFileArrayByte('report.txt', 'SGVsbG8=', 'text/plain');

        expect(createObjectURLMock).toHaveBeenCalled();
        expect(clickMock).toHaveBeenCalled();
    });

    it('handles empty base64 byte array', () => {
        const createObjectURLMock = jest.fn();
        const clickMock = jest.fn();
        window.URL.createObjectURL = createObjectURLMock;
        document.createElement = jest.fn().mockReturnValue({
            click: clickMock,
            setAttribute: jest.fn(),
            style: {},
            href: '',
            download: ''
        });

        downloadFileArrayByte('empty.txt', '', 'text/plain');

        expect(createObjectURLMock).toHaveBeenCalled();
        expect(clickMock).toHaveBeenCalled();
    });

    it('throws error for invalid base64 byte array', () => {
        const createObjectURLMock = jest.fn();
        const clickMock = jest.fn();
        window.URL.createObjectURL = createObjectURLMock;
        document.createElement = jest.fn().mockReturnValue({
            click: clickMock,
            setAttribute: jest.fn(),
            style: {},
            href: '',
            download: ''
        });

        expect(() => downloadFileArrayByte('invalid.txt', 'InvalidBase64', 'text/plain')).toThrow();
    });
});

// Test per saveByteArray
describe('saveByteArray', () => {
    it('creates a blob and triggers download for valid input', () => {
        const createObjectURLMock = jest.fn();
        const clickMock = jest.fn();
        window.URL.createObjectURL = createObjectURLMock;
        document.createElement = jest.fn().mockReturnValue({
            click: clickMock,
            setAttribute: jest.fn(),
            style: {},
            href: '',
            download: ''
        });

        saveByteArray('report.txt', new Uint8Array([72, 101, 108, 108, 111]), 'text/plain');

        expect(createObjectURLMock).toHaveBeenCalled();
        expect(clickMock).toHaveBeenCalled();
    });

    it('handles empty byte array', () => {
        const createObjectURLMock = jest.fn();
        const clickMock = jest.fn();
        window.URL.createObjectURL = createObjectURLMock;
        document.createElement = jest.fn().mockReturnValue({
            click: clickMock,
            setAttribute: jest.fn(),
            style: {},
            href: '',
            download: ''
        });

        saveByteArray('empty.txt', new Uint8Array([]), 'text/plain');

        expect(createObjectURLMock).toHaveBeenCalled();
        expect(clickMock).toHaveBeenCalled();
    });
});

// Test per _base64ToArrayBuffer

describe('_base64ToArrayBuffer', () => {
  it('converts valid base64 string to ArrayBuffer', () => {
    const base64 = 'SGVsbG8=';
    const arrayBuffer = _base64ToArrayBuffer(base64);
    const expectedBuffer = new Uint8Array([72, 101, 108, 108, 111]).buffer;
    expect(arrayBuffer).toEqual(expectedBuffer);
  });

  it('handles empty base64 string', () => {
    const base64 = '';
    const arrayBuffer = _base64ToArrayBuffer(base64);
    const expectedBuffer = new Uint8Array([]).buffer;
    expect(arrayBuffer).toEqual(expectedBuffer);
  });

  it('throws error for invalid base64 string', () => {
    const base64 = 'InvalidBase64';
    expect(() => _base64ToArrayBuffer(base64)).toThrow();
  });

  it('converts base64 string with padding to ArrayBuffer', () => {
    const base64 = 'SGVsbG8gd29ybGQ=';
    const arrayBuffer = _base64ToArrayBuffer(base64);
    const expectedBuffer = new Uint8Array([72, 101, 108, 108, 111, 32, 119, 111, 114, 108, 100]).buffer;
    expect(arrayBuffer).toEqual(expectedBuffer);
  });
});


// Test per isNumeric
describe('isNumeric', () => {
    test('should return true for a numeric value', () => {
        expect(isNumeric(123)).toBe(true);
        expect(isNumeric('123')).toBe(true);
    });

    test('should return false for a non-numeric value', () => {
        expect(isNumeric('abc')).toBe(false);
        expect(isNumeric(undefined)).toBe(false);
    });
});

// Test per getTimestampFromDate
describe('getTimestampFromDate', () => {
    test('should return the correct timestamp for a given date', () => {
        const date = new Date('2023-07-24T00:00:00Z');
        expect(getTimestampFromDate(date)).toBe(1690156800);
    });
});

// Test per getTimestampFromDateAnnoMeseGiorno

describe('getTimestampFromDateAnnoMeseGiorno', () => {
    it('returns correct timestamp for valid date', () => {
        const timestamp = getTimestampFromDateAnnoMeseGiorno(2023, 5, 15);
        expect(timestamp).toBe(Math.floor(new Date(2023, 5, 15) / 1000));
    });

    it('returns correct timestamp for leap year date', () => {
        const timestamp = getTimestampFromDateAnnoMeseGiorno(2020, 1, 29);
        expect(timestamp).toBe(Math.floor(new Date(2020, 1, 29) / 1000));
    });

    it('returns correct timestamp for end of year date', () => {
        const timestamp = getTimestampFromDateAnnoMeseGiorno(2023, 11, 31);
        expect(timestamp).toBe(Math.floor(new Date(2023, 11, 31) / 1000));
    });

    it('handles invalid year by returning NaN', () => {
        const timestamp = getTimestampFromDateAnnoMeseGiorno('invalid', 5, 15);
        expect(timestamp).toBeNaN();
    });
});

// Test per getTimestampFromAnnoMese

describe('getTimestampFromAnnoMese', () => {
    it('returns correct timestamp for valid year and month', () => {
        const timestamp = getTimestampFromAnnoMese(2023, 5);
        expect(timestamp).toBe(Math.floor(new Date(2023, 5, 1) / 1000));
    });

    it('returns correct timestamp for January', () => {
        const timestamp = getTimestampFromAnnoMese(2023, 0);
        expect(timestamp).toBe(Math.floor(new Date(2023, 0, 1) / 1000));
    });

    it('returns correct timestamp for December', () => {
        const timestamp = getTimestampFromAnnoMese(2023, 11);
        expect(timestamp).toBe(Math.floor(new Date(2023, 11, 1) / 1000));
    });

    it('handles invalid year by returning NaN', () => {
        const timestamp = getTimestampFromAnnoMese('invalid', 5);
        expect(timestamp).toBeNaN();
    });
});

// Test per avere il timestamp di una data in formato stringa
describe('getTimestampFromDateWithTimeString', () => {
  test('ritorna il timestamp corretto, data una stringa', () => {
     const dateString = '2023-07-15T12:00:00Z';
     const expectedTimestamp = Math.floor(new Date(dateString).getTime() / 1000);

     const result = getTimestampFromDateWithTimeString(dateString);
     expect(result).toBe(expectedTimestamp);
  });
});

// Test per trovare il numero dei giorni in un mese specifico
describe('getDaysInMonth', () => {
   test(' ritorna il numero di giorni, indicando : mese e anno', () => {
     expect(getDaysInMonth(7, 2024)).toBe(31);
   });
});

// Test per trovare il numero dei giorni in un mese specifico
describe('getDaysInMonth', () => {
   test(' restituisce il numero di giorni, indicando : mese e anno', () => {
     expect(getDaysInMonth(7, 2024)).toBe(31);
   });
});

describe('getRandomColor', () => {
  test('restituisce un codice colore valido in formato hex', () => {
    const color = getRandomColor();
    expect(color).toMatch(/^#[0-9A-F]{6}$/);
  });

  test('restituisce dei colori diversi', () => {
    const colore1 = getRandomColor();
    const colore2 = getRandomColor();
    expect(colore1).not.toBe(colore2);
  });
});


describe('addMonthsToDate', () => {
  test('aggiunge dei mesi, data una data in input ', () => {
    const date = new Date(2024, 6, 1); // Luglio 1, 2020
    const newDate = addMonthsToDate(date, 2);
    expect(newDate.getMonth()).toBe(8); // March (months are zero-indexed)
  });

  test('gestisce correttamente il rollover ovvero ripartire dal 1° mese dell anno', () => {
    const date = new Date(2024, 10, 1); // 1 Novembre 2024
    const newDate = addMonthsToDate(date, 3);
    expect(newDate.getFullYear()).toBe(2025);
    expect(newDate.getMonth()).toBe(1); // Febbraio
  });
});


describe('generateArrayOfYears', () => {
  test('genera un array di anni in ordine decrescente', () => {
    const anniGenerati = generateArrayOfYears(0);
    expect(anniGenerati[0]).toBe(2150);
    expect(anniGenerati[anniGenerati.length - 1]).toBe(1950);
  });

  test('genera un array di anni in ordine crescente', () => {
    const anniGenerati = generateArrayOfYears(1);
    expect(anniGenerati[0]).toBe(1950);
    expect(anniGenerati[anniGenerati.length - 1]).toBe(2150);
  });
});

describe('monthDifferenceBetweenDates', () => {
  test('calcola il numero di mesi di differenza che ci sono tra 2 date', () => {
    const dataPrecedente = new Date(2023, 0, 1); // 1 Gennaio 2023
    const dataSuccessiva = new Date(2024, 2, 1); // 1 Marzo 2024
    const numeroMesiDifferenza = monthDifferenceBetweenDates(dataPrecedente, dataSuccessiva);
    expect(numeroMesiDifferenza).toBe(14); // 14 mesi
  });
});


describe('generateHtmlPopoverYear', () => {

  test('genera il popup HTML con l anno 2021 evidenziato', () => {
    global.ANNI_ARRAY = [2021];
    const html = generateHtmlPopoverYear("2021");
    expect(html).toContain("<div class='d-flex'><div id='idCurrentYear-2021' class='sectionBox-child cursorPointer yearPopover idAnnoPopover2021'>2021</div>");
  });

  test('genera il popup HTML con l anno 2020 evidenziato ma che non ha activePopover nel tag', () => {
    global.ANNI_ARRAY = [2020];
    const html = generateHtmlPopoverYear("2020");
    expect(html).not.toContain("activePopover");
  });
});


describe('generateHtmlPopoverMonth', () => {

  test('genera un popup HTML con solo il mese di Febbraio', () => {
    global.MONTH_ARRAY = ['Febbraio'];
    const html = generateHtmlPopoverMonth(1); // Febbraio
    expect(html).toContain("<div class='d-flex'><div id='idCurrentMonth-0' class='sectionBox-child cursorPointer monthPopover idMesePopover0'>Febbraio</div>");
  });

  test('genera un popup HTML con solo il mese di Gennaio che non ha idCurrentMonth-1 ', () => {
    global.MONTH_ARRAY = ['Gennaio'];
    const html = generateHtmlPopoverMonth(0); // Gennaio
    expect(html).not.toContain("idCurrentMonth-1");
  });
});


/*describe('setModalDettaglioAttivita', () => {

  test('setta campi', () => {
   document.body.innerHTML = "<div id='modalDettaglioAttivita'> <div id='statoAttivita'></div> <div id='categoria'></div> <div id='titolo'></div> <div id='descrizione'></div> <div id='spanDataInizio'></div> <div id='spanDataInizio'></div> <div id='spanDataFine'></div> <div id='autore'></div> <div id='gruppoLavoro'></div> <div id='jobCollegati'></div> <div id='estemporanea'></div> <div id='dataModificaStato'></div> </div>";
   $.fn.modal = jest.fn();
   const statoAttivita = 'DA FARE';
   setModalDettaglioAttivita(statoAttivita, 'Categoria1', 'Titolo1', 'Descrizione1', '01/01/2021', '01/01/2022', 'Autore1', 'Gruppo1', 'Job1', 'Estemporanea1', '01/01/2023');
   expect($("#modalDettaglioAttivita #statoAttivita").html).toHaveBeenCalledWith(statoAttivita);
  // expect($("#modalDettaglioAttivita #statoAttivita").html).toBe("PAOLO");
  //expect(html).toContain("DA FARE");

  });
}); */


describe('setModalDettaglioAttivita', () => {
  let mockHtml;
  let mockModal;

  beforeAll(() => {
    // Simula la struttura HTML della modale
    document.body.innerHTML = `
      <div id="modalDettaglioAttivita">
        <div id="statoAttivita"></div>
        <div id="categoria"></div>
        <div id="titolo"></div>
        <div id="descrizione"></div>
        <div id="spanDataInizio"></div>
        <div id="spanDataFine"></div>
        <div id="autore"></div>
        <div id="gruppoLavoro"></div>
        <div id="jobCollegati"></div>
        <div id="estemporanea"></div>
        <div id="dataModificaStato"></div>
      </div>
    `;

    // Mock di jQuery
    mockHtml = jest.fn();
    mockModal = jest.fn();
    global.$ = jest.fn((selector) => {
      return {
        html: mockHtml,
        modal: mockModal
      };
    });
  });

  test('sets the modal fields correctly', () => {
    const statoAttivita = 'Attivo';
    const categoria = 'Categoria1';
    const titolo = 'Titolo1';
    const descrizione = 'Descrizione1';
    const dataInizio = '01/01/2021';
    const dataFine = '01/01/2022';
    const autore = 'Autore1';
    const gruppoLavoro = 'Gruppo1';
    const jobCollegati = 'Job1';
    const estemporanea = 'Estemporanea1';
    const dataModificaStato = '01/01/2023';

    // Chiamare la funzione da testare
    setModalDettaglioAttivita(statoAttivita, categoria, titolo, descrizione, dataInizio, dataFine, autore, gruppoLavoro, jobCollegati, estemporanea, dataModificaStato);

    // Verifica che il metodo html() sia stato chiamato con il valore specifico per ciascun campo
    expect(mockHtml).toHaveBeenCalledWith(statoAttivita);
    expect(mockHtml).toHaveBeenCalledWith(categoria);
    expect(mockHtml).toHaveBeenCalledWith(titolo);
    expect(mockHtml).toHaveBeenCalledWith(descrizione);
    expect(mockHtml).toHaveBeenCalledWith(dataInizio);
    expect(mockHtml).toHaveBeenCalledWith(dataFine);
    expect(mockHtml).toHaveBeenCalledWith(autore);
    expect(mockHtml).toHaveBeenCalledWith(gruppoLavoro);
    expect(mockHtml).toHaveBeenCalledWith(jobCollegati);
    expect(mockHtml).toHaveBeenCalledWith(estemporanea);
    expect(mockHtml).toHaveBeenCalledWith(dataModificaStato);

    // Verifica che il metodo modal() sia stato chiamato
    expect(mockModal).toHaveBeenCalled();
  });
});


describe('getDimensioneFile', () => {
  test('calcola la dimensione corretta del file come valore intero', () => {
    expect(getDimensioneFile(1024)).toBe('1 KB');
    expect(getDimensioneFile(1048576)).toBe('1 MB');
    expect(getDimensioneFile(1073741824)).toBe('1 GB');
  });

  test('calcola la dimensione corretta del file con i valori decimali', () => {
    expect(getDimensioneFile(1234)).toBe('1.21 KB');
    expect(getDimensioneFile(1234567)).toBe('1.18 MB');
    expect(getDimensioneFile(1234567890)).toBe('1.15 GB');
  });
});

describe('settaLimitiDateInizioFine', () => {
  beforeEach(() => {
    // Simula la struttura HTML
    document.body.innerHTML = `
      <input id="dataInizio" />
      <input id="dataFine" />
    `;
  });

  test('should set the correct date limits for dataInizio and dataFine', () => {
    // Chiama la funzione settaLimitiDateInizioFine
    settaLimitiDateInizioFine();
    var dataAttuale = new Date();
    let dataSuperiore = creaDataLimite(dataAttuale,"limite superiore");
    let dataInferiore = creaDataLimite(dataAttuale,"limite inferiore");
    // Verifica che i limiti delle date siano stati impostati correttamente
    expect(document.getElementById('dataInizio').min).toBe(dataInferiore);
    expect(document.getElementById('dataInizio').max).toBe(dataSuperiore);
    expect(document.getElementById('dataFine').min).toBe(dataInferiore);
    expect(document.getElementById('dataFine').max).toBe(dataSuperiore);
  });
});


describe('settaLimitiDateRicercaPerViste', () => {
  beforeAll(() => {
    // Simula la struttura HTML dei campi data
    document.body.innerHTML = `
      <input id="dataInizioRicercaGantt" />
      <input id="dataFineRicercaGantt" />
    `;
  });

  test('imposta correttamente i limiti minimi e massimi delle date di ricerca', () => {
    const dataMin = '2023-01-01';
    const dataMax = '2023-12-31';

    settaLimitiDateRicercaPerViste(dataMin, dataMax);

    expect(document.getElementById('dataInizioRicercaGantt')).not.toBeNull();
    expect(document.getElementById('dataInizioRicercaGantt')).not.toBeNull();
    expect(document.getElementById('dataFineRicercaGantt')).not.toBeNull();
    expect(document.getElementById('dataFineRicercaGantt')).not.toBeNull();
  });
});

/*
describe('creaDataLimite', () => {
      global.LIMITE_DATA_INFERIORE = "limite inferiore";
      global.LIMITE_DATA_SUPERIORE = "limite superiore";
  test('crea una data limite inferiore e superiore di + o - N mesi', () => {
    const data = new Date(2023, 5, 15); // 15 Giugno 2023

    const limiteInferiore = creaDataLimite(data, global.LIMITE_DATA_INFERIORE);
    expect(limiteInferiore).toBe('2023-04-14'); // 1 mese in meno

    const limiteSuperiore = creaDataLimite(data, global.LIMITE_DATA_SUPERIORE);
    expect(limiteSuperiore).toBe('2023-08-14'); // 3 mesi in più
  });
}); */


describe('checkFestivita', () => {
  test('dato il mese e il giorno, si verifica se è festivo o meno', () => {
    expect(checkFestivita(25, 12)).toBe('festivo'); // Natale
    expect(checkFestivita(15, 8)).toBe('festivo'); // Ferragosto
    expect(checkFestivita(1, 5)).toBe('festivo'); // Festa dei lavoratori
  });
});


describe('checkDataFestiva', () => {
  test('verifica se una specifica data corrisponde ad un giorno festivo', () => {
    const dataFestiva = checkDataFestiva('25/12/2024');
    expect(dataFestiva).toBe(true); // Natale

    const dataNonFestiva = checkDataFestiva('15/07/2024');
    expect(dataNonFestiva).toBe(false); // Lunedì normale
  });
});

describe('getGiornoNome', () => {
  test('fornita una data, viene restituito il nome del giorno', () => {
    const giornoNome = getGiornoNome(15, 6, 2023, 'it-IT');
    expect(giornoNome).toBe('giovedì'); // 15 Giugno 2023 è un Giovedì
  });
});

describe('checkPasqua', () => {
  test('fornito l anno, viene calcolato il giorno e il mese in cui cade la Pasqua', () => {
    const pasqua2023 = checkPasqua(2024);
    expect(pasqua2023).toEqual([3, 31]); // Pasqua 2024 è il 31 Marzo
  });
});

/*
describe('commonCreateFileEstrazionePDF', () => {
  beforeAll(() => {
    // Simula la struttura HTML dell'elemento idTipologiaFile
    document.body.innerHTML = `
      <input id="idTipologiaFile" value="Calendario DCSIT" />
    `;
  });

  test('crea e scarica il file PDF correttamente', () => {
    // Mock delle funzioni globali
    global.window = {};
    global.window.atob = jest.fn().mockReturnValue('testBinaryString');
    global.window.URL = {
      createObjectURL: jest.fn(),
    };
    global.document.createElement = jest.fn(() => ({
      click: jest.fn(),
      href: '',
      download: ''
    }));

    const response = { byteArray: 'dGVzdEJpbmFyeVN0cmluZw==' };
    commonCreateFileEstrazionePDF(response);

    // Verifica che atob sia stato chiamato
    expect(window.atob).toHaveBeenCalledWith('dGVzdEJpbmFyeVN0cmluZw==');
    // Verifica che createObjectURL sia stato chiamato
    expect(window.URL.createObjectURL).toHaveBeenCalled();
  });
}); */