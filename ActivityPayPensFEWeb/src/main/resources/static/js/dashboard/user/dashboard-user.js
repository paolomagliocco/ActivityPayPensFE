const globalObject = typeof window !== 'undefined' ? window : global;

let attivitaUserList;

$(document).ready(function() {
  gestisciEventiClick();

});




function gestisciEventiClick(){

    // click su "Cerca Attività"
    $(document).on('click', '#btnCercaAttivitaUser', function () {
        mostraSezioneCercaAttivitaUser();
    });

    $(document).on('click', '#btnCercaGanttUser', function () {
        mostraSezioneCercaGanttMultipliUser();
    });

    $("#btnCercaAttivitaPerUtenteUser").click(function() {
        cercaAttivitaAssociateAiGruppiDelloUser();
    });
}


function mostraSezioneCercaAttivitaUser() {

    // nascondo eventuali altre sezioni dashboard (se ne hai)
    $('#sezione-cerca-gantt-user').addClass('d-none');

    // mostro la sezione di ricerca attivita
    $('#sezione-cerca-attivita-user').removeClass('d-none');

    // scroll automatico (opzionale ma consigliato)
    $('html, body').animate({
        scrollTop: $('#sezione-cerca-attivita-user').offset().top
    }, 300);
}


function mostraSezioneCercaGanttMultipliUser() {

    // nascondo eventuali altre sezioni dashboard (se ne hai)

    $('#sezione-cerca-attivita-user').addClass('d-none');

    // mostro la sezione di ricerca gantt
    $('#sezione-cerca-gantt-user').removeClass('d-none');

    // scroll automatico (opzionale ma consigliato)
    $('html, body').animate({
        scrollTop: $('#sezione-cerca-gantt-user').offset().top
    }, 300);
}


function cercaAttivitaAssociateAiGruppiDelloUser() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/dashboard/user/cercaAttivitaAssociateAiGruppiDelloUser",
      data: {
        "titoloAttivita": $("#sezione-cerca-attivita-user #titoloAttivitaUser").val(),
        "descrizioneAttivita": $("#sezione-cerca-attivita-user #descrizioneAttivitaUser").val(),
        "dataInizio": $("#sezione-cerca-attivita-user #dataInizioUser").val(),
        "dataFine": $("#sezione-cerca-attivita-user #dataFineUser").val(),
        "paginaCorrente": paginaCorrente,
        "numeroElementiPerPagina": elementiPerPaginaSelezionati
      },
      success: function(response) {
        spinnerShowOff();
        gestisciCercaAttivitaAssociateAiGruppiDelloUser(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericUser #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericUser").modal();
      }
    });
  }


function gestisciCercaAttivitaAssociateAiGruppiDelloUser(response){
    if (response.result == true) {
          attivitaUserList = response.attivitaList;
          changeTable(response.attivitaList, response.countAttivitaTotali);
    } else {
          $("#modalGenericUser #messaggio").text(response.descrizioneErrore);
          $("#modalGenericUser").modal();
    }
}

// da creare le funzioni changeTable() e le successive
