let date;
let currYear;
let currMonth;
let attivitaPerGiornoList;

let ganttArrayPerSelezioneScadenze;
let idGanttSelezionato;

let idGanttPerFileScadenze;
let nomeGanttPerFileScadenze

let flagSelectGantt;

$(document).ready(function() {

 //  $('<script/>',{type:'text/javascript', src:'../js/estrai-attivita/estrai-attivita.js'}).appendTo('head');
  inizializzaPagina();

  gestisciEventiClickSuiPulsanti();

});


/*  FUORI DAL READY */
function inizializzaPagina(){
  currentDateMonth = $("#current-date-month");
  currentDateYear =$("#current-date-year")
  days = $("#days");
  // getting new date, current year and month
  inizializzaVariabiliComuni();

  /* Riempimento dinamico della select per la selezione dei Gantt */
  valorizzaLaSelezioneDeiGanttPerLeScadenze();

  renderCalendar();
  numeroAttivitaPerGiorno(null);
}

function inizializzaVariabiliComuni(){
  window.tipoOrdinamentoPDF = "0";
  date = new Date();
  currYear = date.getFullYear();
  currMonth = date.getMonth();
  attivitaPerGiornoList = null;
}


function creaStrutturaPagina(){
    let html = "<div class='col-md-12'>";
    html = html + "<button id='current-date-month' class='btn-success btn-md btnPopover ml-5'></button>";
    html = html + "<button id='current-date-year' class='btn-success btn-md btnPopover'></button>";
    html = html + "<span class='float-right'><i id='iconPrecedente' title='Precedente'><svg class='icon icon-xl icon-padded cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-left'></use></svg></i>";
    html = html + "<i  id='iconSuccessivo' title='Successivo'><svg class='icon icon-xl icon-padded cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-right'></use></i></span>";
    html = html + "</div>";
    $("#divData").html(html);
    return html;
}


function apriPopupSelezionaAnno(){
   $('#current-date-year').popover({
     html: true,
     placement: "right",
     title: "Seleziona Anno",
     content: generateHtmlPopoverYear(currYear)
   })
}

function apriPopupSelezionaMese(){
   $('#current-date-month').popover({
        html: true,
        placement: "right",
        title: "Seleziona Mese",
        content: generateHtmlPopoverMonth(currMonth)
   });
}


function getDivData() {
    let html = creaStrutturaPagina()

    apriPopupSelezionaAnno(); //popover anno

    apriPopupSelezionaMese(); //popover mese
}


// Funzione che disegna il calendario
function renderCalendar() {
    getDivData(); // Prepara il contenitore del calendario
    document.getElementById("days").innerHTML = ""; // Svuota il contenitore dei giorni

    let liTag = settaggioGiorniDelCalendario(); // Genera i giorni da visualizzare

    // Imposta il mese corrente
    document.getElementById("current-date-month").innerText = MONTH_ARRAY[currMonth];
    // Imposta l'anno corrente
    document.getElementById("current-date-year").innerText = currYear;
    // Imposta il contenuto dei giorni
    document.getElementById("days").innerHTML = liTag;
}


function settaggioGiorniDelCalendario(){
    // settaDateGiorniPrimaParte();
    let firstDayofMonth = new Date(currYear, currMonth, 0).getDay(); // getting first day of month
    let lastDateofMonth = new Date(currYear, currMonth + 1, 0).getDate(); // getting last date of month
    let lastDayofMonth = new Date(currYear, currMonth, lastDateofMonth).getDay(); // getting last day of month
    let lastDateofLastMonth = new Date(currYear, currMonth, 0).getDate(); // getting last date of previous month
    let liTag = "";

    //per ottenere il numero di badge da mettere sopra al giorno devo prendere la data inizio mese e la data fine mese, se il mese non ha i giorni precedenti e successivi devo mettere
    //l'id primoGiornoDelMese e ultimoGiornoDelMese nel for in mezzo per farlo metto due flag
    let ultimoGiornoDelMese = "";
    let dataBadge = "";

    liTag = creaListaUltimiGiorniMesePrecedente(liTag, firstDayofMonth, lastDateofLastMonth);

    liTag = creaListaTuttiGiorniMeseCorrente(liTag, firstDayofMonth, lastDayofMonth, lastDateofMonth);

    liTag = creaListaPrimiGiorniMeseSuccessivo(liTag, lastDayofMonth);

    return liTag;
}



function creaListaUltimiGiorniMesePrecedente(liTag, firstDayofMonth, lastDateofLastMonth){
    let primoGiornoDelMese = "";
    let dateSelected = "";
    for (var i = firstDayofMonth; i > 0; i--) { // creating li of previous month last days
      primoGiornoDelMese = i == firstDayofMonth ? "id = 'primoGiornoDelMese'" : "";
      dateSelected = getDataSelected(lastDateofLastMonth - i + 1,
                     currMonth == 0 ? 12 : currMonth, currMonth == 0 ? currYear - 1 : currYear);
      liTag = liTag + "<li " + primoGiornoDelMese + "class='inactive dayOfMonth' data-dataSelected='" +
              dateSelected + "'><span " + getDataBadge(dateSelected) + ">" + (lastDateofLastMonth - i + 1) +
              "</span></li>";
    }
    return liTag;
}


function creaListaTuttiGiorniMeseCorrente(liTag, firstDayofMonth,lastDayofMonth, lastDateofMonth){
    for (let i = 1; i <= lastDateofMonth; i++) { // creating li of all days of current month // adding active class to li if the current day, month, and year matched
      var isToday = i === date.getDate() && currMonth === new Date().getMonth() && currYear === new Date().getFullYear() ? "active" : "";
      primoGiornoDelMese = firstDayofMonth == 0 && i == 1 ? "id = 'primoGiornoDelMese'" : "";
      ultimoGiornoDelMese = lastDayofMonth == 0 && i == lastDateofMonth ? "id = 'ultimoGiornoDelMese'" : "";
      dateSelected = getDataSelected(i, currMonth + 1, currYear);
      liTag = liTag + "<li " + primoGiornoDelMese + ultimoGiornoDelMese + "class='" + isToday + " dayOfMonth' data-dataSelected='"
      + dateSelected + "'><span " + getDataBadge(dateSelected) + ">" + i + "</span></li>";
    }
    return liTag;
}


function creaListaPrimiGiorniMeseSuccessivo(liTag, lastDayofMonth){
    for (let i = lastDayofMonth; i < 7; i++) { // creating li of next month first days
      ultimoGiornoDelMese = i == 6 ? "id = 'ultimoGiornoDelMese'" : "";
      dateSelected = getDataSelected(i - lastDayofMonth + 1, currMonth == 11 ? 1 : currMonth + 2, currMonth == 11 ?
      currYear + 1 : currYear);
      liTag = liTag + "<li " + ultimoGiornoDelMese + "class='inactive dayOfMonth' data-dataSelected='"
      + dateSelected + "'><span " + getDataBadge(dateSelected) + ">" + (i - lastDayofMonth + 1) + "</span></li>";
    }
    return liTag;
}


  //funzione che restituisce la data del giorno del calendario
  function getDataSelected(giorno, mese, anno) {
    giorno = giorno < 10 ? "0" + giorno : giorno;
    mese = mese < 10 ? "0" + mese : mese;
    return anno + "/" + mese + "/" + giorno;
  }

  //restituisce la classe badge
  function getDataBadge(dateSelected) {
    if (dateSelected == "2023/01/01") {
      var pippo = 0;
    }
    var dataBadge = "";
    if (attivitaPerGiornoList != null) {
      var item = attivitaPerGiornoList.find((item) => item.anno + "/" + item.mese + "/" + item.giorno === dateSelected);
      dataBadge = item != null ? "class='badge' data-badge='" + item.numeroEventiPerGiorno + "'" : "";
    } else {
      dataBadge = "";
    }
    return dataBadge;
  }


function vaiAlMesePrecedente(){
    currMonth = currMonth - 1;
    cambioData(currMonth)
    renderCalendar();
    numeroAttivitaPerGiorno(idGanttSelezionato);
}


function vaiAlMeseSuccessivo(){
    currMonth = currMonth + 1;
    cambioData(currMonth)
    renderCalendar();
    numeroAttivitaPerGiorno(idGanttSelezionato);
}


function cambioData(mese) {
    if (mese < 0) {
      currMonth = 11;
      currYear = currYear - 1;
    } else if (mese > 11) {
      currMonth = 0;
      currYear = currYear + 1;
    }
    //se il mese e anno del calendario sono uguali a quelli attuali allora nella data ci metto anche il giorno, cosi quando si renderizza il calendario, la classe active scatta sul giorno attuale
    if ((new Date()).getFullYear() == currYear && (new Date()).getMonth() == currMonth) {
      date = new Date(currYear, currMonth, (new Date()).getDate());
    } else {
      date = new Date(currYear, currMonth);
    }
}

  //chiamata che restituisce il numero di Attivita per giorno
function numeroAttivitaPerGiorno(idGanttSelezionato) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/visualizzaCalendarioAttivitaInScadenza/numeroAttivitaPerGiorno",
      data: {
        "dataInizioRicerca": document.querySelector('#primoGiornoDelMese').dataset.dataselected,
        "dataFineRicerca": document.querySelector('#ultimoGiornoDelMese').dataset.dataselected,
        "idGantt":idGanttSelezionato
      },
      success: function(response) {
        spinnerShowOff();
        gestisciNumeroAttivitaPerGiorno(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#id-modal-generic-calendario-attivita-in-scadenza #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#id-modal-generic-calendario-attivita-in-scadenza").modal();
      }
    });
}


function gestisciNumeroAttivitaPerGiorno(response){
    if (response.result == true) {
        attivitaPerGiornoList = response.attivitaPerGiornoList;
        renderCalendar();
        getDivSelezionareUnGiorno();
    } else {
        $("#id-modal-generic-calendario-attivita-in-scadenza #messaggio").text(response.descrizioneErrore);
        $("#id-modal-generic-calendario-attivita-in-scadenza").modal();
    }
}


function getDivSelezionareUnGiorno() {
    var html = "<div class='col-md-12'><div class='alert alert-warning' role='alert'>Selezionare Un Giorno</div></div>";
    $("#divDettaglioGiorno").html(html);
}


function selezionaAttivitaDelGiornoDalCalendario(dataSelected){
    if (dataSelected != null) {
      var dataSplitted = dataSelected;
      var dataFormattata = dataSplitted[2] + " " + MONTH_ARRAY[dataSplitted[1] - 1] + " " + dataSplitted[0];
      var html = "<div class='form-row'><div class='col-md-12'><span id='dateSelected' class='dataFont ml-5'>"
      + dataFormattata + "</span></div></div>";
      $("#divDettaglioGiorno").append(html);
      var attivitaList;
      var data = dataSplitted[2] + "/" + dataSplitted[1] + "/" + dataSplitted[0];
      attivitaPerGiornoList.forEach((item) => {
        if (item.giorno + "/" + item.mese + "/" + item.anno == data) {
          attivitaList = item.dettaglioAttivitaList;
        }
      });
      getAttivitaCardList(attivitaList);
    }
}

  function getAttivitaCardList(attivitaList) {
    var htmlCard = "";
    if (attivitaList != null) {
      var dataInizio = "";
      var dataFine = "";
      var dataModificaStato = "";
      attivitaList.forEach((item) => {
        dataInizio = item.dataInizio != null ? item.dataInizio.substring(8, 10) + "/" + item.dataInizio.substring(5, 7) + "/" + item.dataInizio.substring(0, 4) + " " + item.dataInizio.substring(11, 13) + ":" + item.dataInizio.substring(14, 16) : "";
        dataFine = item.dataFine != null ? item.dataFine.substring(8, 10) + "/" + item.dataFine.substring(5, 7) + "/" + item.dataFine.substring(0, 4) + " " + item.dataFine.substring(11, 13) + ":" + item.dataFine.substring(14, 16) : "";
        dataModificaStato = item.dataModificaStato != null ? item.dataModificaStato.substring(8, 10) + "/" + item.dataModificaStato.substring(5, 7) + "/" + item.dataModificaStato.substring(0, 4) + " " + item.dataModificaStato.substring(11, 13) + ":" + item.dataModificaStato.substring(14, 16) : "";
        btnInfo = "<i id='btnDettaglioAttivita' class='btnLeggiAttivita ml-1' title='Dettaglio Attivita' data-statoAttivita='" + item.xtipoStatoAttivita.descrizione + "' data-categoria='" + item.categoria + "' data-datainizio='" + dataInizio + "' data-datafine='" + dataFine + "' data-titolo='" + item.titolo + "' data-descrizione='" + item.descrizione + "' data-autore='" + item.autore + "' data-gruppolavoro='" + item.gruppoLavoro + "' data-jobcollegati='" + item.jobCollegati + "' data-datamodificastato='" + dataModificaStato + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-info-circle'></use></svg></i>";
        htmlCard = htmlCard + "<div class='form-row'><div class='col-12'><div class='card-wrapper card-space'><div class='card card-bg'><div class='card-body'><h5 class='card-title'>" + item.titolo + "</h5>";
        htmlCard = htmlCard + "<p class='card-text'>Data fine: <span class='font-weight-bold'>" + dataFine + "</span>" + btnInfo + "</p></div></div></div></div></div>";
      });
    } else {
      htmlCard = "<div class='form-row'><div class='col-md-12 mb-5' id='divNessunAttivita'><label id='divNessunAttivita' class='font-weight-bold w-100 ml-5'>Non sono presenti attivita in scadenza</label></div></div>";
    }
    $("#divDettaglioGiorno").append(htmlCard);
  }


function nascondiPopover(e){
    if (!$(e.target).is('#current-date-month') && $(e.target).closest('.popover').length == 0) {
      $("#current-date-month").popover('hide');
    }
    if (!$(e.target).is('#current-date-year') && $(e.target).closest('.popover').length == 0) {
      $("#current-date-year").popover('hide');
    }
}


function selezionaMeseDaPopover(id){
    //visto che non si riesce ad attaccare un dataattribute al popover ho messo id mese nella classe idMese, quindi me la prendo e la splitto per avere id
    currMonth = +id[1];
    $('#current-date-month').popover('hide');
    cambioData(currMonth)
    renderCalendar();
    numeroAttivitaPerGiorno();
}


function selezionaAnnoDaPopover(id){
    //visto che non si riesce ad attaccare un dataattribute al popover ho messo id mese nella classe idMese, quindi me la prendo e la splitto per avere id
    currYear = +id[1];
    $('#current-date-year').popover('hide');
    cambioData(currMonth)
    renderCalendar();
    numeroAttivitaPerGiorno();
}


function apriPopoverSuAnnoCorrente(){
    let element = document.getElementById("idCurrentYear-" + currYear);
    element.scrollIntoView({
      block: 'center',
      inline: 'center'
    });
}

function apriPopoverSuMeseCorrente(){
   let element = document.getElementById("idCurrentMonth-" + currMonth);
   element.scrollIntoView({
          block: 'center',
          inline: 'center'
    });
}

function apriModaleEstraiAttivita(){
   $("#modalEstraiAttivita #btnReset").click();
   $("#modalEstraiAttivita").modal();
   valorizzaLaSelezioneDeiGanttPerIlFileDelleScadenze();
}

function resettaCampiModaleEstrazioneAttivita(){
   $("#modalEstraiAttivita #dataInizioEstr").val("");
   $("#modalEstraiAttivita #oraInizioEstr").val("");
   $("#modalEstraiAttivita #dataFineEstr").val("");
   $("#modalEstraiAttivita #oraFineEstr").val("");
   $("#modalEstraiAttivita #idTipologiaFile").val("Calendario DCSIT");
   $("#modalEstraiAttivita #idSelectGanttPerScadenzeModal").val("-- Gantt Generale Predefinito --");
}


function cliccaTastoEstraiDaModale(){
    if ( $("#modalEstraiAttivita #dataInizioEstr").val() != "" &&
             $("#modalEstraiAttivita #oraInizioEstr").val() != "" &&
             $("#modalEstraiAttivita #dataFineEstr").val() != "" &&
             $("#modalEstraiAttivita #oraFineEstr").val() != "" &&
             $("#modalEstraiAttivita #idTipologiaFile").val() != "") {
    }
          $("#modalConfirmEstraiAttivitaInScadenza #messaggio").text("Si desidera estrarre le attivita' del periodo selezionato?");
          document.getElementById("modalEstraiAttivita").classList.add("zIndezMenoUno");
          $("#modalConfirmEstraiAttivitaInScadenza").modal();
}


function confermaEstrazioneAttivita(){
  let elementoPulsanteEstraiAttivita = document.getElementById("btnEstraiAttivitaInScadenza");
  let paginaChiamante = elementoPulsanteEstraiAttivita.getAttribute('data-value');
  estraiAttivita(idGanttPerFileScadenze, nomeGanttPerFileScadenze, paginaChiamante,"");
  $("#modalConfirmEstraiAttivitaInScadenza").modal('hide');
  document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
}


function estraiAttivita(idGanttSelezionato,nomeGanttSelezionato,paginaChiamante, tipoOrdinamentoPDF) {
        spinnerShowOn();
        var tipoOrdinamentoSelezionato = tipoOrdinamentoPDF;
        if(tipoOrdinamentoSelezionato == ""){
          tipoOrdinamentoSelezionato = "0";}
        var descrizioneOrdinamento = generaDescrizionePerTipoOrdinamento(tipoOrdinamentoSelezionato);
        $.ajax({
          type: "POST",
          url: CONTEXT_PATH + "/attivita/estraiAttivita",
          data: {
            "idGantt": idGanttSelezionato,
            "nomeGantt": nomeGanttSelezionato,
            "dataInizioEstr": $("#modalEstraiAttivita #dataInizioEstr").val(),
            "oraInizioEstr": $("#modalEstraiAttivita #oraInizioEstr").val(),
            "dataFineEstr": $("#modalEstraiAttivita #dataFineEstr").val(),
            "oraFineEstr": $("#modalEstraiAttivita #oraFineEstr").val(),
            "tipologiaFile": $("#modalEstraiAttivita #idTipologiaFile").val(),
            "tipoOrdinamentoSelezionato": tipoOrdinamentoSelezionato,
            "descrizioneOrdinamento": descrizioneOrdinamento,
            "paginaChiamante": paginaChiamante
          },
          success: function(response) {spinnerShowOff();
            gestisciChiamataEstraiAttivita(response);},
          error: function(xhr, ajaxOptions, thrownError) {
            spinnerShowOff();
            $("#modalGenericEstraiAttivita #messaggio").text("Si e' verificato un errore: " + xhr.status);
            $("#modalConfirmEstraiAttivita").modal('hide');
            $("#modalGenericEstraiAttivita").modal();
           }
        });
}

  function gestisciChiamataEstraiAttivita(response){
    if( response.result == true ) {
      commonCreateFileEstrazionePDF(response);
    } else {
         $("#modalGenericEstraiAttivita #messaggio").text(response.descrizioneErrore);
         $("#modalGenericEstraiAttivita").modal();
       }
     $("#modalConfirmEstraiAttivita").modal('hide');
     document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
  }


function generaDescrizionePerTipoOrdinamento(ordinamentoSelezionato) {

     var descrizioneOrdinamento = "";
     if(ordinamentoSelezionato == "0"){
       descrizioneOrdinamento = "data inizio crescente (default)";
     } else if(ordinamentoSelezionato == "1"){
       descrizioneOrdinamento = "data inizio decrescente";
     } else if(ordinamentoSelezionato == "2"){
       descrizioneOrdinamento = "data fine crescente";
     } else if(ordinamentoSelezionato == "3"){
       descrizioneOrdinamento = "data fine decrescente";
     } else if(ordinamentoSelezionato == "4"){
       descrizioneOrdinamento = "numero progressivo crescente";
     } else if(ordinamentoSelezionato == "5"){
       descrizioneOrdinamento = "numero progressivo decrescente";
     } else if(ordinamentoSelezionato == "6"){
       descrizioneOrdinamento = "numero progressivo e data inizio crescenti";
     } else if(ordinamentoSelezionato == "7"){
       descrizioneOrdinamento = "numero progressivo e data inizio decrescenti";
     } else if(ordinamentoSelezionato == "8"){
       descrizioneOrdinamento = "numero progressivo e data fine crescenti";
     } else if(ordinamentoSelezionato == "9"){
       descrizioneOrdinamento = "numero progressivo e data fine decrescenti";
     } else if(ordinamentoSelezionato == "10"){
       descrizioneOrdinamento = "numero progressivo crescente e data inizio decrescente";
     } else if(ordinamentoSelezionato == "11"){
       descrizioneOrdinamento = "numero progressivo decrescente e data inizio crescente";
     } else if(ordinamentoSelezionato == "12"){
       descrizioneOrdinamento = "numero progressivo crescente e data fine decrescente";
     } else if(ordinamentoSelezionato == "13"){
       descrizioneOrdinamento = "numero progressivo decrescente e data fine crescente";
     }
     return descrizioneOrdinamento;
  }


function gestisciEventiClickSuiPulsanti(){

  $(document).on('click', '#iconPrecedente', function() {
    vaiAlMesePrecedente();
  });

 $(document).on('click', '#iconSuccessivo', function() {
    vaiAlMeseSuccessivo();
  });

  //click sul giorno del calendario
  $(document).on('click', '.dayOfMonth', function() {
    $("#divDettaglioGiorno").html("");
    selezionaAttivitaDelGiornoDalCalendario(this.getAttribute('data-dataSelected').split("/"));
  });

  //metodi popover - INIZIO
  //serve per far scomparire il popover quando clicco nella pagina
  $('html').on('click', function(e) {
    nascondiPopover(e);
  });

  //click sul mese del popover<
  $(document).on('click', '.monthPopover', function() {
    let id = this.classList[this.classList.length - 1].split("idMesePopover");
    selezionaMeseDaPopover(id);
  });

  //click sull anno del popover
  $(document).on('click', '.yearPopover', function() {
    let id = this.classList[this.classList.length - 1].split("idAnnoPopover");
    selezionaAnnoDaPopover(id);
  });

  //quando clicco sul pulsante dell anno, lo scroll si deve aprire nell anno corrente
  $(document).on('click', '#current-date-year', function() {
    apriPopoverSuAnnoCorrente();
  });

  //quando clicco sul pulsante del mese, lo scroll si deve aprire nel mese corrente
  $(document).on('click', '#current-date-month', function() {
    apriPopoverSuMeseCorrente();
  });

  //metodi popover - FINE

   $("#btnEstraiAttivitaInScadenza").click(function() {
      apriModaleEstraiAttivita();
   });

   $("#modalEstraiAttivita #btnReset").click(function() {
      resettaCampiModaleEstrazioneAttivita();
    });

    $("#modalEstraiAttivita #btnClose").click(function() {
      document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
    });

    $("#modalGenericEstraiAttivita #btnClose").click(function() {
       document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
    });

    $("#modalConfirmEstraiAttivitaInScadenza #btnClose").click(function() {
      document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
    });

    $("#modalEstraiAttivita #btnEstrai").click(function() {
        cliccaTastoEstraiDaModale();
    });


    $("#modalConfirmEstraiAttivitaInScadenza #btnConferma").click(function() {
        confermaEstrazioneAttivita();
    });

  //MODAL ATTIVITA INIZIO
  $(document).on('click', '.btnLeggiAttivita', function() {
    setModalDettaglioAttivita(
        this.getAttribute('data-statoAttivita'),
        this.getAttribute('data-categoria'),
        this.getAttribute('data-titolo'),
        this.getAttribute('data-descrizione'),
        this.getAttribute('data-datainizio'),
        this.getAttribute('data-datafine'),
        this.getAttribute('data-autore'),
        this.getAttribute('data-gruppolavoro') === 'null' ? '' : this.getAttribute('data-gruppolavoro'),
        this.getAttribute('data-jobcollegati') === 'null' ? '' : this.getAttribute('data-jobcollegati'),
        this.getAttribute('data-estemporanea') === 'null' ? '' : this.getAttribute('data-estemporanea'),
        this.getAttribute('data-datamodificastato') === 'null' ? '' : this.getAttribute('data-datamodificastato'));
  });
  //MODAL ATTIVITA FINE

  // cambio Gantt → ricarico calendario
  $(document).on('change', '#idSelectGanttPerScadenze', function () {
      // resetto eventuale dettaglio giorno
      $("#divDettaglioGiorno").html("");

      // recupero id gantt selezionato
      idGanttSelezionato = $(this).val();

      // ricarico il calendario
      renderCalendar();
      numeroAttivitaPerGiorno(idGanttSelezionato);
  });


  // cambio Gantt → ricarico calendario
  $(document).on('change', '#idSelectGanttPerScadenzeModal', function () {
      // recupero id gantt selezionato
      idGanttPerFileScadenze = $(this).val();
      nomeGanttPerFileScadenze = trovaNomeGanttPerFileScadenze(idGanttPerFileScadenze,ganttArrayPerSelezioneScadenze);
  });
}


function trovaNomeGanttPerFileScadenze(idGanttPerFileScadenze, ganttArrayPerSelezioneScadenze) {

    // caso "Gantt Generale Predefinito"
    if (!idGanttPerFileScadenze || idGanttPerFileScadenze === "") {
        return "Gantt Generale Predefinito";
    }

    if (!ganttArrayPerSelezioneScadenze || ganttArrayPerSelezioneScadenze.length === 0) {
        return "";
    }

    // trova il gantt con id corrispondente
    const ganttTrovato = ganttArrayPerSelezioneScadenze.find(gantt =>
        gantt != null && gantt.id == idGanttPerFileScadenze
    );

    return ganttTrovato ? ganttTrovato.nome : "";
}



function valorizzaLaSelezioneDeiGanttPerLeScadenze(){
  flagSelectGantt = "pagina calendario scadenze";
  estraiGanttPerInputDiSelezione();
}


function estraiGanttPerInputDiSelezione(){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/ganttMultipli/estraiTuttiGantt",
      success: function(response) {
        spinnerShowOff();
        gestisciEstraiGanttPerInputDiSelezione(response,flagSelectGantt);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#id-modal-generic-calendario-attivita-in-scadenza #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#id-modal-generic-calendario-attivita-in-scadenza").modal();
      }
    });
}


function gestisciEstraiGanttPerInputDiSelezione(response,flagSelectGantt) {

    let select = "";
    if(flagSelectGantt == "pagina calendario scadenze"){
      select = $("#idSelectGanttPerScadenze");
    } else if(flagSelectGantt == "modale estrai attivita"){
       select = $("#idSelectGanttPerScadenzeModal");
    } else {
        console.error("flagSelectGantt non riconosciuto:", flagSelectGantt);
        return;
    }
    select.empty(); // svuoto la select

    // opzione di default
    select.append(`
        <option value="">
            -- Gantt Generale Predefinito --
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


function valorizzaLaSelezioneDeiGanttPerIlFileDelleScadenze(){
  flagSelectGantt = "modale estrai attivita";
  estraiGanttPerInputDiSelezione();
}


if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {inizializzaVariabiliComuni, apriPopupSelezionaMese, apriPopupSelezionaAnno,
                      creaStrutturaPagina, getDivData, creaListaPrimiGiorniMeseSuccessivo, creaListaTuttiGiorniMeseCorrente,
                      creaListaUltimiGiorniMesePrecedente, settaggioGiorniDelCalendario, renderCalendar, getDataSelected,
                      getDataBadge, cambioData, vaiAlMesePrecedente, vaiAlMeseSuccessivo, gestisciNumeroAttivitaPerGiorno,
                      numeroAttivitaPerGiorno, getDivSelezionareUnGiorno, getAttivitaCardList, selezionaAttivitaDelGiornoDalCalendario,
                      selezionaMeseDaPopover, selezionaAnnoDaPopover, apriPopoverSuMeseCorrente, apriPopoverSuAnnoCorrente,
                      resettaCampiModaleEstrazioneAttivita, cliccaTastoEstraiDaModale, confermaEstrazioneAttivita,
                      gestisciEventiClickSuiPulsanti, inizializzaPagina,trovaNomeGanttPerFileScadenze, generaDescrizionePerTipoOrdinamento,
                      gestisciChiamataEstraiAttivita,estraiAttivita, gestisciEstraiGanttPerInputDiSelezione, estraiGanttPerInputDiSelezione};
}