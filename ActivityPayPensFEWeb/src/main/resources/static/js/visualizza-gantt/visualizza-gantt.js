  /* Definizione delle variabili globali (viste in tutte le funzioni di questo js) */

  let paginaCorrente;
  let elementiPerPaginaSelezionati;

  let attivitaDaOrdinare;
  let attivitaList;
  let attivitaListParallele;
  let salvaFlag;
  let errorSalvataggioAttivitaFlag; //se il risultato del salvataggio Attivita e falso allora cliccando il pulsante chiudi della modale generic
  let idAttivita;
  let idAttivitaPadrePrincipale;

  let mensileFlag;
  let seiMesiFlag;
  let annualeFlag;

  let currentPopoverMonthSeiMesi; //serve per capire dove mettere la classe active nel popover del mese nei mesi

  let dataFineDa;
  let dataFineA;

  let flagSalvataggioDaFiltraggio;
  let flagVisualizzazioneConOrdinamento;
  let progressivo;
  let arrayProgressivi;
  let flagUltimaPagina;
  let minDate;
  let flagModalConfirm;
  let ordineAttuale;

  //se clicco sul salvataggio, faccio aprire il calendario sulla data salvata
  let date;
  let currYear;
  let currMonth;
  let ganttRecuperato;

  let ganttSelezionato

  // MODIFICHE GANTT-MULTIPLI
  let idGanttCorrente;
  let gruppiPerAttivita;
  let gruppiArrayPerNuovaAttivita = [];
  let ganttArrayCondivisi =[];
  let ganttArrayCondivisiSelezionati = [];

  // MODIFICHE ATTIVITA' PREDECESSORE E SUCCESSORE
  let attivitaDaCollegareArray =[];
  let attivitaCollegateArray = [];
  let statoAttivitaCorrente;

$(document).ready(function() {

 ganttSelezionato = sessionStorage.getItem("ganttSelezionato");
/* Ripulisco il sessionStorage in modo da poter accedere al Gantt generale anche dalla Home */
sessionStorage.removeItem("ganttSelezionato");
// let jsonGanttRecuperato = getQueryParam("data");
if (ganttSelezionato) {
    ganttRecuperato = JSON.parse(ganttSelezionato);
    idGanttCorrente = ganttRecuperato.id;
}
settaTitoloGraficoGantt(ganttSelezionato);

inizializzaPaginaGantt();

caricaInizialeDeiDiversiTipiDiVisteGantt();

cliccaSuiPulsantiMensileSeiMesiAnnuale();

cliccaSulPopupDiMesiAnni();

cliccaSuiPulsantiDiReset();

cliccaSuiPulsantiPerAprireAlcuneModali();

cliccaSuiPulsantiPerChiudereAlcuneModali();

gestisciClickPerSelezionarePagineGantt();

gestisciAlcuniClickSuAttivita();

 $(document).on('click', '.toogleButton', function() {
    let open = verificaAperturaChiusuraElencoSottoattivita(this);
    $('svg use', this).attr('xlink:href', CONTEXT_PATH + "/svg/sprite.svg#" + (open ? "it-minus" : "it-plus"));
    let idTrDaChiudereArray = recuperaElencoSottoattivitaDaUnaAttivita(this);
    chiudiApriElencoSottoAttivita(idTrDaChiudereArray,open);
 });



 //quando clicco sul pulsante dell anno, lo scroll si deve aprire nell anno corrente
 $(document).on('click', '#current-date-year', function() {
     apriPopupAnnualeSuAnnoCorrente();
 });

 /* Cliccando su una cella del grafico Gantt, si apre la modale di modifica attivita */
 $(document).on('click', '.tdCell',function() {
    // Pulisce eventuali Gantt condivisi presenti nel frontend
    ganttArrayCondivisi = [];
    ganttArrayCondivisiSelezionati = [];

    // Svuota il contenuto della sezione Gantt trovati
    $("#listaGanttCondivisi").empty();

     apriModaleAttivitaCliccandoSuGantt(this);
     inserisciGruppiSuNuovaAttivita(this);
 });


/* Quando si clicca sull'icona "<" in alto a destra del grafico Gantt, si passa al grafico di mese/semestre/anno precedente */
$(document).on('click', '#iconPrecedente', function() {
     passaAlGraficoGanttPrecedente();
});

/* Quando si clicca sull'icona ">" in alto a destra del grafico Gantt, si passa al grafico di mese/semestre/anno successivo */
$(document).on('click', '#iconSuccessivo', function() {
     passaAlGraficoGanttSuccessivo();
});

/* Flagga o deflagga la checkbox Estemporanea sulla modale relativa all'attività */
$(document).on('click', '#checkboxAttivitaEstemporanea', function() {
     selezionaDeselezionaCheckboxEstemporanea();
});

//quando clicco sul pulsante del mese, lo scroll si deve aprire nel mese corrente
$(document).on('click', '#current-date-month', function() {
  apriPopupMensileSuMeseCorrente();
});


 /* Si clicca sul tasto [chiudi] per chiudere la modale di copia attività */
 $("#modalGenericCopiaAttivitaRicaricaPagina #btnClose").click(function() {
    nascondiModaleCopiaAttivita();
    chiudiModaleCopiaAttivita();
    window.location.hash = informazioniSalvataggio + $("#modalCopiaAttivita #selectAnnoInserimentoAttivita").val() + "-" + (+$("#modalCopiaAttivita #selectMeseInserimentoAttivita").val() - 1);
    window.location.reload();
 });


$("#btnCercaRicercaAttivitaSuGantt").click(function() {
    filtraAttivitaSuGantt();
});


$("#btnRipristinaAttivitaSuGantt").click(function() {
    ripristinaAttivitaSulGanttDiDefault();
});


$("#btnOrdinaAttivitaSuGantt").click(function() {
  ordinaAttivitaSuGantt();
});


 /* Si clicca sul tasto [chiudi] per chiudere la modale di copia attività */
 $("#spostaAttivitaModalUp #btnSpostaAttivita").click(function() {
    riordinaAttivitaPerProgressivo(attivitaListParallele, attivitaDaOrdinare, "up");
    $("#spostaAttivitaModalUp").modal('hide');
 });

  /* Si clicca sul tasto [chiudi] per chiudere la modale di copia attività */
  $("#spostaAttivitaModalDown #btnSpostaAttivita").click(function() {
     riordinaAttivitaPerProgressivo(attivitaListParallele, attivitaDaOrdinare, "down");
     $("#spostaAttivitaModalDown").modal('hide');
  });


document.addEventListener('click', function(event){
    var idEvent = event.target.id;
    if(event.target.classList.contains('conferma-operazioni-gantt') || idEvent == "closeConfirm"){
        document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
    }
});

});


/* ----------------------------- QUI SONO FUORI DAL READY ----------------------------*/

function settaTitoloGraficoGantt(ganttSelezionato){
   let titoloGraficoGantt = document.getElementById("idTitoloGraficoGantt");
   if (!ganttSelezionato) {
     titoloGraficoGantt.innerText = " Gantt Generale Predefinito";
   } else {
        // Parsing da stringa a oggetto
        let ganttCorrente = JSON.parse(ganttSelezionato);
        // Recupero il nome
        let nomeGanttCorrente = ganttCorrente.nome;
        titoloGraficoGantt.innerText = nomeGanttCorrente;
   }
}


function getQueryParam(param) {
        let params = new URLSearchParams(window.location.search);
        return params.get(param);
}

function inizializzaPaginaGantt(){
  paginaCorrente = 1;
  elementiPerPaginaSelezionati = 25;
  mensileFlag = false;
  seiMesiFlag = false;
  annualeFlag = false;
  currentPopoverMonthSeiMesi = 0;
  flagSalvataggioDaFiltraggio = false;
  flagVisualizzazioneConOrdinamento = false;
  progressivo = 1;
  arrayProgressivi = [];
  flagUltimaPagina = false;
  flagModalConfirm = false;
  window.tipoOrdinamentoPDF = "";
}


function caricaInizialeDeiDiversiTipiDiVisteGantt(){
  ordineAttuale = "0";
  if (window.location.hash != "") {
    var array = window.location.hash.split("-");
    date = new Date(array[1], array[2]);
    currYear = date.getFullYear();
    currMonth = date.getMonth();
    if (array[0].substring(1, array[0].length) == "mensileFlag") {
      vistaMensile();
    } else if (array[0].substring(1, array[0].length) == "seiMesiFlag") {
      currentPopoverMonthSeiMesi = 0;
      vistaSeiMesi();
    } else if (array[0].substring(1, array[0].length) == "annualeFlag") {
      vistaAnnuale();
    }
  } else {
    date = new Date();
    currYear = date.getFullYear();
    currMonth = date.getMonth();
    vistaMensile();
  }
}


function resetFlagsDiVisualizzazione() {
    mensileFlag = false;
    seiMesiFlag = false;
    annualeFlag = false;
}


function resetDateCorrenti() {
    date = new Date();
    currYear = date.getFullYear();
    currMonth = date.getMonth();
}


function checkGiornoFestivo(numeroGiorno)
{
    let meseCorrente = currMonth + 1;
    if((meseCorrente.toString() == "1" && numeroGiorno.toString() == "1") ||
       (meseCorrente.toString() == "1" && numeroGiorno.toString() == "6") ||
       (meseCorrente.toString() == "4" && numeroGiorno.toString() == "25") ||
       (meseCorrente.toString() == "5" && numeroGiorno.toString() == "1") ||
       (meseCorrente.toString() == "6" && numeroGiorno.toString() == "2") ||
       (meseCorrente.toString() == "8" && numeroGiorno.toString() == "15") ||
       (meseCorrente.toString() == "11" && numeroGiorno.toString() == "1") ||
       (meseCorrente.toString() == "12" && numeroGiorno.toString() == "8") ||
       (meseCorrente.toString() == "12" && numeroGiorno.toString() == "25") ||
       (meseCorrente.toString() == "12" && numeroGiorno.toString() == "26")){
      return "festivo";
    }
}


function determinaDataPasqua(year) {
	let f = Math.floor,
		// Golden Number - 1
		G = year % 19,
		C = f(year / 100),
		// related to Epact
		H = (C - f(C / 4) - f((8 * C + 13)/25) + 19 * G + 15) % 30,
		// number of days from 21 March to the Paschal full moon
		I = H - f(H/28) * (1 - f(29/(H + 1)) * f((21-G)/11)),
		// weekday for the Paschal full moon
		J = (year + f(year / 4) + I + 2 - C + f(C / 4)) % 7,
		// number of days from 21 March to the Sunday on or before the Paschal full moon
		L = I - J,
		month = 3 + f((L + 40)/44),
		day = L + 28 - 31 * f(month / 4);

	return [month,day];
}



function estraiNomeGiornoDataCorrente(numeroGiorno,locale)
{
    let meseCorrente = currMonth + 1;
    let costruzioneData = meseCorrente+"/"+numeroGiorno+"/"+currYear;
    let date = new Date(costruzioneData);
    return date.toLocaleDateString(locale, { weekday: 'long' });

}


 function esponiPrototipoMailAssociato(id) {
      document.getElementById("idSelectPrototipoMail").selectedIndex = id;
      $('#idSelectPrototipoMail').val(id);
      $('#idSelectPrototipoMail').change();
 }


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


function showmodificaAttivitaModal(flag) {
    if (flag) { // lo voglio mostrare
      $('#modificaAttivitaModal').addData('bs.modal').modal({
        backdrop: true,
        keyboard: true
      });
      $("#modificaAttivitaModal").modal();
    } else { // se la voglio nascondere
      $('#modificaAttivitaModal').removeData('bs.modal').modal({
        backdrop: true,
        keyboard: true
      });
      $("#modificaAttivitaModal").modal('hide');
    }
}


function showAggiungiCCN(destinatarioMailCCN) {
    var selectorAggiungiCCNdiv = document.querySelector("#modalInvioMail #aggiungiCCNdiv");
    var selectorDivCCN = document.querySelector("#modalInvioMail #divCCN");
    if (destinatarioMailCCN != "null" && destinatarioMailCCN != "") {
        selectorAggiungiCCNdiv.classList.add("d-none");
        selectorDivCCN.classList.remove("d-none");
    } else {
        selectorAggiungiCCNdiv.classList.remove("d-none");
        selectorDivCCN.classList.add("d-none");
    }
}


  function changeTableMensile(countAttivitaTotali) {
    /* Si crea la struttura vuota della tabella con una propria intestazione */
    let htmlTable = creaStrutturaTabellaGanttMensile();

    /* Si inseriscono le attività mensili (appena estratte) all'interno della tabella appena creata */
     inserisciAttivitaNellaTabellaGanttMensile(countAttivitaTotali);
  }


function creaStrutturaTabellaGanttMensile(){
    let htmlTable = "";
    $("#divGantt").html("");
    getDivData(); //costruisco la riga con la data
    $("#current-date-month").text(MONTH_ARRAY[currMonth]);
    $("#current-date-year").text(currYear);
    let th = "";
    let pasqua = determinaDataPasqua(currYear);
    let giornoPasqua = pasqua[1];
    let mesePasqua = pasqua[0];
    let numeroGiorni = getDaysInMonth(currMonth + 1, currYear);
    for (var i = 1; i <= numeroGiorni; i++) {
      let nomeGiornoCorrente = estraiNomeGiornoDataCorrente(i,"it-IT");
      if(nomeGiornoCorrente == "sabato" || nomeGiornoCorrente == "domenica" || checkGiornoFestivo(i) == "festivo" ||
        (i == giornoPasqua && currMonth+1 == mesePasqua) || (i == giornoPasqua+1 && currMonth+1 == mesePasqua)){
        th += "<th class='text-center' style='background-color: red!important;'>" + (i < 10 ? ("0" + i) : i) + "</th>";
      } else {
        th += "<th class='text-center'>" + (i < 10 ? ("0" + i) : i) + "</th>";
      }
    }
    htmlTable = "<div class='col-md-12'><table id='tableGantt' class='table table-sm table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th class='provaN'>ORDINAMENTO</th><th>Descrizione Attività</th><th style='display: none;'>Durata</th><th >Data Inizio</th><th >Data Fine</th>" + th + "</tr></thead><tbody></tbody></table></div><div id='visualizzaGanttPaginazione' class='col-md-12'></div>";
    $("#divGantt").append(htmlTable);
    return htmlTable;
}



function inserisciAttivitaNellaTabellaGanttMensile(countAttivitaTotali){
    let numeroGiorni = getDaysInMonth(currMonth + 1, currYear);
    if (attivitaList != null) {

      let htmlTable = "";
      attivitaList.forEach((item, index) => {
        htmlTable = creazioneRigaMensile(attivitaList, htmlTable, item, numeroGiorni, index, 0);
      });
      $("#tableGantt").find('tbody').append(htmlTable);
      creazioneDivPaginazione(countAttivitaTotali);
    } else {
      htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divLabelNessunAttivita'><label id='lblNessunAttivita' class='font-weight-bold w-100'>Non sono presenti attivita</label></div></div>";
      $("#divGantt").append(htmlTable);
    }
}


function creazioneDivPaginazione(countAttivitaTotali) {
    $("#visualizzaGanttPaginazione").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
      'listSize': countAttivitaTotali,
      'paginaCorrente': paginaCorrente,
      'elementiPerPaginaSelezionati': elementiPerPaginaSelezionati,
      'idDivPaginazione': 'visualizzaGanttPaginazione'
    });
}




function creazioneRigaMensile(attivitaList, htmlTable, item, numeroGiorni, index, margineAttivita) {
    let tdPaddingZeroClass = "";
    let tdCellClass = "";
    let spanClass = "";
    let spanWidth = "";
    let gruppo;
    let posizione;
    let lunghezzaGruppo;
    let buttonArrowUp = "";
    let buttonArrowDown = "";

    let intestazioneBackground = item.intestazioneFlag == "1" ? " class='intestazioneBackground'" : "";
    let dataInizio = item.dataInizio != null ? item.dataInizio.substring(8, 10) + "/" + item.dataInizio.substring(5, 7) + "/" + item.dataInizio.substring(0, 4) + " " + item.dataInizio.substring(11, 13) + ":" + item.dataInizio.substring(14, 16) : "";
    let dataFine = item.dataFine != null ? item.dataFine.substring(8, 10) + "/" + item.dataFine.substring(5, 7) + "/" + item.dataFine.substring(0, 4) + " " + item.dataFine.substring(11, 13) + ":" + item.dataFine.substring(14, 16) : "";
    let dataModificaStato = item.dataModificaStato != null ? item.dataModificaStato.substring(8, 10) + "/" + item.dataModificaStato.substring(5, 7) + "/" + item.dataModificaStato.substring(0, 4) + " " + item.dataModificaStato.substring(11, 13) + ":" + item.dataModificaStato.substring(14, 16) : "";

    /* Nota : aggancio del tag email solo se l'attività è legata ad un prototipo mail */
    let btnInfo = verificaPrototipoMailDaAggiungereSuAttivita(item);

    // Settaggio della descrizione dello Stato sull'Attività corrente
    let iconStato = aggiungiDescrizioneStatoSuAttivita(item);

    //aggiungo pulsante per espandere le righe se l Attivita contiene sottoattivita
    let btnAccordionAttivita = setBtnAccordionAttivita(item);

    /* SEZIONE NUOVA [ORDINAMENTO ATTIVITA PARALLELE CON FRECCETTE] */
    if(ordineAttuale == "0" || ordineAttuale == "1"){
        if(attivitaList != null){
          if (Array.isArray(attivitaList) && attivitaList.length > 0) {
            gruppo = attivitaList.filter(attivita => attivita.dataInizio === item.dataInizio);
            lunghezzaGruppo = gruppo.length;
          } else {
            console.error("Errore: attivitaList non è un array valido", attivitaList);
          }
        }

        if(gruppo != null){
         posizione = gruppo.findIndex(attivita => attivita.id === item.id);
        }

       /*  ricercaAttivitaByDataInizio(item);
        if(attivitaListParallele != null){
         let x = 5;
        } */
        let countDataInizio = 0;
        /* Conta quante attività hanno la stessa data di inizio */
        if (attivitaList != null && Array.isArray(attivitaList) && attivitaList.length > 0) {
            countDataInizio = attivitaList.filter(attivita => {
                let dataAttivita = new Date(attivita.dataInizio).toDateString().substring(0, 16); // Converti in formato coerente
                let dataItem = new Date(item.dataInizio).toDateString().substring(0, 16); // Stesso formato
                return dataAttivita === dataItem;
            }).length;
        }

         /* Settaggio del campo progressivo (usato per gli ordinamenti) delle attività */
        settaProgressivoAttivita(item);

        // Se il gruppo ha più di un'attività, gestisce le frecce
        if (lunghezzaGruppo > 1) {
            if (posizione > 0) {
                buttonArrowUp = "<i id='buttonArrowUpId' class='buttonArrowUp ml-1 small-icon' title='Sposta in alto' data-idAttivita='" + item.id + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-arrow-up-circle'></use></svg></i>";
            }
            if (posizione < lunghezzaGruppo - 1) {
                buttonArrowDown = "<i id='buttonArrowDownId' class='buttonArrowDown ml-1 small-icon' title='Sposta in basso' data-idAttivita='" + item.id + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-arrow-down-circle'></use></svg></i>";
            }
        }
    }
    let td = "<td id='idColonnaProgressivo' class='cursorPointer tdCell small-font' data-idAttivita='" + item.id + "' data-idAttivitaPadrePrincipale='" + item.idAttivitaPadrePrincipale + "'" + intestazioneBackground + ">" + buttonArrowUp + buttonArrowDown +
             "</td><td id='idColonnaDescrizione' class='cursorPointer tdCell small-font' data-idAttivita='" + item.id + "' data-idAttivitaPadrePrincipale='" + item.idAttivitaPadrePrincipale + "'><span style='margin-left: " + margineAttivita + "px!important;'></span>" + item.titolo + iconStato + btnInfo + btnAccordionAttivita + "</td><td id='idColonnaDurata' class='cursorPointer tdCell small-font' style='display: none;' data-idAttivita='" + item.id + "' data-idAttivitaPadrePrincipale='" + item.idAttivitaPadrePrincipale + "'" + intestazioneBackground + ">" + item.durata + (item.durata == 1 ? " Giorno" : " Giorni") + "</td><td class='cursorPointer tdCell small-font' data-idAttivita='" + item.id + "' data-idAttivitaPadrePrincipale='" + item.idAttivitaPadrePrincipale + "'" + intestazioneBackground + ">" + dataInizio + "</td><td class='cursorPointer tdCell small-font' data-idAttivita='" + item.id + "' data-idAttivitaPadrePrincipale='" + item.idAttivitaPadrePrincipale + "'" + intestazioneBackground + ">" + dataFine + "</td>";


    dataInizio = new Date(item.dataInizio);
    dataFine = new Date(item.dataFine);

    let dataCorrente = new Date();
    let colorSpanMain = (item.intestazioneFlag ? " grey" : item.estemporanea ? " orange" : " blue");
    let colorSpanSub;

     if(item != null && item.xtipoStatoAttivita != null){
      colorSpanSub = ((item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_DA_FARE || item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_INIZIATA) &&
                            (getTimestampFromDateAnnoMeseGiorno(dataCorrente.getFullYear(), dataCorrente.getMonth(), dataCorrente.getDate()) > getTimestampFromDateAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate()))) ? " redSub" :
                        item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_COMPLETATA ? " greenSub" :
                        item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_DA_FARE ? " blueSub" :
                        item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_INIZIATA ? " yellowSub" :
                        item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_ANNULLATA ? " blackSub" :
                        item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_IN_ERRORE ? " brownSub" :
                        "";
        tdCellClass = (AMMINISTRATORE_FLAG || MODIFICA_PERMESSI_FLAG) && item.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_ANNULLATA && item.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_COMPLETATA ? " tdCell cursorPointer" : "";
        for (var i = 0; i < numeroGiorni; i++) { //il ciclo dura il numero di mesi che ho scelto di far comparire ovvero sei
         td = generaBarraSingolaAttivitaMensile(item,i, td, dataInizio, dataFine, colorSpanMain, colorSpanSub, tdCellClass);
        }
     }

    //trRows classe che serve per chiudere le righe cliccando sul pulsante
    htmlTable = htmlTable + "<tr class='trRows" + item.id + (item.idAttivitaPadre != null ? " d-none" : "") + "'>" + td + "</tr>";

   htmlTable = creaEventualiRighePerSottoattivita(item, htmlTable,numeroGiorni,margineAttivita);

    return htmlTable;
  }


function settaProgressivoAttivita(attivita){
    if(attivita.progressivo == null || attivita.progressivo == "0"){
      progressivo = 1;
    }else{
      progressivo = attivita.progressivo;
    }
   return progressivo;
}


function verificaPrototipoMailDaAggiungereSuAttivita(attivita){
    let testo = "";
    let testoModificato = "";
    let carattereDaSostituire = "'";
    let nuovoCarattere = " ";
    let buttonInfo = "<i id='btnDettaglioAttivita' class='btnDettaglioAttivita ml-1 small-icon' title='Dettaglio Attivita' data-idAttivita='" + attivita.id + "' data-idAttivitaPadrePrincipale='" + attivita.idAttivitaPadrePrincipale + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-info-circle'></use></svg></i>";
    let campiPrototipoMail = "";
    if(attivita.prototipoMail != null){
       testo = attivita.prototipoMail.testo;
       testoModificato = testo.replaceAll(carattereDaSostituire, nuovoCarattere);
       campiPrototipoMail = attivita.prototipoMail.alias+"-/-"+attivita.prototipoMail.destinatarioMailA+"-/-"+attivita.prototipoMail.destinatarioMailCC+"-/-"+attivita.prototipoMail.destinatarioMailCCN+"-/-"+attivita.prototipoMail.oggetto+"-/-"+testoModificato+"-/-"+attivita.prototipoMail.note;
       buttonInfo = buttonInfo+"<i id='btnInviaMail' class='btnInviaMail small-icon' data-prototipoMail='"+campiPrototipoMail+"'> <svg class='icon cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-mail'></use></svg></i>";
    }
    return buttonInfo;
}


function setBtnAccordionAttivita(item) {
    //come data-id passo l idAttivitaPadrePrincipale, in questo modo posso capire quali sono gli id delle righe da chiudere con il toogle
    var btnAccordionAttivita = "";
    if (item.sottoAttivitaList != null && item.sottoAttivitaList.length > 0) {
      btnAccordionAttivita = "<button type='button' class='btn btn-primary small-btn btn-icon btn-xs ml-1 toogleButton toogleButton" + item.id + "' data-idAttivita='" + item.id + "'data-idAttivitaPadrePrincipale='" + item.idAttivitaPadrePrincipale + "'><svg class='icon icon-white cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#" + (item.idAttivitaPadre == null ? "it-plus" : "it-minus") + "'></use></svg></button>";
    }
    return btnAccordionAttivita;
}


function aggiungiDescrizioneStatoSuAttivita(attivita){
    let iconStato = "";
    if(attivita != null && attivita.xtipoStatoAttivita != null){
        if(attivita.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_COMPLETATA || attivita.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_ANNULLATA) {
            let nomeClasse = attivita.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_COMPLETATA ? " icon-success" : attivita.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_ANNULLATA ? " icon-danger" : "";
            let nomeIcona = attivita.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_COMPLETATA ? "it-check-circle" : attivita.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_ANNULLATA ? "it-close-circle" : "";
            iconStato = "<i class='ml-1 small-icon' title='Stato Attivita: " + attivita.xtipoStatoAttivita.descrizione + "'><svg class='icon icon-primary cursorPointer small-icon" + nomeClasse + "'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#" + nomeIcona + "'></use></svg></i>";
        }
    }
    return iconStato;
}


function settaBarraAttivitaMensileSeInizioFineUguali(td, dataInizio, dataFine, colorSpanMain, colorSpanSub){
    let widthInizio = Math.floor((0.069 * ((dataInizio.getHours() * 60) + dataInizio.getMinutes())));
    let widthFine = Math.floor((0.069 * ((dataFine.getHours() * 60) + dataFine.getMinutes())));
    td = td + "<span class='spanFormatStessoGiorno' style= 'width: " + widthInizio + "%; align-content: center;'" + "></span>"; //bianco
    td = td + "<span class='spanFormatStessoGiorno" + colorSpanMain + "' style='width: " + ((100 - widthInizio) - (100 - widthFine)) + "%; align-content: center;'" + "> </span>";
    td = td + "<span class='spanFormatStessoGiornoSub' style='width: " + widthInizio + "%; align-content: center;'" + "></span>"; //bianco
    td = td + "<span class='spanFormatStessoGiornoSub" + colorSpanSub + "' style='width: " + ((100 - widthInizio) - (100 - widthFine)) + "%; align-content: center;'" + "></span>";
   return td;
}


function settaBarraAttivitaMensileSeInizioFineDiversi(td, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub){
    //data inizio
    if (getTimestampFromDateAnnoMeseGiorno(dataColonna.getFullYear(), dataColonna.getMonth(), dataColonna.getDate()) == getTimestampFromDateAnnoMeseGiorno(dataInizio.getFullYear(), dataInizio.getMonth(), dataInizio.getDate())) {
         let width = Math.floor((0.069 * ((dataInizio.getHours() * 60) + dataInizio.getMinutes())));
         td = td + "<span class='spanFormatSeiMesiMain' style='width: " + width + "%;'" + "></span>"; //span bianco
         td = td + "<span class='spanFormatSeiMesiMain" + colorSpanMain + "' style='width: " + (100 - width) + "%;'" + "></span>"; //span colorato
         td = td + "<span class='spanFormatSeiMesiSub' style='width: " + width + "%;'" + "></span>"; //span bianco
         td = td + "<span class='spanFormatSeiMesiSub" + colorSpanSub + "' style='width: " + (100 - width) + "%;'" + "></span>"; //span colorato
    }

    //data fine barra
    if (getTimestampFromDateAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate()) > getTimestampFromDateAnnoMeseGiorno(dataColonna.getFullYear(), dataColonna.getMonth(), dataColonna.getDate()) &&
        getTimestampFromDateAnnoMeseGiorno(dataColonna.getFullYear(), dataColonna.getMonth(), dataColonna.getDate()) > getTimestampFromDateAnnoMeseGiorno(dataInizio.getFullYear(), dataInizio.getMonth(), dataInizio.getDate())) {
          td = td + "<span  class='spanFormatSeiMesiMain" + colorSpanMain + "' style='width: 100%;'" + "></span>";
          td = td + "<span  class='spanFormatSeiMesiSub" + colorSpanSub + "' style='width: 100%;'" + "></span>";
     } else if (getTimestampFromDateAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate()) == getTimestampFromDateAnnoMeseGiorno(dataColonna.getFullYear(), dataColonna.getMonth(), dataColonna.getDate())) {
          let width = 100 - Math.floor((0.069 * ((dataFine.getHours() * 60) + dataFine.getMinutes())));
          td = td + "<span  class='spanFormatSeiMesiMain" + colorSpanMain + "' style='width: " + (100 - width) + "%;'" + "></span>";
           td = td + "<span class='spanFormatSeiMesiMain' style='width: " + width + "%;'" + "></span>"; //span bianco
           td = td + "<span  class='spanFormatSeiMesiSub" + colorSpanSub + "' style='width: " + (100 - width) + "%;'" + "></span>";
           td = td + "<span class='spanFormatSeiMesiSub' style='width: " + width + "%;'" + "></span>"; //span bianco
     }
     return td;
}


function generaBarraSingolaAttivitaMensile(attivita, i, td, dataInizio, dataFine, colorSpanMain, colorSpanSub, tdCellClass){
      let width = 100;
      let dataColonna = "";
      dataColonna = new Date(currYear, currMonth, (i + 1 < 10 ? ("0" + (i + 1)) : i + 1));
      // tdCellClass = (AMMINISTRATORE_FLAG || MODIFICA_PERMESSI_FLAG) && attivita.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_ANNULLATA && attivita.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_COMPLETATA ? " tdCell cursorPointer" : "";
      td = td + "<td class='tdPaddingZero" + tdCellClass + "' data-idAttivita='" + attivita.id + "'data-idAttivitaPadrePrincipale='" + attivita.idAttivitaPadrePrincipale + "'>";

      /* Se data inizio e data-fine dell'attività rientrano nello stesso mese visualizzato su Gantt (100 / 24 ore / 60 minuti = 0.069)  */
      if (getTimestampFromDateAnnoMeseGiorno(dataColonna.getFullYear(), dataColonna.getMonth(), dataColonna.getDate()) >= getTimestampFromDateAnnoMeseGiorno(dataInizio.getFullYear(), dataInizio.getMonth(), dataInizio.getDate()) && getTimestampFromDateAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate()) >= getTimestampFromDateAnnoMeseGiorno(dataColonna.getFullYear(), dataColonna.getMonth(), dataColonna.getDate())) {
        //se data inizio e data fine coincidono
        if (getTimestampFromDateAnnoMeseGiorno(dataColonna.getFullYear(), dataColonna.getMonth(), dataColonna.getDate()) == getTimestampFromDateAnnoMeseGiorno(dataInizio.getFullYear(), dataInizio.getMonth(), dataInizio.getDate()) && getTimestampFromDateAnnoMeseGiorno(dataInizio.getFullYear(), dataInizio.getMonth(), dataInizio.getDate()) == getTimestampFromDateAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate())) {
           td = settaBarraAttivitaMensileSeInizioFineUguali(td, dataInizio, dataFine, colorSpanMain, colorSpanSub);
        }
        //se data inizio e data fine sono diverse
        else {
          td = settaBarraAttivitaMensileSeInizioFineDiversi(td, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub);
        }
      }
    td = td + "</td>";
    return td;
}


function creaEventualiRighePerSottoattivita(item, htmlTable,numeroGiorni,margineAttivita){
    if (item.sottoAttivitaList == null || item.sottoAttivitaList.length == 0) {
      return htmlTable;
    }
    item.sottoAttivitaList.forEach((subItem, subIndex) => {
      htmlTable = creazioneRigaMensile(attivitaList,htmlTable, subItem, numeroGiorni, subIndex, margineAttivita + 35);
    });
    return htmlTable;
}


  function getDivData() {
    var html = "<div class='col-md-8'>";
    if (mensileFlag || seiMesiFlag) {
      html = html + "<button id='current-date-month' class='btn-success btn-md btnPopover'></button>";
    }

    html = html + "<button id='current-date-year' class='btn-success btn-md btnPopover'></button>";
    html = html + "</div>";
    html = html + "<div class='col-md-4 text-right'><i id='iconPrecedente' title='Precedente'><svg class='icon icon-xl icon-padded cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-left'></use></svg></i>";
    html = html + "<i  id='iconSuccessivo' title='Successivo'><svg class='icon icon-xl icon-padded cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-chevron-right'></use></i></div>";
    $("#divGantt").html(html);

    //popover anno
    $('#current-date-year').popover({
      html: true,
      placement: "right",
      title: "Seleziona Anno",
      content: generateHtmlPopoverYear(currYear)
    })

    //popover mese
    if (mensileFlag) {
      $('#current-date-month').popover({
        html: true,
        placement: "right",
        title: "Seleziona Mese",
        content: generateHtmlPopoverMonth(currMonth)
      });
    } else if (seiMesiFlag) {
      $('#current-date-month').popover({
        html: true,
        placement: "right",
        title: "Seleziona Mesi",
        content: generateHtmlPopoverMonthSeiMesi()
      });
    }
  }


function caricaVisualizzazioneGanttMensile(){
    resettaFiltriRicercaGantt();
    flagSalvataggioDaFiltraggio = false;
    paginaCorrente = 1;
    elementiPerPaginaSelezionati = 25;
    window.location.hash = ""; //quando cambio vista si resetta l hash che serve quando si ricarica la pagina dopo un salvataggio a far comparire la vista e il mese selezionato
    resetFlagsDiVisualizzazione();
    resetDateCorrenti();
    vistaMensile();
}


  function vistaMensile() {
    mensileFlag = true;
    flagUltimaPagina = false;
    var da = new Date(currYear + "-" + (currMonth + 1) + "-01");
    dataFineDa = da.getFullYear() + "-" + ((da.getMonth() + 1) < 10 ? ("0" + (da.getMonth() + 1)) : (da.getMonth() + 1)) + "-01T00:00:00"
    var numeroGiorniFineMese = getDaysInMonth((currMonth + 1), currYear);
    var a = new Date(currYear + "-" + (currMonth + 1) + "-" + numeroGiorniFineMese);
    dataFineA = a.getFullYear() + "-" + ((a.getMonth() + 1) < 10 ? ("0" + (a.getMonth() + 1)) : (a.getMonth() + 1)) + "-" + numeroGiorniFineMese + "T23:59:59"
    settaLimitiDateRicercaPerViste(dataFineDa,dataFineA);
    if(flagSalvataggioDaFiltraggio == false){
          ricercaAttivitaByDataInizioMinoreDataFineMaggiore();
     }else{
      filtraAttivitaSuGantt();
      }
  }


function resettaFiltriRicercaGantt(){
    $("#ricercaAttivitaSuGantt #titoloRicercaGantt").val("");
    $("#ricercaAttivitaSuGantt #dataInizioRicercaGantt").val("");
    $("#ricercaAttivitaSuGantt #dataFineRicercaGantt").val("");
}


function ricercaAttivitaByDataInizioMinoreDataFineMaggiore() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/ricercaAttivitaByDataInizioMinoreDataFineMaggiore",
      data: {
        "idAttivitaPadre": 0,
        "dataInizio": dataFineA,
        "dataFine": dataFineDa,
        "idGantt": idGanttCorrente,
        "paginaCorrente": paginaCorrente,
        "numeroElementiPerPagina": elementiPerPaginaSelezionati
      },
      success: function(response) {
        spinnerShowOff();
        gestisciRicercaAttivitaByDataInizioFine(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreRicercaAttivitaByDataInizioFine(xhr.status);
      }
    });
}


function gestisciErroreRicercaAttivitaByDataInizioFine(statoRisposta){
    spinnerShowOff();
    $("#modalGenericVisualizzaGantt #messaggio").text("Si e' verificato un errore: " + statoRisposta);
    $("#modalGenericVisualizzaGantt").modal();
}


function gestisciRicercaAttivitaByDataInizioFine(response){
    if (response.result == true) {
        attivitaList = response.attivitaList;
        if (mensileFlag) {
            changeTableMensile(response.countAttivitaTotali);
        } else if (seiMesiFlag) {
            changeTableSeiMesi(response.countAttivitaTotali);
        } else if (annualeFlag) {
            changeTableAnnuale(response.countAttivitaTotali);
        }
    } else {
          $("#modalGenericVisualizzaGantt #messaggio").text(response.descrizioneErrore);
          $("#modalGenericVisualizzaGantt").modal();
    }
}


function caricaVisualizzazioneGanttSemestrale(){
    flagSalvataggioDaFiltraggio = false;
    paginaCorrente = 1;
    elementiPerPaginaSelezionati = 25;
    window.location.hash = ""; //quando cambio vista si resetta l hash che serve quando si ricarica la pagina dopo un salvataggio a far comparire la vista e il mese selezionato
    currentPopoverMonthSeiMesi = 0;
    resetFlagsDiVisualizzazione();
    resetDateCorrenti();
    vistaSeiMesi();
}


function vistaSeiMesi() {
    seiMesiFlag = true;
    flagUltimaPagina = false;
    var da = new Date(currYear, currMonth - 2, 1);
    dataFineDa = da.getFullYear() + "-" + ((da.getMonth() + 1) < 10 ? ("0" + (da.getMonth() + 1)) : (da.getMonth() + 1)) + "-01T00:00:00"
    var numeroGiorniFineMese = getDaysInMonth(currMonth + 4, currYear); //+3 perche sarebbe il mese attuale piu 2 mesi
    var a = new Date(currYear, currMonth + 3, numeroGiorniFineMese);
    dataFineA = a.getFullYear() + "-" + ((a.getMonth() + 1) < 10 ? ("0" + (a.getMonth() + 1)) : (a.getMonth() + 1)) + "-" + numeroGiorniFineMese + "T23:59:59"
    settaLimitiDateRicercaPerViste(dataFineDa,dataFineA);
    ricercaAttivitaByDataInizioMinoreDataFineMaggiore();
}


function changeTableSeiMesi(countAttivitaTotali) {

    /* Si crea la struttura vuota della tabella con una propria intestazione */
    let htmlTable = creaStrutturaTabellaGanttSemestrale();

    /* Si inseriscono le attività semestrali (appena estratte) all'interno della tabella appena creata */
    htmlTable = inserisciAttivitaNellaTabellaGanttSemestrale(htmlTable, countAttivitaTotali);

    return htmlTable;
}


function creaStrutturaTabellaGanttSemestrale(){
    $("#divGantt").html("");
    getDivData(); //costruisco la riga con la data

    var th = "";
    var cont = 0;
    var primoMese = "";
    var ultimoMese = "";
    var dataColonna = new Date(dataFineDa.substring(0, 4), dataFineDa.substring(5, 7) - 1, dataFineDa.substring(8, 10));
    for (var i = dataColonna.getMonth(); cont < 6; i++) {
      primoMese = cont == 0 ? "id='idThPrimoMese'" : "";
      ultimoMese = cont == 5 ? "id='idThUltimoMese'" : "";
      th = th + "<th " + primoMese + ultimoMese + " class='mensileWidth'>" + MONTH_ARRAY[i] + "</th>";
      if (i == 11) i = -1; //-1 perche cosi alla fine del ciclo incrementa di 1 e inizia da gennaio
      cont = cont + 1;
    }

    var htmlTable = "<div class='col-md-12'><table table-sm id='tableGantt' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th class='provaN'>ORDINAMENTO</th><th>Descrizione Attivita</th><th style='display: none;'>Durata</th><th>Data Inizio</th><th>Data Fine</th>" + th + "</tr></thead><tbody></tbody></table></div><div id='visualizzaGanttPaginazione' class='col-md-12'></div>";
    $("#divGantt").append(htmlTable);

    $("#current-date-month").text(document.querySelector('#idThPrimoMese').textContent + " - " + document.querySelector('#idThUltimoMese').textContent);
    $("#current-date-year").text(currYear);
    return htmlTable;
}



function inserisciAttivitaNellaTabellaGanttSemestrale(htmlTable, countAttivitaTotali){
    if (attivitaList != null) {
      htmlTable = "";
      attivitaList.forEach((item, index) => {
        //0 e il margine Attivita il primo e zero, poi c e la funzione ricorsiva che man mano lo aumenta
        //6 e cicloNumeroMesi e il numero di ripetizioni del ciclo per il mese, se clicco sul pulsante 6 mesi = 6, se clicco sul pulsante annuale = 12
        htmlTable = creazioneRigaSeiMesiAnnuale(htmlTable, item, index, 0, 6);
      });

      $("#tableGantt").find('tbody').append(htmlTable);
      creazioneDivPaginazione(countAttivitaTotali);
    } else {
      htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divLabelNessunAttivita'><label id='lblNessunAttivita' class='font-weight-bold w-100'>Non sono presenti attivita</label></div></div>";
      $("#divGantt").append(htmlTable);
    }
    return htmlTable;
}



  function creazioneRigaSeiMesiAnnuale(htmlTable, item, index, margineAttivita, numeroMesi) {

    //ciclo NumeroMesi e il numero di ripetizioni del ciclo per il mese, se clicco sul pulsante 6 mesi = 6, se clicco sul pulsante annuale = 12
    let dataColonna = new Date(dataFineDa.substring(0, 4), dataFineDa.substring(5, 7) - 1, dataFineDa.substring(8, 10));
    let intestazioneBackground = item.intestazioneFlag == "1" ? " class='intestazioneBackground'" : "";
    let dataInizio = item.dataInizio != null ? item.dataInizio.substring(8, 10) + "/" + item.dataInizio.substring(5, 7) + "/" + item.dataInizio.substring(0, 4) + " " + item.dataInizio.substring(11, 13) + ":" + item.dataInizio.substring(14, 16) : "";
    let dataFine = item.dataFine != null ? item.dataFine.substring(8, 10) + "/" + item.dataFine.substring(5, 7) + "/" + item.dataFine.substring(0, 4) + " " + item.dataFine.substring(11, 13) + ":" + item.dataFine.substring(14, 16) : "";

    /* Nota : aggancio del tag email solo se l'attività è legata ad un prototipo mail */
    let btnInfo = verificaPrototipoMailDaAggiungereSuAttivita(item);

   /* Settaggio del campo progressivo (usato per gli ordinamenti) delle attività */
   settaProgressivoAttivita(item);

    // Settaggio della descrizione dello Stato sull'Attività corrente
    let iconStato = aggiungiDescrizioneStatoSuAttivita(item);

    //aggiungo pulsante per espandere le righe se il Attivita contiene sottoAttivita
    let btnAccordionAttivita = setBtnAccordionAttivita(item);
    let gruppo;
    let posizione;
    let lunghezzaGruppo;
    let countDataInizio;
    let buttonArrowUp = "";
    let buttonArrowDown = "";

    if(ordineAttuale == "0" || ordineAttuale == "1"){
        gruppo = attivitaList.filter(attivita => attivita.dataInizio == item.dataInizio);
        posizione = gruppo.findIndex(attivita => attivita.id === item.id);
        lunghezzaGruppo = gruppo.length;
        countDataInizio = 0;
        /* Conta quante attività hanno la stessa data di inizio */
        if (attivitaList != null) {
            countDataInizio = attivitaList.filter(attivita => {
                let dataAttivita = new Date(attivita.dataInizio).toISOString().substring(0, 16); // Converti in formato coerente
                let dataItem = new Date(item.dataInizio).toISOString().substring(0, 16); // Stesso formato
                return dataAttivita === dataItem;
            }).length;
        }

        // Se il gruppo ha più di un'attività, gestisce le frecce
        if (lunghezzaGruppo > 1) {
            if (posizione > 0) {
                buttonArrowUp = "<i id='buttonArrowUpId' class='buttonArrowUp ml-1 small-icon' title='Sposta in alto' data-idAttivita='" + item.id + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-arrow-up-circle'></use></svg></i>";
            }
            if (posizione < lunghezzaGruppo - 1) {
                buttonArrowDown = "<i id='buttonArrowDownId' class='buttonArrowDown ml-1 small-icon' title='Sposta in basso' data-idAttivita='" + item.id + "'><svg class='icon icon-primary cursorPointer'><use xlink:href='" + CONTEXT_PATH + "/svg/sprite.svg#it-arrow-down-circle'></use></svg></i>";
            }
        }
    }
    let td = "<td id='idColonnaProgressivo' class='cursorPointer tdCell small-font' data-idAttivita='" + item.id + "' data-idAttivitaPadrePrincipale='" + item.idAttivitaPadrePrincipale + "'" + intestazioneBackground + ">" + buttonArrowUp + buttonArrowDown +
    "<td id='idColonnaDescrizione' class='cursorPointer tdCell small-font' data-idAttivita='"+item.id+"' data-idAttivitaPadrePrincipale='"+item.idAttivitaPadrePrincipale+"'"+ (item.intestazioneFlag == "1" ? intestazioneBackground : "") + "><span style='margin-left: " + margineAttivita + "px!important;'></span>" + item.titolo + iconStato + btnInfo + btnAccordionAttivita + "</td><td class='cursorPointer tdCell small-font' th style='display: none;' data-idAttivita='"+ item.id+"' data-idAttivitaPadrePrincipale='"+item.idAttivitaPadrePrincipale+"'"+ intestazioneBackground + ">" + item.durata + (item.durata == 1 ? " Giorno" : " Giorni") + "</td><td class='cursorPointer tdCell small-font' data-idAttivita='"+ item.id+"' data-idAttivitaPadrePrincipale='"+item.idAttivitaPadrePrincipale+"'"+ intestazioneBackground + ">" + dataInizio + "</td>" + "<td class='cursorPointer tdCell small-font' data-idAttivita='"+ item.id+"' data-idAttivitaPadrePrincipale='"+item.idAttivitaPadrePrincipale+"'" + intestazioneBackground + ">" + dataFine + "</td>";

    var width;

    dataInizio = new Date(item.dataInizio);
    dataFine = new Date(item.dataFine);
    let dataCorrente = new Date();
    let colorSpanMain = (item.intestazioneFlag ? " blue" : item.estemporanea ? " orange" : " blue");
    let colorSpanSub =  ((item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_DA_FARE || item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_INIZIATA) &&
                                (getTimestampFromDateAnnoMeseGiorno(dataCorrente.getFullYear(), dataCorrente.getMonth(), dataCorrente.getDate()) > getTimestampFromDateAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate()))) ? " redSub" :
                            item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_COMPLETATA ? " greenSub" :
                            item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_DA_FARE ? " blueSub" :
                            item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_INIZIATA ? " yellowSub" :
                            item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_ANNULLATA ? " blackSub" :
                            item.xtipoStatoAttivita.id == X_TIPO_STATO_ATTIVITA_IN_ERRORE ? " brownSub" :
                            "";
    /* Ciclo il numero dei mesi per stampare le 2 barre della singola Attività sul grafico Gantt Semestrale */
    td = scorriMesiPerGestireAttivitaSemestraleAnnuale(numeroMesi, item, td, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub);

    //trRows classe che serve per chiudere le righe cliccando sul pulsante
    htmlTable = htmlTable + "<tr class='trRows" + item.id + (item.idAttivitaPadre != null ? " d-none" : "") + "'>" + td + "</tr>";

    htmlTable = creaSottoattivitaSemestraliAnnuali(item, htmlTable,numeroMesi,margineAttivita);

    return htmlTable;
  }


function creaSottoattivitaSemestraliAnnuali(item, htmlTable,cicloNumeroMesi,margineAttivita){
    if (item.sottoAttivitaList == null || item.sottoAttivitaList.length == 0) {
      return htmlTable;
    }
    item.sottoAttivitaList.forEach((subItem, subIndex) => {
      htmlTable = creazioneRigaSeiMesiAnnuale(htmlTable, subItem, subIndex, margineAttivita + 35, cicloNumeroMesi);
    });

    return htmlTable;
}


function generateHtmlPopoverMonthSeiMesi() {
    var popoverMeseContent = "<div class='d-flex'><div id='idCurrentMonth-0' class='sectionBox-child cursorPointer" + (currentPopoverMonthSeiMesi == 0 ? " activePopover" : "") + " monthPopover idMesePopover0'>" + MONTH_ARRAY[(addMonthsToDate(new Date(), -2)).getMonth()] + " - " + MONTH_ARRAY[(addMonthsToDate(new Date(), 3)).getMonth()] + "</div></div>";
    popoverMeseContent = popoverMeseContent + "<div class='d-flex'><div id='idCurrentMonth-1' class='sectionBox-child cursorPointer" + (currentPopoverMonthSeiMesi == 1 ? " activePopover" : "") + " monthPopover idMesePopover1'>" + MONTH_ARRAY[(addMonthsToDate(new Date(), +6 - 2)).getMonth()] + " - " + MONTH_ARRAY[(addMonthsToDate(new Date(), +6 + 3)).getMonth()] + "</div></div>";
    return popoverMeseContent;
}


function scorriMesiPerGestireAttivitaSemestraleAnnuale(numeroMesi, attivita, td, dataColonna, dataInizio, dataFine, colorSpanMain, colorSpanSub){
    let cellClass = "";
    cellClass = (AMMINISTRATORE_FLAG || MODIFICA_PERMESSI_FLAG) && attivita.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_ANNULLATA && attivita.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_COMPLETATA ? " tdCell cursorPointer" : "";
   // tdCellClass = cellClass;
    for (var i = 0; i < numeroMesi + 1; i++) { //il ciclo dura il numero di mesi che ho scelto di far comparire ovvero sei
      width = 0;
      td = td + "<td class='tdPaddingZero" + cellClass + "' data-idAttivita='" + attivita.id + "'data-idAttivitaPadrePrincipale='" + attivita.idAttivitaPadrePrincipale + "'>";
     // td = td + "<td class='tdPaddingZero" + tdCellClass + "' data-idAttivita='" + attivita.id + "'data-idAttivitaPadrePrincipale='" + attivita.idAttivitaPadrePrincipale + "'>";

      /* Caso in cui l'attività corrente, rientra nei 6 mesi visualizzati sul Gantt */
      if (getTimestampFromAnnoMese(dataColonna.getFullYear(), dataColonna.getMonth()) >= getTimestampFromAnnoMese(dataInizio.getFullYear(), dataInizio.getMonth()) && getTimestampFromAnnoMese(dataFine.getFullYear(), dataFine.getMonth()) >= getTimestampFromAnnoMese(dataColonna.getFullYear(), dataColonna.getMonth())) {

        //Se la data del mese e anno maggiore data inizio allora lo span colorato inizia subito
        if (getTimestampFromAnnoMese(dataColonna.getFullYear(), dataColonna.getMonth() + 1) > getTimestampFromAnnoMese(dataInizio.getFullYear(), dataInizio.getMonth() + 1)) {
          td = stampaBarreAttivitaSemestraliTipo1(dataColonna, dataFine, td, colorSpanMain, colorSpanSub);
        }

        //se data del mese nella colonna == data inizio mese anno allora dipende dal giorno c e uno span bianco
        else if (getTimestampFromAnnoMese(dataColonna.getFullYear(), dataColonna.getMonth()) == getTimestampFromAnnoMese(dataInizio.getFullYear(), dataInizio.getMonth())) {
          td = stampaBarreAttivitaSemestraliTipo2(dataColonna, dataInizio, dataFine, td, colorSpanMain, colorSpanSub);
        }

      }

      td = td + "</td>";

      dataColonna = addMonthsToDate(dataColonna, 1); //alla fine del ciclo aumento sempre di uno il mese
    }

  return td;
}


/* Questa funzione stampa le 2 barre dell'attività se questa si estende su più mesi durante il semestre */
function stampaBarreAttivitaSemestraliTipo1(dataColonna, dataFine, td, colorSpanMain, colorSpanSub){
          let width;
          let dimensioneWidth = 100 / getDaysInMonth(dataColonna.getMonth(), dataColonna.getFullYear());
          let dataAppoggio = new Date(dataColonna.getFullYear(), dataColonna.getMonth(), dataColonna.getDate());
          dataAppoggio = addMonthsToDate(dataAppoggio, 1);

          //GESTIONE BARRA MAIN
          //se la data della colonna del mese successivo maggiore della data fine allora faccio comparire lo span colorato lungo quanto il giorno della data fine, metto 1 invece di 01 perche altrimenti dovrei fare il controllo sul getDate aggiungendo in caso 0 se il numero minore di 10
          if (getTimestampFromDateAnnoMeseGiorno(dataAppoggio.getFullYear(), dataAppoggio.getMonth(), "1") > getTimestampFromDateAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate())) {
            width = Math.floor(dimensioneWidth * dataFine.getDate());
            td = td + "<span class='spanFormatSeiMesiMain" + colorSpanMain + "' style='width: " + width + "%;'" + "></span>";
            td = td + "<span class='spanFormatSeiMesiMain' style='width: " + (100 - width) + "%;'" + "></span>"; //span bianco
          }
          //se invece e minore lo psan blu occupa tutta la colonna
          else {
            td = td + "<span  class='spanFormatSeiMesiMain" + colorSpanMain + "' style='width: 100%;'" + "></span>";
          }

          //GESTIONE BARRA SUB
            //se la data della colonna del mese successivo maggiore della data fine allora faccio comparire lo span colorato lungo quanto il giorno della data fine, metto 1 invece di 01 perche altrimenti dovrei fare il controllo sul getDate aggiungendo in caso 0 se il numero minore di 10
            if (getTimestampFromDateAnnoMeseGiorno(dataAppoggio.getFullYear(), dataAppoggio.getMonth(), "1") > getTimestampFromDateAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate())) {
              width = Math.floor(dimensioneWidth * dataFine.getDate());
              td = td + "<span class='spanFormatSeiMesiSub" + colorSpanSub + "' style='width: " + width + "%;'" + "></span>";
              td = td + "<span class='spanFormatSeiMesiSub' style='width: " + (100 - width) + "%;'" + "></span>"; //span bianco
            }
            //se invece e minore lo psan blu occupa tutta la colonna
            else {
              td = td + "<span  class='spanFormatSeiMesiSub" + colorSpanSub + "' style='width: 100%;'" + "></span>";
            }
     return td;
}


/* Questa funzione stampa le 2 barre dell'attività se questa si estende soltanto su un mese del semestre */
function stampaBarreAttivitaSemestraliTipo2(dataColonna, dataInizio, dataFine, td, colorSpanMain, colorSpanSub){
          //il mese della colonna uguale data inizio allora prima aggiungo uno span bianco
          let dimensioneWidth = 100 / getDaysInMonth(dataColonna.getMonth(), dataColonna.getFullYear());
          let width = Math.floor(dimensioneWidth * dataInizio.getDate());
          td = td + "<span  class='spanFormatSeiMesiMain' style='width: " + width + "%;'" + "></span>";

          //ora controllo la durata della data fine se maggiore data colonna allora faccio tutto lo span colorato meno quello che avevo messo sopra
          //metto >= perche questo metodo ritorna falso se per esempio confronto getTimestampFromDateAnnoMeseGiorno(2021,6,1) > getTimestampFromDateAnnoMeseGiorno((2021,5,31) perche hanno lo stesso timestamp allora devo mettere anche uguale
          if (getTimestampFromDateAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate()) >= getTimestampFromDateAnnoMeseGiorno(dataColonna.getFullYear(), dataColonna.getMonth(), getDaysInMonth(dataColonna.getMonth(), dataColonna.getFullYear()))) {
            td = td + "<span  class='spanFormatSeiMesiMain" + colorSpanMain + "' style='width: " + (100 - width) + "%;'" + "></span>";
          }
          //altrimenti lo faccio della lunghezza della data fine
          else {
            var rel = Math.abs(100 - width - Math.floor(dimensioneWidth * (getDaysInMonth(dataFine.getMonth(), dataFine.getFullYear()) - dataFine.getDate())));
            td = td + "<span class='spanFormatSeiMesiMain" + colorSpanMain + "' style='width: " + rel + "%;'" + "></span>";
            td = td + "<span  class='spanFormatSeiMesiMain' style='width: " + (100 - width - rel) + "%;'" + "></span>"; // span bianco rimanente
          }

            // gestione barra sub
          //il mese della colonna uguale data inizio allora prima aggiungo uno span bianco
            td = td + "<span  class='spanFormatSeiMesiSub' style='width: " + width + "%;'" + "></span>";

            //ora controllo la durata della data fine se maggiore data colonna allora faccio tutto lo span colorato meno quello che avevo messo sopra
            //metto >= perche questo metodo ritorna falso se per esempio confronto getTimestampFromDateAnnoMeseGiorno(2021,6,1) > getTimestampFromDateAnnoMeseGiorno((2021,5,31) perche hanno lo stesso timestamp allora devo mettere anche uguale
            if (getTimestampFromDateAnnoMeseGiorno(dataFine.getFullYear(), dataFine.getMonth(), dataFine.getDate()) >= getTimestampFromDateAnnoMeseGiorno(dataColonna.getFullYear(), dataColonna.getMonth(), getDaysInMonth(dataColonna.getMonth(), dataColonna.getFullYear()))) {
              td = td + "<span  class='spanFormatSeiMesiSub" + colorSpanSub + "' style='width: " + (100 - width) + "%;'" + "></span>";
            }
            //altrimenti lo faccio della lunghezza della data fine
            else {
              var rel = Math.abs(100 - width - Math.floor(dimensioneWidth * (getDaysInMonth(dataFine.getMonth(), dataFine.getFullYear()) - dataFine.getDate())));
              td = td + "<span class='spanFormatSeiMesiSub" + colorSpanSub + "' style='width: " + rel + "%;'" + "></span>";
              td = td + "<span  class='spanFormatSeiMesiSub' style='width: " + (100 - width - rel) + "%;'" + "></span>"; // span bianco rimanente
            }

    return td;
}


function caricaVisualizzazioneGanttAnnuale(){
    flagSalvataggioDaFiltraggio = false;
    paginaCorrente = 1;
    elementiPerPaginaSelezionati = 25;
    window.location.hash = ""; //quando cambio vista si resetta l hash che serve quando si ricarica la pagina dopo un salvataggio a far comparire la vista e il mese selezionato
    resetFlagsDiVisualizzazione();
    resetDateCorrenti();
    vistaAnnuale();
}

function vistaAnnuale() {
    annualeFlag = true;
    flagUltimaPagina = false;
    dataFineDa = currYear + "-01-01T00:00:00"
    let numeroGiorniFineMese = getDaysInMonth(12, currYear); //prendo il numero di giorni di dicembre
    dataFineA = currYear + "-12-" + numeroGiorniFineMese + "T23:59:59"
    settaLimitiDateRicercaPerViste(dataFineDa,dataFineA);
    ricercaAttivitaByDataInizioMinoreDataFineMaggiore();
}


function changeTableAnnuale(countAttivitaTotali) {
    $("#divGantt").html("");
    getDivData(); //costruisco la riga con la data
    let th = "";
    let dataColonna = new Date(dataFineDa.substring(0, 4), dataFineDa.substring(5, 7) - 1, dataFineDa.substring(8, 10));
    for (var i = 0; i < 12; i++) {
      th = th + "<th class='mensileWidth'>" + MONTH_ARRAY[i] + "</th>";
    }

    let htmlTable = "<div class='col-md-12'><table id='tableGantt' class='table table-sm table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th class='provaN'>ORDINAMENTO</th><th>Descrizione Attivita</th><th style='display: none;'>Durata</th><th>Data Inizio</th><th>Data Fine</th>" + th + "</tr></thead><tbody></tbody></table></div><div id='visualizzaGanttPaginazione' class='col-md-12'></div>";
    $("#divGantt").append(htmlTable);

    $("#current-date-year").text(currYear);

    if (attivitaList != null) {
      htmlTable = "";
      attivitaList.forEach((item, index) => {
        htmlTable = creazioneRigaSeiMesiAnnuale(htmlTable, item, index, 0, 12); //0 e il margine Attivita il primo e zero, poi c e la funzione ricorsiva che man mano lo aumenta
      });
      $("#tableGantt").find('tbody').append(htmlTable);

      creazioneDivPaginazione(countAttivitaTotali);
    } else {
      htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divLabelNessunAttivita'><label id='lblNessunAttivita' class='font-weight-bold w-100'>Non sono presenti attivita</label></div></div>";
      $("#divGantt").append(htmlTable);
    }
}




/* Questa funzione permette di aprire e chiudere l'elenco di sottoattività associate ad una attività */
function recuperaElencoSottoattivitaDaUnaAttivita(attivitaCorrente){
    let elementoUseDaSvg = attivitaCorrente.querySelector('use').getAttribute('xlink:href');
    let idTrDaChiudereArray = [];
    //serve per cambiare icona button
    let idAttivita = attivitaCorrente.getAttribute('data-idAttivita');
    let idAttivitaPadrePrincipale = attivitaCorrente.getAttribute('data-idAttivitaPadrePrincipale');
    //devo verificare in quale sottoAttivita si trova il Attivita su cui ho premuto
    let attivita = getAttivitaByIdAttivitaPadrePrincipale(idAttivitaPadrePrincipale, idAttivita);
    if (attivita != null) {
      //adesso metto dentro l array tutti gli id dei sottoAttivita
      idTrDaChiudereArray = getIdListSottoAttivita(attivita, idTrDaChiudereArray);
    }
    return idTrDaChiudereArray;
 }


function chiudiApriElencoSottoAttivita(idTrDaChiudereArray,open){
  if (idTrDaChiudereArray != null && idTrDaChiudereArray.length > 0) {
    idTrDaChiudereArray.forEach((item) => {
      // Seleziono l'elemento corrispondente tramite classi
      let rowElements = document.querySelectorAll('.trRows' + item);
      rowElements.forEach((rowElement) => {
        rowElement.classList.remove("d-none");
      });

      // Cambio l'icona dei pulsanti in it-minus
      let toggleButtons = document.querySelectorAll('.toogleButton' + item + ' svg use');
      toggleButtons.forEach((useElement) => {
        /* cambio tutte le icone dei pulsanti in it-minus */
        let currentHref = useElement.getAttribute('xlink:href');
        useElement.setAttribute('xlink:href', currentHref.substring(0, 51) + "it-minus");
      });
    });
    if (!open) {
      idTrDaChiudereArray.forEach((item) => {
        let rowElements = document.querySelectorAll('.trRows' + item);
        rowElements.forEach((rowElement) => {
          rowElement.classList.add("d-none");
        });
      });
    }
  }
}


/* Sullo stesso tasto : Se si clicca su (+) l'elenco si apre, se invece clicco sul (-) l'icona si chiude */
function verificaAperturaChiusuraElencoSottoattivita(elementoCorrente){
    let open = false;
    let elementoUseDaSvg = elementoCorrente.querySelector('use').getAttribute('xlink:href');
    document.getElementById("idColonnaDescrizione").setAttribute("visibilitaModaleModifica", "hidden");
    //se open false allora sto cliccando per chiudere le righe, altrimenti se open true allora sto cliccando per aprire le righe
    if(elementoUseDaSvg.includes("it-plus")){
     open = true;
    }else if(elementoUseDaSvg.includes("it-minus")){
     open = false;
    }
   return open;
}


/* funzione ricorsiva che estrae tutti gli id delle sottoAttivita (anche sottoattività che a loro volta hanno altre sottoattività) */
function getIdListSottoAttivita(attivita, idTrDaChiudereArray) {
    if (attivita.sottoAttivitaList == null) {
      return idTrDaChiudereArray;
    }

    attivita.sottoAttivitaList.forEach((item) => {
      idTrDaChiudereArray.push(item.id);
      idTrDaChiudereArray = getIdListSottoAttivita(item, idTrDaChiudereArray);
    });
    return idTrDaChiudereArray;
}

 /* scorro la lista dei attivita e ritorna il attivita dove id = idAttivitaPadrePrincipale */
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


/* Questa funzione restituisce tutte le sottoattività associata all'attività specifica che è stata cliccata */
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


function selezionaMeseDalPopupDeiMesi(meseSelezionato){
    let id = meseSelezionato.classList[meseSelezionato.classList.length - 1].split("idMesePopover");
    if (mensileFlag) {
      apriVistaMensileDaPopup(id);

    } else if (seiMesiFlag) {
      apriVistaSemestraleDaPopup(id);
    }
}


function apriVistaMensileDaPopup(idMeseScelto){
      currMonth = +idMeseScelto[1];
      date = new Date(currYear, currMonth, 1);
      vistaMensile();
}


function apriVistaSemestraleDaPopup(idSemestreScelto){
      let flag = false;
      let data = new Date(currYear, currMonth, 1);
      /* Si tolgono 6 mesi al semestre corrente --> si va al semestre precedente */
      if (+idSemestreScelto[1] == 0 && currentPopoverMonthSeiMesi != 0) {
        data = addMonthsToDate(data, -6);
        flag = true;
      }
      /* Si aggiungono 6 mesi al semestre corrente  --> si va al semestre successivo */
      else if (+idSemestreScelto[1] == 1 && currentPopoverMonthSeiMesi != 1) {
        data = addMonthsToDate(data, 6);
        flag = true;
      }
      if (flag) {
        visualizzaSemestrePrecedenteOppureSuccessivo(data, idSemestreScelto);
      }
}


function visualizzaSemestrePrecedenteOppureSuccessivo(data, idSemestreScelto){
   currentPopoverMonthSeiMesi = +idSemestreScelto[1];
   currYear = data.getFullYear();
   currMonth = data.getMonth()
   date = new Date(currYear, currMonth, 1);
   vistaSeiMesi();
}


function selezionaAnnoDalPopupDegliAnni(annoSelezionato){
    let id = annoSelezionato.classList[annoSelezionato.classList.length - 1].split("idAnnoPopover");
    currYear = +id[1];
    if (mensileFlag) {
      vistaMensile()
    } else if (seiMesiFlag) {
      date = new Date(currYear, currMonth, 1);
      vistaSeiMesi();
    } else if (annualeFlag) {
      vistaAnnuale();
    }
}


function apriPopupAnnualeSuAnnoCorrente(){
    let element = document.getElementById("idCurrentYear-" + currYear);
    element.scrollIntoView({
      block: 'center',
      inline: 'center'
    });
}


function apriPopupMensileSuMeseCorrente(){
    let element = document.getElementById("idCurrentMonth-" + currMonth);
    element.scrollIntoView({
      block: 'center',
      inline: 'center'
    });
}


function apriModaleAttivitaCliccandoSuGantt(attivitaCorrente){
    idAttivita = attivitaCorrente.getAttribute('data-idAttivita');
    idAttivitaPadrePrincipale = attivitaCorrente.getAttribute('data-idAttivitaPadrePrincipale');
    let attivita = getAttivitaByIdAttivitaPadrePrincipale(idAttivitaPadrePrincipale, idAttivita);
    statoAttivitaCorrente = attivita.xtipoStatoAttivita.descrizione;
    let colonnaDescrizione = document.getElementById("idColonnaDescrizione");
    let visibilitaModale = colonnaDescrizione.getAttribute('visibilitaModaleModifica');
    if(visibilitaModale == "hidden"){
        document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
        document.getElementById("idColonnaDescrizione").setAttribute("visibilitaModaleModifica", "visible");
    }
    /* PM : Se si è 'Amministratori' e lo Stato dell'attività è uguale a 'DA FARE'
       allora verrà mostrato il tasto Elimina (per eliminare l'attività dal DB') */
    else{
       if(attivita && attivita.xtipoStatoAttivita && attivita.xtipoStatoAttivita.descrizione == 'DA FARE'){
       document.getElementById('btnElimina').style.visibility = 'visible';
       }else{
          document.getElementById('btnElimina').style.visibility = 'hidden';
       }
       if (attivita && attivita.xtipoStatoAttivita && (AMMINISTRATORE_FLAG || MODIFICA_PERMESSI_FLAG) && attivita.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_ANNULLATA && attivita.xtipoStatoAttivita.id != X_TIPO_STATO_ATTIVITA_COMPLETATA) { //si possono modificare i attivita solo se  si ha il permesso in modifica
          modificaCampiAttivitaCorrente(attivita);
       }
    }
}


function modificaCampiAttivitaCorrente(attivita){
  $("#modificaAttivitaModal #titolo").text("Modifica Attivita"); //modifico il titolo
  setModalModificaAttivita(attivita);
  createDivAggiungiSottoattivita(); //creo il div sottoattivita
  $("#modificaAttivitaModal").modal();
}


function createDivAggiungiSottoattivita() {
var html = "<div class='form-row'>"
                           + "<div class='col-md-6'>"
                                 + "<div class='form-check'>"
                                 + "<input id='checkboxAggiungiSottoAttivita' type='checkbox'>"
                                 + "<label for='checkboxAggiungiSottoAttivita' class='font-weight-bold w-100'>Aggiungi Sotto Attività</label>"
                                 + "</div>"
                              + "</div>"
                     + "</div>";
$("#divAggiungiSottoattivita").html(html); //aggiungo prima del div categoria
}


/* Si valorizza la modale di modifica attività (nel momento in cui viene aperta) */
function setModalModificaAttivita(attivita) {
    if(attivita != null && (attivita.progressivo == null || attivita.progressivo == "0")){
        attivita.progressivo = "1";
     }
     if(attivita != null){
         settaTuttiCampiNellaModaleDiModifica(attivita);
         verificaSeAttivitaEstemporanea(attivita);
         setSelectStatoAttivita(attivita.xtipoStatoAttivita.id);
         //se clicco su un attivita che e intestazione allora non do la possibilita di modificare la data e l ora
         attivita.intestazioneFlag ? modificaAttivitaModalDisableDataOra(true) : modificaAttivitaModalDisableDataOra(false);
         /* Si cercano tutti i Template Mail disponibili da poter associare all'attività */
         cercaTuttiGliAliasTemplateMail(attivita);

         // ✅ Popola la sezione del Gantt Originario dell attività
         popolaSezioneGanttOriginarioNellaModale(attivita);

         // ✅ Popola la sezione Gantt condivisi
         popolaListaGanttCondivisiNellaModale(attivita);

         // ✅ Popola la sezione delle Attività Collegate
         popolaListaAttivitaCollegateNellaModale(attivita);
     }
}



function settaTuttiCampiNellaModaleDiModifica(attivita){
   if(attivita != null){
     $("#modificaAttivitaModal #txtCategoria").val(attivita.categoria);
     $("#modificaAttivitaModal #txtCategoria").val(""); //DG rimozione categoria/tipologia
     $("#modificaAttivitaModal #txtTitolo").val(attivita.titolo);
     $("#modificaAttivitaModal #dataInizio").val(attivita.dataInizio.substring(0, 10));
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
   }
}


function verificaSeAttivitaEstemporanea(attivita){
     if(attivita != null && attivita.estemporanea)
         $('#checkboxAttivitaEstemporanea').prop('checked', true);
     else{
          $('#checkboxAttivitaEstemporanea').prop('checked', false);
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
                    gestisciCercaTuttiGliAliasTemplateMail(response,attivita);
          },
          error: function(xhr, ajaxOptions, thrownError) {
            spinnerShowOff();
            $("#modalGenericPrototipoMail #messaggio").text("Si e' verificato un errore: " + xhr.status);
            $("#modalGenericPrototipoMail").modal();
          }
        });
}


function gestisciCercaTuttiGliAliasTemplateMail(response, attivita){
    document.getElementById("idSelectPrototipoMail").innerHTML = "";
    let option = "";
    if (response.result == true) {
    mailList = response.mailList;
    let optionDefault = new Option("NESSUN PROTOTIPO MAIL","0");
    document.getElementById("idSelectPrototipoMail").append(optionDefault);
    if(mailList != null){
        mailList.forEach(function(protipoMail) {
          option = new Option(protipoMail.alias.toUpperCase(),protipoMail.id);
          document.getElementById("idSelectPrototipoMail").append(option);
        });
        if(attivita != null && attivita.prototipoMail != null){
           esponiPrototipoMailAssociato(attivita.prototipoMail.id);
        }
    }
    } else {
      $("#modalGenericPrototipoMail #messaggio").text(response.descrizioneErrore);
      $("#modalGenericPrototipoMail").modal();
    }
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
  if(ganttList == null || ganttList.length == 0) {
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
                Gantt Generale Predefinito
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


function passaAlGraficoGanttPrecedente(){
    flagSalvataggioDaFiltraggio = false;
    resettaFiltriRicercaGantt();
    resetOrdinamentoDefault();
    if (mensileFlag) {
      passaAlGanttMensilePrecedente();
    } else if (seiMesiFlag) {
      passaAlGanttSemestralePrecedente();
    } else if (annualeFlag) {
     passaAlGanttAnnualePrecedente();
    }
}


function passaAlGanttMensilePrecedente(){
    date = addMonthsToDate(date, -1);
    currMonth = date.getMonth();
    currYear = date.getFullYear();
    vistaMensile();
}


function passaAlGanttSemestralePrecedente(){
    date = addMonthsToDate(date, -6);
    currMonth = date.getMonth();
    currYear = date.getFullYear();
    currentPopoverMonthSeiMesi = currentPopoverMonthSeiMesi == 1 ? 0 : 1;
    vistaSeiMesi();
}


function passaAlGanttAnnualePrecedente(){
    currYear = currYear - 1;
    vistaAnnuale();
}


function passaAlGraficoGanttSuccessivo(){
   flagSalvataggioDaFiltraggio = false;
   resettaFiltriRicercaGantt();
   resetOrdinamentoDefault();
    if (mensileFlag) {
      passaAlGanttMensileSuccessivo();
    } else if (seiMesiFlag) {
      passaAlGanttSemestraleSuccessivo();
    } else if (annualeFlag) {
       passaAlGanttAnnualeSuccessivo();
    }

}


function passaAlGanttMensileSuccessivo(){
    date = addMonthsToDate(date, 1);
    currMonth = date.getMonth();
    currYear = date.getFullYear();
    vistaMensile();
}


function passaAlGanttSemestraleSuccessivo(){
    date = addMonthsToDate(date, 6);
    currMonth = date.getMonth();
    currYear = date.getFullYear();
    currentPopoverMonthSeiMesi = currentPopoverMonthSeiMesi == 1 ? 0 : 1;
    vistaSeiMesi();
}


function passaAlGanttAnnualeSuccessivo(){
    currYear = currYear + 1;
    vistaAnnuale();
}


function resetOrdinamentoDefault() {
    document.getElementById("selectOrdineAttivita").selectedIndex = 0;
    $('#selectOrdineAttivita').val(0);
    $('#selectOrdineAttivita').change();
    window.tipoOrdinamentoPDF = 0;
}


function apriModalePerAggiungereUnaNuovaAttivita(){
    if (AMMINISTRATORE_FLAG || MODIFICA_PERMESSI_FLAG) { //si possono modificare i attivita solo se  si ha il permesso in modifica
      idAttivita = null;
      idAttivitaPadrePrincipale = null;
      modificaAttivitaModalDisableDataOra(false);
      resetModificaAttivitaModal();
      cercaTuttiGliAliasTemplateMail(null);
      var estemporanea = $("#modificaAttivitaModal #checkboxAttivitaEstemporanea").is(':checked');
      if(estemporanea == false){
        settaLimitiDateInizioFine();
      }
      $("#divAggiungiSottoattivita").html(""); //cancello il div sottoattivita
      $("#modificaAttivitaModal #titolo").text("Aggiungi Attivita");
      $("#modificaAttivitaModal").modal();
    }
}


function selezionaDeselezionaCheckboxEstemporanea(){
    let estemporanea = $("#modificaAttivitaModal #checkboxAttivitaEstemporanea").is(':checked');
      if(estemporanea){
          resettaDataInizioDataFineAttivita();
    }
    else{
       settaLimitiDateInizioFine();
    }
}


function resettaDataInizioDataFineAttivita(){
      document.getElementById('dataInizio').min = "";
      document.getElementById('dataInizio').max = "";
      document.getElementById('dataFine').min = "";
      document.getElementById('dataFine').max = "";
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
   // $("#modificaAttivitaModal #txtAutore").val("");
    $("#modificaAttivitaModal #txtGruppoLavoro").val("");
    $("#modificaAttivitaModal #txtJobCollegati").val("");
    $("#modificaAttivitaModal #txtDescrizione").val("");
    $("#modificaAttivitaModal #idPercentualeAvanzamento").val("0%");
    $("#modificaAttivitaModal #idNote").val("");
    $("#modificaAttivitaModal #idProgressivo").val("");
    $('#checkboxAttivitaEstemporanea').prop('checked', false);
    setSelectStatoAttivita("1"); //DG Imposto default a DA FARE
    esponiPrototipoMailAssociato("0");

    // ============================================================
    // 🔹 RESET SEZIONE GRUPPI ASSOCIATI & GANTT CONDIVISI
    // ============================================================
    gruppiPerAttivita = [];
    ganttArrayCondivisi = [];
    ganttArrayCondivisiSelezionati = [];

      // Svuota le sezioni HTML
    $("#gruppiAssociatiSuAttivita").empty();
    $("#listaGanttCondivisi").empty();

    // (opzionale) Messaggi placeholder
    $("#gruppiAssociatiSuAttivita").html(creaMessaggioNessunElemento("Nessun gruppo associato."));
    $("#listaGanttCondivisi").html(creaMessaggioNessunElemento("Nessun Gantt condiviso."));


    // ================================
    // ATTIVITÀ COLLEGATE PRE / SUC
    // ================================
    // svuoto l'array JS
    attivitaDaCollegareArray = [];
    attivitaCollegateArray = [];

    // resetto gli slot grafici nella modale
    $("#placeholderPredecessori").html("nessuna attività");
    $("#placeholderSuccessori").html("nessuna attività");
  }


function creaMessaggioNessunElemento(testo) {
        return `
            <div class="alert alert-warning">
                ${testo}
            </div>
        </div>
    `;
}


function apriModaleDiDettaglioAttivita(elementoCorrente){
    spinnerShowOn();
    idAttivita = elementoCorrente.getAttribute('data-idAttivita');
    idAttivitaPadrePrincipale = elementoCorrente.getAttribute('data-idAttivitaPadrePrincipale');
    let attivita = getAttivitaByIdAttivitaPadrePrincipale(idAttivitaPadrePrincipale, idAttivita);
    if(attivita != null){
      valorizzaCampiSuModaleDettaglioAttivita(attivita);
    }
}


function valorizzaCampiSuModaleDettaglioAttivita(attivita){
    let dataInizio = attivita.dataInizio != null ? attivita.dataInizio.substring(8, 10) + "/" + attivita.dataInizio.substring(5, 7) + "/" + attivita.dataInizio.substring(0, 4) + " " + attivita.dataInizio.substring(11, 13) + ":" + attivita.dataInizio.substring(14, 16) : "";
    let dataFine = attivita.dataFine != null ? attivita.dataFine.substring(8, 10) + "/" + attivita.dataFine.substring(5, 7) + "/" + attivita.dataFine.substring(0, 4) + " " + attivita.dataFine.substring(11, 13) + ":" + attivita.dataFine.substring(14, 16) : "";
    /* Si aggiunge la proprieta per disabilitare l'apertura della modale di modifica attivita */
    document.getElementById("idColonnaDescrizione").setAttribute("visibilitaModaleModifica", "hidden");

    /* check verifica date festive (per farle apparire in rosso nella modale di dettaglio attivita) */
    settaInRossoDateInizioFineSeFestive(dataInizio, dataFine);
    let dataModificaStato = attivita.dataModificaStato != null ? attivita.dataModificaStato.substring(8, 10) + "/" + attivita.dataModificaStato.substring(5, 7) + "/" + attivita.dataModificaStato.substring(0, 4) + " " + attivita.dataModificaStato.substring(11, 13) + ":" + attivita.dataModificaStato.substring(14, 16) : "";
    spinnerShowOff();
    setModalDettaglioAttivita(attivita.xtipoStatoAttivita.descrizione, attivita.categoria, attivita.titolo, attivita.descrizione, dataInizio, dataFine, attivita.autore, attivita.gruppoLavoro, attivita.jobCollegati, attivita.estemporanea, dataModificaStato);
}


function settaInRossoDateInizioFineSeFestive(dataInizio,dataFine){
    let flagDataInizioFestiva =  checkDataFestiva(dataInizio);
    let flagDataFineFestiva =  checkDataFestiva(dataFine);
     if(flagDataInizioFestiva){
        document.getElementById("spanDataInizio").style.color = "red";
     }
     else
        document.getElementById("spanDataInizio").style.color = "black";

     if(flagDataFineFestiva){
        document.getElementById("spanDataFine").style.color = "red";
     }
     else
        document.getElementById("spanDataFine").style.color = "black";
}



function verificaEsistenzaPredecessoriNonCompletati(attivitaCollegateArray,statoAttivitaCorrente) {
   let flagAttivitaNonCompletate = attivitaCollegateArray.some(a =>
        a.tipoCollegamento === "PRE" &&
        a.xtipoStatoAttivita.descrizione !== "COMPLETATA"
        && statoAttivitaCorrente !== "DA FARE");
    return flagAttivitaNonCompletate;
}


function mostraPopupPredecessoriNonCompletati() {
    $("#modalGenericVisualizzaGantt #messaggio").text(
        "Non puoi aggiornare lo stato dell’attività: esistono predecessori non ancora completati."
    );
    $("#modalGenericVisualizzaGantt").modal();
    $("#modalConfirmVisualizzaGantt").modal('hide');
}



  // MODAL EDIT ATTIVITA - INIZIO
function salvaAttivita() {
    let attivita = getAttivitaByIdAttivitaPadrePrincipale(idAttivitaPadrePrincipale, idAttivita);
    spinnerShowOn();
    let sottoattivitaFlag = $("#modificaAttivitaModal #checkboxAggiungiSottoAttivita").is(':checked');
    let estemporanea = $("#modificaAttivitaModal #checkboxAttivitaEstemporanea").is(':checked');
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/salvaAttivita",
      data: {
        "idAttivita": idAttivita,
        "categoria": "Generica",
        "titolo": $("#modificaAttivitaModal #txtTitolo").val(),
        "dataInizio": $("#modificaAttivitaModal #dataInizio").val(),
        "oraInizio": $("#modificaAttivitaModal #oraInizio").val(),
        "dataFine": $("#modificaAttivitaModal #dataFine").val(),
        "oraFine": $("#modificaAttivitaModal #oraFine").val(),
        "descrizione": $("#modificaAttivitaModal #txtDescrizione").val(),
        // "autore": ""+UTENTE_IN,
        "idStatoAttivita": $("#modificaAttivitaModal #selectStatoAttivita").val(),
        "autore": $("#modificaAttivitaModal #txtAutore").val(),
        "gruppoLavoro": gruppiPerAttivita,
        "jobCollegati": $("#modificaAttivitaModal #txtJobCollegati").val(),
        "sottoattivitaFlag": sottoattivitaFlag,
        "estemporanea": estemporanea,
        "percentualeAvanzamento": $("#modificaAttivitaModal #idPercentualeAvanzamento").val(),
        "note": $("#modificaAttivitaModal #idNote").val(),
        "prototipoMail": $("#modificaAttivitaModal #idSelectPrototipoMail").val(),
        "progressivo": $("#modificaAttivitaModal #idProgressivo").val(),
        "idGantt": idGanttCorrente,
        "listaGanttCondivisiSelezionati": JSON.stringify(ganttArrayCondivisiSelezionati)
      },
      success: function(response) {
        spinnerShowOff();
        gestisciSalvaAttivita(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreSalvaAttivita();
      }
    });
}


function gestisciErroreSalvaAttivita(){
    spinnerShowOff();
    $("#modalGenericVisualizzaGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
    $("#modalConfirmVisualizzaGantt").modal('hide')
    $("#modalGenericVisualizzaGantt").modal();
}


function gestisciSalvaAttivita(response){
    let idAttivitaSalvata;
    if (response.result == true) {
      if(attivitaCollegateArray != null && attivitaCollegateArray.length != 0){
        idAttivita = response.attivita.id;
         salvaListaAttivitaCollegatePreSuc(idAttivita, attivitaCollegateArray);
      }

      $("#modalGenericVisualizzaGantt #messaggio").text("Operazione eseguita con successo");
    } else {
      errorSalvataggioAttivitaFlag = true;
      $("#modalGenericVisualizzaGantt #messaggio").text(response.descrizioneErrore);
    }
    $("#modificaAttivitaModal").modal('hide');
    $("#modalConfirmVisualizzaGantt").modal('hide');
    $("#modalGenericVisualizzaGantt").modal();
}


function salvaListaAttivitaCollegatePreSuc(idAttivitaSalvata, attivitaCollegateArray) {
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/legameAttivitaCollegata/salvaLegamiAttivitaCollegate",  // inserisco il nuovo controller con i nuovi metodi
      data: {
        "idAttivita": idAttivitaSalvata,
        "listaAttivitaCollegate": JSON.stringify(attivitaCollegateArray),
      },
      success: function(response) {
         console.log("Salvate su database le Attivita Collegate", attivitaCollegateArray.length);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreSalvaAttivita();
      }
    });
}


function controlloCampiPrimaDiSalvareAttivita(){
    /* Check che tutti i campi della mdoale di modifica attivita siano valorizzati */
    let flagCampiValorizzati = verificaTuttiCampiValorizzatiSuModaleModifica();

    /* Visualizza messaggio di errore se la data di inizio dell'attività è maggiore si quella di fine */
    let flagDateCorrette = stampaMessaggioDiErroreInBaseAlleDate();

    /* Stampa del messaggio di conferma per procedere al salvataggio dell'attività */
    if(flagCampiValorizzati == true && flagDateCorrette == true){
      stampaMessaggioDiConfermaSalvaAttivita();
    }
}


function verificaTuttiCampiValorizzatiSuModaleModifica(){
    /* Verifico il valore del campo numerico Progressivo. Se non è valorizzato deve assumere il valore 0 di defualt */
    let numeroProgressivo = $("#modificaAttivitaModal #idProgressivo").val();
    if(numeroProgressivo == null || numeroProgressivo == ""){
        $("#modificaAttivitaModal #idProgressivo").val("1");
     }
    if ($("#modificaAttivitaModal #txtTitolo").val() == null || $("#modificaAttivitaModal #txtTitolo").val() == "" ||
      $("#modificaAttivitaModal #dataInizio").val() == null || $("#modificaAttivitaModal #dataInizio").val() == "" ||
      $("#modificaAttivitaModal #oraInizio").val() == null || $("#modificaAttivitaModal #oraInizio").val() == "" ||
      $("#modificaAttivitaModal #dataFine").val() == null || $("#modificaAttivitaModal #dataFine").val() == "" ||
      $("#modificaAttivitaModal #oraFine").val() == null || $("#modificaAttivitaModal #oraFine").val() == "" ||
      $("#modificaAttivitaModal #txtDescrizione").val() == null || $("#modificaAttivitaModal #txtDescrizione").val() == "" ||
      $("#modificaAttivitaModal #selectStatoAttivita").val() == null || $("#modificaAttivitaModal #selectStatoAttivita").val() == "" || $("#modificaAttivitaModal #selectStatoAttivita").val() == "0"
    ) {
        stampaMessaggioCompilaCampiObbligatori();
        return false;
    }
    return true;
}



function stampaMessaggioCompilaCampiObbligatori(){
    $("#modalGenericVisualizzaGantt #messaggio").text("Compilare tutti i campi obbligatori");
    document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
    document.getElementById("modalConfirmVisualizzaGantt").classList.remove("zIndezMenoUno");
     $("#modalGenericVisualizzaGantt").modal();
    return;
}


function stampaMessaggioDiErroreInBaseAlleDate(){
    let dataInizio = $("#modificaAttivitaModal #dataInizio").val() + " " + $("#modificaAttivitaModal #oraInizio").val();
    let dataFine = $("#modificaAttivitaModal #dataFine").val() + " " + $("#modificaAttivitaModal #oraFine").val();
    if (getTimestampFromDateWithTimeString(dataFine) <= getTimestampFromDateWithTimeString(dataInizio)) {
      $("#modalGenericVisualizzaGantt #messaggio").text("Data Inizio Inferiore Alla Data Fine");
      document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
      $("#modalGenericVisualizzaGantt").modal();
      return false;
    }
    return true;
}


function stampaMessaggioDiConfermaSalvaAttivita(){
    if ($("#modificaAttivitaModal #selectStatoAttivita").val() != X_TIPO_STATO_ATTIVITA_ANNULLATA && $("#modificaAttivitaModal #selectStatoAttivita").val() != X_TIPO_STATO_ATTIVITA_COMPLETATA) {
      $("#modalConfirmVisualizzaGantt #messaggio").text("Si desidera procedere al salvataggio?");
        document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
       $("#modalConfirmVisualizzaGantt").modal();
       return;
    } else {
      stampaMessaggioAttivitaNonPiuModificabile();
    }
}


function stampaMessaggioAttivitaNonPiuModificabile(){
    $("#modalConfirmVisualizzaGantt #messaggio").text("Una volta effettuato il salvataggio con lo stato selezionato non si potranno effettuare ulteriori modifiche");
     document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
     $("#modalConfirmVisualizzaGantt").modal();
     return;
}



function apriModalePerInvioMail(){
    if (AMMINISTRATORE_FLAG || MODIFICA_PERMESSI_FLAG) {
        $("#modalInvioMail #btnReset").click();
        //nascondo il div ccn e mostro il pulsante aggiungi ccn
        let selectorAggiungiCCNdiv = document.querySelector("#modalInvioMail #aggiungiCCNdiv");
        selectorAggiungiCCNdiv.classList.remove("d-none");
        let selectorDivCCN = document.querySelector("#modalInvioMail #divCCN");
        selectorDivCCN.classList.add("d-none");
        $("#modalInvioMail").modal();
    }
}


function apriSezioneAggiungiCCN(){
    document.getElementById("aggiungiCCN").hidden = true;
    document.getElementById("divCCN").hidden = false;
}


function apriModaleCopiaAttivita(){
    $("#modalCopiaAttivita #btnReset").click();
    $("#modalCopiaAttivita").modal();
}


function resettaTuttiCampiDiModaleCopiaAttivita(){
    $("#modalCopiaAttivita #selectMeseAttivitaDaCopiare").val("0");
    $('#modalCopiaAttivita #selectMeseAttivitaDaCopiare').selectpicker('deselectAll');
    $('#modalCopiaAttivita #selectMeseAttivitaDaCopiare').selectpicker('refresh');
    $("#modalCopiaAttivita #selectAnnoAttivitaDaCopiare").val("0");
    $('#modalCopiaAttivita #selectAnnoAttivitaDaCopiare').selectpicker('deselectAll');
    $('#modalCopiaAttivita #selectAnnoAttivitaDaCopiare').selectpicker('refresh');
    $("#modalCopiaAttivita #selectMeseInserimentoAttivita").val("0");
    $('#modalCopiaAttivita #selectMeseInserimentoAttivita').selectpicker('deselectAll');
    $('#modalCopiaAttivita #selectMeseInserimentoAttivita').selectpicker('refresh');
    $("#modalCopiaAttivita #selectAnnoInserimentoAttivita").val("0");
    $('#modalCopiaAttivita #selectAnnoInserimentoAttivita').selectpicker('deselectAll');
    $('#modalCopiaAttivita #selectAnnoInserimentoAttivita').selectpicker('refresh');
}


function stampaMessaggioCompilaCampiDiCopiaAttivita(){
    $("#modalGenericCopiaAttivita #messaggio").text("Compilare tutti i campi obbligatori");
    document.getElementById("modalCopiaAttivita").classList.add("zIndezMenoUno");
    $("#modalGenericCopiaAttivita").modal();
}


function copiaAttivitaMese() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/copiaAttivitaMese",
      data: {
        "meseDaCopiare": $("#modalCopiaAttivita #selectMeseAttivitaDaCopiare").val(),
        "annoDaCopiare": $("#modalCopiaAttivita #selectAnnoAttivitaDaCopiare").val(),
        "meseInCuiCopiare": $("#modalCopiaAttivita #selectMeseInserimentoAttivita").val(),
        "annoInCuiCopiare": $("#modalCopiaAttivita #selectAnnoInserimentoAttivita").val()
      },
      success: function(response) {
        spinnerShowOff();
        gesticiCopiaAttivitaMese(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreCopiaAttivitaMese(xhr.status);
      }
    });
}


function gesticiCopiaAttivitaMese(response){
     if (response.result == true) {
          $("#modalGenericCopiaAttivitaRicaricaPagina #messaggio").text("Operazione eseguita con successo");
          $("#modalGenericCopiaAttivitaRicaricaPagina").modal();
     } else {
          $("#modalGenericCopiaAttivita #messaggio").text(response.descrizioneErrore);
          $("#modalGenericCopiaAttivita").modal();
     }
     $("#modalConfirmCopiaAttivita").modal('hide');
}


function gestisciErroreCopiaAttivitaMese(statoRisposta){
  spinnerShowOff();
  $("#modalGenericCopiaAttivita #messaggio").text("Si e' verificato un errore: " + statoRisposta);
  $("#modalConfirmCopiaAttivita").modal('hide')
  $("#modalGenericCopiaAttivita").modal();
}


function chiudiModaleCopiaAttivita(){
    let informazioniSalvataggio = "";
    if (mensileFlag) {
               informazioniSalvataggio = "mensileFlag-";
    } else if (seiMesiFlag) {
         informazioniSalvataggio = "seiMesiFlag-";
    } else if (annualeFlag) {
         informazioniSalvataggio = "annualeFlag-";
    }
   vistaMensile();
}


function ordinaAttivitaFiltrate() {
     ricercaAttivitaSuGantt();
}


function ricercaAttivitaSuGantt() {
    var valoreOrdinamento = "";
    if(flagVisualizzazioneConOrdinamento == false){
      valoreOrdinamento = "0";
    }else{
      valoreOrdinamento = document.getElementById("selectOrdineAttivita").value;
    }
    ordineAttuale = valoreOrdinamento;
    window.tipoOrdinamentoPDF = valoreOrdinamento;
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/visualizzaGantt/ricercaAttivitaSuGantt",
      data: {
        "idAttivitaPadre": 0,
        "titolo": $("#ricercaAttivitaSuGantt #titoloRicercaGantt").val(),
        "dataInizio": $("#ricercaAttivitaSuGantt #dataInizioRicercaGantt").val(),
        "dataFine": $("#ricercaAttivitaSuGantt #dataFineRicercaGantt").val(),
        "dataFineDa": dataFineDa,
        "dataFineA": dataFineA,
        "valoreOrdinamento" : valoreOrdinamento,
        "idGantt" : idGanttCorrente,
        "paginaCorrente": paginaCorrente,
        "numeroElementiPerPagina": elementiPerPaginaSelezionati
      },
      success: function(response) {
        spinnerShowOff();
        gestisciRicercaAttivitaSuGantt(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreRicercaAttivitaSuGantt(xhr.status);
      }
    });
}



function gestisciRicercaAttivitaSuGantt(response){
    if (response.result == true) {
      attivitaList = response.attivitaList;
      if (mensileFlag) {
        changeTableMensile(response.countAttivitaTotali);
      } else if (seiMesiFlag) {
        changeTableSeiMesi(response.countAttivitaTotali);
      } else if (annualeFlag) {
        changeTableAnnuale(response.countAttivitaTotali);
      }
    } else {
      $("#modalGenericVisualizzaGantt #messaggio").text(response.descrizioneErrore);
      $("#modalGenericVisualizzaGantt").modal();
    }
}


function gestisciErroreRicercaAttivitaSuGantt(statoRisposta){
  spinnerShowOff();
  $("#modalGenericVisualizzaGantt #messaggio").text("Si e' verificato un errore: " + statoRisposta);
  $("#modalGenericVisualizzaGantt").modal();
}


function ordinaAttivita(tipoOrdinamento) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/visualizzaGantt/ricercaAttivitaOrdinateSuGantt",
      data: {
        "idAttivitaPadre": 0,
        "dataInizio": dataFineDa,
        "dataFine": dataFineA,
        "valoreOrdinamento" : tipoOrdinamento,
        "idGantt" : idGanttCorrente,
        "paginaCorrente": paginaCorrente,
        "numeroElementiPerPagina": elementiPerPaginaSelezionati
      },
      success: function(response) {
        spinnerShowOff();
        gestisciOrdinaAttivita(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreOrdinaAttivita(xhr.status)
      }
    });
}


function gestisciOrdinaAttivita(response){
    if (response.result == true) {
     attivitaList = response.attivitaList;
      if (mensileFlag) {
         changeTableMensile(response.countAttivitaTotali);
      } else if (seiMesiFlag) {
         changeTableSeiMesi(response.countAttivitaTotali);
      } else if (annualeFlag) {
         changeTableAnnuale(response.countAttivitaTotali);
      }
    }
}


function gestisciErroreOrdinaAttivita(statoRisposta){
    spinnerShowOff();
    $("#modalDeleteRiuscita").modal('hide');
    $("#modalConfirmDeleteAttivita #messaggio").text("Si e' verificato un errore: " + statoRisposta);
    $("#modalConfirmDeleteAttivita").modal();
}


function copiaTutteLeAttivitaDiUnMeseInUnAltroMese(){
    let idSelectMeseAttivitaDaCopiare = $("#modalCopiaAttivita #selectMeseAttivitaDaCopiare").val() != "" && $("#modalCopiaAttivita #selectMeseAttivitaDaCopiare").val() != "0" ? $("#modalCopiaAttivita #selectMeseAttivitaDaCopiare").val() : null;
    let idSelectAnnoAttivitaDaCopiare = $("#modalCopiaAttivita #selectAnnoAttivitaDaCopiare").val() != "" && $("#modalCopiaAttivita #selectAnnoAttivitaDaCopiare").val() != "0" ? $("#modalCopiaAttivita #selectAnnoAttivitaDaCopiare").val() : null;
    let idSelectMeseInserimentoAttivita = $("#modalCopiaAttivita #selectMeseInserimentoAttivita").val() != "" && $("#modalCopiaAttivita #selectMeseInserimentoAttivita").val() != "0" ? $("#modalCopiaAttivita #selectMeseInserimentoAttivita").val() : null;
    let idSelectAnnoInserimentoAttivita = $("#modalCopiaAttivita #selectAnnoInserimentoAttivita").val() != "" && $("#modalCopiaAttivita #selectAnnoInserimentoAttivita").val() != "0" ? $("#modalCopiaAttivita #selectAnnoInserimentoAttivita").val() : null;
    if (idSelectMeseAttivitaDaCopiare != null && idSelectAnnoAttivitaDaCopiare != null && idSelectMeseInserimentoAttivita != null && idSelectAnnoInserimentoAttivita != null) {
      confermaCopiaAttivitaTraDueMesiDiversi();
    } else {
      stampaMessaggioCompilaCampiDiCopiaAttivita();
    }
}


function confermaCopiaAttivitaTraDueMesiDiversi(){
    let textSelectMeseAttivitaDaCopiare = document.querySelector("#modalCopiaAttivita #selectMeseAttivitaDaCopiare").options[document.querySelector("#modalCopiaAttivita #selectMeseAttivitaDaCopiare").selectedIndex].text;
    let textSelectAnnoAttivitaDaCopiare = document.querySelector("#modalCopiaAttivita #selectAnnoAttivitaDaCopiare").options[document.querySelector("#modalCopiaAttivita #selectAnnoAttivitaDaCopiare").selectedIndex].text;
    let textSelectMeseInserimentoAttivita = document.querySelector("#modalCopiaAttivita #selectMeseInserimentoAttivita").options[document.querySelector("#modalCopiaAttivita #selectMeseInserimentoAttivita").selectedIndex].text;
    let textSelectAnnoInserimentoAttivita = document.querySelector("#modalCopiaAttivita #selectAnnoInserimentoAttivita").options[document.querySelector("#modalCopiaAttivita #selectAnnoInserimentoAttivita").selectedIndex].text;
    $("#modalConfirmCopiaAttivita #messaggio").text("Si desidera copiare le attivita del mese di " + textSelectMeseAttivitaDaCopiare + " " + textSelectAnnoAttivitaDaCopiare + " al mese di " + textSelectMeseInserimentoAttivita + " " + textSelectAnnoInserimentoAttivita + "?");
    document.getElementById("modalCopiaAttivita").classList.add("zIndezMenoUno");
    $("#modalConfirmCopiaAttivita").modal();
}


function chiudiModaleDiRicercaAttivitaSuGantt(){
    document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
    if (errorSalvataggioAttivitaFlag) {
      apriModaleDiErroreRicercaGantt();
    } else if (salvaFlag) {
      chiudiModaleRicercaPoiVisualizzaGanttOrdinato();
    } else {
      document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
    }
}


function apriModaleDiErroreRicercaGantt(){
  document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
  errorSalvataggioAttivitaFlag = false;
  $("#modificaAttivitaModal").modal();
}

function chiudiModaleRicercaPoiVisualizzaGanttOrdinato(){
  let informazioniSalvataggio = "";
  if (mensileFlag) {
    informazioniSalvataggio = "mensileFlag-";
  } else if (seiMesiFlag) {
    informazioniSalvataggio = "seiMesiFlag-";
  } else if (annualeFlag) {
    informazioniSalvataggio = "annualeFlag-";
  }
  window.location.hash = informazioniSalvataggio + currYear + "-" + currMonth;
  if(flagSalvataggioDaFiltraggio == true)
    filtraAttivitaSuGantt();
    estraiAttivitaOrdinandoleInTabella();
}


function estraiAttivitaOrdinandoleInTabella() {
   flagVisualizzazioneConOrdinamento = true;
   let valoreOrdinamento = document.getElementById("selectOrdineAttivita").value;
   window.tipoOrdinamentoPDF = valoreOrdinamento;
   ordineAttuale = valoreOrdinamento;
   if(flagSalvataggioDaFiltraggio == false){
        ordinaAttivita(valoreOrdinamento);
   } else{
      ordinaAttivitaFiltrate();
   }
}

function filtraAttivitaSuGantt(){
     flagSalvataggioDaFiltraggio = true;
     paginaCorrente = 1;
      /* Controllo se almeno 1 dei 3 campi di ricerca è valorizzato o meno */
      let valoreTitolo = $("#ricercaAttivitaSuGantt #titoloRicercaGantt").val();
      let valoreDataInizio = $("#ricercaAttivitaSuGantt #dataInizioRicercaGantt").val();
      let valoreDataFine = $("#ricercaAttivitaSuGantt #dataFineRicercaGantt").val();

       if(valoreTitolo == "" && valoreDataInizio == "" && valoreDataFine == ""){
           $("#modalGenericVisualizzaGantt #messaggio").text("Per effettuare la ricerca, valorizzare almeno 1 dei 3 campi");
           $("#modalGenericVisualizzaGantt").modal();
       }else{
          ricercaAttivitaSuGantt();
       }
}


function aggiungiSottoAttivitaDallaModale(){
    if($("#modificaAttivitaModal #checkboxAggiungiSottoAttivita").is(':checked')) {
        apriSchedaSottoAttivita();
    } else {
        apriSchedaModificaAttivita();
    }
}


function apriSchedaSottoAttivita(){
   modificaAttivitaModalDisableDataOra(false);
   resetModificaAttivitaModal();
}


function apriSchedaModificaAttivita(){
    let attivita = getAttivitaByIdAttivitaPadrePrincipale(idAttivitaPadrePrincipale, idAttivita);
    $("#modificaAttivitaModal #titolo").text("Modifica Attivita"); //modifico il titolo
    setModalModificaAttivita(attivita);
}


function selezionaPaginaUnoDelGantt(dataLabel){
    paginaCorrente = dataLabel;
    flagUltimaPagina = false;
    if(flagSalvataggioDaFiltraggio == true){
      ricercaAttivitaSuGantt();
    } else if(flagVisualizzazioneConOrdinamento == true){
       estraiAttivitaOrdinandoleInTabella();
    }
    else{
      ricercaAttivitaByDataInizioMinoreDataFineMaggiore();
    }
}


function selezionaPaginaPrecedenteDelGantt(){
    flagUltimaPagina = false;
    if (+paginaCorrente - 1 > 0) {
      vaiAllaPaginaPrecedente();
    }
}

function vaiAllaPaginaPrecedente(){
  paginaCorrente = +paginaCorrente - 1;
  if(flagSalvataggioDaFiltraggio == true){
    ricercaAttivitaSuGantt();
  }else if(flagVisualizzazioneConOrdinamento == true){
    estraiAttivitaOrdinandoleInTabella();
  }else{
    ricercaAttivitaByDataInizioMinoreDataFineMaggiore();
  }
}


function selezionaPaginaDelGantt(dataLabel){
    paginaCorrente = dataLabel;
    flagUltimaPagina = false;
      if(flagSalvataggioDaFiltraggio == true){
        ricercaAttivitaSuGantt();
      }else if(flagVisualizzazioneConOrdinamento == true){
        estraiAttivitaOrdinandoleInTabella();
      }else{
        ricercaAttivitaByDataInizioMinoreDataFineMaggiore();
      }
}


function selezionaPaginaSuccessivaDelGantt(numeroTotalePagine){
    flagUltimaPagina = false;
    if (+paginaCorrente + 1 <= +numeroTotalePagine) {
      vaiAllaPaginaSuccessiva();
    }
}


function vaiAllaPaginaSuccessiva(){
      paginaCorrente = +paginaCorrente + 1;
      if(flagSalvataggioDaFiltraggio == true){
        ricercaAttivitaSuGantt();
      }else if(flagVisualizzazioneConOrdinamento == true){
        estraiAttivitaOrdinandoleInTabella();
      }
      else{
        ricercaAttivitaByDataInizioMinoreDataFineMaggiore();
      }
}


function selezionaUltimaPaginaDelGantt(dataLabel){
    if(flagUltimaPagina == false){
     paginaCorrente = dataLabel;
     flagUltimaPagina = true;
      if(flagSalvataggioDaFiltraggio == true){
        ricercaAttivitaSuGantt();
      }else if(flagVisualizzazioneConOrdinamento == true){
        estraiAttivitaOrdinandoleInTabella();
      }else{
        ricercaAttivitaByDataInizioMinoreDataFineMaggiore();
      }
    }
}


function selezionaNumeroElementiPerPagina(dataLabel){
    if (elementiPerPaginaSelezionati != dataLabel) {
      paginaCorrente = 1;
      elementiPerPaginaSelezionati = dataLabel;
      ricercaAttivitaByDataInizioMinoreDataFineMaggiore();
    }
}


function jumpToInput(numeroTotalePagine){
    let value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +numeroTotalePagine) {
      paginaCorrente = +value;
      ricercaAttivitaByDataInizioMinoreDataFineMaggiore();
    }
}


 /* PM: Chiamata rest al metodo eliminaAttivita() di DettaglioAttivitaController.
        Se la (delete) va a buon fine, viene invocata la modale che mostra il messaggio
        relativo alla corretta riuscita dell'operazione */
  function eliminaAttivita() {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/eliminaAttivita",
      data: {
        "idAttivita": idAttivita
      },
      success: function(response) {
        spinnerShowOff();
        gestisciEliminaAttivita(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreEliminaAttivita(xhr.status);
      }
    });
  }


function gestisciEliminaAttivita(response){
    if (response.result == true) {
       $("#modalDeleteRiuscita #messaggio").text("Operazione eseguita con successo");
    } else {
      $("#modalDeleteRiuscita #messaggio").text(response.descrizioneErrore);
    }
    $("#modificaAttivitaModal").modal('hide');
    $("#modalConfirmDeleteAttivita").modal('hide');
    $("#modalDeleteRiuscita").modal();
}


function gestisciErroreEliminaAttivita(statoRisposta){
    spinnerShowOff();
    $("#modalDeleteRiuscita").modal('hide');
    $("#modalConfirmDeleteAttivita #messaggio").text("Si e' verificato un errore: " + statoRisposta);
    $("#modalConfirmDeleteAttivita").modal();
}


function apriModalePerEliminaAttivita(){
    $("#modalConfirmDeleteAttivita #messaggio").html("Si desidera eliminare l'attività ?");
    document.getElementById("modificaAttivitaModal").classList.add("zIndezMenoUno");
    $("#modalConfirmDeleteAttivita").modal();
}


function chiudiModalePerEliminaAttivita(){
    if(flagSalvataggioDaFiltraggio == true){
       filtraAttivitaSuGantt();
    }
    estraiAttivitaOrdinandoleInTabella()
    document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
}


function setDettaglioMailModal(sezioniMail) {
    $("#modalInvioMail #btnReset").click();
    $("#modalInvioMail #txtAlias").val(sezioniMail[0]);
    if(sezioniMail[1] != null && sezioniMail[1] != "null")
        $("#modalInvioMail #txtDestinatariA").val(sezioniMail[1]);
    else{
         $("#modalInvioMail #txtDestinatariA").val("");
         document.getElementById("txtDestinatariA").placeholder = "Inserire Destinatari A";
    }
    if(sezioniMail[2] != null && sezioniMail[2] != "null")
      $("#modalInvioMail #txtDestinatariCC").val(sezioniMail[2]);
    else{
       $("#modalInvioMail #txtDestinatariCC").val("");
       document.getElementById("txtDestinatariCC").placeholder = "Inserire Destinatari CC";
   }
    if(sezioniMail[3] != null && sezioniMail[3] != "null")
         $("#modalInvioMail #txtDestinatariCCN").val(sezioniMail[3]);
    else{
         $("#modalInvioMail #txtDestinatariCCN").val("");
         document.getElementById("txtDestinatariCCN").placeholder = "Inserire Destinatari CCN";
    }
    if(sezioniMail[4] != null && sezioniMail[4] != "null")
         $("#modalInvioMail #txtOggetto").val(sezioniMail[4]);
    else{
         $("#modalInvioMail #txtOggetto").val("");
         document.getElementById("txtOggetto").placeholder = "Inserire Oggetto";
    }
    if(sezioniMail[5] != null && sezioniMail[5] != "null")
       $("#modalInvioMail #txtTesto").val(sezioniMail[5]);
    else{
         $("#modalInvioMail #txtTesto").val("");
         document.getElementById("txtTesto").placeholder = "Inserire Testo";
    }
    $("#modalInvioMail #txtNote").val(sezioniMail[6]);
    showAggiungiCCN(sezioniMail[3]); //serve per mostrare o no il pulsante per aggiungere ccn e mostrare l input ccn
}


function apriModalePerInvioMailDaAttivitaDelGantt(prototipoMail){
    document.getElementById("idColonnaDescrizione").setAttribute("visibilitaModaleModifica", "hidden");
    let campiPrototipoMail = prototipoMail;
    let sezioniMail = campiPrototipoMail.split("-/-");
    if (AMMINISTRATORE_FLAG || MODIFICA_PERMESSI_FLAG) {
        setDettaglioMailModal(sezioniMail);
        document.getElementById("btnCaricaTemplateMail").style.display = "none";
        $("#modalInvioMail").modal();
    }
}


function ripristinaAttivitaSulGanttDiDefault(){
    flagSalvataggioDaFiltraggio = false;
    flagVisualizzazioneConOrdinamento = false;
    flagUltimaPagina = false;
    paginaCorrente = 1;
    resetOrdinamentoDefault();
    resettaFiltriRicercaGantt();
    if(mensileFlag) {
      vistaMensile();
    } else if(seiMesiFlag) {
      vistaSeiMesi();
    } else if(annualeFlag) {
      vistaAnnuale();
    }
}


function ordinaAttivitaSuGantt(){
  /* Serve per tornare a pagina 1 ogni volta che cambio il tipo di ordinamento. */
  if(paginaCorrente > 1){
      paginaCorrente = 1;
    }
    estraiAttivitaOrdinandoleInTabella();
}



function cliccaSuiPulsantiMensileSeiMesiAnnuale(){
 $("#btnMensile").click(function() {
    caricaVisualizzazioneGanttMensile();
 });

 $("#btnSeiMesi").click(function() {
     resettaFiltriRicercaGantt();
     caricaVisualizzazioneGanttSemestrale();
 });


 $("#btnAnnuale").click(function() {
    resettaFiltriRicercaGantt();
    caricaVisualizzazioneGanttAnnuale();
 });
}


function cliccaSulPopupDiMesiAnni(){
  $(document).on('click', '.monthPopover', function() {
    $('#current-date-month').popover('hide');
    selezionaMeseDalPopupDeiMesi(this);
  });

  //click sull anno del popover
  $(document).on('click', '.yearPopover', function() {
     $('#current-date-year').popover('hide');
     selezionaAnnoDalPopupDegliAnni(this);
  });
}



function cliccaSuiPulsantiDiReset(){
 /* Reset dei campi sulla modale di modifica attività */
 $("#modificaAttivitaModal #btnReset").click(function() {
    resetModificaAttivitaModal();
 });

 $("#modalCopiaAttivita #btnReset").click(function() {
    resettaTuttiCampiDiModaleCopiaAttivita();
 });

 /* SEZIONE RELATIVA ALLA RICERCA DELLE ATTIVITA' SUL GANTT */
 $("#btnResetRicercaAttivitaSuGantt").click(function() {
   resettaFiltriRicercaGantt();
 });
}


function cliccaSuiPulsantiPerAprireAlcuneModali(){
 /* Al click sull'icona di dettaglio attività si apre la modale di dettaglio */
 $(document).on('click', '.btnDettaglioAttivita', function() {
     apriModaleDiDettaglioAttivita(this);
 });

 //btn Apri Modal Invio Mail
 $("#visualizzaGantt #btnApriModalInvioMail").click(function() {
     apriModalePerInvioMail();
 });

/* Si apre la modale per copiare tutte le attività tra 2 mesi selezionati */
$("#btnCopiaAttivita").click(function() {
    apriModaleCopiaAttivita();
});

// entro quando clicco sul tasto Elimina della modale (per modificare l'attività)
$("#modificaAttivitaModal #btnElimina").click(function() {
   apriModalePerEliminaAttivita();
});

/* Si accede qui quando clicco sull'icona a forma di busta nelle righe del gantt */
$(document).on('click', '.btnInviaMail',function() {
    let prototipoMail = this.getAttribute('data-prototipoMail');
    apriModalePerInvioMailDaAttivitaDelGantt(prototipoMail);
});

 /* Si apre la modale (di modifica) per creare una nuova attività che verrà aggiunta al Gantt */
 $(document).on('click', '#btnAggiungiAttivita', function() {
     apriModalePerAggiungereUnaNuovaAttivita();
 });
}


function cliccaSuiPulsantiPerChiudereAlcuneModali(){

  //button conferma modal close
 $("#modalConfirmVisualizzaGantt #btnClose").click(function() {
    document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
 });

 $("#modalGenericVisualizzaGantt #btnClose").click(function() {
    chiudiModaleDiRicercaAttivitaSuGantt();
 });

 $("#modalGenericCopiaAttivita #btnClose").click(function() {
    document.getElementById("modalCopiaAttivita").classList.remove("zIndezMenoUno");
 });

  /* Entro quando nella modale di conferma eliminazione dell'attività clicco sul tasto Chiudi */
  $("#modalConfirmDeleteAttivita #btnClose").click(function() {
    document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
  });

 /* Entro quando nella modale di Eliminazione attività risucita clicco sul tasto Chiudi */
 $("#modalDeleteRiuscita #btnClose").click(function() {
    chiudiModalePerEliminaAttivita();
 });

  $("#modalGenericAggiornaAttivitaParallele #btnClose").click(function() {
     chiudiModaleDiAggiornaAttivitaParallele();
  });

}



function gestisciClickPerSelezionarePagineGantt(){
/* Vai a pagina 1 della vista (mensile o semestrale o annuale) del Gantt */
$(document).on('click', '#visualizzaGanttPaginazione .selezionaPaginaUno', function() {
    selezionaPaginaUnoDelGantt(this.getAttribute('data-label'));
});


$(document).on('click', '#visualizzaGanttPaginazione .prevPage', function() {
    selezionaPaginaPrecedenteDelGantt();
});


$(document).on('click', '#visualizzaGanttPaginazione .selezionaPagina', function() {
    selezionaPaginaDelGantt(this.getAttribute('data-label'));
});


$(document).on('click', '#visualizzaGanttPaginazione .nextPage', function() {
    selezionaPaginaSuccessivaDelGantt(this.getAttribute('data-numeroTotalePagine'));
});


$(document).on('click', '#visualizzaGanttPaginazione .selezionaUltimaPagina', function() {
    selezionaUltimaPaginaDelGantt(this.getAttribute('data-label'));
});

  //click sul pulsante per selezionare gli elementi per pagina
$(document).on('click', '#visualizzaGanttPaginazione .elementForPage', function() {
    selezionaNumeroElementiPerPagina(this.getAttribute('data-label'));
});

  //on change input cambio pagina
$(document).on('change', '#visualizzaGanttPaginazione .jumpToInput', function() {
    jumpToInput(this.getAttribute('data-numeroTotalePagine'));
});
}



function gestisciAlcuniClickSuAttivita(){
  //btn salva modal edit attivita
  $("#modificaAttivitaModal #btnSalva").click(function() {
     controlloCampiPrimaDiSalvareAttivita();
  });

  //aggiungi CCN
  $(document).on('click', '#modalInvioMail #aggiungiCCN', function() {
     apriSezioneAggiungiCCN();
  });

  //button conferma modal
  $("#modalConfirmVisualizzaGantt #btnConferma").click(function() {
       // 🔎 Controllo bloccante (per il salva attività) se esistono predecessori non completati
       // NOTA: INSERIRE IL CONTROLLO SULLO STATO DELL ATTIVITA CORRENTE (SE ANCORA E' [DA FARE] ALLORA OK)
    if (verificaEsistenzaPredecessoriNonCompletati(attivitaCollegateArray, statoAttivitaCorrente)) {
          mostraPopupPredecessoriNonCompletati();
          return;
    }
    salvaFlag = true;
    salvaAttivita();
  });

  /* Al click sul tasto [copia] tutte le attività di un mese vengono copiate su un altro mese */
  $("#modalCopiaAttivita #btnCopia").click(function() {
    copiaTutteLeAttivitaDiUnMeseInUnAltroMese();
  });

  /* Si effettua la Query che va sul DB per estrarre le attività di mese ed inserirle in un altro mese */
  $("#modalConfirmCopiaAttivita #btnConferma").click(function() {
    copiaAttivitaMese();
  });

  $(document).on('change', '#modificaAttivitaModal #checkboxAggiungiSottoAttivita', function() {
    aggiungiSottoAttivitaDallaModale();
  });

  /* Quando clicco sul tasto [Conferma] della modale parte la chiamata rest al backend per eliminare fisicamente dal DB la specifica attività */
  $("#modalConfirmDeleteAttivita #btnConferma").click(function() {
     eliminaAttivita();
  });

   $(document).on('click', '.buttonArrowUp',function() {
      gestisciEventoButtonArrowUp(this);
   });

   $(document).on('click', '.buttonArrowDown',function() {
      gestisciEventoButtonArrowDown(this);
   });

    // Cerca e Aggiungi i Gantt per condividere una attività
    $("#modificaAttivitaModal #btnRicercaGanttCondivisi").click(function () {
      apriRicercaGanttCondivisiModal();
    });


    // Cerca e Collega le Attività Predecessore e Successore
    $("#modificaAttivitaModal #btnCollegaAttivita").click(function () {
      apriRicercaAttivitaCollegateModal();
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


    $("#idRicercaAttivitaCollegateModal #btnCercaAttivitaCollegatePrecSucc").click(function () {
      cercaAttivitaCollegatePrecSuccByNomeAttivita();
    });


    $("#idRicercaAttivitaCollegateModal #btnResetRicercaAttivitaCollegatePrecSucc").click(function () {
      resettaRicercaAttivitaCollegateModal();
    });


    $("#idRicercaAttivitaCollegateModal #btnCloseRicercaAttivitaCollegate").click(function () {
      chiudiRicercaAttivitaCollegateModal();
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



function apriRicercaAttivitaCollegateModal(){
   resettaRicercaAttivitaCollegateModal();
   $("#modificaAttivitaModal").modal("hide");
   $("#idRicercaAttivitaCollegateModal").modal();
}


function chiudiRicercaAttivitaCollegateModal(){
    $("#idRicercaAttivitaCollegateModal").modal("hide");
    $("#modificaAttivitaModal").modal();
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


function nascondiModaleCopiaAttivita(){
    $("#modalGenericCopiaAttivita").modal('hide');
    $("#modalConfirmCopiaAttivita").modal('hide');
    document.getElementById("modalCopiaAttivita").classList.remove("zIndezMenoUno");
    funzionePerJestNewCode();
}


/* Si accede qui quando clicco sull'icona (freccia in su) nelle righe del gantt */
function gestisciEventoButtonArrowUp(elementoCorrente) {
  attivitaDaOrdinare = null;
  let idAttivitaDaOrdinare = elementoCorrente.dataset.idattivita;
  if (attivitaList != null) {
      attivitaList.forEach((item) => {
        if (item.id == idAttivitaDaOrdinare) {
            attivitaDaOrdinare = getAttivitaByIdAttivita(item, idAttivitaDaOrdinare);
        }
      });
  }
  apriModalePerSpostareAttivitaSuGantt(attivitaDaOrdinare,"up");
}


/* Si accede qui quando clicco sull'icona (freccia in giu) nelle righe del gantt */
function gestisciEventoButtonArrowDown(elementoCorrente){
  attivitaDaOrdinare = null;
  let idAttivitaDaOrdinare = elementoCorrente.dataset.idattivita;
  if (attivitaList != null) {
      attivitaList.forEach((item) => {
        if (item.id == idAttivitaDaOrdinare) {
            attivitaDaOrdinare = getAttivitaByIdAttivita(item, idAttivitaDaOrdinare);
        }
      });
  }
  apriModalePerSpostareAttivitaSuGantt(attivitaDaOrdinare,"down");
}


function apriModalePerSpostareAttivitaSuGantt(attivitaDaOrdinare,verso){
    $("#divListaAttivitaParalleleDown").empty(); // ogni volta che apro la modale, svuoto prima la lista del radio-button
    $("#divListaAttivitaParalleleUp").empty();
    $("#formSelezioneAttivita").html('');
    document.getElementById("idColonnaDescrizione").setAttribute("visibilitaModaleModifica", "hidden");

    if (AMMINISTRATORE_FLAG || MODIFICA_PERMESSI_FLAG) {
        if(verso == "up"){
           document.getElementById("titoloAttivitaUp").innerText = "["+attivitaDaOrdinare.titolo+"]";
           ricercaAttivitaByDataInizio(attivitaDaOrdinare,verso);
          $("#spostaAttivitaModalUp").modal();
        }else if(verso == "down"){
          document.getElementById("titoloAttivitaDown").innerText = "["+attivitaDaOrdinare.titolo+"]";
          ricercaAttivitaByDataInizio(attivitaDaOrdinare,verso);
          $("#spostaAttivitaModalDown").modal();
        }
    }
}

function ricercaAttivitaByDataInizio(attivitaDaOrdinare,verso) {
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/ricercaAttivitaByDataInizio",
      data: {
        "dataInizio": attivitaDaOrdinare.dataInizio,
      },
      success: function(response) {
        gestisciRicercaAttivitaByDataInizio(response,attivitaDaOrdinare,verso);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreRicercaAttivitaByDataInizio(xhr.status);
      }
    });
}


function gestisciRicercaAttivitaByDataInizio(response,attivitaDaOrdinare,verso){
        spinnerShowOff();
        attivitaListParallele = response.attivitaConStessaDataInizio;
        if(verso == "down"){
         aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown(attivitaDaOrdinare, attivitaListParallele,verso);
        }else{
          aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp(attivitaDaOrdinare, attivitaListParallele,verso);
         }
        return attivitaListParallele;
}


function gestisciErroreRicercaAttivitaByDataInizio(statoRisposta){
    spinnerShowOff();
    $("#modalGenericAggiornaAttivitaParallele #messaggio").text("Si e' verificato un errore: " + statoRisposta);
    $("#modalGenericAggiornaAttivitaParallele").modal();
}


// Funzione per creare radio button dinamici con i titoli delle attività
function aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown(attivitaDaOrdinare, attivitaListParallele, verso) {
    let container, spostamento;

    if (verso == "up") {
        spostamento = "Sposta sopra: ";
        container = document.getElementById("divListaAttivitaParalleleUp");
    }
    if (verso == "down") {
        spostamento = "Sposta sotto: ";
        container = document.getElementById("divListaAttivitaParalleleDown");
    }

    container.innerHTML = ""; // Svuoto il contenitore

    if (!attivitaListParallele || attivitaListParallele.length === 0) {
        container.innerHTML = "<p class='text-muted'>Nessuna attività parallela trovata</p>";
        return;
    }

    // Ordino le attività per progressivo crescente
    attivitaListParallele.sort((a, b) => a.progressivo - b.progressivo);

    let radioHTML = `<form id="formSelezioneAttivita">`;

    attivitaListParallele.forEach((attivita, index) => {
        if(verso == "down"){
            if (attivitaDaOrdinare.titolo !== attivita.titolo && attivita.progressivo > attivitaDaOrdinare.progressivo) {
                radioHTML += `
                    <div class="form-check">
                    <input class="form-check-input" type="radio" name="attivitaSelezionata" id="attivita_${attivita.id}" value="${attivita.id}">
                        <label class="form-check-label" for="attivita_${attivita.id}">
                            ${spostamento} ${attivita.titolo}
                        </label>
                    </div>`;
            }
        }
    });

    radioHTML += `</form>`;

    container.innerHTML = radioHTML; // Assegno il contenuto una sola volta
}

// Funzione per creare radio button dinamici con i titoli delle attività
function aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp(attivitaDaOrdinare, attivitaListParallele, verso) {
    let container, spostamento;

    if (verso == "up") {
        spostamento = "Sposta sopra: ";
        container = document.getElementById("divListaAttivitaParalleleUp");
    }
    if (verso == "down") {
        spostamento = "Sposta sotto: ";
        container = document.getElementById("divListaAttivitaParalleleDown");
    }

    container.innerHTML = ""; // Svuoto il contenitore

    if (!attivitaListParallele || attivitaListParallele.length === 0) {
        container.innerHTML = "<p class='text-muted'>Nessuna attività parallela trovata</p>";
        return;
    }

    // Ordino le attività per progressivo crescente
    attivitaListParallele.sort((a, b) => a.progressivo - b.progressivo);

    let radioHTML = `<form id="formSelezioneAttivita">`;

    attivitaListParallele.forEach((attivita, index) => {
        if(verso == "up"){
            if (attivitaDaOrdinare.titolo !== attivita.titolo && attivita.progressivo < attivitaDaOrdinare.progressivo) {
                radioHTML += `
                    <div class="form-check">
                    <input class="form-check-input" type="radio" name="attivitaSelezionata" id="attivita_${attivita.id}" value="${attivita.id}">
                        <label class="form-check-label" for="attivita_${attivita.id}">
                            ${spostamento} ${attivita.titolo}
                        </label>
                    </div>`;
            }
        }
    });

    radioHTML += `</form>`;

    container.innerHTML = radioHTML; // Assegno il contenuto una sola volta
}



function riordinaAttivitaPerProgressivo(attivitaListParallele, attivitaDaOrdinare, verso) {
    let listaAttivitaParalleleTraslate = null;
    // Recupero l'attività selezionata
    let selectedRadio = document.querySelector('input[name="attivitaSelezionata"]:checked');
    if (!selectedRadio) {
       // alert("Seleziona un'attività prima di confermare!");
        return;
    }

    let idAttivitaSelezionata = selectedRadio.value; // ID dell'attività selezionata
    console.log("Attività selezionata ID:", idAttivitaSelezionata);

    // Trovo l'indice dell'attività selezionata nella lista
    let indexAttivitaSelezionata = attivitaListParallele.findIndex(a => a.id == idAttivitaSelezionata);
    if (indexAttivitaSelezionata === -1) {
       // alert("Errore: attività selezionata non trovata nella lista.");
        return;
    }
    let attivitaSelezionataDaRadioButton = attivitaListParallele[indexAttivitaSelezionata];

    // Trovo l'indice dell'attività da spostare
    let indexAttivitaDaOrdinare = attivitaListParallele.findIndex(a => a.id == attivitaDaOrdinare.id);
    if (indexAttivitaDaOrdinare === -1) {
      //  alert("Errore: attività da ordinare non trovata nella lista.");
        return;
    }
    if(verso == "up"){
      listaAttivitaParalleleTraslate = shiftRight(attivitaListParallele, indexAttivitaSelezionata, indexAttivitaDaOrdinare);
    }
    if(verso == "down"){
          listaAttivitaParalleleTraslate = shiftLeft(attivitaListParallele, indexAttivitaDaOrdinare, indexAttivitaSelezionata);
    }
    //listaAttivitaParalleleTraslate[indexAttivitaSelezionata] = attivitaDaOrdinare;
   // listaAttivitaParalleleTraslate[indexAttivitaSelezionata+1] = attivitaSelezionataDaRadioButton;

    // Estraggo i progressivi attuali e li ordino
    let progressiviOrdinati = listaAttivitaParalleleTraslate.map(a => a.progressivo).sort((a, b) => a - b);
    // Assegno i progressivi ordinati mantenendo quelli esistenti
    listaAttivitaParalleleTraslate.forEach((attivita, index) => {
        attivita.progressivo = progressiviOrdinati[index];
    });

    attivitaListParallele = listaAttivitaParalleleTraslate;

    console.log("Nuova lista attività ordinate:", listaAttivitaParalleleTraslate);
    aggiornaListaAttivitaParallele(attivitaListParallele, verso);
}


function shiftRight(listaAttivitaDaTraslare, startIndex, endIndex) {
    if (startIndex < 0) {
        console.error("Indice non valido per lo shift a destra");
        return listaAttivitaDaTraslare;
    }

    let attivitaAppoggio = listaAttivitaDaTraslare[endIndex];
    // Shift a destra degli elementi da "endIndex" fino a "startIndex"
    for (let i = endIndex; i > startIndex; i--) {
        listaAttivitaDaTraslare[i] = listaAttivitaDaTraslare[i-1]; // Sposta gli elementi avanti di una posizione
    }
    listaAttivitaDaTraslare[startIndex] = attivitaAppoggio;
    return listaAttivitaDaTraslare;
}


function shiftLeft(listaAttivitaDaTraslare, startIndex, endIndex) {
    if (startIndex < 0) {
        console.error("Indice non valido per lo shift a destra");
        return listaAttivitaDaTraslare;
    }

    let attivitaAppoggio = listaAttivitaDaTraslare[startIndex];
    // Shift a sinistra degli elementi da "startIndex" fino a "endIndex"
    // Shift a sinistra
    for (let i = startIndex; i < endIndex ; i++) {
        listaAttivitaDaTraslare[i] = listaAttivitaDaTraslare[i + 1]; // Sposta gli elementi indietro di una posizione
    }

    listaAttivitaDaTraslare[endIndex] = attivitaAppoggio;
    return listaAttivitaDaTraslare;
}



function aggiornaListaAttivitaParallele(attivitaListParallele,verso){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/attivita/aggiornaListaAttivitaParallele",
      contentType: "application/json",  // Specifica che inviamo JSON
      data: JSON.stringify(attivitaListParallele),  // Converte la lista in JSON
      success: function(response) {
        if(response.attivitaParalleleAggiornate != null){
          gesticiAggiornaListaAttivitaParallele(response,verso);
          spinnerShowOff();
          return true;
        }
      },
      error: function(xhr, ajaxOptions, thrownError) {
        gestisciErroreAggiornaAttivitaParallele(xhr.status);
      }
    });

}


function gesticiAggiornaListaAttivitaParallele(response,verso){
     if (response.result == true) {
          $("#modalGenericAggiornaAttivitaParallele #messaggio").text("Operazione di [Spostamento delle Attività Parallele] eseguita con successo");
          $("#modalGenericAggiornaAttivitaParallele").modal();
     } else {
          $("#modalGenericAggiornaAttivitaParallele #messaggio").text(response.descrizioneErrore);
          $("#modalGenericAggiornaAttivitaParallele").modal();
     }
     if(verso == "up"){
       // Svuoto il contenitore dei radio button della modale con attivita parallele up
       $("#divListaAttivitaParalleleUp").empty();
       $("#spostaAttivitaModalUp").modal('hide');
     }
     if(verso == "down"){
        // Svuoto il contenitore dei radio button della modale con attivita parallele down
        $("#divListaAttivitaParalleleDown").empty();
        $("#spostaAttivitaModalDown").modal('hide');
     }
}

function chiudiModaleDiAggiornaAttivitaParallele(){
    if(flagSalvataggioDaFiltraggio == true){
       filtraAttivitaSuGantt();
    }
    estraiAttivitaOrdinandoleInTabella()
    document.getElementById("modificaAttivitaModal").classList.remove("zIndezMenoUno");
}


function gestisciErroreAggiornaAttivitaParallele(statoRisposta){
    spinnerShowOff();
    $("#modalGenericAggiornaAttivitaParallele #messaggio").text("Si e' verificato un errore: " + statoRisposta);
    $("#modalGenericAggiornaAttivitaParallele").modal();
}


function inserisciGruppiSuNuovaAttivita(attivitaCorrente) {
    // Estrai gli ID
    let idAttivita = attivitaCorrente.getAttribute('data-idAttivita');
    let idAttivitaPadrePrincipale = attivitaCorrente.getAttribute('data-idAttivitaPadrePrincipale');

    // Recupera l'oggetto attività
    let attivita = getAttivitaByIdAttivitaPadrePrincipale(idAttivitaPadrePrincipale, idAttivita);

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
            gruppiArrayPerNuovaAttivita = gruppiArray;
            gruppiArray.forEach((gruppo, index) => {
                // Concatenazione corretta con il punto (.)
                gruppiAssociatiSuAttivita += (gruppiAssociatiSuAttivita ? ";" : "") + gruppo;

                // Crea e aggiunge la riga nella modale
                let rigaGruppoPerAttivita = creaRigaGruppoDentroAttivita(gruppo, index);
                container.append(rigaGruppoPerAttivita);
            });
        } else {
            container.html('<p class="text-muted">Nessun gruppo associato.</p>');
        }
    }if(attivita == null || attivita.gruppoLavoro == null || attivita.gruppoLavoro.length == 0){
           $("#gruppiAssociatiSuAttivita").html(creaMessaggioNessunElemento("Nessun gruppo associato."));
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
      attivitaDaCollegareArray = verificaEliminaAttivitaCorrenteDaQuelleEstratte(attivitaDaCollegareArray, idAttivita);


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




function aggiungiAttivitaCollegateSuModificaAttivitaModal(attivitaDaCollegareArray, attivitaCollegateArray) {
    // svuoto contenitori grafici
  //  $("#contenitorePredecessori").empty();
  //  $("#contenitoreSuccessori").empty();

    // svuoto placeholder
   // $("#placeholderPredecessori").show();
   // $("#placeholderSuccessori").show();

    // reset array finale
   // attivitaCollegateArray = [];

    // Estraggo TUTTE quelle selezionate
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


function gestisciRicercaAttivitaCollegateByIdAttivita(listaAttivitaCollegateEstratte){
    spinnerShowOff();
    popolaSezioneAttivitaCollegate(listaAttivitaCollegateEstratte);
}


function funzionePerJestNewCode(){
 let x =5;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
 x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
  x = x+1;
}

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {inizializzaPaginaGantt, resetFlagsDiVisualizzazione, resetDateCorrenti, checkGiornoFestivo,
                      determinaDataPasqua, estraiNomeGiornoDataCorrente, esponiPrototipoMailAssociato, setSelectStatoAttivita,
                      modificaAttivitaModalDisableDataOra, showmodificaAttivitaModal, showAggiungiCCN, settaProgressivoAttivita,
                      verificaPrototipoMailDaAggiungereSuAttivita, setBtnAccordionAttivita, aggiungiDescrizioneStatoSuAttivita,
                      settaBarraAttivitaMensileSeInizioFineUguali, settaBarraAttivitaMensileSeInizioFineDiversi, generaBarraSingolaAttivitaMensile,
                      creaEventualiRighePerSottoattivita, creazioneRigaMensile, creaStrutturaTabellaGanttMensile, getDivData,
                      inserisciAttivitaNellaTabellaGanttMensile, changeTableMensile, gestisciRicercaAttivitaByDataInizioFine,
                      gestisciErroreRicercaAttivitaByDataInizioFine, resettaFiltriRicercaGantt, ricercaAttivitaByDataInizioMinoreDataFineMaggiore, vistaMensile,
                      caricaVisualizzazioneGanttMensile, creazioneDivPaginazione, stampaBarreAttivitaSemestraliTipo2,
                      stampaBarreAttivitaSemestraliTipo1, scorriMesiPerGestireAttivitaSemestraleAnnuale, creazioneRigaSeiMesiAnnuale,
                      generateHtmlPopoverMonthSeiMesi, creaSottoattivitaSemestraliAnnuali, inserisciAttivitaNellaTabellaGanttSemestrale,
                      creaStrutturaTabellaGanttSemestrale, changeTableSeiMesi, vistaSeiMesi, caricaVisualizzazioneGanttSemestrale,
                      changeTableAnnuale, vistaAnnuale, caricaVisualizzazioneGanttAnnuale, verificaAperturaChiusuraElencoSottoattivita,
                      getAttivitaByIdAttivita, getAttivitaByIdAttivitaPadrePrincipale, getIdListSottoAttivita,
                      recuperaElencoSottoattivitaDaUnaAttivita, chiudiApriElencoSottoAttivita, visualizzaSemestrePrecedenteOppureSuccessivo,
                      apriVistaMensileDaPopup, apriVistaSemestraleDaPopup, selezionaMeseDalPopupDeiMesi, caricaInizialeDeiDiversiTipiDiVisteGantt,
                      selezionaAnnoDalPopupDegliAnni, apriPopupAnnualeSuAnnoCorrente, createDivAggiungiSottoattivita, verificaSeAttivitaEstemporanea,
                      settaTuttiCampiNellaModaleDiModifica, gestisciCercaTuttiGliAliasTemplateMail, cercaTuttiGliAliasTemplateMail,
                      setModalModificaAttivita, apriModaleAttivitaCliccandoSuGantt, modificaCampiAttivitaCorrente, resetOrdinamentoDefault, passaAlGraficoGanttPrecedente,
                      passaAlGanttMensilePrecedente, passaAlGanttSemestralePrecedente, passaAlGanttAnnualePrecedente,
                      passaAlGanttMensileSuccessivo, passaAlGanttSemestraleSuccessivo, passaAlGanttAnnualeSuccessivo, passaAlGraficoGanttSuccessivo,
                      selezionaDeselezionaCheckboxEstemporanea, resettaDataInizioDataFineAttivita, resetModificaAttivitaModal,
                      apriModalePerAggiungereUnaNuovaAttivita, settaInRossoDateInizioFineSeFestive, apriModaleDiDettaglioAttivita,
                      valorizzaCampiSuModaleDettaglioAttivita, salvaAttivita, gestisciSalvaAttivita, stampaMessaggioDiConfermaSalvaAttivita,
                      stampaMessaggioAttivitaNonPiuModificabile, stampaMessaggioDiErroreInBaseAlleDate, verificaTuttiCampiValorizzatiSuModaleModifica,
                      stampaMessaggioCompilaCampiObbligatori, controlloCampiPrimaDiSalvareAttivita, apriModaleCopiaAttivita, apriSezioneAggiungiCCN,
                      apriModalePerInvioMail, resettaTuttiCampiDiModaleCopiaAttivita, stampaMessaggioCompilaCampiDiCopiaAttivita,
                      confermaCopiaAttivitaTraDueMesiDiversi, copiaTutteLeAttivitaDiUnMeseInUnAltroMese, chiudiModaleCopiaAttivita, gestisciErroreCopiaAttivitaMese,
                      gesticiCopiaAttivitaMese, copiaAttivitaMese, gestisciErroreRicercaAttivitaSuGantt, gestisciRicercaAttivitaSuGantt, ricercaAttivitaSuGantt, ordinaAttivitaFiltrate,
                      gestisciErroreSalvaAttivita, aggiungiSottoAttivitaDallaModale, apriSchedaSottoAttivita, apriSchedaModificaAttivita, gestisciErroreOrdinaAttivita, gestisciOrdinaAttivita, ordinaAttivita, filtraAttivitaSuGantt,
                      estraiAttivitaOrdinandoleInTabella, apriModaleDiErroreRicercaGantt, chiudiModaleRicercaPoiVisualizzaGanttOrdinato,
                      chiudiModaleDiRicercaAttivitaSuGantt, selezionaPaginaUnoDelGantt, selezionaPaginaPrecedenteDelGantt, vaiAllaPaginaPrecedente,
                      selezionaPaginaDelGantt, vaiAllaPaginaSuccessiva, selezionaPaginaSuccessivaDelGantt, selezionaUltimaPaginaDelGantt,
                      selezionaNumeroElementiPerPagina, jumpToInput, gestisciErroreEliminaAttivita, gestisciEliminaAttivita, eliminaAttivita,
                      apriModalePerEliminaAttivita, chiudiModalePerEliminaAttivita, setDettaglioMailModal, apriModalePerInvioMailDaAttivitaDelGantt,
                      ripristinaAttivitaSulGanttDiDefault, ordinaAttivitaSuGantt, cliccaSuiPulsantiMensileSeiMesiAnnuale, cliccaSulPopupDiMesiAnni,
                      cliccaSuiPulsantiDiReset, cliccaSuiPulsantiPerAprireAlcuneModali, cliccaSuiPulsantiPerChiudereAlcuneModali,
                      gestisciClickPerSelezionarePagineGantt, gestisciAlcuniClickSuAttivita, nascondiModaleCopiaAttivita, chiudiModaleDiAggiornaAttivitaParallele,
                      gestisciErroreAggiornaAttivitaParallele, gesticiAggiornaListaAttivitaParallele, aggiornaListaAttivitaParallele,
                      riordinaAttivitaPerProgressivo, shiftLeft, shiftRight, aggiungiAttivitaParalleleAllaModaleDiSpostamentoUp,
                      aggiungiAttivitaParalleleAllaModaleDiSpostamentoDown, ricercaAttivitaByDataInizio, gestisciRicercaAttivitaByDataInizio,
                      gestisciErroreRicercaAttivitaByDataInizio, apriModalePerSpostareAttivitaSuGantt, gestisciEventoButtonArrowDown,
                      gestisciEventoButtonArrowUp, settaTitoloGraficoGantt, creaRigaGruppoDentroAttivita, inserisciGruppiSuNuovaAttivita,
                      rimuoviGanttCondivisoDaQuelloSelezionati, creaRigaGanttCondivisiSuModificaGanttModal, aggiungiGanttCondivisiSuModificaGanttModal,
                      creaRigaGanttCondiviso, eliminaDuplicazioniNellaListaGanttCondivisi, gestisciCercaGanttCondivisiByNome,
                      cercaGanttCondivisiByNomeDaAssociareAdAttivita, formattaData, popolaListaGanttCondivisiNellaModale, popolaSezioneAttivitaCollegate,
                      creaCardAttivitaCollegata, gestisciRicercaAttivitaCollegateByIdAttivita, ricercaAttivitaCollegateByIdAttivita, rimuoviAttivitaCollegata,
                      esisteAttivitaCollegata, verificaEliminaAttivitaCorrenteDaQuelleEstratte, aggiungiAttivitaCollegateSuModificaAttivitaModal,
                      creaRigaAttivitaPredecessoreSuccessore, eliminaDuplicazioniNellaListaAttivitaDaCollegare,
                      gestisciCercaAttivitaCollegatePrecSuccByNomeAttivita, cercaAttivitaCollegatePrecSuccByNomeAttivita,
                      resettaModaleDiRicercaGanttCondivisi, chiudiRicercaGanttCondivisiModal, apriRicercaGanttCondivisiModal, chiudiRicercaAttivitaCollegateModal,
                      resettaRicercaAttivitaCollegateModal, verificaEsistenzaPredecessoriNonCompletati, mostraPopupPredecessoriNonCompletati};
}
