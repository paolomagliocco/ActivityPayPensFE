let filesArray;
let indexFile; //serve come indice quando creo il button elimina
let mailList;

//servono per la modale carica destinatario
let aggiungiDestinatarioAFlag;
let aggiungiDestinatarioCCFlag;
let aggiungiDestinatarioCCNFlag;
let destinatariList;

  //paginazione ricerca destinatari
let paginaCorrenteRicercaDestinatari;
let elementiPerPaginaSelezionatiRicercaDestinatari;

  //paginazione ricerca mail
let paginaCorrenteRicercaMail;
let elementiPerPaginaSelezionatiRicercaMail;


$(document).ready(function() {

  gestisciEventiClickSuiPulsanti();
  inizializzaVariabiliPerPagina();
});



/* ---------------------------------------- METODI FUORI DAL READY -------------------------------*/

function inizializzaVariabiliPerPagina(){
  filesArray = [];
  indexFile = 0; //serve come indice quando creo il button elimina

  //servono per la modale carica destinatario
  aggiungiDestinatarioAFlag = false;
  aggiungiDestinatarioCCFlag = false;
  aggiungiDestinatarioCCNFlag = false;

  //paginazione ricerca destinatari
  paginaCorrenteRicercaDestinatari = 1;
  elementiPerPaginaSelezionatiRicercaDestinatari = 25;

  //paginazione ricerca mail
  paginaCorrenteRicercaMail = 1;
  elementiPerPaginaSelezionatiRicercaMail = 25;
}


function resettaCampiRicercaPrototipoMail(){
    $("#modalInvioMail #txtDestinatariA").val("");
    $("#modalInvioMail #txtDestinatariCC").val("");
    $("#modalInvioMail #txtDestinatariCCN").val("");
    $("#modalInvioMail #txtOggetto").val("");
    $("#modalInvioMail #txtTesto").val("");
    //reset file
    document.querySelector("#modalInvioMail #btnCaricaAllegato").value = null;
    $("#modalInvioMail #divElencoFile").html("");
    filesArray = [];
}


function apriDivAggiungiDestinatariCCNDiModalInvio(){
  let selectorAggiungiCCNdiv = document.querySelector("#modalInvioMail #aggiungiCCNdiv");
  selectorAggiungiCCNdiv.classList.add("d-none");
  let selectorDivCCN = document.querySelector("#modalInvioMail #divCCN");
  selectorDivCCN.classList.remove("d-none");
}

function caricaAllegatoNellaMail(){
    filesArray.push(document.querySelector("#btnCaricaAllegato").files[0]);
    var html = htmlElencoFileUnderBtnUpload();
    $("#modalInvioMail #divElencoFile").append(html);
    indexFile = indexFile + 1;
}

  function htmlElencoFileUnderBtnUpload() {
    return "<div id='divAllegato-" + indexFile + "' class='row'>" +
      "<div class='col-xl-12'>" +
      "<span>" + document.querySelector("#btnCaricaAllegato").files[0].name + " - Dimensione: " +
       getDimensioneFile(document.querySelector("#btnCaricaAllegato").files[0].size) +
      "<span title='Elimina'>" +
      "<svg id='btnDelete-" + indexFile + "' data-index='" + indexFile + "' data-nomefile='" +
       document.querySelector("#btnCaricaAllegato").files[0].name + "' class='icon icon-sm icon-danger btnDelete cursorPointer'>" +
      "<use xlink:href='" + CONTEXT_PATH + "svg/sprite.svg#it-delete'></use>" +
      "</svg>" +
      "</span>" +
      "</span>" +
      "</div>" +
      "</div>";
  }


function rimuoviFileAllegatoDallaMail(dataIndex, dataNomefile){
    //elimino il file dall array
    let objectIndex = filesArray.findIndex((obj) => obj.name === dataNomefile);
    if (objectIndex > -1) {
      filesArray.splice(objectIndex, 1);
    }
    //ripulisco il div
    $("#divAllegato-" + dataIndex).html("");
}


function apriModaleInviaMail(){
    if ($("#modalConfirmInvioMail #txtDestinatariA").val() != "" && $("#modalConfirmInvioMail #txtOggetto").val() != ""
     && $("#modalConfirmInvioMail #txtTesto").val() != "") {
      $("#modalConfirmInvioMail #messaggio").text("Si desidera inviare la mail?")
      $("#modalConfirmInvioMail").modal();
      $("#modalInvioMail").modal("hide");
    } else {
      $("#modalGenericInvioMailRiapriModalInvioMail #messaggio").text("Compilare tutti i campi obbligatori");
      $("#modalGenericInvioMailRiapriModalInvioMail").modal();
      $("#modalInvioMail").modal("hide");
    }
}


function inviaMail(){
    spinnerShowOn();
    let datiFormattati = creaFormattaValoriDeiCampiMail();

    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/prototipoMail/inviaMail",
      enctype: 'multipart/form-data',
      data: datiFormattati,
      processData: false,
      contentType: false,
      success: function(response) {
        spinnerShowOff();
        gestisciInviaMail(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericInvioMailRiapriModalInvioMail #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericInvioMailRiapriModalInvioMail").modal();
        $("#modalInvioMail").modal("hide");
        $("#modalConfirmInvioMail").modal("hide");
      }
    });
}


function creaFormattaValoriDeiCampiMail(){
    let formData = new FormData();
    if (filesArray != null && filesArray.length > 0) {
      filesArray.forEach((item, index) => {
        formData.append("files", item);
      });
    }
    formData.append('destinatariA', $("#modalInvioMail #txtDestinatariA").val());
    formData.append('destinatariCC', $("#modalInvioMail #txtDestinatariCC").val());
    formData.append('destinatariCCN', $("#modalInvioMail #txtDestinatariCCN").val());
    formData.append('oggetto', $("#modalInvioMail #txtOggetto").val());
    formData.append('testo', $("#modalInvioMail #txtTesto").val());

    return formData;
}


function gestisciInviaMail(response){
   if (response.result == true) {
      $("#modalGenericInvioMail #messaggio").text("Operazione eseguita con successo");
      $("#modalGenericInvioMail").modal();
   } else {
      $("#modalGenericInvioMailRiapriModalInvioMail #messaggio").text(response.descrizioneErrore);
      $("#modalGenericInvioMailRiapriModalInvioMail").modal();
   }
   $("#modalInvioMail").modal("hide");
   $("#modalConfirmInvioMail").modal("hide");
}


function riapriModaleInvioMail(){
    $("#modalInvioMail").modal();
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

//resetta la modale ricerca destinatari
function resetModalRicercaDestinatari() {
    openAccordionRicercaDestinatari();
    resetDestinatariFlag();
    $("#ricercaDestinatari #btnReset").click();
    document.querySelector("#caricaDestinatariModal #divFooter").hidden = true;
    $("#caricaDestinatariModal #divTableDestinatari").html("");
    $("#caricaDestinatariModal #divNessunDestinatario").html("");
}

function aggiungiDestinatarioA(){
   resetModalRicercaDestinatari();
   aggiungiDestinatarioAFlag = true;
   $("#modalInvioMail").modal("hide");
   $("#caricaDestinatariModal").modal();
}

function aggiungiDestinatarioCC(){
   resetModalRicercaDestinatari();
   aggiungiDestinatarioCCFlag = true;
   $("#modalInvioMail").modal("hide");
   $("#caricaDestinatariModal").modal();
}

function aggiungiDestinatarioCCN(){
   resetModalRicercaDestinatari();
   aggiungiDestinatarioCCNFlag = true;
   $("#modalInvioMail").modal("hide");
   $("#caricaDestinatariModal").modal();
}

function chiudiModaleCaricaDestinatari(){
    $("#caricaDestinatariModal").modal("hide");
    $("#modalInvioMail").modal();
}

function resettaCampiDiRicercaDestinatari(){
    $("#ricercaDestinatari #txtAlias").val("");
    $("#ricercaDestinatari #txtNominativo").val("");
    $("#ricercaDestinatari #txtIndirizzoMail").val("");
}

function iniziaRicercaDestinatari(){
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
        gestisciRicercaDestinatari(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestioneDestinatari #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneDestinatari").modal();
      }
    });
  }

 function gestisciRicercaDestinatari(response){
    if (response.result == true) {
        changeTableDestinatari(response.destinatariList, response.countDestinatariTotali);
        document.querySelector("#caricaDestinatariModal #divFooter").hidden = false;
    } else {
        $("#modalGenericGestioneDestinatari #messaggio").text(response.descrizioneErrore);
        $("#modalGenericGestioneDestinatari").modal();
    }
 }


function changeTableDestinatari(listaDestinatari, countDestinatariTotali) {
     let htmlTable = "";
     let checked = "";
     htmlTable = creaStrutturaTabellaDestinatariVuota(listaDestinatari);
     inserisciDestinatariNellaTabella(htmlTable, countDestinatariTotali);
     return htmlTable;
}

function creaStrutturaTabellaDestinatariVuota(listaDestinatari){
     destinatariList = listaDestinatari;
     $("#caricaDestinatariModal #divTableDestinatari").html("");
     $("#caricaDestinatariModal #divNessunDestinatario").html("");
     var htmlTable = "<div class='col-md-12'><table id='tableDestinatari' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th style='width: 25%;'>Alias</th><th style='width: 25%;'>Nominativo</th><th style='width: 25%;'>Indirizzo Mail</th><th style='width: 25%;'>Azioni</th></tr></thead><tbody></tbody></table></div><div id='paginazioneRicercaDestinatari' class='col-md-12'></div>";
     $("#caricaDestinatariModal #divTableDestinatari").append(htmlTable);
     htmlTable = "";
     return htmlTable;
}

function inserisciDestinatariNellaTabella(htmlTable,countDestinatariTotali){
     if (destinatariList != null) {
       destinatariList.forEach((item, index) => {
         htmlTable = htmlTable + "<tr><td style='width: 25%;'>" + (item.alias != null ? item.alias : "") + "</td><td style='width: 25%;'>" + (item.nominativo != null ? item.nominativo : "") + "</td><td style='width: 25%;'>" + (item.indirizzoMail != null ? item.indirizzoMail : "") + "</td>";

         //checkbox
         if (aggiungiDestinatarioAFlag) { //metto le mail selezionate nell input corrispondente
           checked = $("#modalInvioMail #txtDestinatariA").val().includes(item.indirizzoMail) ? "checked" : "";
         } else if (aggiungiDestinatarioCCFlag) {
           checked = $("#modalInvioMail #txtDestinatariCC").val().includes(item.indirizzoMail) ? "checked" : "";
         } else if (aggiungiDestinatarioCCNFlag) {
           checked = $("#modalInvioMail #txtDestinatariCCN").val().includes(item.indirizzoMail) ? "checked" : "";
         }
         htmlTable = htmlTable + "<td><input id='checkbox-" + item.id + "' type='checkbox' data-mail='" + item.indirizzoMail + "'" + checked + "></td>";

         htmlTable = htmlTable + "</tr>";
       });
       caricaTabellaDestinatari(htmlTable,countDestinatariTotali);
     } else {
       htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divNessunDestinatario'><label id='lblNessunaDestinatario' class='font-weight-bold w-100'>Non sono presenti indirizzi mail</label></div></div>";
       $("#caricaDestinatariModal #divTableDestinatari").append(htmlTable);
     }
     return htmlTable;
}


function caricaTabellaDestinatari(htmlTable,countDestinatariTotali){
    $("#caricaDestinatariModal #tableDestinatari").find('tbody').append(htmlTable);

    $("#caricaDestinatariModal #paginazioneRicercaDestinatari").load((window.location.origin + '/'
    + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
       'listSize': countDestinatariTotali,
       'paginaCorrente': paginaCorrenteRicercaDestinatari,
       'elementiPerPaginaSelezionati': elementiPerPaginaSelezionatiRicercaDestinatari,
       'idDivPaginazione': 'paginazioneRicercaDestinatari'
    });
    return htmlTable;
}


function selezionaInserisciDestinatariAllaMail(){
    var mail = getAllSelectedMailFromRicercaDestinatario(); //prendo le mail selezionate
    if (mail == null || mail == "") {
      mostraMessaggioSelezionaAlmenoUnDestinatario();
    } else {
      //ora gli aggiungo nella corrispettiva input pero devo eliminare i doppioni
      if (aggiungiDestinatarioAFlag) { //metto le mail selezionate nell input corrispondente
          inserisciDestinatariA(mail);
      } else if (aggiungiDestinatarioCCFlag) {
          inserisciDestinatariCC(mail);
      } else if (aggiungiDestinatarioCCNFlag) {
          inserisciDestinatariCCN(mail);
      }
      $("#caricaDestinatariModal").modal("hide");
      $("#modalInvioMail").modal();
    }
}


function getAllSelectedMailFromRicercaDestinatario() {
    var mail = "";
    var boxes = $("#caricaDestinatariModal :checkbox");
    for (let i = 0; i < boxes.length; i++) {
      if (boxes[i].checked) {
        mail = mail + boxes[i].attributes['data-mail'].nodeValue + ";";
      }
    }
    return mail;
}


function mostraMessaggioSelezionaAlmenoUnDestinatario(){
   $("#modalGenericInvioMailRiapricaricaDestinatariModal #messaggio").text("Selezionare almeno un destinatario");
   $("#modalGenericInvioMailRiapricaricaDestinatariModal").modal();
   $("#caricaDestinatariModal").modal("hide");
}

function inserisciDestinatariA(mail){
   mail = mail + $("#modalInvioMail #txtDestinatariA").val();
   mail = Array.from(new Set(mail.split(";"))).toString().replaceAll(",", ";");
   $("#modalInvioMail #txtDestinatariA").val(mail);
}

function inserisciDestinatariCC(mail){
    mail = mail + $("#modalInvioMail #txtDestinatariCC").val();
    mail = Array.from(new Set(mail.split(";"))).toString().replaceAll(",", ";");
    $("#modalInvioMail #txtDestinatariCC").val(mail);
}

function inserisciDestinatariCCN(mail){
     mail = mail + $("#modalInvioMail #txtDestinatariCCN").val();
     mail = Array.from(new Set(mail.split(";"))).toString().replaceAll(",", ";");
     $("#modalInvioMail #txtDestinatariCCN").val(mail);
}

function apriModaleRicercaTemplateEmail(){
    $("#divTableTemplateMail").html("");
    $("#divNessunaMail").html("");
    $("#ricercaMail #btnReset").click();
    document.querySelector("#caricaMailModal #divFooter").hidden = true;
    $("#modalInvioMail").modal("hide");
    $("#caricaMailModal").modal();
}


function chiudiModaleCaricaTemplate(){
   $("#caricaMailModal").modal("hide");
   $("#modalInvioMail").modal();
}


function resetCampiDiRicercaMailTemplate(){
    $("#caricaMailModal #ricercaMail #txtAlias").val("");
    $("#caricaMailModal #ricercaMail #txtOggetto").val("");
    $("#caricaMailModal #ricercaMail #txtTesto").val("");
}


function iniziaRicercaTemplateMail(){
    paginaCorrenteRicercaMail = 1;
    ricercaMail();
}


  function ricercaMail() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/prototipoMail/ricercaMail",
      data: {
        "alias": $("#ricercaMail #txtAlias").val(),
        "oggetto": $("#ricercaMail #txtOggetto").val(),
        "testo": $("#ricercaMail #txtTesto").val(),
        "paginaCorrente": paginaCorrenteRicercaMail,
        "numeroElementiPerPagina": elementiPerPaginaSelezionatiRicercaMail
      },
      success: function(response) {
        spinnerShowOff();
        gestisciRicercaMail(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestioneMail #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneMail").modal();
      }
    });
  }


function gestisciRicercaMail(response){
     if (response.result == true) {
        mailList = response.mailList;
        changeTableTemplateMail(mailList, response.countMailTotali);
        document.querySelector("#caricaMailModal #divFooter").hidden = false;
     } else {
        $("#modalGenericGestioneMail #messaggio").text(response.descrizioneErrore);
        $("#modalGenericGestioneMail").modal();
     }
}


function changeTableTemplateMail(mailList, countMailTotali) {
   creaStrutturaTabellaMailVuota();
   inserisciMailTemplateInTabella(mailList,countMailTotali);
}


function creaStrutturaTabellaMailVuota(){
   let htmlTable = "";
   $("#divTableTemplateMail").html("");
   $("#divNessunaMail").html("");
   htmlTable = "<div class='col-md-12'><table id='tableTemplateMail' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th style='width: 25%;'>Alias</th><th style='width: 25%;'>Oggetto</th><th style='width: 25%;'>Testo</th><th style='width: 25%;'>Azioni</th></tr></thead><tbody></tbody></table></div><div id='paginazioneRicercaMail' class='col-md-12'></div>";
   $("#divTableTemplateMail").append(htmlTable);
}


function inserisciMailTemplateInTabella(mailList,countMailTotali){
    let btnInfo = "";
    let checkbox = "";
    let htmlTable = "";

    if (mailList != null) {
      mailList.forEach((item, index) => {
      htmlTable = htmlTable + "<tr><td style='width: 25%;'>" + (item.alias != null ? item.alias : "") + "</td><td style='width: 25%;'>" + (item.oggetto != null ? item.oggetto : "") + "</td><td style='width: 25%;'>" + (item.testo != null ? item.testo : "") + "</td>";

        //btn info
        btnInfo = "<i id='btnDettaglioTemplateMail-" + index + "' class='btnDettaglioTemplateMail ml-1' title='Dettaglio Template Mail' data-id='" + item.id + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-info-circle'></use></svg></i>";

        //checkbox
        checkbox = "<input id='checkbox-" + item.id + "' type='checkbox' name='checkboxMail' class='checkboxMail ml-2' data-id='" + item.id + "'>";

        htmlTable = htmlTable + "<td style='width: 25%;'>" + btnInfo + checkbox + "</td>";

        htmlTable = htmlTable + "</tr>";
      });
      $("#tableTemplateMail").find('tbody').append(htmlTable);
      caricaTabellaMail(htmlTable,countMailTotali);
    } else {
      htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divNessunaMail'><label id='lblNessunaMail' class='font-weight-bold w-100'>Non sono presenti mail</label></div></div>";
      $("#gestioneMail #divTableTemplateMail").append(htmlTable);
    }
}


function caricaTabellaMail(htmlTable,countMailTotali){
   $("#paginazioneRicercaMail").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/')
   + "paginazione/paginazione.html", {
     'listSize': countMailTotali,
     'paginaCorrente': paginaCorrenteRicercaMail,
     'elementiPerPaginaSelezionati': elementiPerPaginaSelezionatiRicercaMail,
     'idDivPaginazione': 'paginazioneRicercaMail'
   });
   return htmlTable;
}


function apriModaleDettaglioMailTemplate(dataId){
    let mail = mailList.find(x => x.id == dataId);
    $("#modificaMailModal #titolo").html("Dettaglio Mail");
    //nascondo il pulsante aggiungi ccn
    var selectorAggiungiCCNdiv = document.querySelector("#modificaMailModal #aggiungiCCNdiv");
    selectorAggiungiCCNdiv.classList.add("d-none");
    setModalDettaglioMail(mail);
    $("#caricaMailModal").modal("hide");
    $("#modificaMailModal").modal();
}


function setModalDettaglioMail(mail) {
    settaCampiPrincipaliDettaglioMail(mail);

    var selectorAggiungiCCNdiv = document.querySelector("#modificaMailModal #aggiungiCCNdiv");
    var selectorDivCCN = document.querySelector("#modificaMailModal #divCCN");
    verificaValorizzazioneCampoCCN(mail, selectorAggiungiCCNdiv,selectorDivCCN);
}


function settaCampiPrincipaliDettaglioMail(mail){
    $("#modificaMailModal #txtAlias").val(mail.alias);
    $("#modificaMailModal #txtDestinatariA").val(mail.destinatarioMailA);
    $("#modificaMailModal #txtDestinatariCC").val(mail.destinatarioMailCC);
    $("#modificaMailModal #txtOggetto").val(mail.oggetto);
    $("#modificaMailModal #txtTesto").val(mail.testo);
    $("#modificaMailModal #txtNote").val(mail.note);
    $("#modificaMailModal #buttons").html("");
}


function verificaValorizzazioneCampoCCN(mail,selectorAggiungiCCNdiv,selectorDivCCN){
    if (mail.destinatarioMailCCN == null || mail.destinatarioMailCCN == "") {
      selectorAggiungiCCNdiv.classList.remove("d-none");
      selectorDivCCN.classList.add("d-none");
    } else {
      $("#modificaMailModal #txtDestinatariCCN").val(mail.destinatarioMailCCN);
      selectorAggiungiCCNdiv.classList.add("d-none");
      selectorDivCCN.classList.remove("d-none");
    }
}

function chiudiModaleDettaglioMail(){
    $("#modificaMailModal").modal("hide");
    $("#caricaMailModal").modal();
}

function selezionaTemplateDaAssociareAllaMail(elementoSelezionato){
    let checkboxes = document.getElementsByName('checkboxMail');
    checkboxes.forEach((item) => {
      if (item !== elementoSelezionato) item.checked = false;
    })
}

function aggiungiTemplateSelezionatoAllaMail(){
    let idTemplate = getSelectedIdCheckboxTemplateMail();
    if (idTemplate == null || idTemplate == "") {
      mostraMessaggioSelezionaAlmenoUnTemplate();
    } else {
      settaTemplateSceltoSullaMail(idTemplate);
    }
}

//restituisce l id del template mail selezionato nella tabella nella modale carica mail
function getSelectedIdCheckboxTemplateMail() {
    var id;
    var boxes = $("#caricaMailModal :checkbox");
    for (let i = 0; i < boxes.length; i++) {
      if (boxes[i].checked) {
        id = boxes[i].attributes['data-id'].nodeValue;
      }
    }
    return id;
}


function mostraMessaggioSelezionaAlmenoUnTemplate(){
    $("#modalGenericInvioMailRiapriModalCaricaMail #messaggio").text("Selezionare almeno un template");
    $("#modalGenericInvioMailRiapriModalCaricaMail").modal();
    $("#caricaMailModal").modal("hide");
}


function settaTemplateSceltoSullaMail(idTemplate){
      let mailTemplate = mailList.find(x => x.id == idTemplate);
      setModalInvioMail(mailTemplate);
      $("#caricaMailModal").modal("hide");
      $("#modalInvioMail").modal();
}


  function setModalInvioMail(mailTemplate) {
    aggiungiCampiDelTemplateSullaMail(mailTemplate);
    aggiungiEventualiDestinatariCCNSullaMail(mailTemplate);
  }

  function aggiungiCampiDelTemplateSullaMail(mailTemplate){
    $("#modalInvioMail #txtDestinatariA").val(mailTemplate.destinatarioMailA);
    $("#modalInvioMail #txtDestinatariCC").val(mailTemplate.destinatarioMailCC);
    $("#modalInvioMail #txtOggetto").val(mailTemplate.oggetto);
    $("#modalInvioMail #txtTesto").val(mailTemplate.testo);
  }

  function aggiungiEventualiDestinatariCCNSullaMail(mailTemplate){
    let selectorAggiungiCCNdiv = document.querySelector("#modalInvioMail #aggiungiCCNdiv");
    let selectorDivCCN = document.querySelector("#modalInvioMail #divCCN");
    if (mailTemplate.destinatarioMailCCN == null || mailTemplate.destinatarioMailCCN == "") {
      rimuoviSezioneCCNSullaMail(selectorAggiungiCCNdiv,selectorDivCCN,);
    } else {
      $("#modalInvioMail #txtDestinatariCCN").val(mailTemplate.destinatarioMailCCN);
      aggiungiSezioneCCNSullaMail(selectorAggiungiCCNdiv,selectorDivCCN);
    }
  }

function rimuoviSezioneCCNSullaMail(selectorAggiungiCCNdiv,selectorDivCCN){
     selectorAggiungiCCNdiv.classList.remove("d-none");
     selectorDivCCN.classList.add("d-none");
}


function aggiungiSezioneCCNSullaMail(selectorAggiungiCCNdiv,selectorDivCCN){
          selectorAggiungiCCNdiv.classList.add("d-none");
          selectorDivCCN.classList.remove("d-none");
}


function selezionaPaginaUnoMail(dataLabel){
    paginaCorrenteRicercaMail = dataLabel;
    ricercaMail();
}


function selezionaPaginaPrecedenteMail(){
    if (+paginaCorrenteRicercaMail - 1 > 0) {
      paginaCorrenteRicercaMail = +paginaCorrenteRicercaMail - 1;
      ricercaMail();
    }
}

function selezionaPaginaMail(dataLabel){
    paginaCorrenteRicercaMail = dataLabel;
    ricercaMail();
}


function selezionaPaginaSuccessivaMail(dataNumeroTotalePagine){
  if (+paginaCorrenteRicercaMail + 1 <= +dataNumeroTotalePagine) {
    paginaCorrenteRicercaMail = +paginaCorrenteRicercaMail + 1;
    ricercaMail();
  }
}

function selezionaUltimaPaginaMail(dataLabel){
    paginaCorrenteRicercaMail = dataLabel;
    ricercaMail();
}


function selezionaNumeroDiMailPerPagina(dataLabel){
    if (elementiPerPaginaSelezionatiRicercaMail != dataLabel) {
      paginaCorrenteRicercaMail = 1;
      elementiPerPaginaSelezionatiRicercaMail = dataLabel;
      ricercaMail();
    }
}

function jumpToInputMail(dataNumeroTotalePagine){
    let value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +dataNumeroTotalePagine) {
      paginaCorrenteRicercaMail = +value;
      ricercaMail();
    }
}

function selezionaPaginaUnoDestinatari(dataLabel){
    paginaCorrenteRicercaDestinatari = dataLabel;
    ricercaDestinatari();
}


function selezionaPaginaPrecedenteDestinatari(){
  if (+paginaCorrenteRicercaDestinatari - 1 > 0) {
     paginaCorrenteRicercaDestinatari = +paginaCorrenteRicercaDestinatari - 1;
     ricercaDestinatari();
  }
}


function selezionaPaginaDestinatari(dataLabel){
    paginaCorrenteRicercaDestinatari = dataLabel;
    ricercaDestinatari();
}


function selezionaPaginaSuccessivaDestinatari(dataMumeroTotalePagine){
   if (+paginaCorrenteRicercaDestinatari + 1 <= +dataMumeroTotalePagine) {
      paginaCorrenteRicercaDestinatari = +paginaCorrenteRicercaDestinatari + 1;
      ricercaDestinatari();
   }
}


function selezionaUltimaPaginaDestinatari(dataMumeroTotalePagine){
    paginaCorrenteRicercaDestinatari = dataMumeroTotalePagine;
    ricercaDestinatari();
}


function selezionaNumeroDiDestinatariPerPagina(dataLabel){
    if (elementiPerPaginaSelezionatiRicercaDestinatari != dataLabel) {
      paginaCorrenteRicercaDestinatari = 1;
      elementiPerPaginaSelezionatiRicercaDestinatari = dataLabel;
      ricercaDestinatari();
    }
}

function jumpToInputDestinatari(dataNumeroTotalePagine){
    let value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +dataNumeroTotalePagine) {
      paginaCorrenteRicercaDestinatari = +value;
      ricercaDestinatari();
    }
}


function gestisciEventiClickSuiPulsanti(){

 //btn reset
  $("#modalInvioMail #btnReset").click(function() {
    resettaCampiRicercaPrototipoMail();
  });

//btn AggiungiCCN
$("#modalInvioMail #aggiungiCCN").click(function() {
  apriDivAggiungiDestinatariCCNDiModalInvio();
});

  /* CARICAMENTO FILE - INIZIO */
  //quando il clicco sul pulsante per caricare il file cancello i file caricati precedentemente
  $(document).on('click', '#modalInvioMail #btnCaricaAllegato', function() {
    //    $("#btnDelete").click();
  });

  //quando si e caricato il file creo una riga con il nome del file caricato
  $(document).on('change', '#modalInvioMail #btnCaricaAllegato', function() {
    caricaAllegatoNellaMail();
  });

  //btnEliminaFile
  $(document).on('click', '.btnDelete', function() {
    rimuoviFileAllegatoDallaMail(this.getAttribute('data-index'), this.getAttribute('data-nomefile'));
  });


 $("#modalInvioMail #btnInvia").click(function() {
    apriModaleInviaMail();
  });

  $("#modalConfirmInvioMail #btnConferma").click(function() {
    inviaMail();
  });

  //btn close riapre la modale
  $("#modalGenericInvioMailRiapriModalInvioMail #btnClose").click(function() {
    riapriModaleInvioMail();
  });


  /* MODAL CARICA DESTINATARI - INIZIO */
  //aggiungi destinatario a
  $("#modalInvioMail #aggiungiDestinatarioA").click(function() {
  aggiungiDestinatarioA();
  });

  //aggiungi destinatario cc
  $(document).on('click', '#modalInvioMail #aggiungiDestinatarioCC', function() {
    aggiungiDestinatarioCC();
  });

  //aggiungi destinatario ccn
  $(document).on('click', '#modalInvioMail #aggiungiDestinatarioCCN', function() {
    aggiungiDestinatarioCCN();
  });


  //btn close modal aggiungi destinatario che deve riaprire la modal gestione mail modal
  $(document).on('click', '#caricaDestinatariModal .btnClose', function() {
   chiudiModaleCaricaDestinatari();
  });

  $("#ricercaDestinatari #btnReset").click(function() {
    resettaCampiDiRicercaDestinatari();
  });

  $("#ricercaDestinatari #btnCerca").click(function() {
    iniziaRicercaDestinatari();
  });


  $(document).on('click', '#caricaDestinatariModal #btnAggiungi', function() {
    selezionaInserisciDestinatariAllaMail();
  });


  //btn close riapre la modale aggiungi destinatari
  $(document).on('click', '#modalGenericInvioMailRiapricaricaDestinatariModal #btnClose', function() {
    $("#caricaDestinatariModal").modal();
  });


  $(document).on('click', '#modalInvioMail #btnCaricaTemplateMail', function() {
    apriModaleRicercaTemplateEmail();
  });

  //btn close modal carica mail
  $(document).on('click', '#caricaMailModal .btnClose', function() {
     chiudiModaleCaricaTemplate();
  });

  //btn reset
  $("#caricaMailModal #ricercaMail #btnReset").click(function() {
    resetCampiDiRicercaMailTemplate();
  });

  $("#ricercaMail #btnCerca").click(function() {
    iniziaRicercaTemplateMail();
  });


  //btn dettaglio template mail
  $(document).on('click', '#caricaMailModal .btnDettaglioTemplateMail', function() {
    apriModaleDettaglioMailTemplate(this.getAttribute('data-id'));
  });

  //btn close modal dettaglio mail
  $(document).on('click', '#modificaMailModal .btnClose', function() {
    chiudiModaleDettaglioMail();
  });

  //quando clicco su una checkbox devo dececcare tutte le altre, puo essere ceccata una sola checkbox alla volta
  $(document).on('click', '#caricaMailModal .checkboxMail', function() {
    selezionaTemplateDaAssociareAllaMail(this);
  });

  //btn seleziona template
  $(document).on('click', '#caricaMailModal #btnSeleziona', function() {
    aggiungiTemplateSelezionatoAllaMail();
  });

  //btn close riapre la modale
  $("#modalGenericInvioMailRiapriModalCaricaMail #btnClose").click(function() {
    $("#caricaMailModal").modal();
  });


  //METODI PAGINAZIONE RICERCA MAIL - INIZIO
  $(document).on('click', '#paginazioneRicercaMail .selezionaPaginaUno', function() {
    selezionaPaginaUnoMail(this.getAttribute('data-label'));
  });

  $(document).on('click', '#paginazioneRicercaMail .prevPage', function() {
    selezionaPaginaPrecedenteMail();
  });

  $(document).on('click', '#paginazioneRicercaMail .selezionaPagina', function() {
    selezionaPaginaMail(this.getAttribute('data-label'));
  });


  $(document).on('click', '#paginazioneRicercaMail .nextPage', function() {
   selezionaPaginaSuccessivaMail(this.getAttribute('data-numeroTotalePagine'));
  });

  $(document).on('click', '#paginazioneRicercaMail .selezionaUltimaPagina', function() {
    selezionaUltimaPaginaMail(this.getAttribute('data-label'));
  });

  //click sul pulsante per selezionare gli elementi per pagina
  $(document).on('click', '#paginazioneRicercaMail .elementForPage', function() {
    selezionaNumeroDiMailPerPagina(this.getAttribute('data-label'));
  });

  //on change input cambio pagina
  $(document).on('change', '#paginazioneRicercaMail .jumpToInput', function() {
   jumpToInputMail(this.getAttribute('data-numeroTotalePagine'));
  });


  //METODI PAGINAZIONE RICERCA DESTINATARI - INIZIO
  $(document).on('click', '#paginazioneRicercaDestinatari .selezionaPaginaUno', function() {
    selezionaPaginaUnoDestinatari(this.getAttribute('data-label'));
  });

  $(document).on('click', '#paginazioneRicercaDestinatari .prevPage', function() {
    selezionaPaginaPrecedenteDestinatari();
  });

  $(document).on('click', '#paginazioneRicercaDestinatari .selezionaPagina', function() {
     selezionaPaginaDestinatari(this.getAttribute('data-label'));
  });

  $(document).on('click', '#paginazioneRicercaDestinatari .nextPage', function() {
     selezionaPaginaSuccessivaDestinatari(this.getAttribute('data-numeroTotalePagine'));
  });

  $(document).on('click', '#paginazioneRicercaDestinatari .selezionaUltimaPagina', function() {
     selezionaUltimaPaginaDestinatari(this.getAttribute('data-numeroTotalePagine'));
  });

  //click sul pulsante per selezionare gli elementi per pagina
  $(document).on('click', '#paginazioneRicercaDestinatari .elementForPage', function() {
    selezionaNumeroDiDestinatariPerPagina(this.getAttribute('data-label'));
  });

  //on change input cambio pagina
  $(document).on('change', '#paginazioneRicercaDestinatari .jumpToInput', function() {
    jumpToInputDestinatari(this.getAttribute('data-numeroTotalePagine'));
  });

};

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {inizializzaVariabiliPerPagina, resettaCampiRicercaPrototipoMail, apriDivAggiungiDestinatariCCNDiModalInvio,
    htmlElencoFileUnderBtnUpload, caricaAllegatoNellaMail, rimuoviFileAllegatoDallaMail, riapriModaleInvioMail,apriModaleInviaMail,
    creaFormattaValoriDeiCampiMail, gestisciInviaMail, inviaMail, resetDestinatariFlag, openAccordionRicercaDestinatari,
    resetModalRicercaDestinatari, aggiungiDestinatarioA, aggiungiDestinatarioCC, aggiungiDestinatarioCCN, chiudiModaleCaricaDestinatari,
    resettaCampiDiRicercaDestinatari, caricaTabellaDestinatari, creaStrutturaTabellaDestinatariVuota, inserisciDestinatariNellaTabella,
    changeTableDestinatari, gestisciRicercaDestinatari, ricercaDestinatari, iniziaRicercaDestinatari, getAllSelectedMailFromRicercaDestinatario,
    mostraMessaggioSelezionaAlmenoUnDestinatario, inserisciDestinatariA, inserisciDestinatariCC, inserisciDestinatariCCN,
    selezionaInserisciDestinatariAllaMail, apriModaleRicercaTemplateEmail, chiudiModaleCaricaTemplate, resetCampiDiRicercaMailTemplate,
    caricaTabellaMail, creaStrutturaTabellaMailVuota, inserisciMailTemplateInTabella, changeTableTemplateMail, gestisciRicercaMail,ricercaMail,
    iniziaRicercaTemplateMail, verificaValorizzazioneCampoCCN, settaCampiPrincipaliDettaglioMail, setModalDettaglioMail,
    apriModaleDettaglioMailTemplate, chiudiModaleDettaglioMail, selezionaTemplateDaAssociareAllaMail, mostraMessaggioSelezionaAlmenoUnTemplate,
    aggiungiCampiDelTemplateSullaMail, rimuoviSezioneCCNSullaMail, aggiungiSezioneCCNSullaMail, aggiungiEventualiDestinatariCCNSullaMail,
    setModalInvioMail,settaTemplateSceltoSullaMail, getSelectedIdCheckboxTemplateMail, aggiungiTemplateSelezionatoAllaMail,
    selezionaPaginaUnoMail, selezionaPaginaPrecedenteMail, selezionaPaginaMail, selezionaPaginaSuccessivaMail, selezionaUltimaPaginaMail,
    selezionaNumeroDiMailPerPagina, jumpToInputMail, selezionaPaginaUnoDestinatari, selezionaPaginaPrecedenteDestinatari,
    selezionaPaginaDestinatari, selezionaPaginaSuccessivaDestinatari,selezionaUltimaPaginaDestinatari, selezionaNumeroDiDestinatariPerPagina,
    jumpToInputDestinatari, gestisciEventiClickSuiPulsanti};
}