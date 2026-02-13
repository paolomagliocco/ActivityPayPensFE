let elementoPulsanteEstraiAttivita;
let paginaChiamante;
let flagSelectGantt;
let ganttArrayPerFileScadenze;
let idGanttPerFileScadenze;
let nomeGanttPerFileScadenze;

$(document).ready(function() {

 gestisciEventiClickPulsanti();

});

function resettaCampiModaleDiEstrazione(){
        $("#modalEstraiAttivita #dataInizioEstr").val("");
        $("#modalEstraiAttivita #oraInizioEstr").val("");
        $("#modalEstraiAttivita #dataFineEstr").val("");
        $("#modalEstraiAttivita #oraFineEstr").val("");
        $("#modalEstraiAttivita #idTipologiaFile").val("Calendario DCSIT");
}

function aperturaModaleDiEstrazione(){
        if (    $("#modalEstraiAttivita #dataInizioEstr").val() != "" &&
                $("#modalEstraiAttivita #oraInizioEstr").val() != "" &&
                $("#modalEstraiAttivita #dataFineEstr").val() != "" &&
                $("#modalEstraiAttivita #oraFineEstr").val() != "" &&
                $("#modalEstraiAttivita #idTipologiaFile").val() != "") {

          $("#modalConfirmEstraiAttivita #messaggio").text("Si desidera estrarre le attivita' del periodo selezionato?");
          document.getElementById("modalEstraiAttivita").classList.add("zIndezMenoUno");
          $("#modalConfirmEstraiAttivita").modal();
        } else {
          $("#modalGenericEstraiAttivita #messaggio").text("Compilare tutti i campi obbligatori");
          document.getElementById("modalEstraiAttivita").classList.add("zIndezMenoUno");
          $("#modalGenericEstraiAttivita").modal();
        }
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

function gestisciEventiClickPulsanti(){

      $("#btnEstraiAttivita").click(function() {
      //   $("#modalEstraiAttivita #btnReset").click(); da verificare per ora ho commentato (forse non serve)
        valorizzaLaSelezioneDeiGanttPerIlFileDelleScadenze();
        $("#modalEstraiAttivita").modal();
      });

      $("#modalEstraiAttivita #btnReset").click(function() {
        resettaCampiModaleDiEstrazione(); // refactor p.m.
      });

      $("#modalEstraiAttivita #btnClose").click(function() {
        document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
      });

      $("#modalGenericEstraiAttivita #btnClose").click(function() {
          document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
      });

      // CONTINUARE DA QUI
      $("#modalConfirmEstraiAttivita #btnClose").click(function() {
          document.getElementById("modalEstraiAttivita").classList.remove("zIndezMenoUno");
      });

      $("#modalEstraiAttivita #btnEstrai").click(function() {
        aperturaModaleDiEstrazione(); // refactor p.m.
      });

      $("#modalConfirmEstraiAttivita #btnConferma").click(function() {
        elementoPulsanteEstraiAttivita = document.getElementById("btnEstraiAttivita");
        paginaChiamante = elementoPulsanteEstraiAttivita.getAttribute('data-value');
        // se id gantt è vuoto allora questo viene settato a null (per il gantt generale predefinito)
        if(idGanttPerFileScadenze == ""){
          idGanttPerFileScadenze = null;
        }
        estraiAttivita(idGanttPerFileScadenze,nomeGanttPerFileScadenze,paginaChiamante,tipoOrdinamentoPDF);
      });

        // cambio Gantt → ricarico calendario
        $(document).on('change', '#idSelectGanttPerScadenzeModal', function () {
            // recupero id gantt selezionato
            idGanttPerFileScadenze = $(this).val();
            nomeGanttPerFileScadenze = trovaNomeGanttPerFileScadenze(idGanttPerFileScadenze,ganttArrayPerSelezioneScadenze);
        });
}


function valorizzaLaSelezioneDeiGanttPerIlFileDelleScadenze(){
  flagSelectGantt = "modale estrai attivita";
  ganttArrayPerFileScadenze = estraiGanttPerInputDiSelezione();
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


 if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = {resettaCampiModaleDiEstrazione, aperturaModaleDiEstrazione, generaDescrizionePerTipoOrdinamento,
                    gestisciChiamataEstraiAttivita, estraiAttivita,gestisciEventiClickPulsanti, trovaNomeGanttPerFileScadenze,
                    gestisciEstraiGanttPerInputDiSelezione, estraiGanttPerInputDiSelezione};
 }