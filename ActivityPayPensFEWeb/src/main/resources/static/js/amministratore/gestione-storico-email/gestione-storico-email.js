let contextPath;
let paginaCorrenteStoricoEmail;
let elementiPerPaginaSelezionatiStoricoEmail;
let emailStoricoList;

$(document).ready(function() {

   inizializzaVariabili();

   gestisciEventiClickPulsanti();

});


function inizializzaVariabili(){
    contextPath = $("#contextPathHolder").attr("data-contextPath");
    paginaCorrenteStoricoEmail = 0;
    elementiPerPaginaSelezionatiStoricoEmail = 10;
}

function gestisciEventiClickPulsanti(){
    $("#btnRicercaStoricoEmail").click(function() {
        ricercaStoricoEmail();
    });

    $("#btnResetStoricoEmail").click(function() {
        resettaFormRicerca();
    });
}

function resettaFormRicerca() {
    $("#txtMittenteStoricoMail").val('');
    $("#txtDestinatarioAStoricoMail").val('');
    $("#txtDestinatarioCCStoricoMail").val('');
    $("#txtDestinatarioCCNStoricoMail").val('');
    $("#txtOggettoStoricoMail").val('');
    $("#txtTestoStoricoMail").val('');
    $("#txtTimestampInizioStoricoMail").val('');
    $("#txtTimestampFineStoricoMail").val('');
    $("#selectEsitoInvioStoricoMail").val('');
}

    function ricercaStoricoEmail() {
        var searchCriteria = {
            "mittente": $("#txtMittenteStoricoMail").val(),
            "destinatarioMailA": $("#txtDestinatarioAStoricoMail").val(),
            "destinatarioMailCC": $("#txtDestinatarioCCStoricoMail").val(),
            "destinatarioMailCCN": $("#txtDestinatarioCCNStoricoMail").val(),
            "oggetto": $("#txtOggettoStoricoMail").val(),
            "testo": $("#txtTestoStoricoMail").val(),
            "dataInizio": $("#txtTimestampInizioStoricoMail").val(),
            "dataFine": $("#txtTimestampFineStoricoMail").val(),
            "esitoInvio": $("#selectEsitoInvioStoricoMail").val(),
            "page": paginaCorrenteStoricoEmail,
            "size": elementiPerPaginaSelezionatiStoricoEmail
        };

        spinnerShowOn();
        $.ajax({
            type: "GET",
            url: CONTEXT_PATH + "/amministratore/api/gestioneStoricoEmailPaginated",
            data: searchCriteria,
            dataType: "json",
            success: function(response) {
                spinnerShowOff();
                aggiornaTabellaStoricoEmail(response);
            },
            error: function(xhr, status, error) {
                spinnerShowOff();
                console.error("Errore nella ricerca: " + error);
            }
        });
    }

    function aggiungiControlliPaginazione(totalPagine, paginaCorrente) {
        var paginationHtml = '<ul class="pagination justify-content-center">';
        // Controllo per andare alla pagina precedente
        paginationHtml += creaElementoPaginazione(paginaCorrente > 0, paginaCorrente - 1, "&laquo;");

        // Elementi della paginazione numerati
        for (var i = 0; i < totalPagine; i++) {
            paginationHtml += creaElementoPaginazione(true, i, i + 1, paginaCorrente === i);
        }

        // Controllo per andare alla pagina successiva
        paginationHtml += creaElementoPaginazione(paginaCorrente < totalPagine - 1, paginaCorrente + 1, "&raquo;");

        paginationHtml += '</ul>';
        $('#paginationControls').html(paginationHtml);

        $('.pagination a').on('click', function(e) {
            e.preventDefault();
            var selezionataPagina = $(this).data('page');
            if (selezionataPagina !== paginaCorrenteStoricoEmail && selezionataPagina >= 0 && selezionataPagina < totalPagine) {
                paginaCorrenteStoricoEmail = selezionataPagina;
                ricercaStoricoEmail();
            }
        });
    }

    function aggiornaTabellaStoricoEmail(paginatedResponse) {
        let tableHtml = creaIntestazioneTabella();

        let emailList = paginatedResponse.content;
        tableHtml = riempiTabellaConListaDiEmail(emailList,tableHtml);

        tableHtml += '</tbody></table>';
        $("#listaStoricoMail").html(tableHtml);
        aggiungiControlliPaginazione(paginatedResponse.totalPages, paginaCorrenteStoricoEmail);
    }


    function creaElementoPaginazione(attivo, pagina, testo, corrente = false) {
        return `<li class="page-item ${!attivo ? 'disabled' : ''} ${corrente ? 'active' : ''}">
                    <a class="page-link" href="#" data-page="${pagina}">${testo}</a>
                </li>`;
    }


function creaIntestazioneTabella(){
  let tableCreated = '<table class="table">';
      tableCreated += '<thead class="bg-primary">';
      tableCreated += '<tr>';
      tableCreated += '<th>Mittente</th>';
      tableCreated += '<th>Destinatario A</th>';
      tableCreated += '<th>Destinatario CC</th>';
      tableCreated += '<th>Destinatario CCN</th>';
      tableCreated += '<th>Oggetto</th>';
      tableCreated += '<th>Testo</th>';
      tableCreated += '<th>Data Invio</th>';
      tableCreated += '<th>Esito Invio</th>';
      tableCreated += '<th>Allegati</th>';
      tableCreated += '</tr>';
      tableCreated += '</thead><tbody>';
  return tableCreated;
}

function riempiTabellaConListaDiEmail(emailList, tableHtml){
        emailList.forEach(function(email) {
            tableHtml += '<tr>';
            tableHtml += '<td>' + (email.mittente || '') + '</td>';
            tableHtml += '<td>' + (email.destinatarioMailA || '') + '</td>';
            tableHtml += '<td>' + (email.destinatarioMailCC || '') + '</td>';
            tableHtml += '<td>' + (email.destinatarioMailCCN || '') + '</td>';
            tableHtml += '<td>' + (email.oggetto || '') + '</td>';
            tableHtml += '<td>' + (email.testo || '') + '</td>';
            tableHtml += '<td>' + (email.timestampInvio ? moment(email.timestampInvio).format('DD/MM/YYYY HH:mm') : '') + '</td>';
            tableHtml += '<td>' + (email.esitoInvio ? 'Successo' : 'Fallito') + '</td>';
            tableHtml += '<td>';

            tableHtml = verificaPresenzaAllegatoConInserimentoAllaMail(email,tableHtml);
            tableHtml += '</td>';
            tableHtml += '</tr>';
        });
      return tableHtml;
}

function verificaPresenzaAllegatoConInserimentoAllaMail(email,tableHtml){
            if (email.allegatoList && email.allegatoList.length > 0) {
                email.allegatoList.forEach(function(allegato, index) {
                    // Controlla se l'allegato è in base64 e lo converte in un Blob
                    if (allegato.byteArray && typeof allegato.byteArray === 'string') {
                        // Converte da base64 a un array di byte
                        var byteCharacters = atob(allegato.byteArray);
                        var byteNumbers = new Array(byteCharacters.length);
                        for (var i = 0; i < byteCharacters.length; i++) {
                            byteNumbers[i] = byteCharacters.charCodeAt(i);
                        }
                        var byteArray = new Uint8Array(byteNumbers);
                        var blob = new Blob([byteArray], { type: allegato.contentType });
                        var downloadUrl = URL.createObjectURL(blob);
                        tableHtml += `<a href="${downloadUrl}" download="${allegato.nomeFile}">Allegato ${index + 1}</a><br>`;
                    }
                });
            } else {
                tableHtml += 'Nessun allegato';
            }
        return tableHtml;
}


 if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
   module.exports = {inizializzaVariabili, gestisciEventiClickPulsanti, resettaFormRicerca,
                     creaElementoPaginazione, creaIntestazioneTabella, verificaPresenzaAllegatoConInserimentoAllaMail,
                     riempiTabellaConListaDiEmail, aggiornaTabellaStoricoEmail, ricercaStoricoEmail, aggiungiControlliPaginazione};
 }