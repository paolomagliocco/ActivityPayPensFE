let idMail;
let idMailSalvata;
let idMailDaEliminare;
let mailList = null;
let divButtons;
let aggiungiDestinatarioAFlag;
let aggiungiDestinatarioCCFlag;
let aggiungiDestinatarioCCNFlag;
let destinatariList;
let paginaCorrenteRicercaMail;
let elementiPerPaginaSelezionatiRicercaMail;
let paginaCorrenteRicercaDestinatari;
let elementiPerPaginaSelezionatiRicercaDestinatari;

$(document).ready(function() {
  inizializzaVariabiliPerPagina();

  gestisciEventiClickSuiPulsanti();

});


function inizializzaVariabiliPerPagina(){
  divButtons = $("#modificaMailModal #buttons").html(); //div con i pulsanti che compaiono o scompaiono a seconda che la modale e in dettaglio o modifica
  aggiungiDestinatarioAFlag = false;
  aggiungiDestinatarioCCFlag = false;
  aggiungiDestinatarioCCNFlag = false;

  //paginazione ricerca mail
  paginaCorrenteRicercaMail = 1;
  elementiPerPaginaSelezionatiRicercaMail = 25;

  //paginazione ricerca destinatari
  paginaCorrenteRicercaDestinatari = 1;
  elementiPerPaginaSelezionatiRicercaDestinatari = 25;
}


function resettaCampiRicercaMailTemplate(){
    $("#gestioneMail #ricercaMail #txtAlias").val("");
    $("#gestioneMail #ricercaMail #txtOggetto").val("");
    $("#gestioneMail #ricercaMail #txtTesto").val("");
}

function cliccaSulTastoCercaMailTemplate(){
    paginaCorrenteRicercaMail = 1;
    ricercaMailTemplate(null);
}

function ricercaMailTemplate(id) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/prototipoMail/ricercaMail",
      data: {
        "id": id,
        "alias": $("#gestioneMail #ricercaMail #txtAlias").val(),
        "oggetto": $("#gestioneMail #ricercaMail #txtOggetto").val(),
        "testo": $("#gestioneMail #ricercaMail #txtTesto").val(),
        "paginaCorrente": paginaCorrenteRicercaMail,
        "numeroElementiPerPagina": elementiPerPaginaSelezionatiRicercaMail
      },
      success: function(response) {
        spinnerShowOff();
        gestisciRicercaMailTemplate(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestioneMail #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneMail").modal();
      }
    });
  }


function gestisciRicercaMailTemplate(response){
    if (response.result == true) {
        mailList = response.mailList;
        changeTableMail(response.countMailTotali);
    } else {
        $("#modalGenericGestioneMail #messaggio").text(response.descrizioneErrore);
        $("#modalGenericGestioneMail").modal();
    }
}


  function changeTableMail(countMailTotali) {
    creaStrutturaTabellaMailTemplate();
    aggiungiListaMailTemplate(countMailTotali);
  }


function creaStrutturaTabellaMailTemplate(){
    $("#gestioneMail #divTableMail").html("");
    $("#gestioneMail #divNessunaMail").html("");
    var htmlTable = "<div class='col-md-12'><table id='tableMail' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th style='width: 25%;'>Alias</th><th style='width: 25%;'>Oggetto</th><th style='width: 25%;'>Testo</th><th style='width: 25%;'>Azioni</th></tr></thead><tbody></tbody></table></div><div id='paginazioneRicercaMail' class='col-md-12'></div>";
    $("#gestioneMail #divTableMail").append(htmlTable);
}


function aggiungiListaMailTemplate(countMailTotali){
    if (mailList != null) {
      inserisciSezioneConTemplatesEstratti(countMailTotali,mailList);
    } else {
       inserisciSezioneNessunaMail();
    }
}


function inserisciSezioneConTemplatesEstratti(countMailTotali,mailList){
    let htmlTable = "";
    mailList.forEach((item, index) => {
        htmlTable = htmlTable + "<tr><td style='width: 25%;'>" + (item.alias != null ? item.alias : "") + "</td><td style='width: 25%;'>" + (item.oggetto != null ? item.oggetto : "") + "</td><td style='width: 25%;'>" + (item.testo != null ? item.testo : "") + "</td><td style='width: 25%;'>";

        //btn dettaglio mail
        htmlTable = htmlTable + "<i id='btnDettaglioMail" + index + "' class='btnDettaglioMail' data-id='" + item.id + "' title='Dettaglio Mail'><svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-search'></use></svg></i>";

        //btn modifica mail
        htmlTable = htmlTable + "<i id='btnModificaMail" + index + "' class='btnModificaMail' data-id='" + item.id + "' title='Modifica Mail'><svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-pencil'></use></svg></i>";

        //btn elimina mail
        htmlTable = htmlTable + "<i id='btnEliminaMail" + index + "' class='btnEliminaMail ml-1' data-id='" + item.id + "' title='Elimina Mail'><svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-delete'></use></svg></i>";

        htmlTable = htmlTable + "</td></tr>";
      });

     caricaTabellaConPaginazione(countMailTotali,htmlTable);
 }

function caricaTabellaConPaginazione(countMailTotali,htmlTable){
      $("#tableMail").find('tbody').append(htmlTable);
      $("#paginazioneRicercaMail").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
        'listSize': countMailTotali,
        'paginaCorrente': paginaCorrenteRicercaMail,
        'elementiPerPaginaSelezionati': elementiPerPaginaSelezionatiRicercaMail,
        'idDivPaginazione': 'paginazioneRicercaMail'
      });
}


function inserisciSezioneNessunaMail(){
    let htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divNessunaMail'><label id='lblNessunaMail' class='font-weight-bold w-100'>Non sono presenti mail</label></div></div>";
    $("#gestioneMail #divTableMail").append(htmlTable);
}


function apriModalePerCreareUnNuovoMailTemplate(){
    idMail = null;
    $("#modificaMailModal #titolo").html("Aggiungi Mail")
    $("#modificaMailModal #buttons").html(divButtons);
    $("#modificaMailModal #btnReset").click();
    let selectorAggiungiCCNdiv = document.querySelector("#modificaMailModal #aggiungiCCNdiv");
    selectorAggiungiCCNdiv.classList.remove("d-none");
    let selectorDivCCN = document.querySelector("#modificaMailModal #divCCN");
    selectorDivCCN.classList.add("d-none");
    $("#modificaMailModal").modal();
}

function resettaCampiModaleDiCreazioneNuovoTemplate(){
    $("#modificaMailModal #txtAlias").val("");
    $("#modificaMailModal #txtDestinatariA").val("");
    $("#modificaMailModal #txtDestinatariCC").val("");
    $("#modificaMailModal #txtDestinatariCCN").val("");
    $("#modificaMailModal #txtOggetto").val("");
    $("#modificaMailModal #txtTesto").val("");
    $("#modificaMailModal #txtNote").val("");
}

function aggiungiCampoCCNSullaModale(){
     let selectorAggiungiCCNdiv = document.querySelector("#modificaMailModal #aggiungiCCNdiv");
     selectorAggiungiCCNdiv.classList.add("d-none");
     let selectorDivCCN = document.querySelector("#modificaMailModal #divCCN");
     selectorDivCCN.classList.remove("d-none");
}

function apriModalePerSalvataggio(){
if ($("#modificaMailModal #txtAlias").val() != "" && $("#modificaMailModal #txtOggetto").val() != "" && $("#modificaMailModal #txtTesto").val() != "") {
      $("#modalConfirmGestioneMailSalva #messaggio").text("Si desidera salvare questo prototipo?");
      $("#modalConfirmGestioneMailSalva").modal();
    } else {
      $("#modalGenericGestioneMailRiapriModificaMailModal #messaggio").text("Compilare tutti i campi obbligatori");
      $("#modalGenericGestioneMailRiapriModificaMailModal").modal();
    }
    $("#modificaMailModal").modal("hide");
}

 function salvaPrototipoMail() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/prototipoMail/salvaPrototipoMail",
      data: {
        "idMail": idMail,
        "alias": $("#modificaMailModal #txtAlias").val(),
        "destinatariA": $("#modificaMailModal #txtDestinatariA").val(),
        "destinatariCC": $("#modificaMailModal #txtDestinatariCC").val(),
        "destinatariCCN": $("#modificaMailModal #txtDestinatariCCN").val(),
        "oggetto": $("#modificaMailModal #txtOggetto").val(),
        "testo": $("#modificaMailModal #txtTesto").val(),
        "note": $("#modificaMailModal #txtNote").val()
      },
      success: function(response) {
        spinnerShowOff();
        $("#modalConfirmGestioneMailSalva").modal('hide');
        gestisciSalvaPrototipoMail(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalConfirmGestioneMailSalva").modal('hide');
        $("#modalGenericGestioneMail #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneMail").modal();
      }
    });
 }


function gestisciSalvaPrototipoMail(response){
        if (response.result == true) {
          idMailSalvata = response.prototipoMailSalvato.id;
          $("#modalGenericGestioneMailModalRicerca #messaggio").text("Operazione conclusa con successo!");
          $("#modalGenericGestioneMailModalRicerca").modal();
        } else {
          $("#modalGenericGestioneMail #messaggio").text(response.descrizioneErrore);
          $("#modalGenericGestioneMail").modal();
        }
}

function apriModaleDiDettaglioMailTemplate(idMail){
    $("#modificaMailModal #titolo").html("Dettaglio Mail");
    $("#modificaMailModal #buttons").html(divButtons); //prima setto l html con i pulsanti perche nel metodo dopo fa il click del reset altrimenti non lo troverebbe
    let mail = mailList.find(x => x.id == idMail);
    if(mail != null && mail != undefined){
           setDettaglioMailModal(mail);
    }
    $("#modificaMailModal #buttons").html("");
    var selectorAggiungiCCNdiv = document.querySelector("#modificaMailModal #aggiungiCCNdiv");
    selectorAggiungiCCNdiv.classList.add("d-none");
    $("#modificaMailModal").modal();
}

function setDettaglioMailModal(mail) {
      $("#modificaMailModal #btnReset").click();
      $("#modificaMailModal #txtAlias").val(mail.alias);
      $("#modificaMailModal #txtDestinatariA").val(mail.destinatarioMailA);
      $("#modificaMailModal #txtDestinatariCC").val(mail.destinatarioMailCC);
      $("#modificaMailModal #txtDestinatariCCN").val(mail.destinatarioMailCCN);
      $("#modificaMailModal #txtOggetto").val(mail.oggetto);
      $("#modificaMailModal #txtTesto").val(mail.testo);
      $("#modificaMailModal #txtNote").val(mail.note);
      showAggiungiCCN(mail);
      //serve per mostrare o no il pulsante per aggiungere ccn e mostrare l input ccn
}

function showAggiungiCCN(mail) {
    var selectorAggiungiCCNdiv = document.querySelector("#modificaMailModal #aggiungiCCNdiv");
    var selectorDivCCN = document.querySelector("#modificaMailModal #divCCN");
    if (mail.destinatarioMailCCN != null && mail.destinatarioMailCCN != "") {
        selectorAggiungiCCNdiv.classList.add("d-none");
        selectorDivCCN.classList.remove("d-none");
    } else {
        selectorAggiungiCCNdiv.classList.remove("d-none");
        selectorDivCCN.classList.add("d-none");
    }
}


function apriModaleModificaMailTemplate(idMailTemplate){
    $("#modificaMailModal #titolo").html("Dettaglio Mail")
    $("#modificaMailModal #buttons").html(divButtons);
     let mail = mailList.find(x => x.id == idMailTemplate);
     if(mail != null && mail != undefined){
        setDettaglioMailModal(mail);
        $("#modificaMailModal").modal();
     }
}


function apriModaleEliminaMailTemplate(idTemplate){
    idMailDaEliminare = idTemplate;
    $("#modalConfirmGestioneMailElimina #messaggio").text("Si desidera eliminare la mail?")
    $("#modalConfirmGestioneMailElimina").modal();
}


function eliminaPrototipoMail() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/prototipoMail/eliminaPrototipoMailById",
      data: {
        "id": idMailDaEliminare
      },
      success: function(response) {
        spinnerShowOff();
        gestisciEliminaMailTemplate(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalConfirmGestioneMailElimina").modal('hide');
        $("#modalGenericGestioneMail #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneMail").modal();
      }
    });
}


function gestisciEliminaMailTemplate(response){
        $("#modalConfirmGestioneMailElimina").modal('hide');
        if (response.result == true) {
          $("#modalGenericGestioneMailModalRicerca #messaggio").text("Operazione conclusa con successo!");
          $("#modalGenericGestioneMailModalRicerca").modal();
        } else {
             if(response.descrizioneErrore.includes("non eliminabile")){
                $("#modalGenericGestioneMail #messaggio").text("La Mail non è eliminabile perchè associata ad 1 o più Attività.");
                $("#modalGenericGestioneMail").modal();
             }
             else{
              idMailSalvata = null; //perche cosi riuso la modale che quando salvo ricarica la pagina
              $("#modalGenericGestioneMail #messaggio").text(response.descrizioneErrore);
              $("#modalGenericGestioneMail").modal();
            }
        }
}


function apriModaleDiRicercaDestinatariMail(){
    resetModalRicercaDestinatari();
    // caricaDivDestinatari();
    document.querySelector("#caricaDestinatariModal #divFooter").hidden = true;
    aggiungiDestinatarioAFlag = true;
    $("#modificaMailModal").modal("hide");
    $("#caricaDestinatariModal").modal();
}


function apriModaleDiRicercaDestinatariCCMail(){
    resetModalRicercaDestinatari();
    // caricaDivDestinatariCC();
    document.querySelector("#caricaDestinatariModal #divFooter").hidden = true;
    aggiungiDestinatarioCCFlag = true;
    $("#modificaMailModal").modal("hide");
    $("#caricaDestinatariModal").modal();
}

function apriModaleDiRicercaDestinatariCCNMail(){
    resetModalRicercaDestinatari();
    // caricaDivDestinatariCCN();
    document.querySelector("#caricaDestinatariModal #divFooter").hidden = true;
    aggiungiDestinatarioCCNFlag = true;
    $("#modificaMailModal").modal("hide");
    $("#caricaDestinatariModal").modal();
}

  //resetta la modale ricerca destinatari
 function resetModalRicercaDestinatari() {
    openAccordionRicercaDestinatari();
    resetDestinatariFlag();
    $("#ricercaDestinatari #btnReset").click();
    $("#caricaDestinatariModal #divTableDestinatari").html("");
    $("#caricaDestinatariModal #divNessunDestinatario").html("");
 }


function resetDestinatariFlag() {
    aggiungiDestinatarioAFlag = false;
    aggiungiDestinatarioCCFlag = false;
    aggiungiDestinatarioCCNFlag = false;
}


function openAccordionRicercaDestinatari() {
    document.querySelector("#collapse-ricerca-destinatari").classList.add("show");
    $("#ricercaDestinatari #btnAccordion").attr("aria-expanded", "true");
}


function chiudiModaleDiRicercaDestinatariMail(){
    $("#caricaDestinatariModal").modal("hide");
    $("#modificaMailModal").modal();
}


function resettaCampiModaleDiRicercaDestinatari(){
    $("#ricercaDestinatari #txtAlias").val("");
    $("#ricercaDestinatari #txtNominativo").val("");
    $("#ricercaDestinatari #txtIndirizzoMail").val("");
}


function inizializzaRicercaDestinatari(){
    paginaCorrenteRicercaDestinatari = 1;
    ricercaDestinatari();
}


function ricercaDestinatari() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/destinatarioMail/ricercaDestinatari",
      data: {
        "alias": $("#ricercaDestinatari #txtAlias").val(),
        "nominativo": $("#ricercaDestinatari #txtNominativo").val(),
        "indirizzoMail": $("#ricercaDestinatari #txtIndirizzoMail").val(),
        "paginaCorrente": paginaCorrenteRicercaDestinatari,
        "numeroElementiPerPagina": elementiPerPaginaSelezionatiRicercaDestinatari
      },
      success: function(response) {
        spinnerShowOff();
        gestisciRicercaDestinatariMail(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestioneDestinatari #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneDestinatari").modal();
      }
    });
}


function gestisciRicercaDestinatariMail(response){
   if (response.result == true) {
       destinatariList = response.destinatariList;
       changeTableDestinatari(response.countDestinatariTotali);
       document.querySelector("#caricaDestinatariModal #divFooter").hidden = false;
   } else {
       $("#modalGenericGestioneDestinatari #messaggio").text(response.descrizioneErrore);
       $("#modalGenericGestioneDestinatari").modal();
   }
}


function changeTableDestinatari(countDestinatariTotali) {
    let htmlTable = creaStrutturaTabellaDestinatari();
    htmlTable = inserisciDestinatariEstrattiNellaTabella(countDestinatariTotali,htmlTable);
    return htmlTable;
}


function creaStrutturaTabellaDestinatari(){
    $("#caricaDestinatariModal #divTableDestinatari").html("");
    $("#caricaDestinatariModal #divNessunDestinatario").html("");
    var htmlTable = "<div class='col-md-12'><table id='tableDestinatari' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th style='width: 25%;'>Alias</th><th style='width: 25%;'>Nominativo</th><th style='width: 25%;'>Indirizzo Mail</th><th style='width: 25%;'>Azioni</th></tr></thead><tbody></tbody></table></div><div id='paginazioneRicercaDestinatari' class='col-md-12'></div>";
    $("#caricaDestinatariModal #divTableDestinatari").append(htmlTable);
    htmlTable = "";
    return htmlTable;
}


function inserisciDestinatariEstrattiNellaTabella(countDestinatariTotali,htmlTable){
    let checked = "";

    if (destinatariList != null) {
      destinatariList.forEach((item, index) => {
        htmlTable = htmlTable + "<tr><td style='width: 25%;'>" + (item.alias != null ? item.alias : "") + "</td><td style='width: 25%;'>" + (item.nominativo != null ? item.nominativo : "") + "</td><td style='width: 25%;'>" + (item.indirizzoMail != null ? item.indirizzoMail : "") + "</td>";

        //checkbox
        if (aggiungiDestinatarioAFlag) { //metto le mail selezionate nell input corrispondente
            const destinatariCCVal = $("#modificaMailModal #txtDestinatariA").val() || '';  // Assicurati che .val() non sia undefined
            checked = destinatariCCVal.includes(item.indirizzoMail) ? "checked" : ""
        } else if (aggiungiDestinatarioCCFlag) {
            const destinatariCCVal = $("#modificaMailModal #txtDestinatariCC").val() || '';  // Assicurati che .val() non sia undefined
            checked = destinatariCCVal.includes(item.indirizzoMail) ? "checked" : ""
        } else if (aggiungiDestinatarioCCNFlag) {
            const destinatariCCVal = $("#modificaMailModal #txtDestinatariCCN").val() || '';  // Assicurati che .val() non sia undefined
            checked = destinatariCCVal.includes(item.indirizzoMail) ? "checked" : ""
        }
        htmlTable = htmlTable + "<td><input id='checkbox-" + item.id + "' type='checkbox' data-mail='" + item.indirizzoMail + "'" + checked + "></td>";

        htmlTable = htmlTable + "</tr>";
      });
      $("#caricaDestinatariModal #tableDestinatari").find('tbody').append(htmlTable);
      caricaPaginazioneConDestinatari(countDestinatariTotali);
    } else {
      htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divNessunDestinatario'><label id='lblNessunaDestinatario' class='font-weight-bold w-100'>Non sono presenti indirizzi mail</label></div></div>";
      $("#caricaDestinatariModal #divTableDestinatari").append(htmlTable);
    }
   return htmlTable;
}


function caricaPaginazioneConDestinatari(countDestinatariTotali){
      $("#caricaDestinatariModal #paginazioneRicercaDestinatari").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
        'listSize': countDestinatariTotali,
        'paginaCorrente': paginaCorrenteRicercaDestinatari,
        'elementiPerPaginaSelezionati': elementiPerPaginaSelezionatiRicercaDestinatari,
        'idDivPaginazione': 'paginazioneRicercaDestinatari'
      });
}


function aggiungiDestinatariAlTemplate(){
    let mail = getAllSelectedMailFromRicercaDestinatario(); //prendo le mail selezionate
    verificaQualiMailAggiungereAlTemplate(mail);
    $("#caricaDestinatariModal").modal("hide");
    $("#modificaMailModal").modal();
}


function getAllSelectedMailFromRicercaDestinatario() {
    var mail = "";
    var boxes = $(":checkbox");
    for (let i = 0; i < boxes.length; i++) {
      if (boxes[i].checked) {
        mail = mail + boxes[i].attributes['data-mail'].nodeValue + ";";
      }
    }
    return mail;
}

function verificaQualiMailAggiungereAlTemplate(mail){
    if (mail == null || mail == "") {
     apriModaleSelezionaAlmenoUnDestinatario();
    }
    else {
      //ora gli aggiungo nella corrispettiva input pero devo eliminare i doppioni
      if (aggiungiDestinatarioAFlag) { //metto le mail selezionate nell input corrispondente
         aggiungiDestinatariSelezionati(mail);
      } else if (aggiungiDestinatarioCCFlag) {
         aggiungiDestinatariCCSelezionati(mail);
      } else if (aggiungiDestinatarioCCNFlag) {
         aggiungiDestinatariCCNSelezionati(mail);
      }
    }
}


function apriModaleSelezionaAlmenoUnDestinatario(){
      $("#modalGenericGestioneMailRiapricaricaDestinatariModal #messaggio").text("Selezionare almeno un destinatario");
      $("#modalGenericGestioneMailRiapricaricaDestinatariModal").modal();
      $("#caricaDestinatariModal").modal("hide");
}

function aggiungiDestinatariSelezionati(mail){
     mail = mail + $("#modificaMailModal #txtDestinatariA").val();
     mail = Array.from(new Set(mail.split(";"))).toString().replaceAll(",", ";");
     $("#modificaMailModal #txtDestinatariA").val(mail);
}

function aggiungiDestinatariCCSelezionati(mail){
     mail = mail + $("#modificaMailModal #txtDestinatariCC").val();
     mail = Array.from(new Set(mail.split(";"))).toString().replaceAll(",", ";");
     $("#modificaMailModal #txtDestinatariCC").val(mail);
}


function aggiungiDestinatariCCNSelezionati(mail){
     mail = mail + $("#modificaMailModal #txtDestinatariCCN").val();
     mail = Array.from(new Set(mail.split(";"))).toString().replaceAll(",", ";");
     $("#modificaMailModal #txtDestinatariCCN").val(mail);
}


function mostraPrimaPaginaTemplates(dataLabel){
    paginaCorrenteRicercaMail = dataLabel;
    ricercaMailTemplate(null);
}


function mostraPaginaPrecedenteTemplates(){
    if (+paginaCorrenteRicercaMail - 1 > 0) {
      paginaCorrenteRicercaMail = +paginaCorrenteRicercaMail - 1;
      ricercaMailTemplate(null);
    }
}


function mostraPaginaSuccessivaTemplates(numeroPagineTotali){
    if (+paginaCorrenteRicercaMail + 1 <= +numeroPagineTotali) {
      paginaCorrenteRicercaMail = +paginaCorrenteRicercaMail + 1;
      ricercaMailTemplate(null);
    }
}


function mostraUltimaPaginaTemplates(dataLabel){
    paginaCorrenteRicercaMail = dataLabel;
    ricercaMailTemplate(null);
}


function cambiaPaginaTemplates(numeroPagineTotali){
    let value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +numeroPagineTotali) {
      paginaCorrenteRicercaMail = +value;
      ricercaMailTemplate(null);
    }
}

function selezionaPrimaPaginaDestinatari(dataLabel){
    paginaCorrenteRicercaDestinatari = dataLabel;
    ricercaDestinatari();
}

function selezionaPaginaPrecedenteDestinatari(){
    if (+paginaCorrenteRicercaDestinatari - 1 > 0) {
      paginaCorrenteRicercaDestinatari = +paginaCorrenteRicercaDestinatari - 1;
      ricercaDestinatari();
    }
}

function selezionaPaginaSuccessivaDestinatari(numeroPagineTotali){
    if (+paginaCorrenteRicercaDestinatari + 1 <= +numeroPagineTotali) {
      paginaCorrenteRicercaDestinatari = +paginaCorrenteRicercaDestinatari + 1;
      ricercaDestinatari();
    }
}

function selezionaUltimaPaginaDestinatari(dataLabel){
    paginaCorrenteRicercaDestinatari = dataLabel;
    ricercaDestinatari();
}

function selezionaNumeroDestinatariPerPagina(dataLabel){
    if (elementiPerPaginaSelezionatiRicercaDestinatari != dataLabel) {
      paginaCorrenteRicercaDestinatari = 1;
      elementiPerPaginaSelezionatiRicercaDestinatari = dataLabel;
      ricercaDestinatari();
    }
}

function cambioPaginaDestinatari(numeroPagineTotali){
    let value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +numeroPagineTotali) {
      paginaCorrenteRicercaDestinatari = +value;
      ricercaDestinatari();
    }
}

function selezionaNumeroTemplatesPerPagina(dataLabel){
    if (elementiPerPaginaSelezionatiRicercaMail != dataLabel) {
      paginaCorrenteRicercaMail = 1;
      elementiPerPaginaSelezionatiRicercaMail = dataLabel;
      ricercaMailTemplate(null);
    }
}

function gestisciEventiClickSuiPulsanti(){

  $("#gestioneMail #ricercaMail #btnReset").click(function() {
    resettaCampiRicercaMailTemplate();
  });

  $("#gestioneMail #ricercaMail #btnCerca").click(function() {
    cliccaSulTastoCercaMailTemplate();
  });

  $("#gestioneMail #btnAggiungiPrototipoMail").click(function() {
     apriModalePerCreareUnNuovoMailTemplate();
  });

  $(document).on('click', '#modificaMailModal #btnReset', function() {
    resettaCampiModaleDiCreazioneNuovoTemplate();
  });

  //aggiungi CCN
  $(document).on('click', '#modificaMailModal #aggiungiCCN', function() {
     aggiungiCampoCCNSullaModale();
  });

  $(document).on('click', '#modificaMailModal #btnSalva', function() {
     apriModalePerSalvataggio();
  });

  //btn close riapre la modale
  $(document).on('click', '#modalGenericGestioneMailRiapriModificaMailModal #btnClose', function() {
    $("#modificaMailModal").modal();
  });

  //btn conferma della modale
  $(document).on('click', '#modalConfirmGestioneMailSalva #btnConferma', function() {
    salvaPrototipoMail();
  });

  //btn close della modale che compare una volta effettuato il salvataggio
  $(document).on('click', '#modalGenericGestioneMailModalRicerca #btnClose', function() {
    ricercaMailTemplate(idMailSalvata);
  });

  //btn dettaglio
  $(document).on('click', '#gestioneMail .btnDettaglioMail', function() {
    apriModaleDiDettaglioMailTemplate(this.getAttribute('data-id'));
  });

  //btn modifica
  $(document).on('click', '#gestioneMail .btnModificaMail', function() {
    apriModaleModificaMailTemplate(this.getAttribute('data-id'));
  });

  //btn elimina
  $(document).on('click', '#gestioneMail .btnEliminaMail', function() {
    apriModaleEliminaMailTemplate(this.getAttribute('data-id'));
  });

  //btn conferma della modale che comparequando si elimina la mail
  $(document).on('click', '#modalConfirmGestioneMailElimina #btnConferma', function() {
    eliminaPrototipoMail();
  });

  //aggiungi destinatario a
  $(document).on('click', '#modificaMailModal #aggiungiDestinatarioA', function() {
    apriModaleDiRicercaDestinatariMail();
  });

  //aggiungi destinatario cc
  $(document).on('click', '#modificaMailModal #aggiungiDestinatarioCC', function() {
    apriModaleDiRicercaDestinatariCCMail();
  });

  //aggiungi destinatario ccn
  $(document).on('click', '#modificaMailModal #aggiungiDestinatarioCCN', function() {
    apriModaleDiRicercaDestinatariCCNMail();
  });

  //btn close modal aggiungi destinatario che deve riaprire la modal gestione mail modal
  $(document).on('click', '#caricaDestinatariModal .btnClose', function() {
    chiudiModaleDiRicercaDestinatariMail();
  });

  $("#ricercaDestinatari #btnReset").click(function() {
    resettaCampiModaleDiRicercaDestinatari();
  });

  $("#ricercaDestinatari #btnCerca").click(function() {
    inizializzaRicercaDestinatari();
  });

  $(document).on('click', '#caricaDestinatariModal #btnAggiungi', function() {
     aggiungiDestinatariAlTemplate();
  });

  //btn close riapre la modale aggiungi destinatari
  $(document).on('click', '#modalGenericGestioneMailRiapricaricaDestinatariModal #btnClose', function() {
    $("#caricaDestinatariModal").modal();
  });


  $(document).on('click', '#paginazioneRicercaMail .selezionaPaginaUno', function() {
    mostraPrimaPaginaTemplates(this.getAttribute('data-label'));
  });

  $(document).on('click', '#paginazioneRicercaMail .prevPage', function() {
    mostraPaginaPrecedenteTemplates();
  });

  $(document).on('click', '#paginazioneRicercaMail .selezionaPagina', function() {
    paginaCorrenteRicercaMail = this.getAttribute('data-label');
    ricercaMailTemplate(null);
  });

  $(document).on('click', '#paginazioneRicercaMail .nextPage', function() {
      mostraPaginaSuccessivaTemplates(this.getAttribute('data-numeroTotalePagine'));
  });

  $(document).on('click', '#paginazioneRicercaMail .selezionaUltimaPagina', function() {
    mostraUltimaPaginaTemplates(this.getAttribute('data-label'));
  });

  //click sul pulsante per selezionare gli elementi per pagina
  $(document).on('click', '#paginazioneRicercaMail .elementForPage', function() {
    selezionaNumeroTemplatesPerPagina(this.getAttribute('data-label'));
  });

  //on change input cambio pagina
  $(document).on('change', '#paginazioneRicercaMail .jumpToInput', function() {
     cambiaPaginaTemplates(this.getAttribute('data-numeroTotalePagine'));
  });

  //METODI PAGINAZIONE RICERCA DESTINATARI - INIZIO
  $(document).on('click', '#paginazioneRicercaDestinatari .selezionaPaginaUno', function() {
    selezionaPrimaPaginaDestinatari(this.getAttribute('data-label'));
  });

  $(document).on('click', '#paginazioneRicercaDestinatari .prevPage', function() {
    selezionaPaginaPrecedenteDestinatari();
  });

  $(document).on('click', '#paginazioneRicercaDestinatari .selezionaPagina', function() {
    paginaCorrenteRicercaDestinatari = this.getAttribute('data-label');
    ricercaDestinatari();
  });

  $(document).on('click', '#paginazioneRicercaDestinatari .nextPage', function() {
    selezionaPaginaSuccessivaDestinatari(this.getAttribute('data-numeroTotalePagine'));
  });

  $(document).on('click', '#paginazioneRicercaDestinatari .selezionaUltimaPagina', function() {
    selezionaUltimaPaginaDestinatari(this.getAttribute('data-label'));
  });

  //click sul pulsante per selezionare gli elementi per pagina
  $(document).on('click', '#paginazioneRicercaDestinatari .elementForPage', function() {
    selezionaNumeroDestinatariPerPagina(this.getAttribute('data-label'));
  });

  //on change input cambio pagina
  $(document).on('change', '#paginazioneRicercaDestinatari .jumpToInput', function() {
    cambioPaginaDestinatari(this.getAttribute('data-numeroTotalePagine'));
  });

}

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {inizializzaVariabiliPerPagina, resettaCampiRicercaMailTemplate, cliccaSulTastoCercaMailTemplate,
                      gestisciRicercaMailTemplate, ricercaMailTemplate, creaStrutturaTabellaMailTemplate, inserisciSezioneNessunaMail,
                      caricaTabellaConPaginazione, inserisciSezioneConTemplatesEstratti, aggiungiListaMailTemplate,
                      apriModalePerCreareUnNuovoMailTemplate, resettaCampiModaleDiCreazioneNuovoTemplate, aggiungiCampoCCNSullaModale,
                      apriModalePerSalvataggio, gestisciSalvaPrototipoMail, salvaPrototipoMail, apriModaleDiDettaglioMailTemplate,
                      showAggiungiCCN, setDettaglioMailModal, apriModaleModificaMailTemplate, apriModaleEliminaMailTemplate,
                      gestisciEliminaMailTemplate, eliminaPrototipoMail, apriModaleDiRicercaDestinatariMail, openAccordionRicercaDestinatari,
                      resetDestinatariFlag, resetModalRicercaDestinatari, apriModaleDiRicercaDestinatariCCMail, apriModaleDiRicercaDestinatariCCNMail,
                      chiudiModaleDiRicercaDestinatariMail, resettaCampiModaleDiRicercaDestinatari, caricaPaginazioneConDestinatari,
                      inserisciDestinatariEstrattiNellaTabella, creaStrutturaTabellaDestinatari, changeTableDestinatari, gestisciRicercaDestinatariMail,
                      ricercaDestinatari, getAllSelectedMailFromRicercaDestinatario, apriModaleSelezionaAlmenoUnDestinatario,
                      aggiungiDestinatariSelezionati, aggiungiDestinatariCCSelezionati,aggiungiDestinatariCCNSelezionati,
                      verificaQualiMailAggiungereAlTemplate, aggiungiDestinatariAlTemplate, mostraPrimaPaginaTemplates,
                      mostraPaginaPrecedenteTemplates, mostraPaginaSuccessivaTemplates, mostraUltimaPaginaTemplates, cambiaPaginaTemplates,
                      selezionaPrimaPaginaDestinatari, selezionaPaginaPrecedenteDestinatari, selezionaPaginaSuccessivaDestinatari,
                      selezionaUltimaPaginaDestinatari, selezionaNumeroDestinatariPerPagina, selezionaNumeroTemplatesPerPagina,
                      cambioPaginaDestinatari, gestisciEventiClickSuiPulsanti, inizializzaRicercaDestinatari};
}