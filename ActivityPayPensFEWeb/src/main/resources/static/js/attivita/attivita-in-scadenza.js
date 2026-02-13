let paginaCorrente;
let elementiPerPaginaSelezionati;
let attivitaList;

$(document).ready(function() {

inizializzaPagina();

gestisciEventiClickSuiPulsanti();

});

function inizializzaPagina(){
  //paginazione
  paginaCorrente = 1;
  elementiPerPaginaSelezionati = 25

  //appena arrivo nella pagina apro l accordion ricerca attivita
  document.getElementById("collapse1-sc1").classList.add("show");

  //nella ricerca nascondo i campi data inizio e data fine
  var divGruppoLavoro = $('#divGruppoLavoro').remove();
  var divJobCollegati = $('#divJobCollegati').remove();

  divGruppoLavoro.insertAfter($('#divAutore'));
  divJobCollegati.insertAfter($('#divGruppoLavoro'));

  $('#divDataInizio').remove();
  $('#divDataFine').remove();
}



function resettaCampiDiRicercaAttivita(){
    $("#ricercaAttivita #txtCategoria").val("");
    $("#ricercaAttivita #txtTitolo").val("");
    $("#ricercaAttivita #txtDescrizione").val("");
    $("#ricercaAttivita input[type=date]").val("")
    $("#ricercaAttivita #txtGruppoLavoro").val("");
    $("#ricercaAttivita #txtJobCollegati").val("");
}


function gestisciChiamataRicercaAttivita(response){
        spinnerShowOff();
        if (response.result == true) {
          attivitaList = response.attivitaList;
          creaDivCardsAttivita(response.attivitaList, response.countAttivitaTotali);
        } else {
          $("#modalGenericAttivitaInScadenza #messaggio").text(response.descrizioneErrore);
          $("#modalGenericAttivitaInScadenza").modal();
        }
}


  function creaDivCardsAttivita(attivitaList, countAttivitaTotali) {
    $("#divCardsAttivita").html("");
    $("#divAlertNessunAttivita").html("");
    if (attivitaList != null) {
      var htmlCard = "";
      var dataInizio = "";
      var dataFine = "";
      var dataModificaStato = "";
      attivitaList.forEach((item) => {
        dataInizio = (item.dataInizio != null && item.dataInizio.length > 0 ? item.dataInizio.substring(8, 10) + "/" + item.dataInizio.substring(5, 7) + "/" + item.dataInizio.substring(0, 4) : "");
        dataFine = (item.dataFine != null && item.dataFine.length > 0 ? item.dataFine.substring(8, 10) + "/" + item.dataFine.substring(5, 7) + "/" + item.dataFine.substring(0, 4) : "");
        dataModificaStato = (item.dataModificaStato != null && item.dataModificaStato.length > 0 ? item.dataModificaStato.substring(8, 10) + "/" + item.dataModificaStato.substring(5, 7) + "/" + item.dataModificaStato.substring(0, 4) : "");
        htmlCard = htmlCard + "<div class='col-xl-4 col-md-6 col-sm-12'><div class='card-wrapper card-space'><div class='card card-bg card-big no-after'><div class='card-body'><div class='head-tags headerTagsCustomCustom'>";
        //htmlCard = htmlCard + "<a class='card-tag categoriaCustomCustom noSottolineato' href='javascript:void(0)'>" + item.categoria + "</a>";
        htmlCard = htmlCard + "<span class='text-right'>" + dataFine + "</span></div>";
        htmlCard = htmlCard + "<div class='cardBodyCustom'><h5 class='card-title mb-5'>" + item.titolo + "</h5></div>";
        htmlCard = htmlCard + "<div class='it-card-footer'><button type='button' id='btnDettaglioAttivita' class='btn btn-outline-primary btn-sm btnDettaglioAttivita' data-id='" + item.id + "'>Leggi</button></div>";
        htmlCard = htmlCard + "</div></div></div></div></div>";
      });
      htmlCard = htmlCard + "<div id='attivitaInScadenzapaginazione' class='col-md-12'></div>";
      $("#divCardsAttivita").append(htmlCard);

      $("#attivitaInScadenzapaginazione").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
        'listSize': countAttivitaTotali,
        'paginaCorrente': paginaCorrente,
        'elementiPerPaginaSelezionati': elementiPerPaginaSelezionati,
        'idDivPaginazione': 'attivitaInScadenzapaginazione'
      });
    } else {
      var htmlTable = "<div class='col-md-12'><div class='alert alert-warning' role='alert'>Non sono presenti attivita</div></div>";
      $("#divCardsAttivita").append(htmlTable);
    }
  }


function apriModaleDettaglioAttivita(attivitaList, dataId){
    spinnerShowOn();
    var attivita;
    attivitaList.forEach((item) => {
      if (item.id == dataId) {
        attivita = item;
      }
    });
    var dataInizio = attivita.dataInizio != null ? attivita.dataInizio.substring(8, 10) + "/" + attivita.dataInizio.substring(5, 7) + "/" + attivita.dataInizio.substring(0, 4) + " " + attivita.dataInizio.substring(11, 13) + ":" + attivita.dataInizio.substring(14, 16) : "";
    var dataFine = attivita.dataFine != null ? attivita.dataFine.substring(8, 10) + "/" + attivita.dataFine.substring(5, 7) + "/" + attivita.dataFine.substring(0, 4) + " " + attivita.dataFine.substring(11, 13) + ":" + attivita.dataFine.substring(14, 16) : "";
    var dataModificaStato = attivita.dataModificaStato != null ? attivita.dataModificaStato.substring(8, 10) + "/" + attivita.dataModificaStato.substring(5, 7) + "/" + attivita.dataModificaStato.substring(0, 4) + " " + attivita.dataModificaStato.substring(11, 13) + ":" + attivita.dataModificaStato.substring(14, 16) : "";
    spinnerShowOff();
    setModalDettaglioAttivita(attivita.xtipoStatoAttivita.descrizione, attivita.categoria, attivita.titolo, attivita.descrizione, dataInizio, dataFine, attivita.autore, attivita.gruppoLavoro, attivita.jobCollegati, attivita.estemporanea, dataModificaStato);
}


  function ricercaAttivita() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/ricercaAttivitaInScadenza",
      data: {
        "categoria": $("#ricercaAttivita #txtCategoria").val(),
        "titolo": $("#ricercaAttivita #txtTitolo").val(),
        "descrizione": $("#ricercaAttivita #txtDescrizione").val(),
        "dataInizio": $("#ricercaAttivita #dataInizio").val(),
        "dataFine": $("#ricercaAttivita #dataFine").val(),
        "autore": $("#ricercaAttivita #txtAutore").val(),
        "gruppoLavoro": $("#ricercaAttivita #txtGruppoLavoro").val(),
        "jobCollegati": $("#ricercaAttivita #txtJobCollegati").val(),
        "paginaCorrente": paginaCorrente,
        "numeroElementiPerPagina": elementiPerPaginaSelezionati
      },
      success: function(response) {
        gestisciChiamataRicercaAttivita(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericAttivitaInScadenza #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericAttivitaInScadenza").modal();
      }
    });
  }


function gestisciClickPulsantiResetRicerca(){

}

function cambiaPagina(dataNumeroTotalePagine){
    var value = document.getElementById("jumpToInput").value;
    if (verificaSeNumerico(value) && value > 0 && +value <= +dataNumeroTotalePagine) {
      paginaCorrente = +value;
      ricercaAttivita();
    }
    return value;
}

function cambiaElementiPerPagina(numeroElementi){
    if (elementiPerPaginaSelezionati != numeroElementi) {
      paginaCorrente = 1;
      elementiPerPaginaSelezionati = numeroElementi;
      ricercaAttivita();
    }
   return numeroElementi;
}

function vaiAllaPaginaSuccessiva(numeroDiPagine){
    if (+paginaCorrente + 1 <= +numeroDiPagine) {
      paginaCorrente = +paginaCorrente + 1;
      ricercaAttivita();
    }
    return numeroDiPagine;
}

function vaiAllaPaginaPrecedente(paginaCorrente){
    if (+paginaCorrente - 1 > 0) {
      paginaCorrente = +paginaCorrente - 1;
      ricercaAttivita();
    }
    return paginaCorrente;
}

function verificaSeNumerico(val) {
  return !isNaN(val)
}

function gestisciEventiClickSuiPulsanti(){
  $(document).on('click', '.btnDettaglioAttivita', function() {
   apriModaleDettaglioAttivita(attivitaList, this.getAttribute('data-id'));
  });
  //MODAL DETTAGLIO ATTIVITA - FINE

  $("#btnResetRicercaAttivita").click(function() {
    resettaCampiDiRicercaAttivita();
  });

  $("#btnCercaRicercaAttivita").click(function() {
    paginaCorrente = 1;
    ricercaAttivita();
  });

  //METODI PAGINAZIONE - INIZIO
  $(document).on('click', '#attivitaInScadenzapaginazione .selezionaPaginaUno', function() {
    paginaCorrente = this.getAttribute('data-label');
    ricercaAttivita();
  });

  $(document).on('click', '#attivitaInScadenzapaginazione .prevPage', function() {
  vaiAllaPaginaPrecedente(paginaCorrente);
  });

  $(document).on('click', '#attivitaInScadenzapaginazione .selezionaPagina', function() {
    paginaCorrente = this.getAttribute('data-label');
    ricercaAttivita();
  });

  $(document).on('click', '#attivitaInScadenzapaginazione .nextPage', function() {
   vaiAllaPaginaSuccessiva(this.getAttribute('data-numeroTotalePagine'));
  });

  $(document).on('click', '#attivitaInScadenzapaginazione .selezionaUltimaPagina', function() {
    paginaCorrente = this.getAttribute('data-label');
    ricercaAttivita();
  });

  //click sul pulsante per selezionare gli elementi per pagina
  $(document).on('click', '#attivitaInScadenzapaginazione .elementForPage', function() {
    cambiaElementiPerPagina(this.getAttribute('data-label'));
  });

  //on change input cambio pagina
  $(document).on('change', '#attivitaInScadenzapaginazione .jumpToInput', function() {
   cambiaPagina(this.getAttribute('data-numeroTotalePagine'));
  });
}
 if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
   module.exports = {inizializzaPagina, resettaCampiDiRicercaAttivita, gestisciChiamataRicercaAttivita,
                     apriModaleDettaglioAttivita, creaDivCardsAttivita, ricercaAttivita, cambiaPagina,
                     verificaSeNumerico, cambiaElementiPerPagina, vaiAllaPaginaSuccessiva,
                     vaiAllaPaginaPrecedente, gestisciEventiClickSuiPulsanti};
 }