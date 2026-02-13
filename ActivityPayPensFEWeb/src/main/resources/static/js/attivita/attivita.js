let paginaCorrente;
let elementiPerPaginaSelezionati;
let attivitaList;
let elementoPaginazione;
let idAttivitaSelezionata;
let idAttivitaPadre;

let attivitaSelezionata;

let salvaFlag;
let errorSalvataggioAttivitaFlag;
let gruppiPerAttivita;

// MODIFICHE GANTT-MULTIPLI
let idGanttCorrente;
let ganttArrayCondivisi =[];
let ganttArrayCondivisiSelezionati = [];

// MODIFICHE ATTIVITA' PREDECESSORE E SUCCESSORE
let attivitaDaCollegareArray =[];
let attivitaCollegateArray = [];
let idAttivitaCorrenteDaModificare;
let statoAttivitaCorrente;

$(document).ready(function() {

  //paginazione
   paginaCorrente = 1;
   elementiPerPaginaSelezionati = 25;
   elementoPaginazione = $("#attivita #attivitaPaginazione");

   gestisciEventiClickSuiPulsanti();


   document.addEventListener('click', function(event){
      var idEvent = event.target.id;
      if(event.target.classList.contains('conferma-operazioni-attivita') || idEvent == "closeConfirmCerca"){
          document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
      }
   });

});



/* DA QUI CI SONO TUTTE LE FUNZIONI DEFINITE ALL'ESTERNO DEL READY */


function resettaCampiPerLaRicercaAttivita(){
    $("#ricercaAttivita #txtTitolo").val("");
    $("#ricercaAttivita #txtDescrizione").val("");
    $("#ricercaAttivita input[type=date]").val("")
    $("#ricercaAttivita #txtGruppoLavoro").val("");
    $("#ricercaAttivita #txtJobCollegati").val("");
}


function preparaLaRicerca(){
    paginaCorrente = 1;
    let dataInizio = $("#ricercaAttivita #txtDataInizio").val();
    let dataFine = $("#ricercaAttivita #txtDataFine").val();
    if ($("#ricercaAttivita #txtDataInizio").val() != "" &&
        $("#ricercaAttivita #txtDataFine").val() != "" &&
        getTimestampFromDateWithTimeString(dataFine) <= getTimestampFromDateWithTimeString(dataInizio)) {
       $("#modalErroreDateRicerca #messaggio").text("Errore : Data Fine inferiore alla Data Inizio.");
       $("#modalErroreDateRicerca").modal();
    }
}


function ricercaAttivita() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/ricercaAttivita",
      data: {
        "categoria": $("#ricercaAttivita #txtCategoria").val(),
        "titolo": $("#ricercaAttivita #txtTitolo").val(),
        "descrizione": $("#ricercaAttivita #txtDescrizione").val(),
        "dataInizio": $("#ricercaAttivita #txtDataInizio").val(),
        "dataFine": $("#ricercaAttivita #txtDataFine").val(),
        "autore": $("#ricercaAttivita #txtAutore").val(),
        "gruppoLavoro": $("#ricercaAttivita #txtGruppoLavoro").val(),
        "jobCollegati": $("#ricercaAttivita #txtJobCollegati").val(),
        "paginaCorrente": paginaCorrente,
        "numeroElementiPerPagina": elementiPerPaginaSelezionati
      },
      success: function(response) {
        spinnerShowOff();
        gestisciRicercaAttivita(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGeneric #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGeneric").modal();
      }
    });
  }

function gestisciRicercaAttivita(response){
    if (response.result == true) {
          document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
          attivitaList = response.attivitaList;
          changeTable(response.attivitaList, response.countAttivitaTotali);
    } else {
          $("#modalSalvaAttivita #messaggio").text(response.descrizioneErrore);
          $("#modalGeneric").modal();
    }
}

function changeTable(attivitaListArray, countAttivitaTotali) {
      let htmlTable = "";
      htmlTable = creaStrutturaTabellaAttivita();
      htmlTable = "";
      aggiungiAttivitaEstratteInTabella(attivitaListArray,countAttivitaTotali, htmlTable);
 }


function creaStrutturaTabellaAttivita(){
      $("#attivita #divTableAttivita").html("");
      $("#attivita #divLabelNessunAttivita").html("");
      let htmlTable = "<div class='col-md-12 mt-5'><table id='tableAttivita' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th class='width: 12%;'>Tipologia</th><th class='width: 12%;'>Titolo</th><th class='width: 13%;'>Descrizione</th><th class='width: 10%;'>Data Inizio</th><th class='width: 10%;'>Data Fine</th><th class='width: 15%;'>Autore</th><th style='width: 13%;'>Stato</th><th style='width: 15%;'>Azioni</th></tr></thead><tbody></tbody></table></div><div id='attivitaPaginazione' class='col-md-12'></div>";
      $("#attivita #divTableAttivita").append(htmlTable);
      return htmlTable;
}



function aggiungiAttivitaEstratteInTabella(attivitaListArray, countAttivitaTotali, htmlTable){
      if (attivitaListArray != null) {
        var dataInizio = "";
        var dataFine = "";
        var dataModificaStato = "";
        attivitaListArray.forEach((item, index) => {
          var statoAttivita = item.xtipoStatoAttivita.descrizione;
          htmlTable = htmlTable + "<tr>";
          dataInizio = item.dataInizio != null ? item.dataInizio.substring(8, 10) + "/" + item.dataInizio.substring(5, 7) + "/" + item.dataInizio.substring(0, 4) + " " + item.dataInizio.substring(11, 13) + ":" + item.dataInizio.substring(14, 16) : "";
          dataFine = item.dataFine != null ? item.dataFine.substring(8, 10) + "/" + item.dataFine.substring(5, 7) + "/" + item.dataFine.substring(0, 4) + " " + item.dataFine.substring(11, 13) + ":" + item.dataFine.substring(14, 16) : "";
          dataModificaStato = item.dataModificaStato != null ? item.dataModificaStato.substring(8, 10) + "/" + item.dataModificaStato.substring(5, 7) + "/" + item.dataModificaStato.substring(0, 4) + " " + item.dataModificaStato.substring(11, 13) + ":" + item.dataModificaStato.substring(14, 16) : "";

          htmlTable = htmlTable + "<td style='width: 12%;'>" + item.categoria + "</td><td style='width: 12%;'>" + item.titolo + "</td><td style='width: 13%;'>" + item.descrizione + "</td><td style='width: 10%;'>" + dataInizio + "</td><td style='width: 10%;'>" + dataFine + "</td><td style='width: 15%;'>" + item.autore + "</td>"+ "<td style='width: 13%;'>" + item.xtipoStatoAttivita.descrizione + "</td>";

          htmlTable = htmlTable + "<td style='width: 15%;'>";

          //btn dettaglio attivita
          htmlTable = htmlTable + "<i id='btnDettaglioAttivita" + index + "' class='btnDettaglioAttivita' data-id='" + item.id + "' title='Dettaglio Attivita'><svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-search'></use></svg></i>";

          //btn log attivita
          htmlTable = htmlTable + "<i id='mostraModificheAttivita" + index + "' class='mostraModificheAttivita' data-id='" + item.id + "' title='Modifiche Attivita'><svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-inbox'></use></svg></i>";

          // MODIFICA-PM
          //btn modifica attivita
          if (AMMINISTRATORE_FLAG && statoAttivita != 'COMPLETATA' && statoAttivita != 'ANNULLATA' && statoAttivita != 'ELIMINATA') { // Eventualmente inserire anche lo Stato ELIMINATA nella condizione
            htmlTable = htmlTable + "<i id='btnModificaAttivita" + index + "' class='btnModificaAttivita' data-id='" + item.id + "' title='Modifica Attivita'><svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-pencil'></use></svg></i>";
          }

          //btn elimina attivita
          if (AMMINISTRATORE_FLAG && statoAttivita == 'DA FARE') {
            htmlTable = htmlTable + "<i id='btnEliminaAttivita" + index + "' class='btnEliminaAttivita ml-1' data-id='" + item.id + "' title='Elimina Attivita'><svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-delete'></use></svg></i>";
          }

          htmlTable = htmlTable + "</td></tr>";
        });
        $("#attivita #tableAttivita").find('tbody').append(htmlTable);
        if(elementoPaginazione != null){
         $("#attivita #attivitaPaginazione").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
          'listSize': countAttivitaTotali,
          'paginaCorrente': paginaCorrente,
          'elementiPerPaginaSelezionati': elementiPerPaginaSelezionati,
          'idDivPaginazione': 'attivitaPaginazione'
        });
        }
      }else {
        htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divLabelNessunAttivita'><label id='lblNessunAttivita' class='font-weight-bold w-100'>Non sono presenti attivita</label></div></div>";
         $("#attivita #divTableAttivita").append(htmlTable);
      }
   return htmlTable;
}

function trovaSpecificaAttivita(idAttivita){
    let attivitaTrovata;
    if (attivitaList != null) {
      attivitaList.forEach((item) => {
        if (item.id == idAttivita) {
          attivitaTrovata = item;
        }
      });
    }
    return attivitaTrovata;
}


function apriModaleEliminaAttivita(){
    $("#modalConfirmEliminaAttivita #messaggio").html("Si desidera eliminare l'attività ?");
    $("#modalConfirmEliminaAttivita").modal();
}


function apriModaleDettaglioAttivita(attivita){
    var dataInizio = attivita.dataInizio != null ? attivita.dataInizio.substring(8, 10) + "/" + attivita.dataInizio.substring(5, 7) + "/" + attivita.dataInizio.substring(0, 4) + " " + attivita.dataInizio.substring(11, 13) + ":" + attivita.dataInizio.substring(14, 16) : "";
    var dataFine = attivita.dataFine != null ? attivita.dataFine.substring(8, 10) + "/" + attivita.dataFine.substring(5, 7) + "/" + attivita.dataFine.substring(0, 4) + " " + attivita.dataFine.substring(11, 13) + ":" + attivita.dataFine.substring(14, 16) : "";
    var dataModificaStato = attivita.dataModificaStato != null ? attivita.dataModificaStato.substring(8, 10) + "/" + attivita.dataModificaStato.substring(5, 7) + "/" + attivita.dataModificaStato.substring(0, 4) + " " + attivita.dataModificaStato.substring(11, 13) + ":" + attivita.dataModificaStato.substring(14, 16) : "";

    /* check verifica date festive (per farle apparire in rosso nella modale di dettaglio attivita) */
    var flagDataInizioFestiva =  checkDataFestiva(dataInizio);
    var flagDataFineFestiva =  checkDataFestiva(dataFine);
    if(flagDataInizioFestiva)
       document.getElementById("spanDataInizio").style.color = "red";
     else
       document.getElementById("spanDataInizio").style.color = "black";

     if(flagDataFineFestiva)
       document.getElementById("spanDataFine").style.color = "red";
     else
       document.getElementById("spanDataFine").style.color = "black";

    spinnerShowOff();
    setModalDettaglioAttivita(attivita.xtipoStatoAttivita.descrizione, attivita.categoria, attivita.titolo, attivita.descrizione, dataInizio, dataFine, attivita.autore, attivita.gruppoLavoro, attivita.jobCollegati, attivita.estemporanea, dataModificaStato);
    document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
};


  /* Funzione invocata sia dal tasto Elimina dentro la modale di modifica
     sia dall'icona 'Cestino' presente nelle attività della tabella di ricerca */
  function eliminaAttivita() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/eliminaAttivita",
      data: {
        "idAttivita": idAttivitaSelezionata
      },
      success: function(response) {
        spinnerShowOff();
       let flag =  gestisciEliminaAttivita(response);
       if(flag)
              ricercaAttivita();
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalConfirmEliminaAttivita").modal('hide');
        $("#modalEliminaAttivita #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalEliminaAttivita").modal();
      }
    });
  }


function gestisciEliminaAttivita(response){
   let flagTrovata;
   if (response.result == true) {
       $("#modalEliminaAttivita #messaggio").text("Operazione eseguita con successo");
       $("#modalEliminaAttivita").modal();
       flagTrovata = true;
   } else {
       $("#modalEliminaAttivita #messaggio").text(response.descrizioneErrore);
       $("#modalEliminaAttivita").modal();
       flagTrovata = false;
     }
   $("#modificaAttivitaModal").modal('hide');
   $("#modalConfirmEliminaAttivita").modal('hide');
   return flagTrovata;
}

    /* Inizio Aggiungi Sotto Attività */
function createDivAggiungiSottoattivita() {
    var html =  "<div class='form-check'>"
                                     + "<input id='checkboxAggiungiSottoAttivita' type='checkbox' class='col-md-6'>"
                                     + "<label for='checkboxAggiungiSottoAttivita' class='font-weight-bold w-100'>Aggiungi Sotto Attività</label>"
                                     + "</div>";
    $("#divAggiungiSottoattivita").html(html); //aggiungo prima del div categoria
}


function selezionaAttivita(idAttivita){
    var attivita;
    if (attivitaList != null) {
      attivitaList.forEach((item) => {
        if (item.id == idAttivita) {
          idAttivitaSelezionata = item.id;
          idAttivitaPadre = idAttivitaSelezionata;
          attivita = item;
          attivitaSelezionata = attivita;
        }
      });
    }
    return attivita;
}

function impostaVisibilitaTastoEliminaSuModale(attivita){
    let statoAttivita = attivita.xtipoStatoAttivita.descrizione;
    /* Il tasto Elimina della modale si visualizza solo se Stato Attività è DA FARE */
    if(statoAttivita == 'DA FARE'){
      document.getElementById('btnElimina').style.visibility = 'visible';
    }else{
      document.getElementById('btnElimina').style.visibility = 'hidden';
    }
}


function apriModaleModificaAttivita(attivita){
    if ((AMMINISTRATORE_FLAG || MODIFICA_PERMESSI_FLAG) && attivita.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_ANNULLATA
     && attivita.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_COMPLETATA) { //si possono modificare i attivita solo se  si ha il permesso in modifica
       $("#modificaAttivitaModal #titolo").text("Modifica Attivita"); //modifico il titolo
       setModalModificaAttivita(attivita);
       createDivAggiungiSottoattivita();
       $("#modificaAttivitaModal").modal();
    }
}

function setModalModificaAttivita(attivita) {
        $("#modificaAttivitaModal #txtCategoria").val(attivita.categoria);
        $("#modificaAttivitaModal #txtCategoria").val(""); //DG rimozione categoria/tipologia
        $("#modificaAttivitaModal #txtTitolo").val(attivita.titolo);
        $("#modificaAttivitaModal #dataInizio").val(attivita.dataInizio.substring(0, 10));
        // Eventuale modifica per il filtro sulle date
       if(attivita.estemporanea == false){
           settaLimitiDateInizioFine();
        }
        $("#modificaAttivitaModal #oraInizio").val(attivita.dataInizio.substring(11, 16));
        $("#modificaAttivitaModal #dataFine").val(attivita.dataFine.substring(0, 10));
        $("#modificaAttivitaModal #oraFine").val(attivita.dataFine.substring(11, 16));
        $("#modificaAttivitaModal #txtDescrizione").val(attivita.descrizione);
        $("#modificaAttivitaModal #txtAutore").val(attivita.autore);
        $("#modificaAttivitaModal #txtGruppoLavoro").val(attivita.gruppoLavoro);
        $("#modificaAttivitaModal #txtJobCollegati").val(attivita.jobCollegati);
        $("#modificaAttivitaModal #idPercentualeAvanzamento").val(attivita.percentualeAvanzamento);
        $("#modificaAttivitaModal #idNote").val(attivita.note);
        $("#modificaAttivitaModal #idProgressivo").val(attivita.progressivo);
        if(attivita.estemporanea)
            $('#checkboxAttivitaEstemporanea').prop('checked', true);
        else
            $('#checkboxAttivitaEstemporanea').prop('checked', false);

        setSelectStatoAttivita(attivita.xtipoStatoAttivita.id);
        //se clicco su un attivita che e intestazione allora non do la possibilita di modificare la data e l ora
              attivita.intestazioneFlag ? modificaAttivitaModalDisableDataOra(true) : modificaAttivitaModalDisableDataOra(false);

      // PM Invoca metodo per associare il templateMail
     cercaTuttiGliAliasTemplateMail(attivita);

     // ✅ Popola la sezione Gantt originario
     popolaSezioneGanttOriginarioNellaModale(attivita);

     // ✅ Popola la sezione Gantt condivisi
     popolaListaGanttCondivisiNellaModale(attivita);

      // ✅ Popola la sezione delle Attività Collegate
      popolaListaAttivitaCollegateNellaModale(attivita);
}

function impostaDatePerAttivitaEstemporanea(){
    var estemporanea = $("#modificaAttivitaModal #checkboxAttivitaEstemporanea").is(':checked');
      if(estemporanea){
          document.getElementById('dataInizio').min = "";
          document.getElementById('dataInizio').max = "";
          document.getElementById('dataFine').min = "";
          document.getElementById('dataFine').max = "";
     } else{
        settaLimitiDateInizioFine();
     }
}


  function cercaTuttiGliAliasTemplateMail(attivita) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/prototipoMail/ricercaMail",
      data: {
        "id": null,
        "alias": null,
        "oggetto": null,
        "testo": null,
        "paginaCorrente": 1,
        "numeroElementiPerPagina": 50
      },
      success: function(response) {
        spinnerShowOff();
        gestisciRicercaAliasEmail(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericPrototipoMail #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericPrototipoMail").modal();
      }
    });
  }


function gestisciRicercaAliasEmail(response){
document.getElementById("idSelectPrototipoMail").innerHTML = "";
        var option = "";
        if (response.result == true) {
          mailList = response.mailList;
          var optionDefault = new Option("NESSUN PROTOTIPO MAIL","0");
          document.getElementById("idSelectPrototipoMail").append(optionDefault);
          if(mailList != null){
            mailList.forEach(function(protipoMail) {
              option = new Option(protipoMail.alias.toUpperCase(),protipoMail.id);
              document.getElementById("idSelectPrototipoMail").append(option);
            });
            if(attivita.prototipoMail != null){
               esponiPrototipoMailAssociato(attivita.prototipoMail.id);
            }
          }
        } else {
          $("#modalGenericPrototipoMail #messaggio").text(response.descrizioneErrore);
          $("#modalGenericPrototipoMail").modal();
        }
}


  /* Consente si settare lo Stato dell'attività con il valore già assegnato
     nel menù a tendina presente nella modale */
function setSelectStatoAttivita(id) {
        document.getElementById("selectStatoAttivita").selectedIndex = id;
        $('#selectStatoAttivita').val(id);
        $('#selectStatoAttivita').change();
 }


   //serve per disabilitare data e ora della modale edit attivita

function modificaAttivitaModalDisableDataOra(flag) {
    $("#modificaAttivitaModal #dataInizio").prop("disabled", flag);
    $("#modificaAttivitaModal #dataFine").prop("disabled", flag);
    document.getElementById('oraInizio').disabled = flag;
    document.getElementById('oraFine').disabled = flag;
}


function esponiPrototipoMailAssociato(id) {
        document.getElementById("idSelectPrototipoMail").selectedIndex = id;
        $('#idSelectPrototipoMail').val(id);
        $('#idSelectPrototipoMail').change();
}


function resetModificaAttivitaModal() {
      $("#modificaAttivitaModal #txtCategoria").val("");
      $("#modificaAttivitaModal #txtTitolo").val("");

      //se date e ora sono disabilitate non devo resettare i valori, prendo un solo id tanto sono disabilitati sempre tutti insieme
      var selectDisabled = document.querySelector("#modificaAttivitaModal #dataInizio");
      if(!selectDisabled.disabled) {
          $("#modificaAttivitaModal #dataInizio").val("");
          $("#modificaAttivitaModal #oraInizio").val("");
          $("#modificaAttivitaModal #dataFine").val("");
          $("#modificaAttivitaModal #oraFine").val("");
      }
      settaLimitiDateInizioFine();

      $("#modificaAttivitaModal #txtDescrizione").val("");
      $("#modificaAttivitaModal #txtGruppoLavoro").val("");
      $("#modificaAttivitaModal #txtJobCollegati").val("");
      $("#modificaAttivitaModal #idPercentualeAvanzamento").val("0%");
      $("#modificaAttivitaModal #idNote").val("");
      $("#modificaAttivitaModal #idProgressivo").val("");
      $('#checkboxAttivitaEstemporanea').prop('checked', false);
      setSelectStatoAttivita("1"); //DG Imposto default a DA FARE
      esponiPrototipoMailAssociato("0");
}


function verificaValoreCampoProgressivo(){
    /* Verifico il valore del campo numerico Progressivo. Se non è valorizzato deve assumere il valore 0 di defualt */
    let numeroProgressivo = $("#modificaAttivitaModal #idProgressivo").val();
    if(numeroProgressivo == null || numeroProgressivo == ""){
       $("#modificaAttivitaModal #idProgressivo").val("0");
    }
}


function verificaValorizzazioneCampiObbligatori(){
        //controllo che tutti i campi siano compilati
        if ($("#modificaAttivitaModal #txtTitolo").val() == null || $("#modificaAttivitaModal #txtTitolo").val() == "" ||
          $("#modificaAttivitaModal #dataInizio").val() == null || $("#modificaAttivitaModal #dataInizio").val() == "" ||
          $("#modificaAttivitaModal #oraInizio").val() == null || $("#modificaAttivitaModal #oraInizio").val() == "" ||
          $("#modificaAttivitaModal #dataFine").val() == null || $("#modificaAttivitaModal #dataFine").val() == "" ||
          $("#modificaAttivitaModal #oraFine").val() == null || $("#modificaAttivitaModal #oraFine").val() == "" ||
          $("#modificaAttivitaModal #txtDescrizione").val() == null || $("#modificaAttivitaModal #txtDescrizione").val() == "" ||
          $("#modificaAttivitaModal #selectStatoAttivita").val() == null ||
          $("#modificaAttivitaModal #selectStatoAttivita").val() == "" ||
          $("#modificaAttivitaModal #selectStatoAttivita").val() == "0") {
          $("#modalSalvaAttivita #messaggio").text("Compilare tutti i campi obbligatori");
          document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
          $("#modalSalvaAttivita").modal();
          return false;
        }
  return true;
}



function controlloDataInizioRispettoDataFine(){
        //controllo che data inizio sia superiore alla data fine
        var dataInizio = $("#modificaAttivitaModal #dataInizio").val() + " " + $("#modificaAttivitaModal #oraInizio").val();
        var dataFine = $("#modificaAttivitaModal #dataFine").val() + " " + $("#modificaAttivitaModal #oraFine").val();
        if (getTimestampFromDateWithTimeString(dataFine) <= getTimestampFromDateWithTimeString(dataInizio)) {
           $("#modalSalvaAttivita #messaggio").text("Data Inizio Inferiore Alla Data Fine");
           document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
           $("#modalSalvaAttivita").modal();
           return false;
        }
   return true;
}


function settaMessaggioApriModaleSalvataggio(){
        //in base allo stato attivita impostato cambia il messaggio di salvataggio
        if ($("#modificaAttivitaModal #selectStatoAttivita").val() != X_TIPO_STATO_ATTIVITA_ANNULLATA &&
         $("#modificaAttivitaModal #selectStatoAttivita").val() != X_TIPO_STATO_ATTIVITA_COMPLETATA) {
          $("#modalConfirmSalvaAttivita #messaggio").text("Si desidera procedere al salvataggio?");
        } else {
          $("#modalConfirmSalvaAttivita #messaggio").
          text("Una volta effettuato il salvataggio con lo stato selezionato non si potranno effettuare ulteriori modifiche");
        }

     //   document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
        $("#modificaAttivitaModal").modal("hide");
        $("#modalConfirmSalvaAttivita").modal("show");
}


function salvaAttivita(attivitaSelezionata) {
            spinnerShowOn();
            var sottoattivitaFlag = $("#modificaAttivitaModal #checkboxAggiungiSottoAttivita").is(':checked')
            var estemporanea = $("#modificaAttivitaModal #checkboxAttivitaEstemporanea").is(':checked')
            $.ajax({
              type: "POST",
              url: CONTEXT_PATH + "/attivita/salvaAttivita",
              data: {
                "idAttivita": idAttivitaSelezionata,
                "categoria": "Generica",
                "titolo": $("#modificaAttivitaModal #txtTitolo").val(),
                "dataInizio": $("#modificaAttivitaModal #dataInizio").val(),
                "oraInizio": $("#modificaAttivitaModal #oraInizio").val(),
                "dataFine": $("#modificaAttivitaModal #dataFine").val(),
                "oraFine": $("#modificaAttivitaModal #oraFine").val(),
                "descrizione": $("#modificaAttivitaModal #txtDescrizione").val(),
                "idStatoAttivita": $("#modificaAttivitaModal #selectStatoAttivita").val(),
                "autore": $("#modificaAttivitaModal #txtAutore").val(),
                "gruppoLavoro": gruppiPerAttivita, // $("#modificaAttivitaModal #txtGruppoLavoro").val(),
                "jobCollegati": $("#modificaAttivitaModal #txtJobCollegati").val(),
                "sottoattivitaFlag": sottoattivitaFlag,
                "estemporanea": estemporanea,
                "percentualeAvanzamento": $("#modificaAttivitaModal #idPercentualeAvanzamento").val(),
                "note": $("#modificaAttivitaModal #idNote").val(),
                "prototipoMail": $("#modificaAttivitaModal #idSelectPrototipoMail").val(),
                "progressivo": $("#modificaAttivitaModal #idProgressivo").val(),
                "idGantt": attivitaSelezionata.idGantt,
                "listaGanttCondivisiSelezionati": JSON.stringify(ganttArrayCondivisiSelezionati)
              },
              success: function(response) {
                spinnerShowOff();
                gestisciSalvaAttivita(response);
              },
              error: function(xhr, ajaxOptions, thrownError) {
                spinnerShowOff();
                 $("#modalSalvaAttivita #messaggio").text("Si e' verificato un errore: " + xhr.status);
                 $("#modalSalvaAttivita").modal('hide')
                 $("#modalSalvaAttivita").modal();
              }
            });
}


 function gestisciSalvaAttivita(response){
         if (response.result == true) {
             $("#modalSalvaAttivita #messaggio").text("Operazione eseguita con successo");
             ricercaAttivita();
         } else {
             errorSalvataggioAttivitaFlag = true;
              $("#modalSalvaAttivita #messaggio").text(response.descrizioneErrore);
         }
         $("#modificaAttivitaModal").modal('hide');
         $("#modalConfirmSalvaAttivita").modal('hide');
         $("#modalSalvaAttivita").modal();
 }


function aggiungiSottoAttivitaDallaModale(){
      if($("#modificaAttivitaModal #checkboxAggiungiSottoAttivita").is(':checked')) {
          modificaAttivitaModalDisableDataOra(false);
          resetModificaAttivitaModal();
      } else {
          var attivita = getAttivitaByIdAttivitaPadrePrincipale(idAttivitaPadre, idAttivitaSelezionata);
          $("#modificaAttivitaModal #titolo").text("Modifica Attivita"); //modifico il titolo
          setModalModificaAttivita(attivita);
      }
}


function chiudiModaleSalvaAttivitaConRicaricamentoPagina(){
    if (errorSalvataggioAttivitaFlag) {
      document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
      errorSalvataggioAttivitaFlag = false;
      $("#modificaAttivitaModal").modal();
    } else if (salvaFlag) {
      document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
    } else {
      document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
    }
}


    //scorro la lista dei attivita e ritorna il attivita dove id = idAttivitaPadrePrincipale
function getAttivitaByIdAttivitaPadrePrincipale(idAttivitaPadrePrincipaleMetodo, idAttivitaMetodo) {
      var attivita;
      if (attivitaList != null) {
        attivitaList.forEach((item) => {
          if (item.id == idAttivitaPadrePrincipaleMetodo) {
            attivita = getAttivitaByIdAttivita(item, idAttivitaMetodo);
          }
        });
      }
      return attivita;
}


//ritorna il sottoAttivita
function getAttivitaByIdAttivita(item, idAttivitaMetodo) {
     var attivita;
     if (item.id == idAttivitaMetodo) {
        return item;
     }

     if (item.sottoAttivitaList != null) {
        item.sottoAttivitaList.forEach((subItem) => {
           if (attivita == null) {
              attivita = getAttivitaByIdAttivita(subItem, idAttivitaMetodo)
           }
        });
     }
 return attivita;
}

function mostraModificheAttivita(idAttivita) {
    $.ajax({
      url: CONTEXT_PATH + '/audit/attivita/' + idAttivita + '/logs',
      type: 'GET',
      success: function(data) {
        setModalLogAttivita(data);
      },
      error: function(err) {
        // Gestisci errori
      }
    });
}

  //Sezione Log Attività
  function setModalLogAttivita(logs) {
    var modalBody = $('#modalLogModifiche .modal-body');
    modalBody.empty();

    if (logs.length === 0) {
      modalBody.append($('<p>').text('Non ci sono log disponibili per questa attività.'));
    } else {
      logs.forEach(function(log) {
        var logEntry = $('<div>').addClass('log-entry');
        var formattedTimestamp = log.timestamp != null ? moment(log.timestamp).format('DD/MM/YYYY HH:mm:ss') : '';
        var formattedDataInizioPrecedente = log.dataInizioPrecedente != null ? moment(log.dataInizioPrecedente).format('DD/MM/YYYY HH:mm:ss') : '';
        var formattedDataInizioAttuale = log.dataInizioAttuale != null ? moment(log.dataInizioAttuale).format('DD/MM/YYYY HH:mm:ss') : '';
        var formattedDataFinePrecedente = log.dataFinePrecedente != null ? moment(log.dataFinePrecedente).format('DD/MM/YYYY HH:mm:ss') : '';
        var formattedDataFineAttuale = log.dataFineAttuale != null ? moment(log.dataFineAttuale).format('DD/MM/YYYY HH:mm:ss') : '';
        // Aggiungi il timestamp e l'utente all'inizio della voce del log
        logEntry = aggiungiCampiSulLog(log, logEntry,formattedDataInizioPrecedente, formattedDataInizioAttuale,
                             formattedDataFinePrecedente,formattedDataFineAttuale,formattedTimestamp);
        modalBody.append(logEntry);
        modalBody.append($('<hr>'));
      });
    }

    $('#modalLogModifiche').modal('show');
  }

function aggiungiCampiSulLog(log, logEntry,formattedDataInizioPrecedente, formattedDataInizioAttuale,
                                      formattedDataFinePrecedente,formattedDataFineAttuale,formattedTimestamp){
        logEntry.append($('<div>').text('TimeStamp: ' + formattedTimestamp).addClass('font-weight-bold'));
        logEntry.append($('<div>').text('Utente: ' + log.utente).addClass('font-weight-bold'));

        // Aggiungi solo i campi che sono stati modificati, evidenziando lo stato attuale
        appendLogComparison(logEntry, 'Stato', log.statoPrecedente, log.statoAttuale, true);
        appendLogComparison(logEntry, 'Titolo', log.titoloPrecedente, log.titoloAttuale);
        appendLogComparison(logEntry, 'Data Inizio', formattedDataInizioPrecedente, formattedDataInizioAttuale);
        appendLogComparison(logEntry, 'Data Fine', formattedDataFinePrecedente, formattedDataFineAttuale);
        appendLogComparison(logEntry, 'Descrizione', log.descrizionePrecedente, log.descrizioneAttuale);
        return logEntry;
}


function appendLogComparison(logEntry, fieldName, previousValue, currentValue, isStatus = false) {
    // Mostra sempre il campo Stato, anche se non modificato
    if (isStatus || previousValue !== currentValue) {
      var previousDisplay = previousValue ? `<span class="text-danger">${previousValue}</span>` : `<span class="text-muted">Non disponibile</span>`;
      var currentDisplay = currentValue ? `<span class="text-success">${currentValue}</span>` : `<span class="text-muted">Non disponibile</span>`;

      // Se il campo è stato modificato, mostra entrambi i valori
      if (previousValue !== currentValue) {
        logEntry.append($('<div>').html(`${fieldName}: ${previousDisplay} → ${currentDisplay}`));
      } else {
        // Se il campo non è stato modificato ma è lo Stato, mostralo comunque
        logEntry.append($('<div>').html(`${fieldName}: ${currentDisplay}`));
      }
    } else {
      // Per altri campi non modificati, mostra solo il valore attuale in verde
      logEntry.append($('<div>').html(`${fieldName}: <span class="text-success">${currentValue || 'Non disponibile'}</span>`));
    }
  }


function vaiAllaPaginaSuccessiva(numeroPagine){
    let value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +numeroPagine) {
      paginaCorrente = +value;
      ricercaAttivita();
    }
}


function gestisciEventiClickSuiPulsanti(){

  $("#btnResetRicercaAttivita").click(function() {
    resettaCampiPerLaRicercaAttivita();
  });


  $("#btnCercaRicercaAttivita").click(function() {
    preparaLaRicerca();
    ricercaAttivita();
  });


  //btn dettaglio attivita
  $(document).on('click', '#attivita .btnDettaglioAttivita', function() {
    spinnerShowOn();
    let attivita = trovaSpecificaAttivita(this.getAttribute('data-id'));
    apriModaleDettaglioAttivita(attivita);
  });


   /* Tasto Elimina 'icona Cestino' presente nella riga della tabella */
  $(document).on('click', '#attivita .btnEliminaAttivita', function() {
    apriModaleEliminaAttivita();
    idAttivitaSelezionata  = this.getAttribute('data-id');
  });


  /* Tasto Elimina presente nella modale di modifica attivita */
  $("#modificaAttivitaModal #btnElimina").click(function() {
    $("#modalConfirmEliminaAttivita #messaggio").html("Si desidera eliminare l'attività ?");
    document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
    $("#modalConfirmEliminaAttivita").modal();
  });


  /* Evento click quando confermo di voler eliminare l'attività */
  $("#modalConfirmEliminaAttivita #btnConferma").click(function() {
    eliminaAttivita();
  });


  // Quando clicco sul tasto [Chiudi] della modale questa si chiude
  $("#modalConfirmEliminaAttivita #btnClose").click(function() {
    document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
  });

  //btn reset modal edit attivita
  $("#modificaAttivitaModal #btnReset").click(function() {
  resetModificaAttivitaModal();
  });


      // Tasto Salva all'interno della modale per la modifica dell'Attività
  $("#modificaAttivitaModal #btnSalva").click(function() {
        verificaValoreCampoProgressivo();

       let flagCampiValorizzati = verificaValorizzazioneCampiObbligatori();

       let flagDateCorrette = controlloDataInizioRispettoDataFine();

       if(flagCampiValorizzati == true && flagDateCorrette == true){
         settaMessaggioApriModaleSalvataggio();
       }
  });


  /* Quando confermo di voler salvare l'Attività */
  $("#modalConfirmSalvaAttivita #btnConferma").click(function() {
         // 🔎 Controllo bloccante (per il salva attività) se esistono predecessori non completati
      if (verificaEsistenzaPredecessoriNonCompletati(attivitaCollegateArray, statoAttivitaCorrente)) {
            mostraPopupPredecessoriNonCompletati();
            return;
      }
         salvaFlag = true;
         salvaAttivita(attivitaSelezionata);
  });


  /* Quando non voglio confermare di voler salvare l'Attività */
  $("#modalConfirmSalvaAttivita #btnClose").click(function() {
       // document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
        $("#modalGeneric").modal('hide');
        $("#modificaAttivitaModal").modal('show');
   });

   //button generic modal
   $("#modalSalvaAttivita #btnClose").click(function() {
       chiudiModaleSalvaAttivitaConRicaricamentoPagina();
   });


  // Quando clicco sul tasto [Chiudi] della modale questa si chiude
  $("#modalGeneric #btnClose").click(function() {
      let textMessageModalGeneric = $("#modalGeneric #messaggio").text().trim();
      if(textMessageModalGeneric == "Non puoi aggiornare lo stato dell’attività: esistono predecessori non ancora completati."){
            $("#modalGeneric").modal('hide');
            $("#modificaAttivitaModal").modal('show');
      }
  });


  /* Evento click sulla 'matita' dell'attività presente in tabella.
     Si apre la modale relativa alla modifica dell'attività */
 $(document).on('click', '#attivita .btnModificaAttivita', function() {
    idAttivitaCorrenteDaModificare = this.getAttribute('data-id');
    modificaSpecificaAttivita(idAttivitaCorrenteDaModificare);
  });


 /* Quando si clicca sul flag (Estemporanea) della modale di modifica si inseriscono o si tolgono
    i filtri (1 mese avanti e 1 mese indietro) su dataInizio e su dataFine */
  $(document).on('click', '#checkboxAttivitaEstemporanea', function() {
    impostaDatePerAttivitaEstemporanea();
  });


  $(document).on('change', '#modificaAttivitaModal #checkboxAggiungiSottoAttivita', function() {
      aggiungiSottoAttivitaDallaModale();
  });


  //METODI PAGINAZIONE - INIZIO
  $(document).on('click', '#attivitaPaginazione .selezionaPaginaUno', function() {
    paginaCorrente = this.getAttribute('data-label');
    ricercaAttivita();
  });

  $(document).on('click', '#attivitaPaginazione .prevPage', function() {
    vaiAllaPaginaPrecedente();
  });

  $(document).on('click', '#attivitaPaginazione .selezionaPagina', function() {
    paginaCorrente = this.getAttribute('data-label');
    ricercaAttivita();
  });

  $(document).on('click', '#attivitaPaginazione .nextPage', function() {
    scorriAllaPaginaSuccessiva(this.getAttribute('data-numeroTotalePagine'));
  });

  $(document).on('click', '#attivitaPaginazione .selezionaUltimaPagina', function() {
    paginaCorrente = this.getAttribute('data-label');
    ricercaAttivita();
  });

  //click sul pulsante per selezionare gli elementi per pagina
  $(document).on('click', '#attivitaPaginazione .elementForPage', function() {
    selezionaElementiPerPagina(this.getAttribute('data-label'));
  });

  //on change input cambio pagina
  $(document).on('change', '#attivitaPaginazione .jumpToInput', function() {
    vaiAllaPaginaSuccessiva(this.getAttribute('data-numeroTotalePagine'));
  });

  //METODI PAGINAZIONE - FINE


  // Gestore di eventi per l'icona di modifica
  $(document).on('click', '.mostraModificheAttivita', function() {
    var idAttivita = $(this).data('id');
    mostraModificheAttivita(idAttivita); // Questa funzione effettuerà la chiamata AJAX
  });

      // Cerca e Aggiungi i Gantt per condividere una attività
  $("#modificaAttivitaModal #btnRicercaGanttCondivisi").click(function () {
      apriRicercaGanttCondivisiModal();
  });

  $("#idRicercaGanttModal #btnCloseRicercaGanttCondivisi").click(function() {
     chiudiRicercaGanttCondivisiModal();
  });

  $("#idRicercaGanttModal #btnCercaGanttPerCondivisione").click(function () {
    cercaGanttCondivisiByNomeDaAssociareAdAttivita();
  });

  $(document).on('click', '#idRicercaGanttModal #btnAggiungiGanttSelezionati', function() {
      aggiungiGanttCondivisiSuModificaGanttModal(ganttArrayCondivisi,ganttArrayCondivisiSelezionati);
  });

   /* Rimozione della singola applicazione aggiunta al Gantt */
  $(document).on("click", ".btnEliminaGanttCondiviso", function () {
    rimuoviGanttCondivisoDaQuelloSelezionati(ganttArrayCondivisiSelezionati, $(this));
  });

  // Apertura della modale per la ricerca delle Attività Predecessore e Successore
  $("#modificaAttivitaModal #btnCollegaAttivita").click(function () {
    apriRicercaAttivitaCollegateModal();
  });

  // Chiusura della stessa modale per la ricerca delle Attività Predecessore e Successore
  $("#idRicercaAttivitaCollegateModal #btnCloseRicercaAttivitaCollegate").click(function () {
    chiudiRicercaAttivitaCollegateModal();
  });


  $("#idRicercaAttivitaCollegateModal #btnCercaAttivitaCollegatePrecSucc").click(function () {
      cercaAttivitaCollegatePrecSuccByNomeAttivita();
  });


  $("#btnCaricaAttivitaSelezionate").click(function () {
      aggiungiAttivitaCollegateSuModificaAttivitaModal(attivitaDaCollegareArray,attivitaCollegateArray);
      popolaSezioneAttivitaCollegate(attivitaCollegateArray);
      $("#idRicercaAttivitaCollegateModal").modal('hide');
      $("#modificaAttivitaModal").modal('show');
  });


  $(document).on("click", ".btnRimuoviAttivitaCollegata", function () {
     const id = $(this).data("id");
     rimuoviAttivitaCollegata(id);
  });


  $(document).on("change", ".chkPredecessore", function () {
      const row = $(this).closest(".rigaAttivitaDaCollegare");

      if ($(this).is(":checked")) {
          row.find(".chkSuccessore").prop("checked", false);
      }
  });

  $(document).on("change", ".chkSuccessore", function () {
      const row = $(this).closest(".rigaAttivitaDaCollegare");

      if ($(this).is(":checked")) {
          row.find(".chkPredecessore").prop("checked", false);
      }
  });

}


function selezionaElementiPerPagina(label){
    if (elementiPerPaginaSelezionati != label) {
      paginaCorrente = 1;
      elementiPerPaginaSelezionati = label;
      ricercaAttivita();
    }
}


function scorriAllaPaginaSuccessiva(numeroTotalePagine){
    if (+paginaCorrente + 1 <= +numeroTotalePagine) {
      paginaCorrente = +paginaCorrente + 1;
      ricercaAttivita();
    }
}

function vaiAllaPaginaPrecedente(){
    if (+paginaCorrente - 1 > 0) {
      paginaCorrente = +paginaCorrente - 1;
      ricercaAttivita();
    }
}


function modificaSpecificaAttivita(idAttivitaDaModificare){
    spinnerShowOn();
    let attivita =  selezionaAttivita(idAttivitaDaModificare);
    statoAttivitaCorrente = attivita.xtipoStatoAttivita.descrizione;
    spinnerShowOff();
    if(attivita != null){
      impostaVisibilitaTastoEliminaSuModale(attivita);
      apriModaleModificaAttivita(attivita);
      inserisciGruppiSuNuovaAttivita(attivita);
    }
}


function inserisciGruppiSuNuovaAttivita(attivita) {

    // Selettore del container nella modale
    const container = $("#modificaAttivitaModal #gruppiAssociatiSuAttivita");
    container.html(""); // Pulisce prima

    // Variabile per costruire la stringa finale
    let gruppiAssociatiSuAttivita = "";

    // Controlla se l’attività ha gruppi di lavoro
    if (attivita && attivita.gruppoLavoro) {
        let gruppiArray = attivita.gruppoLavoro
            .split(";")
            .map(g => g.trim())
            .filter(g => g.length > 0);

        if (gruppiArray.length > 0) {
            gruppiArray.forEach((gruppo, index) => {
                // Concatenazione corretta con il punto (.)
                gruppiAssociatiSuAttivita += (gruppiAssociatiSuAttivita ? ";" : "") + gruppo;

                // Crea e aggiunge la riga nella modale
                let rigaGruppoPerAttivita = creaRigaGruppoDentroAttivita(gruppo, index);
                container.append(rigaGruppoPerAttivita);
            });
        }
    }
    if(attivita.gruppoLavoro == null || attivita.gruppoLavoro.length == 0){
       container.html(creaMessaggioNessunElemento("Nessun gruppo associato."));
    }
    gruppiPerAttivita = gruppiAssociatiSuAttivita;
    console.log("Gruppi associati su attività:", gruppiAssociatiSuAttivita);
    return gruppiAssociatiSuAttivita; // opzionale, utile se serve altrove
}




function creaRigaGruppoDentroAttivita(gruppo, index) {
  const bgColor = "#e9f3fe"; // azzurro chiaro
  const badgeClass = "badge badge-primary";
  const badgeText = "Gestisce questa attivita'";

  const riga = `
    <div class="d-flex justify-content-center">
      <div class="border rounded p-4 mb-3 shadow-sm text-center"
           style="background-color: ${bgColor}; width: 70%; max-width: 600px;">
        <div class="d-flex flex-column align-items-center">
          <strong style="font-size: 1.2rem; color: #000;">${gruppo}</strong>
          <span class="${badgeClass} mt-3" style="font-size: 1rem;">${badgeText}</span>
        </div>
      </div>
    </div>
  `;
  return riga;
}


function apriRicercaGanttCondivisiModal(){
   resettaModaleDiRicercaGanttCondivisi();
   $("#modificaAttivitaModal").modal("hide");
   $("#idRicercaGanttModal").modal();
}


function chiudiRicercaGanttCondivisiModal(){
    $("#idRicercaGanttModal").modal("hide");
    $("#modificaAttivitaModal").modal();
}


function resettaModaleDiRicercaGanttCondivisi(){
   $("#idRicercaGanttModal #idNomeGanttCondiviso").val(""); // svuota il campo di testo
   $("#idRicercaGanttModal #listaGanttDaCondividereTrovati").html(""); // svuota la lista delle applicazioni trovate
}


function popolaListaGanttCondivisiNellaModale(attivita) {
  const container = $("#listaGanttCondivisi");
  container.empty(); // svuota il contenuto
  const ganttList = attivita.ganttDTOList;
  // 🔹 Sincronizzo la variabile globale (serve per il salva)
  ganttArrayCondivisiSelezionati = Array.isArray(ganttList) ? [...ganttList] : [];
  if (ganttList && ganttList.length > 0) {
    ganttList.forEach((gantt) => {
      const riga = `
        <div class="rowGanttCondiviso border rounded mb-3 p-3"
             style="background-color: #E0FFFF;"
             data-id-gantt="${gantt.id}">
          <!-- Nome Gantt evidenziato -->
          <div class="text-center mb-3">
            <span class="badge rounded-pill bg-success text-white px-4 py-2" style="font-size: 1.2rem;">
              ${gantt.nome || '-'}
            </span>
          </div>
          <!-- Dettagli Gantt -->
          <div><strong><span class="fw-bold text-primary">Priorità:</span></strong> ${gantt.priorita?.descrizione || '-'}</div>
          <div><strong><span class="fw-bold text-primary">Direzione:</span></strong> ${gantt.direzione?.descrizione || '-'}</div>
          <div><strong><span class="fw-bold text-primary">Stato:</span></strong> ${gantt.stato?.descrizione || '-'}</div>
          <div><strong><span class="fw-bold text-primary">Data Pubblicazione:</span></strong> ${formattaData(gantt.dataPubblicazione)}</div>
          <div><strong><span class="fw-bold text-primary">Data Test:</span></strong> ${formattaData(gantt.dataTest)}</div>
          <div><strong><span class="fw-bold text-primary">Data Produzione:</span></strong> ${formattaData(gantt.dataProduzione)}</div>
          <div class="text-center mt-3">
            <button class="btn btn-danger btn-sm btnEliminaGanttCondiviso" data-id="${gantt.id}">
              Rimuovi
            </button>
          </div>
        </div>
      `;
      container.append(riga);
    });
  }
  if (ganttList == null || ganttList.length == 0) {
       container.html(creaMessaggioNessunElemento("Nessun Gantt condiviso."));
  }
}


// Utilità per formattare le date in formato italiano
function formattaData(dataIso) {
  if (!dataIso) return '-';
  const data = new Date(dataIso);
  return data.toLocaleDateString('it-IT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}


function cercaGanttCondivisiByNomeDaAssociareAdAttivita(){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/ganttMultipli/cercaGanttCondivisiByNome",
      data: {
        "nomeGantt": $("#idRicercaGanttModal #idNomeGanttCondiviso").val()
      },
      success: function(response) {
        spinnerShowOff();
        gestisciCercaGanttCondivisiByNome(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericVisualizzaGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericVisualizzaGantt").modal();
      }
    });
}


function gestisciCercaGanttCondivisiByNome(response) {
  const container = $("#listaGanttDaCondividereTrovati");
  container.html(""); // Svuota il contenuto
  let listaGanttCondivisiEstratti;
  if (response.result === true && response.ganttMultipliCondivisiList != null && response.ganttMultipliCondivisiList.length > 0) {
      listaGanttCondivisiEstratti = response.ganttMultipliCondivisiList;
      ganttArrayCondivisi = listaGanttCondivisiEstratti;
      // 🔄 Elimina duplicati dalla lista applicazioniGanttSelezionate in base all'id
      ganttArrayCondivisiSelezionati = eliminaDuplicazioniNellaListaGanttCondivisi(ganttArrayCondivisiSelezionati);
      ganttArrayCondivisi.forEach((ganttCorrente, index) => {
         const rowColor = index % 2 === 0 ? "#f8f9fa" : "#ffffff";
      // ✅ Verifica se questo gantt è già presente nei selezionati
      const isChecked = ganttArrayCondivisiSelezionati.some(gantt => gantt.id === ganttCorrente.id);
      let riga = creaRigaGanttCondiviso(ganttCorrente, index, isChecked);
      container.append(riga);
    });
  } else {
    container.html(`<div class="text-danger font-weight-bold mt-3">Nessun Gantt trovato</div>`);
  }
}


function eliminaDuplicazioniNellaListaGanttCondivisi(listaGanttCondivisiEstratti){
  const idUnici = new Set();
  listaGanttCondivisiEstratti = listaGanttCondivisiEstratti.filter(app => {
    if (idUnici.has(app.id)) return false;
    idUnici.add(app.id);
    return true;
  });
  return listaGanttCondivisiEstratti;
}


function creaRigaGanttCondiviso(ganttCondiviso, index, isChecked){
      let riga = `
          <div class="d-flex justify-content-center align-items-start mb-3">
            <!-- Checkbox fuori dal box colorato -->
            <div class="pe-3 pt-2">
              <input class="form-check-input" type="checkbox" value="${ganttCondiviso.id}"
                     id="appCheck_${index}" data-index="${index}" style="transform: scale(1.6);"
                     ${isChecked ? 'checked' : ''}>
            </div>
            <!-- Box colorato con tutte le info -->
            <div class="rowGanttCondiviso flex-grow-1 rounded p-3 w-100"
                 style="background-color: #e7f3fc; font-size: 1rem; max-width: 1000px;">
              <!-- Nome applicazione centrato -->
              <div class="text-center mb-3">
                <strong style="font-size: 1.2rem; text-primary">${ganttCondiviso.nome || '-'}</strong>
              </div>
              <!-- Info dettagliate -->
              <div class="ms-2">
                <div><strong>Priorità: </strong> ${ganttCondiviso.priorita.descrizione || '-'}</div>
                <div><strong>Direzione: </strong> ${ganttCondiviso.direzione.descrizione || '-'}</div>
                <div><strong>Stato: </strong> ${ganttCondiviso.stato.descrizione || '-'}</div>
                <div><strong>Data Pubblicazione: </strong> ${ganttCondiviso.dataPubblicazione || '-'}</div>
                <div><strong>Data Test: </strong> ${ganttCondiviso.dataTest || '-'}</div>
                <div><strong>Data Produzione: </strong> ${ganttCondiviso.dataProduzione || '-'}</div>
              </div>
            </div>
          </div>
          <hr>
      `;
      return riga;
}


function aggiungiGanttCondivisiSuModificaGanttModal(ganttArray,ganttArraySelezionati) {
  const container = $("#listaGanttCondivisi");
   // ✅ Rimuove il messaggio "Nessun Gantt condiviso" se presente
   container.empty();
  // Scorri le checkbox selezionate
  $("#idRicercaGanttModal input[type='checkbox']:checked").each(function () {
    const index = $(this).data("index");
    const ganttCorrente = ganttArray[index];
    // Verifica se è già stata aggiunta (usa codiceCatalogoEsteso come id univoco se manca app.id)
    const esisteGia = ganttArraySelezionati.some(g => g.id === ganttCorrente.id);
    if (!esisteGia && ganttCorrente) {
      ganttArraySelezionati.push(ganttCorrente);
    let riga = creaRigaGanttCondivisiSuModificaGanttModal(ganttCorrente);  // QUESTA FUNZIONE LA DEVO ANCORA FARE
    container.append(riga);
    }
  });
  $("#idRicercaGanttModal").modal("hide");
  $("#modificaAttivitaModal").modal("show");
}


function creaRigaGanttCondivisiSuModificaGanttModal(gantt){
    let riga = `
     <div class="rowGanttCondiviso border rounded mb-3 p-3" style="background-color: #E0FFFF;" data-id-gantt="${gantt.id}">
        <div class="text-center mb-3">
          <span class="badge rounded-pill bg-success text-white px-4 py-2" style="font-size: 1.2rem;">
            ${gantt.nome || '-'}
          </span>
        </div>
        <div><strong><span class="fw-bold text-primary">Priorità: </span> </strong> ${gantt.priorita.descrizione || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Direzione: </span> </strong> ${gantt.direzione.descrizione || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Direzione: </span> </strong> ${gantt.stato.descrizione || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Data Pubblicazione: </span> </strong> ${gantt.dataPubblicazione || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Data Test: </span> </strong> ${gantt.dataTest || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Data Produzione: </span> </strong> ${gantt.dataProduzione || '-'}</div>
        <div class="text-center mt-3">
          <button class="btn btn-danger btn-sm btnEliminaGanttCondiviso" data-id="${gantt.id}">
            Rimuovi
          </button>
        </div>
     </div>
    `;
    return riga;
}


function rimuoviGanttCondivisoDaQuelloSelezionati(ganttArrayCondivisiSelezionati, bottone){
 const idGanttDaRimuovere = bottone.data("id");
  // 1. Rimuovo l'applicazione dal DOM
  bottone.closest(".rowGanttCondiviso").remove();
  // Trova l'indice del referente da rimuovere
  let idTrovato = ganttArrayCondivisiSelezionati.findIndex(gantt =>
    String(gantt.id ?? "").trim() == idGanttDaRimuovere
  );
  // Se trovato, rimuovi dall'array originale
  if (idTrovato !== -1) {
    ganttArrayCondivisiSelezionati.splice(idTrovato, 1);
  }
}


function popolaSezioneGanttOriginarioNellaModale(attivita){
    cercaIlGanttDiOrigine(attivita.idGantt);
}


function cercaIlGanttDiOrigine(idGantt) {
    let ganttDiOrigineAttivitaTrovato = null;
    $.ajax({
          type: "POST",
          url: CONTEXT_PATH + "/ganttMultipli/estraiGanttDaModificareById",
          data: {
            "idGanttDaModificare": idGantt
          },
          success: function(response) {
                    spinnerShowOff();
                    ganttDiOrigineAttivitaTrovato = response.ganttConContenutoDTODaModificare;
                    creaCardGanttOriginarioAttivita(ganttDiOrigineAttivitaTrovato);
          },
          error: function(xhr) {
              $("#modalGenericVisualizzaGantt #messaggio")
                  .text("Errore nel recupero del Gantt originario: " + xhr.status);
              $("#modalGenericVisualizzaGantt").modal();
          }
    });
}


function creaCardGanttOriginarioAttivita(ganttConContenuto) {
    const container = $("#idGanttOriginario");
    container.empty();
    if (!ganttConContenuto || !ganttConContenuto.ganttDTO) {
        container.append(`
            <div class="alert alert-warning">
                Gantt Generale Predefinito.
            </div>
        `);
        return;
    }
    const ganttDTOCorrente = ganttConContenuto.ganttDTO;
    // Helper per formattare la data (AAAA-MM-GG → GG/MM/AAAA)
    const format = d => d ? d.substring(8,10) + "/" + d.substring(5,7) + "/" + d.substring(0,4) : "-";
    // Badge stile "Gestisce questa attività"
    const statoBadge = `
        <span class="badge"
              style="background-color:#e6f0ff;
                     color:#004085;
                     padding:6px 10px;
                     font-weight:bold;
                     border-radius:4px;">
            ${ganttDTOCorrente.stato?.descrizione ?? "—"}
        </span>
    `;
    const html = `
        <div class="card shadow-sm border mb-3">
            <div class="card-body text-center">
                <h5 class="card-title mb-2">
                    ${ganttDTOCorrente.nome}
                </h5>
                <div class="mb-3 text-center">
                    ${statoBadge}
                </div>
                <p class="card-text">
                    <strong>Pubblicazione:</strong> ${format(ganttDTOCorrente.dataPubblicazione)}<br>
                    <strong>Test:</strong> ${format(ganttDTOCorrente.dataTest)}<br>
                    <strong>Produzione:</strong> ${format(ganttDTOCorrente.dataProduzione)}
                </p>
            </div>
        </div>
    `;
    container.append(html);
}


function creaMessaggioNessunElemento(testo) {
        return `
            <div class="alert alert-warning">
                ${testo}
            </div>
        </div>
    `;
}


function apriRicercaAttivitaCollegateModal(){
   resettaRicercaAttivitaCollegateModal();
   $("#modificaAttivitaModal").modal("hide");
   $("#idRicercaAttivitaCollegateModal").modal();
}


function resettaRicercaAttivitaCollegateModal(){
    const modal = $("#idRicercaAttivitaCollegateModal");

    // PULISCO IL CAMPO INPUT CORRETTO
    modal.find("#idNomeAttivita").val("");

    // PULISCO LA LISTA CORRETTA
    modal.find("#listaAttivitaDaCollegareTrovate").empty();

    // Svuoto anche l’array JS se necessario
    attivitaDaCollegareArray = [];
}


function chiudiRicercaAttivitaCollegateModal(){
    $("#idRicercaAttivitaCollegateModal").modal("hide");
    $("#modificaAttivitaModal").modal();
}


function cercaAttivitaCollegatePrecSuccByNomeAttivita(){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/ricercaAttivitaByNomeAttivita",
      data: {
        "nomeAttivita": $("#idRicercaAttivitaCollegateModal #idNomeAttivita").val()
      },
      success: function(response) {
        spinnerShowOff();
        gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericVisualizzaGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericVisualizzaGantt").modal();
      }
    });
}


function gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita(response) {
  const container = $("#listaAttivitaDaCollegareTrovate");
  container.html(""); // Svuota il contenuto
  let listaAttivitaDaCollegare;
  if (response.result === true && response.attivitaDaCollegareList != null && response.attivitaDaCollegareList.dettaglioAttivitaList != null) {
      listaAttivitaDaCollegare = response.attivitaDaCollegareList.dettaglioAttivitaList;
      attivitaDaCollegareArray = listaAttivitaDaCollegare;
      // 🔄 Elimina duplicati dalla lista applicazioniGanttSelezionate in base all'id
      attivitaDaCollegareArray = eliminaDuplicazioniNellaListaAttivitaDaCollegare(attivitaDaCollegareArray);

      // 🔄 Verifica se esiste l'attività corrente tra quelle estratte ed eventualmente eliminarla
      attivitaDaCollegareArray = verificaEliminaAttivitaCorrenteDaQuelleEstratte(attivitaDaCollegareArray, idAttivitaCorrenteDaModificare);


      // TOGLI L EVENTUALE ATTIVITA CORRENTE (SE E' PRESENTE NELL ARRAY ESTRATTO PERCHE' NON POSSO SELEZIONARE
      // COME PREDECESSORE E COME SUCCESSORE L ATTIVITA' CORRENTE STESSA)
      attivitaDaCollegareArray.forEach((attivitaCorrente, index) => {
         const rowColor = index % 2 === 0 ? "#f8f9fa" : "#ffffff";

      // QUI DEVO CREARE LE RIGHE DELLE ATTIVITA, ES : ATTIVITIA_1 [PREC] [SUCC] PAOLO MAGLIOCCO
      // ✅ Verifica se questo gantt è già presente nei selezionati
      const isChecked = attivitaDaCollegareArray.some(attivita => attivita.id === attivitaCorrente.id);
      let riga = creaRigaAttivitaPredecessoreSuccessore(attivitaCorrente, index, isChecked); // creaAttivitaPrecSucc();
      container.append(riga);
    });

  } else {
    container.html(`<div class="text-danger font-weight-bold mt-3">Nessuna attivita trovata</div>`);
  }
}


function eliminaDuplicazioniNellaListaAttivitaDaCollegare(listaAttivitaDaCollegare){
  const idUnici = new Set();
  listaAttivitaDaCollegare = listaAttivitaDaCollegare.filter(attivita => {
    if (idUnici.has(attivita.id)) return false;
    idUnici.add(attivita.id);
    return true;
  });
  return listaAttivitaDaCollegare;
}


function verificaEliminaAttivitaCorrenteDaQuelleEstratte(attivitaDaCollegareArray, idAttivitaCorrente) {

    if (!idAttivitaCorrente) {
        return false;
    }

    // Trova l'indice dell'elemento con quell'id
    const index = attivitaDaCollegareArray.findIndex(att => att.id == idAttivitaCorrente);

    if (index !== -1) {
        // Rimuovo l'elemento dall'array
        attivitaDaCollegareArray.splice(index, 1);
        console.log("Attività rimossa dall'array attivitaDaCollegareArray:", idAttivitaCorrente);
    }

    console.log("Attività NON trovata nell'array attivitaDaCollegareArray:", idAttivitaCorrente);
    return attivitaDaCollegareArray;
}


function creaRigaAttivitaPredecessoreSuccessore(attivita, index) {

    const titolo = attivita.titolo;
    const dataInizio  = formattaData(attivita.dataInizio);
    const dataFine    = formattaData(attivita.dataFine);
    let stato = "-";

    if(attivita.xtipoStatoAttivita){
        stato = attivita.xtipoStatoAttivita.descrizione;
    }

    const descrizione = attivita.descrizione || "-";

    return `
        <div class="rigaAttivitaDaCollegare mx-auto p-4 mb-4"
             style="
                width: 95%;
                max-width: 900px;
                background-color:#ffffff;
                border:1px solid #d3c4aa;
                border-radius:12px;
                box-shadow: 0 2px 6px rgba(0,0,0,0.12);
             "
             data-idAttivita="${attivita.id}">

            <!-- CARD INFO ATTIVITÀ CENTRATA -->
            <div class="mx-auto mb-4"
                 style="
                    background:#f7efe2;
                    border:1px solid #d3c4aa;
                    border-radius:10px;
                    padding:20px;
                    width:90%;
                    max-width:650px;
                 ">

                <h6 class="fw-bold mb-3 text-center" style="color:#4b3f2f; font-size:1.25rem;">
                    ${titolo}
                </h6>

                <div class="text-center small" style="color:#4b3f2f;">
                    <strong>Data Inizio:</strong> ${dataInizio}
                </div>

                <div class="text-center small" style="color:#4b3f2f;">
                    <strong>Data Fine:</strong> ${dataFine}
                </div>

                <div class="text-center small" style="color:#4b3f2f;">
                    <strong>Stato:</strong> ${stato}
                </div>

                <div class="text-center small" style="color:#4b3f2f;">
                    <strong>Descrizione:</strong> ${descrizione}
                </div>
            </div>

            <!-- CHECKBOX CENTRATI SOTTO LA CARD -->
             <div class="d-flex justify-content-center" style="gap: 60px;">

                <!-- Predecessore -->
                <div class="form-check d-flex align-items-center">
                    <input class="form-check-input chkPredecessore"
                           type="checkbox"
                           id="pred_${attivita.id}_${index}"
                           data-id="${attivita.id}"
                           style="transform: scale(1.6); margin-right:10px;">

                    <label for="pred_${attivita.id}_${index}"
                           class="form-check-label fw-semibold"
                           style="color:#1a3c7c; font-size:1.1rem;">
                        Predecessore
                    </label>
                </div>

                <!-- Successore -->
                <div class="form-check d-flex align-items-center">
                    <input class="form-check-input chkSuccessore"
                           type="checkbox"
                           id="succ_${attivita.id}_${index}"
                           data-id="${attivita.id}"
                           style="transform: scale(1.6); margin-right:10px;">

                    <label for="succ_${attivita.id}_${index}"
                           class="form-check-label fw-semibold"
                           style="color:#1a3c7c; font-size:1.1rem;">
                        Successore
                    </label>
                </div>
            </div>

        </div>
    `;
}


function aggiungiAttivitaCollegateSuModificaAttivitaModal(attivitaDaCollegareArray, attivitaCollegateArray) {

    // Estraggo tutte le attività selezionate
    $(".chkPredecessore:checked, .chkSuccessore:checked").each(function () {

        let id = $(this).data("id");
        let tipo = $(this).hasClass("chkPredecessore") ? "PRE" : "SUC";

        let attivita = attivitaDaCollegareArray.find(a => a.id == id);
        if (!attivita) return;

        // Aggiungo info del tipo
        attivita.tipoCollegamento = tipo;

        // Inserisco nell’array finale
        if (!esisteAttivitaCollegata(attivita.id)) {
           attivitaCollegateArray.push(attivita);
        }
    });
}


function esisteAttivitaCollegata(idAttivita) {
    let flagEsisteAttivita = attivitaCollegateArray.some(a => a.id === idAttivita);
    return flagEsisteAttivita;
}


function popolaSezioneAttivitaCollegate(listaDiAattivitaCollegate) {

    // svuoto contenitori
    $("#contenitorePredecessori").empty();
    $("#contenitoreSuccessori").empty();

    // nascondo placeholder
    $("#placeholderPredecessori").show();
    $("#placeholderSuccessori").show();

    listaDiAattivitaCollegate.forEach(att => {
        let card = creaCardAttivitaCollegata(att);

        if (att.tipoCollegamento === "PRE") {
            $("#contenitorePredecessori").append(card);
            $("#placeholderPredecessori").hide();
        } else {
            $("#contenitoreSuccessori").append(card);
            $("#placeholderSuccessori").hide();
        }
    });
}


function creaCardAttivitaCollegata(attivitaCollegata) {
    return `
        <div class="card shadow-sm mb-3 border border-primary" data-id="${attivitaCollegata.id}">
            <div class="card-body text-center">

                <h5 class="text-center fw-bold">${attivitaCollegata.titolo}</h5>

                <p><strong>Data Inizio:</strong> ${formattaData(attivitaCollegata.dataInizio)}</p>
                <p><strong>Data Fine:</strong> ${formattaData(attivitaCollegata.dataFine)}</p>
                <p><strong>Stato:</strong> ${attivitaCollegata.xtipoStatoAttivita?.descrizione || '-'}</p>
                <p><strong>Descrizione:</strong> ${attivitaCollegata.descrizione || '-'}</p>

                <!-- Etichetta Predecessore / Successore -->
                <span style="display: block; background-color: #e0e0e0; color: #333; padding: 6px 10px; border-radius: 6px; font-weight: 600; width: 60%; margin: 12px auto; text-align: center;">
                      ${attivitaCollegata.tipoCollegamento === "PRE" ? "Predecessore" : "Successore"}
                </span>

                <button class="btn btn-danger btn-sm btnRimuoviAttivitaCollegata" data-id="${attivitaCollegata.id}">
                    Rimuovi
                </button>
            </div>
        </div>
    `;
}


function rimuoviAttivitaCollegata(idAttivita) {

    // 1. Rimuovo la card dal DOM (meglio usare una classe specifica)
    $(".card-attivita-collegata[data-id='" + idAttivita + "']").remove();

    // 2. Rimuovo dall’array (confronto come stringa per sicurezza)
    attivitaCollegateArray = attivitaCollegateArray.filter(function(a) {
        return String(a.id) !== String(idAttivita);
    });

    // 3. Verifico se ho ancora almeno un PRE o un SUC
    const hasPredecessori = attivitaCollegateArray.some(a => a.tipoCollegamento === "PRE");
    const hasSuccessori   = attivitaCollegateArray.some(a => a.tipoCollegamento === "SUC");

    // 4. Se NON ci sono più PREDECESSORI, ricreo il placeholder centrato
    if (!hasPredecessori) {
        $("#contenitorePredecessori").html(
            '<p id="placeholderPredecessori" class="text-center text-muted" style="font-style: italic;">nessuna attività</p>'
        );
    }

    // 5. Se NON ci sono più SUCCESSORI, ricreo il placeholder centrato
    if (!hasSuccessori) {
        $("#contenitoreSuccessori").html(
            '<p id="placeholderSuccessori" class="text-center text-muted" style="font-style: italic;">nessuna attività</p>'
        );
    }
}


/**
 * Popola la sezione "ATTIVITÀ COLLEGATE - PREDECESSORE / SUCCESSORE"
 * dentro la modale di modifica attività
 */
function popolaListaAttivitaCollegateNellaModale(attivita){
   ricercaAttivitaCollegateByIdAttivita(attivita)
}


function ricercaAttivitaCollegateByIdAttivita(attivita) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/legameAttivitaCollegata/ricercaLegamiAttivitaCollegateByIdAttivita",
      data: {
        "idAttivita": attivita.id,
      },
      success: function(response) {
        spinnerShowOff();
        if(response.result == true && response.legameAttivitaCollegataEstratto != null)
        attivitaCollegateArray = [];
        attivitaCollegateArray = response.legameAttivitaCollegataEstratto.attivitaCollegateDTOList;
        gestisciRicercaAttivitaCollegateByIdAttivita(attivitaCollegateArray);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreRicercaAttivitaByDataInizioFine(xhr.status);
      }
    });
}


function gestisciErroreRicercaAttivitaByDataInizioFine(){
    spinnerShowOff();
    $("#modalGeneric #messaggio").text("Si e' verificato un errore: " + xhr.status);
    $("#modalConfirmEstraiAttivita").modal('hide')
    $("#modalGeneric").modal();
}


function gestisciRicercaAttivitaCollegateByIdAttivita(listaAttivitaCollegateEstratte){
    spinnerShowOff();
    popolaSezioneAttivitaCollegate(listaAttivitaCollegateEstratte);
}


function verificaEsistenzaPredecessoriNonCompletati(attivitaCollegateArray) {
   let flagAttivitaNonCompletate = attivitaCollegateArray.some(a =>
        a.tipoCollegamento === "PRE" &&
        a.xtipoStatoAttivita.descrizione !== "COMPLETATA"
        && statoAttivitaCorrente !== "DA FARE");
    return flagAttivitaNonCompletate;
}


function mostraPopupPredecessoriNonCompletati() {
    $("#modalGeneric #messaggio").text(
        "Non puoi aggiornare lo stato dell’attività: esistono predecessori non ancora completati."
    );
    $("#modalGeneric").modal();
    $("#modalConfirmSalvaAttivita").modal('hide');
}


  if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {resettaCampiPerLaRicercaAttivita, preparaLaRicerca, gestisciRicercaAttivita, ricercaAttivita,
                      creaStrutturaTabellaAttivita, aggiungiAttivitaEstratteInTabella, changeTable, trovaSpecificaAttivita,
                      apriModaleEliminaAttivita, apriModaleDettaglioAttivita, gestisciEliminaAttivita, eliminaAttivita,
                      createDivAggiungiSottoattivita, selezionaAttivita, impostaVisibilitaTastoEliminaSuModale,
                      apriModaleModificaAttivita, impostaDatePerAttivitaEstemporanea,
                      gestisciRicercaAliasEmail, cercaTuttiGliAliasTemplateMail, setSelectStatoAttivita,
                      modificaAttivitaModalDisableDataOra, esponiPrototipoMailAssociato, resetModificaAttivitaModal,
                      verificaValoreCampoProgressivo, verificaValorizzazioneCampiObbligatori, controlloDataInizioRispettoDataFine,
                      settaMessaggioApriModaleSalvataggio, gestisciSalvaAttivita, salvaAttivita, aggiungiSottoAttivitaDallaModale,
                      chiudiModaleSalvaAttivitaConRicaricamentoPagina, getAttivitaByIdAttivitaPadrePrincipale,
                      getAttivitaByIdAttivita, mostraModificheAttivita, setModalLogAttivita, appendLogComparison,
                      vaiAllaPaginaSuccessiva, gestisciEventiClickSuiPulsanti, selezionaElementiPerPagina,
                      scorriAllaPaginaSuccessiva, vaiAllaPaginaPrecedente, aggiungiCampiSulLog,
                      aggiungiCampiSulLog, eliminaDuplicazioniNellaListaGanttCondivisi,
                      gestisciCercaGanttCondivisiByNome, cercaGanttCondivisiByNomeDaAssociareAdAttivita, formattaData,
                      popolaListaGanttCondivisiNellaModale, rimuoviGanttCondivisoDaQuelloSelezionati,aggiungiGanttCondivisiSuModificaGanttModal,
                      resettaModaleDiRicercaGanttCondivisi, chiudiRicercaGanttCondivisiModal, apriRicercaGanttCondivisiModal,
                      inserisciGruppiSuNuovaAttivita, creaRigaGruppoDentroAttivita,
                      creaCardAttivitaCollegata, popolaSezioneAttivitaCollegate, gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita,
                      cercaAttivitaCollegatePrecSuccByNomeAttivita, gestisciRicercaAttivitaCollegateByIdAttivita, ricercaAttivitaCollegateByIdAttivita,
                      rimuoviAttivitaCollegata, esisteAttivitaCollegata, verificaEliminaAttivitaCorrenteDaQuelleEstratte,
                      creaRigaAttivitaPredecessoreSuccessore, eliminaDuplicazioniNellaListaAttivitaDaCollegare, chiudiRicercaAttivitaCollegateModal,
                      resettaRicercaAttivitaCollegateModal, apriRicercaAttivitaCollegateModal, verificaEsistenzaPredecessoriNonCompletati, mostraPopupPredecessoriNonCompletati};
  }