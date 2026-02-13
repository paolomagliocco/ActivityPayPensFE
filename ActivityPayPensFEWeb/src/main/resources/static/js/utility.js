  const LIMITE_DATA_INFERIORE = "limite inferiore";
  const LIMITE_DATA_SUPERIORE = "limite superiore";

function validateCodiceFiscale(codiceFiscale, pattern) {
  var re = new RegExp(pattern);
  return re.test(codiceFiscale);
}

//download file from text
function downloadFileText(filename, text) {
  var element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
  element.setAttribute('download', filename);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}

/*serve a scaricare un file da byte[] - inizio */
function downloadFileArrayByte(fileName, byte, type) {
  var byteArray = _base64ToArrayBuffer(byte);
  saveByteArray(fileName, byteArray, type);
};

function saveByteArray(reportName, byte, fileType) {
  var blob = new Blob([byte], {
    type: fileType
  });
  var link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  var fileName = reportName;
  link.download = fileName;
  link.click();
};

function _base64ToArrayBuffer(base64) { //Base64 conversion
  var binary_string = window.atob(base64);
  var len = binary_string.length;
  var bytes = new Uint8Array(len);
  for (var i = 0; i < len; i++) {
    bytes[i] = binary_string.charCodeAt(i);
  }
  return bytes.buffer;
}
/*serve a scaricare un file da byte[] - fine */

function isNumeric(val) {
  return !isNaN(val)
}

//date e del tipo data: new Date()
function getTimestampFromDate(date) {
  return Math.floor(date / 1000);
}

function getTimestampFromDateAnnoMeseGiorno(anno, mese, giorno) {
  return Math.floor(new Date(anno, mese, giorno) / 1000);
}

function getTimestampFromAnnoMese(anno, mese) {
  return Math.floor(new Date(anno, mese, "01") / 1000);
}


//la data deve essere del tipo: "2014-05-01 11:13:59"
function getTimestampFromDateWithTimeString(dateString) {
  return Math.floor(new Date(dateString) / 1000);
}

//dove month = 1 = gennaio
function getDaysInMonth(month, year) {
  return new Date(year, month, 0).getDate();
}

//restituisce il numero di mesi di differenza fra due date
function monthDifferenceBetweenDates(dateFrom, dateTo) {
 return dateTo.getMonth() - dateFrom.getMonth() + (12 * (dateTo.getFullYear() - dateFrom.getFullYear()));
}

//date = new Date()
function addMonthsToDate(date, months) {
  date.setMonth(date.getMonth() + months);

  return date;
}


//Fix Security Hotspot
function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    var array = new Uint8Array(6); // Array di 6 byte
    window.crypto.getRandomValues(array); // Riempie l'array con valori sicuri
    for (var i = 0; i < array.length; i++) {
        color += letters[array[i] % 16]; // Utilizza modulo per rimanere nel range 0-15
    }
    return color;
}

//funzione che restituisce un array con il numero di anni
function generateArrayOfYears(order) {
  //se order = 1 allora l array e in ordine crescente
  var max = 2150;
  var min = 1950;
  var years = [];
  for (var i = max; i >= min; i--) {
    years.push(i);
  }
  if (order != null && order == 1) {
    return years.reverse();
  } else {
    return years;
  }
}

function generateHtmlPopoverYear(currYear) {
var popoverAnnoContent = "";
      var contAperturaDiv = 0;
      var contChiusuraDiv = 0;
      ANNI_ARRAY.forEach((item, index) => {
        if (index == 0 || contAperturaDiv == 3) {
          popoverAnnoContent = popoverAnnoContent + "<div class='d-flex'>";
          contAperturaDiv = 0;
        }
        popoverAnnoContent = popoverAnnoContent + "<div id='idCurrentYear-" + ANNI_ARRAY[index] + "' class='sectionBox-child cursorPointer" + (ANNI_ARRAY[index] === currYear ? " activePopover" : "") + " yearPopover idAnnoPopover" + ANNI_ARRAY[index] + "'>" + ANNI_ARRAY[index] + "</div>";
        if (index == 2 || contChiusuraDiv == 3) {
          popoverAnnoContent = popoverAnnoContent + "</div>";
          contChiusuraDiv = 0;
        }
        contAperturaDiv = contAperturaDiv + 1;
        contChiusuraDiv = contChiusuraDiv + 1;
      });
      return popoverAnnoContent;
}

function generateHtmlPopoverMonth(currMonth) {
var popoverMeseContent = "";
      MONTH_ARRAY.forEach((item, index) => {
        if (index == 0 || index == 3 || index == 6 || index == 9) {
          popoverMeseContent = popoverMeseContent + "<div class='d-flex'>";
        }
        popoverMeseContent = popoverMeseContent + "<div id='idCurrentMonth-" + MONTH_ARRAY.indexOf(MONTH_ARRAY[index]) + "' class='sectionBox-child cursorPointer" + (index === currMonth ? " activePopover" : "") + " monthPopover idMesePopover" + index + "'>" + MONTH_ARRAY[index] + "</div>";
        if (index == 2 || index == 5 || index == 8 || index == 11) {
          popoverMeseContent = popoverMeseContent + "</div>";
        }
      });
      return popoverMeseContent;
}



/* MODAL DETTAGLIO ATTIVITA - METODI - INIZIO */
function setModalDettaglioAttivita(statoAttivita, categoria, titolo, descrizione, dataInizio, dataFine, autore, gruppoLavoro, jobCollegati, estemporanea, dataModificaStato) {
  $("#modalDettaglioAttivita #statoAttivita").html(statoAttivita);
  $("#modalDettaglioAttivita #categoria").html(categoria);
  $("#modalDettaglioAttivita #titolo").html(titolo);
  $("#modalDettaglioAttivita #descrizione").html(descrizione);
  $("#modalDettaglioAttivita #spanDataInizio").html(dataInizio);
  $("#modalDettaglioAttivita #spanDataFine").html(dataFine);
  $("#modalDettaglioAttivita #autore").html(autore);
  $("#modalDettaglioAttivita #gruppoLavoro").html(gruppoLavoro);
  $("#modalDettaglioAttivita #jobCollegati").html(jobCollegati);
  $("#modalDettaglioAttivita #estemporanea").html(estemporanea);
  $("#modalDettaglioAttivita #dataModificaStato").html(dataModificaStato);
  $("#modalDettaglioAttivita").modal();
}
/* MODAL DETTAGLIO ATTIVITA - METODI - FINE */


//trasforma la size di un file in un numero leggibile
  function getDimensioneFile(size) {
              var fSExt = new Array('Bytes', 'KB', 'MB', 'GB'),
              i=0;while(size>900){size/=1024;i++;}
              var exactSize = (Math.round(size*100)/100)+' '+fSExt[i];
                  console.log('FILE SIZE = ',exactSize);
            return exactSize;
  }


/* Settaggio date limite per dataInizio e dataFine */
function settaLimitiDateInizioFine() {
     var dataAttuale = new Date();
     var strDataMinima = creaDataLimite(dataAttuale,"limite inferiore");
     var strDataMassima = creaDataLimite(dataAttuale,"limite superiore");
     let dataInizio = document.getElementById('dataInizio');
     let dataFine = document.getElementById('dataFine');
     if(dataInizio != null && dataFine!= null){
         document.getElementById('dataInizio').min = strDataMinima;
         document.getElementById('dataInizio').max = strDataMassima;
         document.getElementById('dataFine').min = strDataMinima;
         document.getElementById('dataFine').max = strDataMassima;
     }
}


/* Creazione dei filtri per le date limite di (1 mese avanti e 1 mese indietro) */
function creaDataLimite(dataOdierna,limite) {
  var dataLimite = "";
  var anno = dataOdierna.getUTCFullYear();
  var mese = "";
  var giorno = dataOdierna.getUTCDate();
  if(Number(giorno) < 10){
    giorno = "0"+giorno;
  }
   /* Il limite inferiore della data Inizio coincide con 1 mese in meno */
  if(limite == LIMITE_DATA_INFERIORE){
     mese = dataOdierna.getUTCMonth()-1;
  }
   /* Per dataFine il limite superiore coincide con 1 mese in più */
  else if(limite == LIMITE_DATA_SUPERIORE){
    mese = dataOdierna.getUTCMonth()+3;
  }
  if(mese.toString() != "10" && mese.toString() != "11" && mese.toString() != "12")
      dataLimite = anno+"-0"+mese+"-"+giorno;
  else
      dataLimite = anno+"-"+mese+"-"+giorno;
  return dataLimite;
}


function checkDataFestiva(dataDaVerificare) {
  const sezioniData = dataDaVerificare.split("/");
  var strData = sezioniData[1]+"-"+sezioniData[0]+"-"+sezioniData[2];
  const date =  new Date(strData);
  var numeroGiorno = date.getDate();
  var meseData = sezioniData[1];
  var annoConOrario = sezioniData[2].split(" ");
  const nomeGiornoCorrente = getGiornoNome(numeroGiorno,meseData,annoConOrario[0],"it-IT");

  var pasqua = checkPasqua(annoConOrario[0]);
  var giornoPasqua = pasqua[1];
  var mesePasqua = pasqua[0];
  var meseData = sezioniData[1];
  if(meseData < 10){
    meseData = meseData.charAt(1);
  }
     if(nomeGiornoCorrente == "sabato" || nomeGiornoCorrente == "domenica" || checkFestivita(numeroGiorno,meseData)
     || (numeroGiorno == giornoPasqua && meseData == mesePasqua) || (numeroGiorno == giornoPasqua+1 && meseData == mesePasqua)){
        return true;
     }
     else{
      return false;
     }
}

function getGiornoNome(numeroGiorno,mese,anno,locale)
{
    var costruzioneData = mese+"/"+numeroGiorno+"/"+anno;
    var date = new Date(costruzioneData);
    return date.toLocaleDateString(locale, { weekday: 'long' });
}

function checkPasqua(year) {
	var f = Math.floor,
		// Golden Number - 1
		G = year % 19,
		C = f(year / 100),
		// related to Epact
		H = (C - f(C / 4) - f((8 * C + 13)/25) + 19 * G + 15) % 30,
		// number of days from 21 March to the Paschal full moon
		I = H - f(H/28) * (1 - f(29/(H + 1)) * f((21-G)/11)),
		// weekday for the Paschal full moon
		J = (year + f(year / 4) + I + 2 - C + f(C / 4)) % 7,
		// number of days from 21 March to the Sunday on or before the Paschal full moon
		L = I - J,
		month = 3 + f((L + 40)/44),
		day = L + 28 - 31 * f(month / 4);

	return [month,day];
}

function checkFestivita(numeroGiorno, meseCorrente)
{
    if((meseCorrente.toString() == "1" && numeroGiorno.toString() == "1") ||
       (meseCorrente.toString() == "1" && numeroGiorno.toString() == "6") ||
       (meseCorrente.toString() == "4" && numeroGiorno.toString() == "25") ||
       (meseCorrente.toString() == "5" && numeroGiorno.toString() == "1") ||
       (meseCorrente.toString() == "6" && numeroGiorno.toString() == "2") ||
       (meseCorrente.toString() == "8" && numeroGiorno.toString() == "15") ||
       (meseCorrente.toString() == "11" && numeroGiorno.toString() == "1") ||
       (meseCorrente.toString() == "12" && numeroGiorno.toString() == "8") ||
       (meseCorrente.toString() == "12" && numeroGiorno.toString() == "25") ||
       (meseCorrente.toString() == "12" && numeroGiorno.toString() == "26")){
      return "festivo";
    }
}


function settaLimitiDateRicercaPerViste(dataMinFiltroRicerca, dataMaxFiltroRicerca) {
  var sezioniDataMin = dataMinFiltroRicerca.split("-");
  var dataMin = sezioniDataMin[0]+"-"+sezioniDataMin[1]+"-"+sezioniDataMin[2].substring(0,2);

  var sezioniDataMax = dataMaxFiltroRicerca.split("-");
  var dataMax = sezioniDataMax[0]+"-"+sezioniDataMax[1]+"-"+sezioniDataMax[2].substring(0,2);

   let dataInizioRicerca = document.getElementById('dataInizioRicercaGan');
   let dataFineRicerca = document.getElementById('dataFineRicercaGan');
  if(dataInizioRicerca != null && dataFineRicerca!= null){
      document.getElementById('dataInizioRicercaGantt').min = dataMinFiltroRicerca;
      document.getElementById('dataInizioRicercaGantt').max = dataMaxFiltroRicerca;
      document.getElementById('dataFineRicercaGantt').min = dataMinFiltroRicerca;
      document.getElementById('dataFineRicercaGantt').max = dataMaxFiltroRicerca;
  }
}


function commonCreateFileEstrazionePDF(response){
    // deconding base 64
    let binaryString = window.atob(response.byteArray);
    let binaryLength = binaryString.length;
    let bytes = new Uint8Array(binaryLength);
    for(let i=0; i<binaryLength; i++) {
         let ascii = binaryString.charCodeAt(i);
         bytes[i] = ascii;
    }
    var tipoDocumento = document.getElementById("idTipologiaFile").value;
    var nomeFile = '';
    if(tipoDocumento == "Calendario DCSIT"){
          nomeFile = 'Calendario_DCSIT.pdf';
     } else if(tipoDocumento == "Calendario DC Pensioni"){
          nomeFile = 'Calendario_DC_Pensioni.pdf';
     }
                // gestione download per browser
     if (typeof window.chrome !== 'undefined') {
       // Chrome version
       let blob = new Blob([bytes], {type: "application/pdf"});
       let link = document.createElement('a');
       link.href = window.URL.createObjectURL(blob);
       link.download = nomeFile;
       link.click();
     } else if (typeof window.navigator.msSaveBlob !== 'undefined') {
        // IE version
        let blob = new Blob([bytes], { type: 'application/pdf' });
        window.navigator.msSaveBlob(blob, nomeFile);
     } else {
          // Firefox version
          let file = new File([bytes], nomeFile, { type: 'application/force-download' });
          window.open(URL.createObjectURL(file));
     }
}


if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
module.exports = { validateCodiceFiscale, isNumeric, getTimestampFromDate, getTimestampFromDateAnnoMeseGiorno, getTimestampFromAnnoMese,
                   getTimestampFromDateWithTimeString, getDaysInMonth, downloadFileText, downloadFileArrayByte, saveByteArray,
                   _base64ToArrayBuffer, getRandomColor, addMonthsToDate, generateArrayOfYears, monthDifferenceBetweenDates,
                   generateHtmlPopoverYear, generateHtmlPopoverMonth, setModalDettaglioAttivita, getDimensioneFile, settaLimitiDateInizioFine,
                   settaLimitiDateRicercaPerViste, creaDataLimite, checkFestivita, checkDataFestiva, getGiornoNome, checkPasqua, commonCreateFileEstrazionePDF}
}