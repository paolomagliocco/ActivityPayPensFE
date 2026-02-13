$(document).ready(function() {
/*
var idUtente;
 var utente;
  var salvaPermessiFlag;

  //paginazione
  var paginaCorrenteGestPermessi = 1;
  var elementiPerPaginaSelezionatiGestPermessi = 25

  //btn apri dettaglio modale il pulsante si trova nella jsp gestione-utenti.jsp
  $(document).on('click', '.btnModificaPermessi', function() {
    idUtente = this.getAttribute('data-id');
    ricercaUtente();
    ricercaTipoProfiloPermessi();
    $("#gestionePermessiUtentiModal").modal();
  });

  //seleziona tutto
   $(document).on('click', '#btnGestPermessiMetodiSelezionaTutto', function() {
    var boxes = $(":checkbox");
    for (let i = 0; i < boxes.length; i++) {
      document.getElementById(boxes[i].id).checked = true;
    }
  });

  //btn reset
   $(document).on('click', '#btnModalGestPermessiReset', function() {
    var boxes = $(":checkbox");
    for (let i = 0; i < boxes.length; i++) {
      document.getElementById(boxes[i].id).checked = false;
    }
  });

//btn modal salva permessi
   $(document).on('click', '#btnModalGestPermessiSalva', function() {
    document.getElementById("gestionePermessiUtentiModal").classList.add("zIndezMenoUno");
    $("#modalConfirmGestionePermessi #messaggio").text("Si desidera salvare le impostazioni?");
    $("#modalConfirmGestionePermessi").modal();
  });

  function ricercaTipoProfiloPermessi() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/tipoProfiloPermessi/ricercaTipoProfiloPermessi",
      data: {
        "paginaCorrente": paginaCorrenteGestPermessi,
        "numeroElementiPerPagina": elementiPerPaginaSelezionatiGestPermessi
      },
      success: function(response) {
        spinnerShowOff();
        if (response.result == true) {
          changeTableModalPermessi(response.permessiList, response.countPermessiTotali);
        } else {
          $("#modalGenericGestionePermessi #messaggio").text(response.descrizioneErrore);
          $("#modalGenericGestionePermessi").modal();
        }
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestionePermessi #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalConfirmGestionePermessi").modal('hide')
        $("#modalGenericGestionePermessi").modal();
      }
    });
  }

  function ricercaUtente() {
    spinnerShowOn();
    $.ajax({
      async: false,
      type: "POST",
      url: CONTEXT_PATH + "/utente/findById",
      data: {
        "idUtente": idUtente
      },
      success: function(response) {
        spinnerShowOff();
        if (response.result == true) {
          utente = response.utente;
        } else {
          $("#modalGenericGestionePermessi #messaggio").text(response.descrizioneErrore);
          $("#modalGenericGestionePermessi").modal();
        }
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestionePermessi #titolo").text("Attenzione");
        $("#modalGenericGestionePermessi #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalConfirmGestionePermessi").modal('hide')
        $("#modalGenericGestionePermessi").modal();
      }
    });
  }

  function salvaPermessi() {
    spinnerShowOn();
    //ciclo le checkbox
    var array = [];
    var boxes = $(":checkbox");
    var idPermesso;
    var checked;
    for (let i = 0; i < boxes.length; i++) {
      idPermesso = boxes[i].attributes['data-idPermesso'].nodeValue;
      checked = boxes[i].checked;
      array.push(idPermesso + ";" + checked)
    }

    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/gestionePermessiUtenti/aggiornaPermessiUtente",
      data: {
        "idUtente": idUtente,
        "array": JSON.stringify(array)
      },
      success: function(response) {
        spinnerShowOff();
        if (response.result == true) {
          $("#modalGenericGestionePermessiRicarica #messaggio").text("Operazione conclusa con successo!");
          $("#modalGenericGestionePermessiRicarica").modal();
        } else {
          salvaFlag = false;
          $("#modalGenericGestionePermessi #messaggio").text(response.descrizioneErrore);
           $("#modalGenericGestionePermessi").modal();
        }
        document.getElementById("gestionePermessiUtentiModal").classList.remove("zIndezMenoUno");
        $("#gestionePermessiUtentiModal").modal('hide');
        $("#modalConfirmGestionePermessi").modal('hide');
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestionePermessi #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalConfirmGestionePermessi").modal('hide')
        $("#modalGenericGestionePermessi").modal();
      }
    });
  }

  function changeTableModalPermessi(permessiList, countPermessiTotali) {
    $("#divTableModalGestionePermessi").html("");
    $("#divModalLabelGestPermessiNessunPermesso").html("");
    resetPulsantiera(); //nascondo la pulsantiera
    var htmlTable = "<div class='col-md-12'><table id='tableModalGestionePermessi' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th style='width: 50%;'>Tipo Permesso</th><th style='width: 50%;'>Check</th></tr></thead><tbody></tbody></table></div><div id='gestionePermessiUtentipaginazione' class='col-md-12'></div>";
    $("#divTableModalGestionePermessi").append(htmlTable);
    htmlTable = "";

    if (permessiList != null) {
      permessiList.forEach((item) => {
        htmlTable = htmlTable + "<tr><td>" + item.descrizione + "</td><td><input id='checkbox-" + item.id + "' type='checkbox' data-idPermesso='" + item.id + "'></td></tr>";
      });
      $("#tableModalGestionePermessi").find('tbody').append(htmlTable);
      getPulsantiera(); //mostro la pulsantiera

      $("#gestionePermessiUtentipaginazione").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
        'listSize': countPermessiTotali,
        'paginaCorrente': paginaCorrenteGestPermessi,
        'elementiPerPaginaSelezionati': elementiPerPaginaSelezionatiGestPermessi,
        'idDivPaginazione': 'gestionePermessiUtentipaginazione'
      });
    } else {
      htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divModalLabelGestPermessiNessunPermesso'><label id='lblModalLabelGestPermessiNessunPermesso' class='font-weight-bold w-100'>Non sono presenti profili</label></div></div>";
      $("#tableModalGestionePermessi").append(htmlTable);
    }

    //ora spunto le checkbox
    //    trovo l utente nella lista cosi so quali sono i permessi checkkati
    if (utente != null && utente.gestionePermessiUtentiList != null) {
      utente.gestionePermessiUtentiList.forEach((item) => {
        if (item.visible) document.getElementById("checkbox-" + item.xtipoProfiloPermessi.id).checked = true;
      });
    }
  }

  function getPulsantiera() {
    var htmlPulsantiera = "<button id='btnModalGestPermessiReset' class='btn btn-secondary btn-sm marginLeft' type='button'>Reset</button><button id='btnGestPermessiMetodiSelezionaTutto' class='btn btn-outline-primary btn-sm marginLeft' type='button'>Seleziona Tutto</button>";
    htmlPulsantiera = htmlPulsantiera + "<button id='btnModalGestPermessiSalva' type='button' class='btn btn-primary btn-sm marginLeft'>Salva</button>";
    $("#divModalGestPermessiPulsanti").append(htmlPulsantiera);
  }

  function resetPulsantiera() {
    $("#divModalGestPermessiPulsanti").html("");
  }

  //button conferma modal confirm
  $("#modalConfirmGestionePermessi #btnConferma").click(function() {
  salvaPermessiFlag = true;
      salvaPermessi();
  });

  //button conferma modal close
  $("#modalConfirmGestionePermessi #btnClose").click(function() {
    document.getElementById("gestionePermessiUtentiModal").classList.remove("zIndezMenoUno");
    });

//  //button close modal confirm
//  $("#modalGenericGestionePermessi #btnClose").click(function() {
//    if (salvaPermessiFlag) {
//      window.location.hash = "#gestione-permessi-utenti-permessiSalvati";
//      window.location.reload();
//    } else {
//    salvaPermessiFlag = false;
//     document.getElementById("gestionePermessiUtentiModal").classList.remove("zIndezMenoUno");
//    }
//  });

  //METODI PAGINAZIONE - INIZIO
  $(document).on('click', '#gestionePermessiUtentipaginazione .selezionaPaginaUno', function() {
    paginaCorrenteGestPermessi = this.getAttribute('data-label');
    ricercaTipoProfiloPermessi();
  });

  $(document).on('click', '#gestionePermessiUtentipaginazione .prevPage', function() {
    if (+paginaCorrenteGestPermessi - 1 > 0) {
      paginaCorrenteGestPermessi = +paginaCorrenteGestPermessi - 1;
      ricercaTipoProfiloPermessi();
    }
  });

  $(document).on('click', '#gestionePermessiUtentipaginazione .selezionaPagina', function() {
    paginaCorrenteGestPermessi = this.getAttribute('data-label');
    ricercaTipoProfiloPermessi();
  });

  $(document).on('click', '#gestionePermessiUtentipaginazione .nextPage', function() {
    if (+paginaCorrenteGestPermessi + 1 <= +this.getAttribute('data-numeroTotalePagine')) {
      paginaCorrenteGestPermessi = +paginaCorrenteGestPermessi + 1;
      ricercaTipoProfiloPermessi();
    }
  });

  $(document).on('click', '#gestionePermessiUtentipaginazione .selezionaUltimaPagina', function() {
    paginaCorrenteGestPermessi = this.getAttribute('data-label');
    ricercaTipoProfiloPermessi();
  });

  //click sul pulsante per selezionare gli elementi per pagina
  $(document).on('click', '#gestionePermessiUtentipaginazione .elementForPage', function() {
    if (elementiPerPaginaSelezionatiGestPermessi != this.getAttribute('data-label')) {
      paginaCorrenteGestPermessi = 1;
      elementiPerPaginaSelezionatiGestPermessi = this.getAttribute('data-label')
      ricercaTipoProfiloPermessi();
    }
  });

  //on change input cambio pagina
  $(document).on('change', '#gestionePermessiUtentipaginazione .jumpToInput', function() {
    var value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +this.getAttribute('data-numeroTotalePagine')) {
      paginaCorrenteGestPermessi = +value;
      ricercaTipoProfiloPermessi();
    }
  });
  //METODI PAGINAZIONE - FINE
*/
});