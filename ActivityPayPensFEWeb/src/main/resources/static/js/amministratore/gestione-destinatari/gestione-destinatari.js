
let divButtons = null;
let destinatariList = null;
let paginaCorrente = 1;
let elementiPerPaginaSelezionati;
let idDestinatario;

$(document).ready(function() {
  inizializzaPagina();
  gestisciEventiClickPulsanti();
});

/*        FINE DELLA FUNZIONE READY DI JQUERY          */


function effettuaResetDiRicercaDestinatari(){
    $("#gestioneDestinatari #ricercaDestinatari #txtAlias").val("");
    $("#gestioneDestinatari #ricercaDestinatari #txtNominativo").val("");
    $("#gestioneDestinatari #ricercaDestinatari #txtIndirizzoMail").val("");
}

function resettaCampiDiDestinatarioModal(){
    $("#dettaglioDestinatariModal #txtAlias").val("");
    $("#dettaglioDestinatariModal #txtNominativo").val("");
    $("#dettaglioDestinatariModal #txtIndirizzoMail").val("");
}

function aggiungiNuovoDestinatario(){
    idDestinatario = null;
    $("#dettaglioDestinatariModal #titolo").html("Aggiungi Indirizzo Mail")
    $("#dettaglioDestinatariModal #buttons").html(divButtons);
    $("#dettaglioDestinatariModal #btnReset").click();
    $("#dettaglioDestinatariModal").modal();
}

function selezionaUltimaPagina(numeroTotalePagine){ // DA CAPIRE EVENTUALEMTE LA TOLGO
    paginaCorrente = numeroTotalePagine;
    cercaTuttiDestinatari(null,paginaCorrente,elementiPerPaginaSelezionati);
}


function settaCampiModalePerModificaDestinatario(id,destinatariList){
    let destinatarioObject;
    if(destinatariList != null){
      destinatarioObject = destinatariList.find(x => x.id == id);
    }
    if (destinatarioObject != null) {
      $("#dettaglioDestinatariModal #txtAlias").val(destinatarioObject.alias != null ? destinatarioObject.alias : "");
      $("#dettaglioDestinatariModal #txtNominativo").val(destinatarioObject.nominativo != null ? destinatarioObject.nominativo : "");
      $("#dettaglioDestinatariModal #txtIndirizzoMail").val(destinatarioObject.indirizzoMail != null ? destinatarioObject.indirizzoMail : "");
      $("#dettaglioDestinatariModal").modal();
    }
}

function modificaDestinatario(idDestinatario,destinatariList){
    settaCampiModalePerModificaDestinatario(idDestinatario,destinatariList);
    $("#dettaglioDestinatariModal #titolo").html("Modifica Destinatario")
    $("#dettaglioDestinatariModal #buttons").html(divButtons);
}

function apriDettaglioDestinatario(idDestinatario,destinatariList){
    $("#dettaglioDestinatariModal #buttons").html("");
    $("#dettaglioDestinatariModal #titolo").html("Dettaglio Destinatario")
    settaCampiModalePerModificaDestinatario(idDestinatario,destinatariList);
}

function apriModalePerEliminareIlDestinatario(){
    $("#modalConfirmGestioneDestinatarElimina #messaggio").text("Si desidera eliminare questo indirizzo mail?")
    $("#modalConfirmGestioneDestinatarElimina").modal();
}

function gestisciChiamataEliminaDestinatario(response){
    $("#modalConfirmGestioneDestinatarElimina").modal('hide');
    if (response.result == true) {
          $("#modalGenericGestioneDestinatariRicercaElimina #messaggio").text("Operazione conclusa con successo!");
          $("#modalGenericGestioneDestinatariRicercaElimina").modal();
    } else {
        $("#modalGenericGestioneDestinatari #messaggio").text(response.descrizioneErrore);
        $("#modalGenericGestioneDestinatari").modal();
    }
}

function gestisciChiamataSalvaDestinatario(response){
        $("#modalConfirmGestioneDestinatariSalva").modal('hide');
        if (response.result == true) {
          idDestinatario = response.destinatarioMailSalvato.id;
          $("#dettaglioDestinatariModal").modal('hide');
          $("#modalGenericGestioneDestinatariRicercaSalva #messaggio").text("Operazione conclusa con successo!");
          $("#modalGenericGestioneDestinatariRicercaSalva").modal();
        } else {
          $("#modalGenericGestioneDestinatariRiapriModale #messaggio").text(response.descrizioneErrore);
          $("#modalGenericGestioneDestinatariRiapriModale").modal();
        }
}

function apriModalePerSalvareIlDestinatario(){
    if ($("#dettaglioDestinatariModal #txtAlias").val() != "" &&
        $("#dettaglioDestinatariModal #txtNominativo").val() != "" && $("#dettaglioDestinatariModal #txtIndirizzoMail").val() != "") {
      $("#dettaglioDestinatariModal").modal('hide');
      $("#modalConfirmGestioneDestinatariSalva #messaggio").text("Si desidera salvare questo indirizzo mail?")
      $("#modalConfirmGestioneDestinatariSalva").modal();
    } else {
      $("#dettaglioDestinatariModal").modal('hide');
      $("#modalGenericGestioneDestinatariRiapriModale #messaggio").text("Compilare tutti i campi obbligatori");
      $("#modalGenericGestioneDestinatariRiapriModale").modal();
    }
}

function cambiaTabellaDestinatari(destinatariList){
$("#gestioneDestinatari #divTableDestinatari").html("");
    $("#gestioneDestinatari #divNessunDestinatario").html("");
    var htmlTable = "<div class='col-md-12'><table id='tableDestinatari' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th style='width: 25%;'>Alias</th><th style='width: 25%;'>Nominativo</th><th style='width: 25%;'>Indirizzo Mail</th><th style='width: 25%;'>Azioni</th></tr></thead><tbody></tbody></table></div><div id='gestioneDestinatariPaginazione' class='col-md-12'></div>";
    $("#gestioneDestinatari #divTableDestinatari").append(htmlTable);
    htmlTable = "";

    if (destinatariList != null) {
      destinatariList.forEach((item, index) => {

        htmlTable = htmlTable + "<tr><td style='width: 25%;'>" + (item.alias != null ? item.alias : "") + "</td><td style='width: 25%;'>" + (item.nominativo != null ? item.nominativo : "") + "</td><td style='width: 25%;'>" + (item.indirizzoMail != null ? item.indirizzoMail : "") + "</td><td style='width: 25%;'>";

        //btn dettaglio
        htmlTable = htmlTable + "<i id='btnDettaglioDestinatario" + index + "' class='btnDettaglioDestinatario' data-id='" + item.id + "' title='Dettaglio Destinatario'><svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-search'></use></svg></i>";

        //btn modifica
        htmlTable = htmlTable + "<i id='btnModificaDestinatario" + index + "' class='btnModificaDestinatario' data-id='" + item.id + "' title='Modifica Destinatario'><svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-pencil'></use></svg></i>";

        //btn elimina
        htmlTable = htmlTable + "<i id='btnEliminaDestinatario" + index + "' class='btnEliminaDestinatario ml-1' data-id='" + item.id + "' title='Elimina Destinatario'><svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-delete'></use></svg></i>";

        htmlTable = htmlTable + "</td></tr>";
      });
      $("#gestioneDestinatari #tableDestinatari").find('tbody').append(htmlTable);

      $("#gestioneDestinatari #gestioneDestinatariPaginazione").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
        'listSize': destinatariList.length,
        'paginaCorrente': paginaCorrente,
        'elementiPerPaginaSelezionati': elementiPerPaginaSelezionati,
        'idDivPaginazione': 'gestioneDestinatariPaginazione'
      });
    } else {
      htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divNessunDestinatario'><label id='lblNessunaDestinatario' class='font-weight-bold w-100'>Non sono presenti indirizzi mail</label></div></div>";
      $("#gestioneDestinatari #divTableDestinatari").append(htmlTable);
    }
}

function cercaTuttiDestinatari(id,paginaCorrente,elementiPerPaginaSelezionati){
 spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/destinatarioMail/ricercaDestinatari",
      data: {
        "id": id,
        "alias": $("#gestioneDestinatari #ricercaDestinatari #txtAlias").val(),
        "nominativo": $("#gestioneDestinatari #ricercaDestinatari #txtNominativo").val(),
        "indirizzoMail": $("#gestioneDestinatari #ricercaDestinatari #txtIndirizzoMail").val(),
        "paginaCorrente": paginaCorrente,
        "numeroElementiPerPagina": elementiPerPaginaSelezionati
      },
      success: function(response) {
        spinnerShowOff();
        if (response.result == true) {
          destinatariList = response.destinatariList;
          cambiaTabellaDestinatari(response.destinatariList);
        } else {
          $("#modalGenericGestioneDestinatari #messaggio").text(response.descrizioneErrore);
          $("#modalGenericGestioneDestinatari").modal();
        }
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestioneDestinatari #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneDestinatari").modal();
      }
    });
}

  function salvaDestinatarioMail() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/destinatarioMail/salvaDestinatarioMail",
      data: {
        "idDestinatario": idDestinatario,
        "alias": $("#dettaglioDestinatariModal #txtAlias").val(),
        "nominativo": $("#dettaglioDestinatariModal #txtNominativo").val(),
        "indirizzoMail": $("#dettaglioDestinatariModal #txtIndirizzoMail").val()
      },
      success: function(response) {
        spinnerShowOff();
        gestisciChiamataSalvaDestinatario(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalConfirmGestioneDestinatariSalva").modal('hide');
        $("#modalGenericGestioneDestinatari #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneDestinatari").modal();
      }
    });
  }

  function eliminaDestinatarioMail() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/destinatarioMail/eliminaDestinatarioMailById",
      data: {
        "id": idDestinatario
      },
      success: function(response) {
        spinnerShowOff();
        gestisciChiamataEliminaDestinatario(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalConfirmGestioneDestinatarElimina").modal('hide');
        $("#modalGenericGestioneDestinatari #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneDestinatari").modal();
      }
    });
  }


function vaiAllaPaginaPrecedente(paginaCorrente){
    if (+paginaCorrente - 1 > 0) {
      paginaCorrente = +paginaCorrente - 1;
      cercaTuttiDestinatari(null,paginaCorrente,elementiPerPaginaSelezionati);
    }
    return paginaCorrente;
}

function vaiAllaPaginaSuccessiva(paginaCorrente,numeroTotalePagine){
    if (+paginaCorrente + 1 <= +numeroTotalePagine) {
      paginaCorrente = +paginaCorrente + 1;
      cercaTuttiDestinatari(null,paginaCorrente,elementiPerPaginaSelezionati);
    }
    return paginaCorrente;
}


function vaiAllaPaginaNumeroN(paginaCorrente){
   /* if (elementiPerPaginaSelezionati != dataLabel) {
      paginaCorrente = 1;
      elementiPerPaginaSelezionati = dataLabel; */
    cercaTuttiDestinatari(null,paginaCorrente,elementiPerPaginaSelezionati);
    return paginaCorrente;
}


function vaiAdUltimaPagina(paginaCorrente, numeroTotalePagine){
    var value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +numeroTotalePagine) {
      paginaCorrente = +value;
      cercaTuttiDestinatari(null,paginaCorrente,elementiPerPaginaSelezionati);
    }
    return paginaCorrente;
}



function gestisciEventiClickPulsanti(){
  $("#gestioneDestinatari #ricercaDestinatari #btnReset").click(function() {
    effettuaResetDiRicercaDestinatari();
  });

  $("#gestioneDestinatari #ricercaDestinatari #btnCerca").click(function() {
    paginaCorrente = 1;
    cercaTuttiDestinatari(null,paginaCorrente,elementiPerPaginaSelezionati);
  });

  //btn aggiungi destinatario
  $("#gestioneDestinatari #btnAggiungiDestinatario").click(function() {
   aggiungiNuovoDestinatario();
  });

  //btn close modal destinatario
  $("#gestioneDestinatari .btnClose").click(function() {
    $("#dettaglioDestinatariModal").modal("hide");
  });

  //btn reset
  $(document).on('click', '#dettaglioDestinatariModal #btnReset', function() {
    resettaCampiDiDestinatarioModal();
  });

  //btn salva
  $(document).on('click', '#dettaglioDestinatariModal #btnSalva', function() {
   apriModalePerSalvareIlDestinatario(); // refactor
  });

  //btn conferma della modale confirm
  $(document).on('click', '#modalConfirmGestioneDestinatariSalva #btnConferma', function() {
    salvaDestinatarioMail();
  });

  //btn elimina
  $(document).on('click', '#gestioneDestinatari .btnEliminaDestinatario', function() {
    idDestinatario = this.getAttribute('data-id');
    apriModalePerEliminareIlDestinatario(); // refactor
  });

  //btn elimina della modale confirm
  $(document).on('click', '#modalConfirmGestioneDestinatarElimina #btnConferma', function() {
    eliminaDestinatarioMail();
  });

  //btn dettaglio destinatario
  $(document).on('click', '#gestioneDestinatari .btnDettaglioDestinatario', function() {
    var id = this.getAttribute('data-id');
    apriDettaglioDestinatario(id,destinatariList);
  });

  //btn modifica destinatario
  $(document).on('click', '#gestioneDestinatari .btnModificaDestinatario', function() {
   idDestinatario = this.getAttribute('data-id');
   modificaDestinatario(idDestinatario,destinatariList);
  });

  //quando salvo cliccando sul btn close parte la ricerca
  $(document).on('click', '#modalGenericGestioneDestinatariRicercaSalva #btnClose', function() {
  cercaTuttiDestinatari(id,paginaCorrente,elementiPerPaginaSelezionati);
  });

 // --------------------------------------------------------------------
  //quando elimino cliccando sul btn close parte la ricerca
  $(document).on('click', '#modalGenericGestioneDestinatariRicercaElimina #btnClose', function() {
  cercaTuttiDestinatari(null,paginaCorrente,elementiPerPaginaSelezionati);
  });

  //btn cclose modale generic compare quando ce un errore, cosi cliccando sul close si riapre la modale del dettaglio
  $(document).on('click', '#modalGenericGestioneDestinatariRiapriModale #btnClose', function() {
    $("#dettaglioDestinatariModal").modal();
  });

  //METODI PAGINAZIONE - INIZIO
  $(document).on('click', '#gestioneDestinatariPaginazione .selezionaPaginaUno', function() {
    paginaCorrente = this.getAttribute('data-label');
    cercaTuttiDestinatari(null,paginaCorrente,elementiPerPaginaSelezionati);
  });

  $(document).on('click', '#gestioneDestinatariPaginazione .prevPage', function() {
    vaiAllaPaginaPrecedente(paginaCorrente);
  });

  $(document).on('click', '#gestioneDestinatariPaginazione .selezionaPagina', function() {
    paginaCorrente = this.getAttribute('data-label');
    cercaTuttiDestinatari(null,paginaCorrente,elementiPerPaginaSelezionati);
  });

  $(document).on('click', '#gestioneDestinatariPaginazione .nextPage', function() {
    paginaCorrente = this.getAttribute('data-label');
    vaiAllaPaginaSuccessiva(paginaCorrente, this.getAttribute('data-numeroTotalePagine'));
  });

  $(document).on('click', '#gestioneDestinatariPaginazione .selezionaUltimaPagina', function() {
    paginaCorrente = this.getAttribute('data-label');
    selezionaUltimaPagina(this.getAttribute('data-numeroTotalePagine'));
  });

  //click sul pulsante per selezionare gli elementi per pagina
  $(document).on('click', '#gestioneDestinatariPaginazione .elementForPage', function() {
   paginaCorrente = this.getAttribute('data-label');
   vaiAllaPaginaNumeroN(paginaCorrente);
  });


  //on change input cambio pagina
  $(document).on('change', '#gestioneDestinatariPaginazione .jumpToInput', function() {
   paginaCorrente = this.getAttribute('data-label');
   vaiAdUltimaPagina(paginaCorrente, this.getAttribute('data-numeroTotalePagine'));
  });
}


function inizializzaPagina(){
  divButtons = $("#dettaglioDestinatariModal #buttons").html(); //div con i pulsanti che compaiono o scompaiono a seconda che la modale e in dettaglio o modifica
  paginaCorrente = 1;
  elementiPerPaginaSelezionati = 25
}


if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = {effettuaResetDiRicercaDestinatari, resettaCampiDiDestinatarioModal,
                    aggiungiNuovoDestinatario, settaCampiModalePerModificaDestinatario, modificaDestinatario,
                    apriDettaglioDestinatario, apriModalePerEliminareIlDestinatario, gestisciChiamataEliminaDestinatario,
                    gestisciChiamataSalvaDestinatario, apriModalePerSalvareIlDestinatario, cambiaTabellaDestinatari,
                    cercaTuttiDestinatari, salvaDestinatarioMail, eliminaDestinatarioMail, vaiAllaPaginaPrecedente,
                    vaiAllaPaginaSuccessiva, vaiAllaPaginaNumeroN, vaiAdUltimaPagina, gestisciEventiClickPulsanti, inizializzaPagina};
}