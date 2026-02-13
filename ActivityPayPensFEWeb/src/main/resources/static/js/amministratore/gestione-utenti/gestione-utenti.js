$(document).ready(function() {

/*
  var idUtente;
  var utenteList;

  //paginazione
  var paginaCorrente = 1;
  var elementiPerPaginaSelezionati = 25

  $("#selectProfilo").selectpicker({
    virtualScroll: false
  }); //In caso di problemi di layout quando nella select sono presenti più di 599 elementi, disabilitare virtualScroll

  //quando salvo un utente oppure ne cancello uno viene ricaricata la pagina e viene eseguita la ricerca
  if (window.location.hash != null && window.location.hash != "") {
    var id = window.location.hash.substring(1); //se id == 0 ho eliminato, altrimenti ho salvato
    ricercaUtente(id == "0" ? null : id); //window.location.hash.substring(1) perche hash inizia sempre con #
  } else {
    window.location.hash = '';
  }

  /* RICERCA UTENTE - INIZIO */
 /* $("#gestioneUtenti #ricercaProfilo #btnReset").click(function() {
    $("#gestioneUtenti #ricercaProfilo #selectProfilo").val("0");
    $('#gestioneUtenti #ricercaProfilo #selectProfilo').selectpicker('deselectAll');
    $('#gestioneUtenti #ricercaProfilo #selectProfilo').selectpicker('refresh');
  });

  $("#gestioneUtenti #ricercaProfilo #btnCerca").click(function() {
  paginaCorrente = 1;
    var id = $("#gestioneUtenti #ricercaProfilo #selectProfilo").val() != "0" && $("#gestioneUtenti #ricercaProfilo #selectProfilo").val() != "" ? $("#gestioneUtenti #ricercaProfilo #selectProfilo").val() : null;
    ricercaUtente(id);
  });

  function ricercaUtente(idTipoProfilo) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/utente/ricercaUtente",
      data: {
        "idTipoProfilo": idTipoProfilo,
        "amLibCodiceTipoProfilo": $("#gestioneUtenti #ricercaProfilo #txtCodiceAMlib").val(),
        "paginaCorrente": paginaCorrente,
        "numeroElementiPerPagina": elementiPerPaginaSelezionati
      },
      success: function(response) {
        spinnerShowOff();
        if (response.result == true) {
          utenteList = response.utenteList;
          changeTableUtente(response.utenteList, response.countUtentiTotali);
        } else {
          $("#modalGenericGestioneUtenti #messaggio").text(response.descrizioneErrore);
          $("#modalGenericGestioneUtenti").modal();
        }
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestioneUtenti #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneUtenti").modal();
      }
    });
  }

  function changeTableUtente(utenteList, countUtentiTotali) {

    $("#gestioneUtenti #divTableGestioneProfili").html("");
    $("#gestioneUtenti #divLabelNessunProfilo").html("");
    var htmlTable = "<div class='col-md-12'><table id='tableGestioneProfili' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th style='width: 25%;'>Tipo Utente</th><th style='width: 20%;'>AMlib Codice</th><th style='width: 20%;'>Permessi</th><th style='width: 20%;'>Data Ins.</th><th style='width: 15%;'>Azioni</th></tr></thead><tbody></tbody></table></div><div id='gestioneUtentiPaginazione' class='col-md-12'></div>";
    $("#gestioneUtenti #divTableGestioneProfili").append(htmlTable);
    htmlTable = "";

    if (utenteList != null) {

      var dataUltimaModifica = "";
      var permessi = "";
      utenteList.forEach((item) => {
        permessi = "";
        htmlTable = htmlTable + "<tr>";
        dataUltimaModifica = item.dataUltimaModifica != null ? item.dataUltimaModifica.substring(8, 10) + "/" + item.dataUltimaModifica.substring(5, 7) + "/" + item.dataUltimaModifica.substring(0, 4) : "";

        htmlTable = htmlTable + "<td>" + item.xtipoProfilo.descrizione + "</td><td>" + item.xtipoProfilo.amLibCodice + "</td>";

        //permessi
        if (item.gestionePermessiUtentiList != null) {
          item.gestionePermessiUtentiList.forEach((subItem) => {
            if (subItem.visible) {
              permessi = permessi + subItem.xtipoProfiloPermessi.descrizione + "<br>";
            }
          });
          permessi = permessi.length > 0 ? permessi.substring(0, permessi.length - 4) : "Nessun Permesso";
        }

        htmlTable = htmlTable + "<td>" + permessi + "</td>";

        htmlTable = htmlTable + "<td>" + dataUltimaModifica + "</td><td>";

        //se l utente e un amministratore super non puo essere eliminato, allora faccio comparire un icona di informazione
        if (item.xtipoProfilo.id == ID_X_TIPO_UTENTE_AMMINISTRATORE_SUPER) {
          htmlTable = htmlTable + "<i id='btnInfoAmministratore' title='Non &egrave; possibile modificare i permessi oppure eliminare un amministratore'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-info-circle'></use></svg></i>";
        }

        //button modifica utente
        if (item.xtipoProfilo.id != ID_X_TIPO_UTENTE_AMMINISTRATORE_SUPER) {
          htmlTable = htmlTable + "<i id='btnModificaUtente-" + item.id + "' class='btnModificaProfilo' title='Modifica Profilo' data-id='" + item.id + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-user'></use></svg></i>";
        }

        //button modifica permessi
        if (item.xtipoProfilo.id != ID_X_TIPO_UTENTE_AMMINISTRATORE_SUPER) {
          htmlTable = htmlTable + "<i id='btnModificaPermessi-" + item.id + "' class='btnModificaPermessi' title='Modifica Permessi Utente' data-id='" + item.id + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-pencil'></use></svg></i>";
        }

        //button elimina utente
        if (item.xtipoProfilo.id != ID_X_TIPO_UTENTE_AMMINISTRATORE_SUPER) {
          htmlTable = htmlTable + "<i id='btnEliminaUtente-" + item.id + "' class='btnEliminaUtente ml-2' title='Elimina Utente' data-id='" + item.id + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-delete'></use></svg></i>";
        }

        htmlTable = htmlTable + "</td></tr>";
      });
      $("#gestioneUtenti #tableGestioneProfili").find('tbody').append(htmlTable);

      $("#gestioneUtenti #gestioneUtentiPaginazione").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
        'listSize': countUtentiTotali,
        'paginaCorrente': paginaCorrente,
        'elementiPerPaginaSelezionati': elementiPerPaginaSelezionati,
        'idDivPaginazione': 'gestioneUtentiPaginazione'
      });
    } else {
      htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divLabelNessunProfilo'><label id='lblNessunProfilo' class='font-weight-bold w-100'>Non sono presenti profili</label></div></div>";
      $("#gestioneUtenti #divTableGestioneProfili").append(htmlTable);
    }
  }
  /* RICERCA UTENTE - FINE */


  //btn aggiungi profilo
 /* $("#gestioneUtenti #btnAggiungiProfilo").click(function() {
    idUtente = null;
    $("#dettaglioUtenteModal #titolo").html("Aggiungi Profilo")
    $("#dettaglioUtenteModal #btnReset").click();
    $("#dettaglioUtenteModal").modal();
  });


  /* MODAL AGGIUNGI PROFILO - INIZIO */
 /* $("#dettaglioUtenteModal #btnReset").click(function() {
    $("#dettaglioUtenteModal #txtNomeProfilo").val("");
    $("#dettaglioUtenteModal #txtCodiceAMlib").val("");
  });

  $("#dettaglioUtenteModal #btnSalva").click(function() {
    $("#dettaglioUtenteModal").modal('hide');
    if ($("#dettaglioUtenteModal #txtNomeProfilo").val() != "" && $("#txtCodiceAMlib").val() != "") {
      $("#modalConfirmGestioneUtentiSalva #messaggio").text("Si desidera salvare questo profilo?")
      $("#modalConfirmGestioneUtentiSalva").modal();
    } else {
      $("#modalGenericGestioneUtentiRiapriModale #messaggio").text("Compilare tutti i campi obbligatori");
      $("#modalGenericGestioneUtentiRiapriModale").modal();
    }
  });

  function salvaProfilo() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/utente/salvaUtente",
      data: {
        "idUtente": idUtente,
        "nomeProfilo": $("#dettaglioUtenteModal #txtNomeProfilo").val(),
        "amLibCodice": $("#dettaglioUtenteModal #txtCodiceAMlib").val()
      },
      success: function(response) {
        spinnerShowOff();
        $("#modalConfirmGestioneUtentiSalva").modal('hide');
        if (response.result == true) {
          window.location.hash = response.profiloSalvato.id;
          $("#modalGenericGestioneMailModalRicarica #messaggio").text("Operazione conclusa con successo!");
          $("#modalGenericGestioneMailModalRicarica").modal();
        } else {
          $("#modalGenericGestioneUtentiRiapriModale #messaggio").text(response.descrizioneErrore);
          $("#modalGenericGestioneUtentiRiapriModale").modal();
        }
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestioneUtenti #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneUtenti").modal('hide')
        $("#dettaglioUtenteModal").modal();
      }
    });
  }
  /* MODAL AGGIUNGI PROFILO - FINE */

  //btn modifica profilo
 /* $(document).on('click', '#gestioneUtenti .btnModificaProfilo', function() {
    idUtente = this.getAttribute('data-id');
    var utente = utenteList.filter(x => x.id == idUtente);
    $("#dettaglioUtenteModal #titolo").html("Modifica Profilo")
    $("#dettaglioUtenteModal #txtNomeProfilo").val(utente[0].xtipoProfilo.descrizione);
    $("#dettaglioUtenteModal #txtCodiceAMlib").val(utente[0].xtipoProfilo.amLibCodice);
    $("#dettaglioUtenteModal").modal();
  });



  //btn elimina
  $(document).on('click', '#gestioneUtenti .btnEliminaUtente', function() {
    idUtente = this.getAttribute('data-id');
    $("#modalConfirmGestioneUtentiElimina #messaggio").text("Si desidera eliminare l'utente?")
    $("#modalConfirmGestioneUtentiElimina").modal();
  });

  function eliminaUtente() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/utente/eliminaUtente",
      data: {
        "idUtente": idUtente
      },
      success: function(response) {
        spinnerShowOff();
        $("#modalConfirmGestioneUtentiElimina").modal('hide')
        if (response.result == true) {
          window.location.hash = "0";
          $("#modalGenericGestioneMailModalRicarica #messaggio").text("Operazione conclusa con successo!");
          $("#modalGenericGestioneMailModalRicarica").modal();
        } else {
          $("#modalGenericGestioneUtenti #messaggio").text(response.descrizioneErrore);
          $("#modalGenericGestioneUtenti").modal();
        }
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestioneUtenti #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneUtenti").modal('hide')
        $("#modalGenericGestioneUtenti").modal();
      }
    });
  }


  //btn conferma della modale che comparequando si elimina il profilo
  $(document).on('click', '#modalConfirmGestioneUtentiSalva #btnConferma', function() {
    salvaProfilo();
  });

  //btn conferma della modale che comparequando si elimina il profilo
  $(document).on('click', '#modalConfirmGestioneUtentiElimina #btnConferma', function() {
    eliminaUtente();
  });

  //btn cclose modale generic compare quando ce un errore, cosi cliccando sul close si riapre la modale del dettaglio
  $(document).on('click', '#modalGenericGestioneUtentiRiapriModale #btnClose', function() {
    $("#dettaglioUtenteModal").modal();
  });

  //btn close della modale che ricarica la pagina metto in memoria id utente salvato cosi ricarica la pagina e fa la ricerca
  $(document).on('click', '#modalGenericGestioneMailModalRicarica #btnClose', function() {
    window.location.reload();
  });



  //button close modal confirm
  $("#modalGenericGestionePermessiRicarica #btnClose").click(function() {
    ricercaUtente(null);
  });

  //METODI PAGINAZIONE - INIZIO
  $(document).on('click', '#gestioneUtentiPaginazione .selezionaPaginaUno', function() {
    paginaCorrente = this.getAttribute('data-label');
    ricercaUtente(null);
  });

  $(document).on('click', '#gestioneUtentiPaginazione .prevPage', function() {
    if (+paginaCorrente - 1 > 0) {
      paginaCorrente = +paginaCorrente - 1;
      ricercaUtente(null);
    }
  });

  $(document).on('click', '#gestioneUtentiPaginazione .selezionaPagina', function() {
    paginaCorrente = this.getAttribute('data-label');
    ricercaUtente(null);
  });

  $(document).on('click', '#gestioneUtentiPaginazione .nextPage', function() {
    if (+paginaCorrente + 1 <= +this.getAttribute('data-numeroTotalePagine')) {
      paginaCorrente = +paginaCorrente + 1;
      ricercaUtente(null);
    }
  });

  $(document).on('click', '#gestioneUtentiPaginazione .selezionaUltimaPagina', function() {
    paginaCorrente = this.getAttribute('data-label');
    ricercaUtente(null);
  });

  //click sul pulsante per selezionare gli elementi per pagina
  $(document).on('click', '#gestioneUtentiPaginazione .elementForPage', function() {
    if (elementiPerPaginaSelezionati != this.getAttribute('data-label')) {
      paginaCorrente = 1;
      elementiPerPaginaSelezionati = this.getAttribute('data-label')
      ricercaUtente(null);
    }
  });

  //on change input cambio pagina
  $(document).on('change', '#gestioneUtentiPaginazione .jumpToInput', function() {
    var value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +this.getAttribute('data-numeroTotalePagine')) {
      paginaCorrente = +value;
      ricercaUtente(null);
    }
  });
  //METODI PAGINAZIONE - FINE
 */
});