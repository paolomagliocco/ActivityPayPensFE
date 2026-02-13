let attivitaList = ""; //serve per contenere le attivita cosi posso mostrare il dettaglio
let btnInfo = "";
let dataInizio = "";
let dataFine = "";

let ganttArrayPerSelezioneScadenze;
let idGanttSelezionato;

$(document).ready(function() {

  attivitaTimeline("6");

  /* Riempimento dinamico della select per la selezione dei Gantt */
  valorizzaLaSelezioneDeiGanttPerLTimeline();

 // sezioneTimeLine = $("#divTimeLine");
  gestisciEventiClickSuiPulsanti();

});


function gestisciEventiClickSuiPulsanti(){
  $("#btnSeiMesi").click(function() {
    resetDivTimeLine();
    attivitaTimeline("6");
    $("#timeLine #titolo").text("TIMELINE SEI MESI");
  });

  $("#btnUnAnno").click(function() {
    resetDivTimeLine();
    attivitaTimeline("12");
    $("#timeLine #titolo").text("TIMELINE ULTIMO ANNO");
  });

  $("#btnDueAnni").click(function() {
    resetDivTimeLine();
    attivitaTimeline("24");
    $("#timeLine #titolo").text("TIMELINE ULTIMI DUE ANNI");
  });

  $(document).on('click', '.btnLeggiAttivita', function() {
        let idAttivita =  this.getAttribute('data-id');
        let attivita = attivitaList.find(x => x.id == idAttivita);
        apriModaleDettaglioAttivita(attivita);
  });
}

function attivitaTimeline(numeroMesi) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/timeLine/attivitaTimeLine",
      data: {
        "idGantt": idGanttSelezionato,
        "numeroMesi": numeroMesi
      },
      success: function(response) {
      gestisciChiamataAttivitaTimeLine(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericTimeline #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericTimeline").modal();
      }
    });
}


function divTimeLine(timeLineAttivitaList) {
      let htmlDiv = "";
      htmlDiv = creaDivConLeVarieAttivita(timeLineAttivitaList);
      return htmlDiv;
}

function apriModaleDettaglioAttivita(attivita){
        // var attivita = attivitaList.find(x => x.id == idAttivita);
        var dataInizio = attivita.dataInizio != null ? attivita.dataInizio.substring(8, 10) + "/" +
         attivita.dataInizio.substring(5, 7) + "/" + attivita.dataInizio.substring(0, 4) + " " +
         attivita.dataInizio.substring(11, 13) + ":" + attivita.dataInizio.substring(14, 16) : "";
        var dataFine = attivita.dataFine != null ? attivita.dataFine.substring(8, 10) + "/" +
        attivita.dataFine.substring(5, 7) + "/" + attivita.dataFine.substring(0, 4) + " " +
        attivita.dataFine.substring(11, 13) + ":" + attivita.dataFine.substring(14, 16) : "";
        var dataModificaStato = attivita.dataModificaStato != null ? attivita.dataModificaStato.substring(8, 10)
        + "/" + attivita.dataModificaStato.substring(5, 7) + "/" + attivita.dataModificaStato.substring(0, 4) +
         " " + attivita.dataModificaStato.substring(11, 13) + ":" + attivita.dataModificaStato.substring(14, 16) : "";
        setModalDettaglioAttivita(attivita.xtipoStatoAttivita.descrizione, attivita.categoria,
        attivita.titolo, attivita.descrizione, dataInizio, dataFine, attivita.autore, attivita.gruppoLavoro,
        attivita.jobCollegati, attivita.estemporanea, dataModificaStato);
        return attivita;
}


function gestisciChiamataAttivitaTimeLine(response){
       let htmlDiv;
        spinnerShowOff();
        if (response.result == true) {
          attivitaList = response.dettaglioAttivitaList;
          htmlDiv = divTimeLine(response.timeLineAttivitaList);
          aggiungiAlDivHtmlConAttivita(htmlDiv);
         // $("#divTimeLine").append(htmlDiv);
        } else {
          $("#modalGenericTimeline #messaggio").text(response.descrizioneErrore);
          $("#modalGenericTimeline").modal();
        }
 return attivitaList;
}


function aggiungiAlDivHtmlConAttivita(htmlDiv){
   let sezioneTimeLine = $("#divTimeLine");
   sezioneTimeLine.append(htmlDiv);
}


function creaDivConLeVarieAttivita(timeLineAttivitaList){
      if (timeLineAttivitaList != null) {
        let classePalletto = "";
        let oggi = "";
        htmlDiv = "<div class='form-row mt-5 mb-5'><div class='col-md-12 mb-5'><div class='it-timeline-wrapper'><div class='row'>";

        timeLineAttivitaList.forEach((item) => {

        if (item.meseFuturo) { //date successive ad futura
            classePalletto = " it-evidence"
        } else if (item.meseAttuale) { //date successive ad ora
            classePalletto = " it-now";
            oggi = "<span class='it-now-label d-none d-lg-flex'>Mese Attuale</span>";
        } else if (item.mesePassato) { //date successive ad passata
            classePalletto = "";
            oggi = "";
        }

          htmlDiv = htmlDiv + "<div class='col-12'><div class='timeline-element'>" + oggi + "<div class='it-pin-wrapper" + classePalletto + "'><div class='pin-icon'><svg class='icon'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-code-circle'></use></svg></div><div class='pin-text'><span>" + item.descrizioneMeseAnno + "</span></div></div>";
          htmlDiv = settaColoriScorrendoSottoAttivita(item, htmlDiv,oggi);
          htmlDiv = htmlDiv + "</div></div>";
        });

        htmlDiv = htmlDiv + "</div></div></div></div>";
      //  $("#divTimeLine").append(htmlDiv);
      } else {
        htmlTable = "<div class='form-row'><div class='col-md-12 mt-5 mb-5' ><div id='divLabelNessunAttivitaTimeLine' class='alert alert-warning font-weight-bold w-100' role='alert'>Non sono presenti attivita</div></div></div>";
     //   $("#divTimeLine").append(htmlTable);
      }
      return htmlDiv;
}


function settaColoriScorrendoSottoAttivita(attivitaCorrente, htmlDiv, oggi){
    if(attivitaCorrente != null && attivitaCorrente.attivitaList != null){
      attivitaCorrente.attivitaList.forEach((subItem, subIndex) => {
          dataInizio = subItem.dataInizio != null ? subItem.dataInizio.substring(8, 10) + "/" + subItem.dataInizio.substring(5, 7) + "/" + subItem.dataInizio.substring(0, 4) + " " + subItem.dataInizio.substring(11, 13) + ":" + subItem.dataInizio.substring(14, 16) : "";
          dataFine = subItem.dataFine != null ? subItem.dataFine.substring(8, 10) + "/" + subItem.dataFine.substring(5, 7) + "/" + subItem.dataFine.substring(0, 4) + " " + subItem.dataFine.substring(11, 13) + ":" + subItem.dataFine.substring(14, 16) : "";
          btnInfo = "<i id='btnDettaglioAttivita-" + subIndex + "' class='btnLeggiAttivita ml-1' title='Dettaglio Attivita' data-id='" + subItem.id + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-info-circle'></use></svg></i>";
          htmlDiv = htmlDiv + "<div class='card-wrapper'><div class='card'><div class='card-body'><div class='category-top marginBottomZero'><span class='data'>" + dataFine + "</span>" + btnInfo + "</div><h5 class='card-title'>" + subItem.titolo + "</h5>";

         // dataInizio = new Date(subItem.dataInizio);
          dataFine = new Date(subItem.dataFine);
          oggi = new Date();

              var backgroundMain = (subItem.intestazioneFlag ? " blue" : subItem.estemporanea ? " orange" : " #0073e6");
              var backgroundSub =  ((subItem.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_DA_FARE || subItem.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_INIZIATA) &&
                                          (generaTimestampTramiteAnnoMeseGiorno(oggi.getFullYear(), oggi.getMonth(), oggi.getDate()) > generaTimestampTramiteAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate()))) ? " red" :
                                      subItem.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_COMPLETATA ? " green" :
                                      subItem.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_DA_FARE ? " blue" :
                                      subItem.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_INIZIATA ? " yellow" :
                                      subItem.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_ANNULLATA ? " black" :
                                      subItem.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_IN_ERRORE ? " brown" :
                                      "";
              htmlDiv = htmlDiv + "<span class='badge badge-primary' style='margin-right: 15px; background:" + backgroundMain + "; height:20px; width:40px;'> </span>";
              htmlDiv = htmlDiv + "<span class='badge badge-primary' style='background:" + backgroundSub + "; height:20px; width:40px;'> </span>";
              htmlDiv = htmlDiv + "</div></div></div>";
          });
    }
         return htmlDiv;
}


function generaTimestampTramiteAnnoMeseGiorno(anno, mese, giorno) {
  return Math.floor(new Date(anno, mese, giorno) / 1000);
}


function valorizzaLaSelezioneDeiGanttPerLTimeline(){
   estraiGanttPerInputDiSelezione();
}


function estraiGanttPerInputDiSelezione(){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/ganttMultipli/estraiTuttiGantt",
      success: function(response) {
        spinnerShowOff();
        gestisciEstraiGanttPerInputDiSelezione(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericTimeline #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericTimeline").modal();
      }
    });
}


function gestisciEstraiGanttPerInputDiSelezione(response) {

    let select = $("#idSelectGanttPerTimeline");
    select.empty(); // svuoto la select

    // opzione di default
    select.append(`
        <option value="">
            Gantt Generale Predefinito
        </option>
    `);

    if (response.result === true &&
        response.ganttMultipliCondivisiList != null &&
        response.countGanttMultipliTotali > 0) {

        // salvo array globale (come già stavi facendo)
        ganttArrayPerSelezioneScadenze = response.ganttMultipliCondivisiList;

        // popolo la select
        response.ganttMultipliCondivisiList.forEach(gantt => {

            select.append(`
                <option value="${gantt.id}">
                    ${gantt.nome}
                </option>
            `);

        });

    } else {
        // nessun gantt trovato
        select.append(`
            <option value="" disabled>
                Nessun Gantt disponibile
            </option>
        `);
    }
}

  // cambio Gantt → ricarico calendario
  $(document).on('change', '#idSelectGanttPerTimeline', function () {
      // recupero id gantt selezionato
      idGanttSelezionato = $(this).val();

      // 🔴 RESET della timeline
      resetDivTimeLine();

      // ricarico la linea temporale (svuotata precedentemente)
      attivitaTimeline("6"); // mettere una variabile che cambia in base al flag (6 o 12 o 24)
  });


function resetDivTimeLine() {
    $("#divTimeLine").empty();
}

 if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
   module.exports = {generaTimestampTramiteAnnoMeseGiorno, gestisciEventiClickSuiPulsanti, divTimeLine, apriModaleDettaglioAttivita,
   gestisciChiamataAttivitaTimeLine, creaDivConLeVarieAttivita, settaColoriScorrendoSottoAttivita,
   aggiungiAlDivHtmlConAttivita, attivitaTimeline, gestisciEstraiGanttPerInputDiSelezione, estraiGanttPerInputDiSelezione,
   resetDivTimeLine, valorizzaLaSelezioneDeiGanttPerLTimeline};
 }