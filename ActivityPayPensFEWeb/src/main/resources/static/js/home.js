 const globalObject = typeof window !== 'undefined' ? window : global;

$(document).ready(function() {

  gestisciEventiClick();

  $(document).on('click', '.btnLeggiAttivita', function() {
    gestisciEventoLetturaAttivita(this.getAttribute('data-datainizio'),this.getAttribute('data-datafine'),this.getAttribute('data-datamodificastato'),
    this.getAttribute('data-statoAttivita'), this.getAttribute('data-categoria'), this.getAttribute('data-titolo'),
    this.getAttribute('data-descrizione'),
    this.getAttribute('data-autore'), this.getAttribute('data-gruppolavoro'), this.getAttribute('data-jobcollegati'),
    this.getAttribute('data-estemporanea') );
 });

});

function gestisciEventoLetturaAttivita(dataInizio,dataFine,dataModificaStato, statoAttivita, categoria, titolo,
                                            descrizione, autore, gruppoLavoro, jobCollegati, estemporanea){
    var date = settaggioDelleDate(dataInizio,dataFine,dataModificaStato);
    var dateArray = date.split('-');
    let dateStart = dateArray[0];
    let dateEnd = dateArray[1];
    let dateStateModified = dateArray[2];
    setModalDettaglioAttivita(statoAttivita, categoria, titolo, descrizione, dateStart, dateEnd,
    autore, gruppoLavoro, jobCollegati, estemporanea, dateStateModified);
}

function settaggioDelleDate(dataInizio, dataFine, dataModificaStato){
    dataInizio = dataInizio != null ? dataInizio.substring(8, 10) + "/" + dataInizio.substring(5, 7) +
    "/" + dataInizio.substring(0, 4) + " " + dataInizio.substring(11, 13) + ":" + dataInizio.substring(14, 16) : "";
    dataFine = dataFine != null ? dataFine.substring(8, 10) + "/" + dataFine.substring(5, 7) + "/"
    + dataFine.substring(0, 4) + " " + dataFine.substring(11, 13) + ":" + dataFine.substring(14, 16) : "";
    dataModificaStato = dataModificaStato != null && dataModificaStato != '' ? dataModificaStato.substring(8, 10)
    + "/" + dataModificaStato.substring(5, 7) + "/" + dataModificaStato.substring(0, 4) + " " +
    dataModificaStato.substring(11, 13) + ":" + dataModificaStato.substring(14, 16) : "";
    return dataInizio+"-"+dataFine+"-"+dataModificaStato;
}


function gestisciEventiClick(){
  $("#divVisualizzaGantt").click(function() {
    window.location.href = CONTEXT_PATH + "/visualizzaGantt/visualizzaGantt.html";
  });

  $("#divVisualizzaScadenzarioCalendar").click(function() {
    window.location.href = CONTEXT_PATH + "/visualizzaScadenzarioCalendar/visualizzaScadenzarioCalendar.html";
  });

  $("#visualizzaCalendarioAttivitaInScadenza").click(function() {
      window.location.href = CONTEXT_PATH + "/visualizzaCalendarioAttivitaInScadenza/visualizzaCalendarioAttivitaInScadenza.html";
    });

  $("#divVisualizzaTimeLine").click(function() {
    window.location.href = CONTEXT_PATH + "/timeLine/timeLine.html";
  });
}

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
   module.exports = {settaggioDelleDate, gestisciEventoLetturaAttivita, gestisciEventiClick};
}