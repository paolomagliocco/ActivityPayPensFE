let paginaCorrente;
let elementiPerPaginaSelezionati;
let elementoPaginazione;

let ganttMultipliList;
let statiGantt;
let statoGanttPrecedente= "";
let gruppiListEstratti;
let numeroGruppiEstratti;
let mailList;
let listaGruppiGanttDaSalvare = [];
let listaStatiAttivita;
let listaAttivitaGanttDaSalvare = [];
let indexFile = 0;
let filesExcelArray = [];
let prioritaGanttList;
let direzioneGanttList;
let applicazioniGanttList;
let applicazioniGanttSelezionate = [];
let referentiGanttList;
let referentiGanttSelezionati = [];
let gruppiAssociatiAlGantt = [];
let idGanttDaModificare;
let storicoStatoGanttListDaVisualizzare;
let idGanttDaApprovare;
let ganttApprovato;
let flagApprovazioneDiretta = false;
let idGanttDaCancellareDalDB;
let hostname;
let urlPaginaPerInvioMail;

$(document).ready(function() {
  inizializzaPagina();
  gesticiTutteLeEstrazioni();
  gestisciEventiClickDeiGanttMultipli();

});


function inizializzaPagina(){
  hostname = window.location.hostname;
  urlPaginaPerInvioMail = window.location.href;
  paginaCorrente = 1;
  elementiPerPaginaSelezionati = 10;
  elementoPaginazione = $("#gestioneGanttMultipli #ganttMultipliPaginazione");
}


function gesticiTutteLeEstrazioni(){
  estraiTuttiGliStatiDelGantt();
  estraiTuttiGliStatiAttivita();
  estraiTutteLePriorita();
  estraiTutteLeDirezioni();
  estraiGruppiDiLavoro();
  cercaTuttiGliAliasTemplateMail(null);
}

function estraiTuttiGliStatiDelGantt(attivita) {
    //  spinnerShowOn();
      $.ajax({
        type: "POST",
        url: CONTEXT_PATH + "/ganttMultipli/estraiTuttiGliStatiDelGantt",
        data: {
          "id": null,
          "descrizione": null,
          "paginaCorrente": 1,
          "numeroElementiPerPagina": elementiPerPaginaSelezionati
        },
        success: function(response) {
          spinnerShowOff();
          gestisciEstraiTuttiGliStatiDelGantt(response);
        },
        error: function(xhr, ajaxOptions, thrownError) {
      //    spinnerShowOff();
          $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
          $("#modalGenericGestioneGantt").modal();
        }
      });
}


function gestisciEstraiTuttiGliStatiDelGantt(response){
     document.getElementById("idSelectStatoGantt").innerHTML = "";
          var option = "";
          if (response.result == true) {
            statiGantt = response.statiGantt;
            if(statiGantt != null){
                  inserisciGliStatiDelGanttNelCampoDiSelezione(statiGantt);
              }
            } else {
               $("#modalGenericGestioneGantt #messaggio").text(response.descrizioneErrore);
               $("#modalGenericGestioneGantt").modal();
          }
}


function inserisciGliStatiDelGanttNelCampoDiSelezione(statiGantt){
      let optionDefault = new Option("TUTTI GLI STATI","0");
      document.getElementById("idSelectStatoGantt").append(optionDefault);
      statiGantt.forEach(function(stato) {
        option = new Option(stato.descrizione.toUpperCase(),stato.id);
        document.getElementById("idSelectStatoGantt").append(option);
      });
}


function estraiTuttiGliStatiAttivita(){
      $.ajax({
        type: "POST",
        url: CONTEXT_PATH + "/attivita/estraiTuttiGliStatiAttivita",
        data: {
          "paginaCorrente": 1,
          "numeroElementiPerPagina": 25
        },
        success: function(response) {
          spinnerShowOff();
          gestisciEstraiTuttiGliStatiDelleAttivita(response);
        },
        error: function(xhr, ajaxOptions, thrownError) {
      //    spinnerShowOff();
          $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
          $("#modalGenericGestioneGantt").modal();
        }
      });
}


function gestisciEstraiTuttiGliStatiDelleAttivita(response){
      document.getElementById("idSelectStatoAttivitaGanttModal").innerHTML = "";
      let option = "";
      if (response.result == true) {
            listaStatiAttivita = response.tipoStatoAttivitaList;
            if(listaStatiAttivita != null){
                  inserisciGliStatiDiAttivitaNelCampoDiSelezione(listaStatiAttivita);
            }
      } else {
              $("#modalGenericGestioneGantt #messaggio").text(response.descrizioneErrore);
              $("#modalGenericGestioneGantt").modal();
        }
}


function inserisciGliStatiDiAttivitaNelCampoDiSelezione(listaStatiAttivita){
      listaStatiAttivita.forEach(function(statoAttivita) {
        option = new Option(statoAttivita.descrizione.toUpperCase(),statoAttivita.id);
        document.getElementById("idSelectStatoAttivitaGanttModal").append(option);
      });
}


function estraiTutteLePriorita(){
       $.ajax({
         type: "POST",
         url: CONTEXT_PATH + "/priorita/estraiTutteLePriorita",
         data: {
           "paginaCorrente": 1,
           "numeroElementiPerPagina": 25
         },
         success: function(response) {
           spinnerShowOff();
           gestisciEstraiTutteLePriorita(response);
         },
         error: function(xhr, ajaxOptions, thrownError) {
       //    spinnerShowOff();
           $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
           $("#modalGenericGestioneGantt").modal();
         }
       });
}


function gestisciEstraiTutteLePriorita(response) {
  if (response.result === true) {
    inserisciLePrioritaNelCampoDiSelezione(response);
  } else {
    // In caso di errore mostra un messaggio in modale
    $("#modalGenericGestioneGantt #messaggio").text(response.descrizioneErrore);
    $("#modalGenericGestioneGantt").modal();
  }
}


function inserisciLePrioritaNelCampoDiSelezione(response){
    let selectElement = document.getElementById("idSelectPrioritaGantt");
    // Pulisce la select esistente
    selectElement.innerHTML = "";

    // Aggiunge l'opzione iniziale disabilitata
    const optionDefault = document.createElement("option");
    optionDefault.value = "0";
    optionDefault.textContent = "Seleziona Priorità";
    selectElement.appendChild(optionDefault);

    // Inserisce dinamicamente le priorità
     prioritaGanttList = response.prioritaList;

    if (prioritaGanttList != null) {
      prioritaGanttList.forEach(function(priorita) {
        const option = document.createElement("option");
        option.value = priorita.id;
        option.textContent = priorita.descrizione.toUpperCase();
        selectElement.appendChild(option);
      });
    }
}


function estraiTutteLeDirezioni(){
       $.ajax({
         type: "POST",
         url: CONTEXT_PATH + "/direzione/estraiTutteLeDirezioni",
         data: {
           "paginaCorrente": 1,
           "numeroElementiPerPagina": 25
         },
         success: function(response) {
           spinnerShowOff();
           gestisciEstraiTutteLeDirezioni(response);
         },
         error: function(xhr, ajaxOptions, thrownError) {
       //    spinnerShowOff();
           $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
           $("#modalGenericGestioneGantt").modal();
         }
       });
}


function gestisciEstraiTutteLeDirezioni(response) {
  if (response.result === true) {
   inserisciLeDirezioniNelCampoDiSelezione(response);
  } else {
    // In caso di errore mostra un messaggio in modale
    $("#modalGenericGestioneGantt #messaggio").text(response.descrizioneErrore);
    $("#modalGenericGestioneGantt").modal();
  }
}


function inserisciLeDirezioniNelCampoDiSelezione(response){
    let selectElement = document.getElementById("idSelectDirezioneGantt");
    // Pulisce la select esistente
    selectElement.innerHTML = "";

    // Aggiunge l'opzione iniziale disabilitata
    const optionDefault = document.createElement("option");
    optionDefault.value = "0";
    optionDefault.textContent = "Seleziona Direzione";
    selectElement.appendChild(optionDefault);

    // Inserisce dinamicamente le priorità
     direzioneGanttList = response.direzioneList;

    if (direzioneGanttList != null) {
      direzioneGanttList.forEach(function(direzione) {
        const option = document.createElement("option");
        option.value = direzione.id;
        option.textContent = direzione.descrizione.toUpperCase();
        selectElement.appendChild(option);
      });
    }
}



function estraiGruppiDiLavoro() {
          // spinnerShowOn();
           $.ajax({
             type: "POST",
             url: CONTEXT_PATH + "/gruppoDiLavoro/estraiTuttiGruppiDiLavoro",
             success: function(response) {
             // spinnerShowOff();
               gestisciEstraiGruppiDiLavoro(response);
             },
             error: function(xhr, ajaxOptions, thrownError) {
           //    spinnerShowOff();
               $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
              }
           });
}


function gestisciEstraiGruppiDiLavoro(response){
     if (response.result == true) {
               gruppiListEstratti = response.gruppiDiLavoroList;
               numeroGruppiEstratti = response.countGruppiTotali;
     }else{
             $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore durante l estrazione dei gruppi di lavoro: ");
             $("#modalGenericGestioneGantt").modal();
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
            $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
            $("#modalGenericGestioneGantt").modal();
          }
        });
}


function gestisciCercaTuttiGliAliasTemplateMail(response, attivita){
    document.getElementById("selectPrototipoMailAttivitaGantt").innerHTML = "";
    let option = "";
    if (response.result == true) {
      inserisciMailTemplateNelCampoDiSelezioneDiAttivita(response, mailList, attivita);
    } else {
      $("#modalGenericPrototipoMail #messaggio").text(response.descrizioneErrore);
      $("#modalGenericPrototipoMail").modal();
    }
}


function inserisciMailTemplateNelCampoDiSelezioneDiAttivita(response, mailList, attivita){
    mailList = response.mailList;
    let optionDefault = new Option("NESSUN PROTOTIPO MAIL","0");
    document.getElementById("selectPrototipoMailAttivitaGantt").append(optionDefault);
    if(mailList != null){
        mailList.forEach(function(protipoMail) {
          option = new Option(protipoMail.alias.toUpperCase(),protipoMail.id);
          document.getElementById("selectPrototipoMailAttivitaGantt").append(option);
        });
        if(attivita != null && attivita.prototipoMail != null){
           esponiPrototipoMailAssociato(attivita.prototipoMail.id);
        }
    }
}



function esponiPrototipoMailAssociato(id) {
        document.getElementById("selectPrototipoMailAttivitaGantt").selectedIndex = id;
        $('#selectPrototipoMailAttivitaGantt').val(id);
        $('#selectPrototipoMailAttivitaGantt').change();
}



function gestisciEventiClickDeiGanttMultipli(){

  $("#btnCercaGanttMultipli").click(function() {
    paginaCorrente = 1;
    estraiGanttMultipli();
  });

  $("#btnResetRicercaGanttMultipli").click(function() {
    resettaCampiPerLaRicercaGanttMultipli();
  });

  $(document).on('click', '.btnVaiAlGraficoGantt', function() {
       let index = $(this).data('index'); // Recupera l'indice dell'elemento
       let ganttSelezionato = ganttMultipliList[index]; // Ottieni l'oggetto dalla lista
       vaiAlGraficoGanttSpecifico(ganttSelezionato);
  });

  // Quando si clicca sull'icona "lente di ingrandimento" su un gantt dell'elenco, si apre la sua scheda di dettaglio
  $(document).on('click', '#gestioneGanttMultipli .btnDettaglioGantt', function() {
      let idGanttCorrente = this.getAttribute('data-id');
      let ganttCorrente = trovaSpecificoGantt(idGanttCorrente,ganttMultipliList);
      cercaGruppiAssociatiAlGantt(ganttCorrente);
  });

   /* Si apre la modale (di modifica) per creare un nuovo Gantt (privo di attività e in stato BOZZA) */
    $("#btnAggiungiGantt").click(function() {
      gestisciApriModalePerCreareUnNuovoGantt();
    });

 $("#modificaGanttModal #btnAggiungiAttivitaSuModificaGanttModal").click(function() {
      apriModalePerAggiungereUnaAttivitaAlGantt();
      inserisciGruppiSuNuovaAttivita(listaGruppiGanttDaSalvare);
 });

  $("#aggiungiAttivitaModal #btnCloseAttivitaGantt").click(function() {
       apriModaleModificaGantt();
  });

    $("#aggiungiGruppiDiLavoroModal #btnCloseGruppiGantt").click(function() {
         chiudiModaleAggiungiGruppiDiLavoro();
    });

   /* Reset dei campi sulla modale di modifica attività */
   $("#aggiungiAttivitaModal #btnResetAttivitaGantt").click(function() {
      resetAggiungiAttivitaModal();
   });

      /* Reset dei campi sulla modale di modifica attività */
   $("#modificaGanttModal #btnResetGantt").click(function() {
      resetModificaGanttModal();
   });


    // Quando clicchi su "Aggiungi al Gantt" nella modale delle attività
  $("#aggiungiAttivitaModal #btnAggiungiAttivitaAlGantt").click(function() {
      gestisciListaDinamicaDelleAttivitaGantt();
  });

    /* Quando clicco sul Tasto [Modifica] della singola attività nella lista dinamica
       si deve aprire la modale di modifica per l'attivita corrente */
  $(document).on("click", ".btnModificaAttivitaGantt", function() {
      /* Recupero l'indice e estraggo l'attivita dalla lista */
      // leggo l'attributo data-attivita-id
      const idAttivita = $(this).attr("index-attivita");
      modificaAttivitaGanttDellaListaDaSalvare(idAttivita);
  });


  $(document).on("click", ".btnEliminaAttivita", function() {
      let idAttivita = $(this).data("id");
      $(this).closest(".rowAttivita").remove();
      // 2. Rimuovi dalla lista in memoria
      listaAttivitaGanttDaSalvare = listaAttivitaGanttDaSalvare.filter(attivita => attivita.id !== idAttivita);
   });



  $("#btnAggiungiGruppiSuModificaGanttModal").click(function() {
    apriModaleAggiungiGruppiDiLavoro();
  });


  $(document).on('click', '#aggiungiGruppiDiLavoroModal #btnConfermaGruppiGantt', function() {
     aggiungiGruppiNellaModaleDiCreazioneGantt();
  });

  $(document).on('change', '.checkboxGruppoModificabile', function () {
      const row = $(this).closest('.row');
      if (this.checked) {
          row.find('.checkboxGruppoVisualizzabile').prop('checked', false);
      }
  });

  $(document).on('change', '.checkboxGruppoVisualizzabile', function () {
      const row = $(this).closest('.row');
      if (this.checked) {
          row.find('.checkboxGruppoModificabile').prop('checked', false);
      }
  });

  //quando si e caricato il file creo una riga con il nome del file caricato
  $(document).on('change', '#modificaGanttModal #btnCaricaFileExcelAllegato', function() {
    caricaFileExcelAllegatoAlGantt();
  });

    //btnEliminaFile
  $(document).on('click', '.btnDeleteFile', function() {
      rimuoviFileAllegatoDalGantt(filesExcelArray, this.getAttribute('data-index'), this.getAttribute('data-nomefile'));
  });

// Pulizia e chiusura della modale Gantt
$("#modificaGanttModal #btnCloseGantt").click(function () {
  resetModificaGanttModal();
  $("#modificaGanttModal").modal("hide");
});


// Cerca e Aggiungi le Applicazioni al Gantt mediante apposita modale
$("#modificaGanttModal #btnRicercaApplicazioniSuModificaGanttModal").click(function () {
  apriRicercaApplicazioniGanttModal();
});


// Chiudi la modale delle Applicazioni
$("#ricercaApplicazioniGanttModal #btnCloseRicercaApplicazioni").click(function () {
  chiudiRicercaApplicazioniGanttModal();
});

$("#ricercaApplicazioniGanttModal #btnCercaApplicazioni").click(function () {
  cercaApplicazioniDaAggiungereAlGantt();
});


$(document).on('click', '#ricercaApplicazioniGanttModal #btnAggiungiApplicazioniSelezionate', function() {
    aggiungiApplicazioniSuModificaGanttModal(applicazioniGanttList,applicazioniGanttSelezionate);
});

 /* Rimozione della singola applicazione aggiunta al Gantt */
$(document).on("click", ".btnEliminaApplicazione", function () {
  rimuoviApplicazioneDaQuelleSelezionate(applicazioniGanttSelezionate, $(this));
});


$("#ricercaApplicazioniGanttModal #btnResetRicercaApplicazioni").click(function () {
   resettaModaleDiRicercaApplicazioni();
});


// Cerca e Aggiungi i Referenti al Gantt mediante apposita modale
/*$("#modificaGanttModal #btnRicercaReferentiSuModificaGanttModal").click(function () {
  apriRicercaReferentiGanttModal();
}); */

/* $("#ricercaReferentiGanttModal #btnCercaReferenti").click(function () {
  cercaReferentiDaAggiungereAlGantt();
});

// Chiudi la modale delle Applicazioni
$("#ricercaReferentiGanttModal #btnCloseRicercaReferenti").click(function () {
  chiudiRicercaReferentiGanttModal();
});

$("#ricercaReferentiGanttModal #btnResetRicercaReferenti").click(function () {
   resettaModaleDiRicercaReferenti();
});

/* $(document).on('click', '#ricercaReferentiGanttModal #btnAggiungiReferentiSelezionati', function() {
    aggiungiReferentiNellaModaleDiCreazioneGantt();
});


$(document).on("click", ".btnEliminaReferente", function () {
  const id = parseInt($(this).data("id"));

  // Rimuovi il blocco visivo
  $(this).closest(".rowReferente").remove();

  // Aggiorna l'array eliminando il referente selezionato
  referentiGanttSelezionati = referentiGanttSelezionati.filter(referente => referente.id !== id);
}); */


// Salvataggio del Gantt (sul database) in creazione
$("#modificaGanttModal #btnSalvaGantt").click(function () {
  confermaSalvaGanttCommon();
});

$("#modalConfirmSalvaGanttInCreazione #btnConferma").click(function() {
  salvaInteroGanttInCreazione();
  $("#modificaGanttModal").modal("hide");
});

$("#modalConfirmSalvaGanttInCreazione #btnClose").click(function() {
  chiudiModaleConfermaSalvaGanttInCreazione();
});

$("#modalConfirmSalvaGanttInModifica #btnConferma").click(function() {
  salvaInteroGanttInModifica(idGanttDaModificare);
  $("#modificaGanttModal").modal("hide");
});

$("#modalConfirmSalvaGanttInModifica #btnClose").click(function() {
  chiudiModaleConfermaSalvaGanttInModifica();
});

$(document).on("click", ".btnApprovaGantt", function () {
   let nomeGantt = "";
   const idGantt = $(this).data("id");
   idGanttDaApprovare = idGantt;
   const ganttSelezionato = ganttMultipliList.find(g => g.id === idGantt);
   if (ganttSelezionato != null) {
        nomeGantt = ganttSelezionato.nome;
   }
   apriModaleConfermaApprovaGantt(nomeGantt);
});

$("#modalConfirmApprovaGantt #btnConferma").click(function() {
   approvaGanttInModoDiretto(idGanttDaApprovare);
});

$("#modalConfirmApprovaGantt #btnClose").click(function() {
  chiudiModaleConfermaApprovaGantt();
});

$("#modalGenericGestioneGantt #btnClose").click(function() {
  const testo = $("#modalGenericGestioneGantt #messaggio")
                  .text()
                  .trim();

  // 2) Verifica se la modale contiene un messaggio di errore
  if (testo === "Errore durante la lettura del file Excel. Contenuto non conforme") {
     $("#modificaGanttModal").modal();
  }else if(testo.includes("Errore sulle date.")) {
      $("#modificaGanttModal").modal("show");
  }else{
    resetModificaGanttModal();
    estraiGanttMultipli();
  }
    $("#modalGenericGestioneGantt").modal("hide");
});


$(document).on("click", ".btnModificaGanttMultipli", function () {
    const idGanttPerModifica = $(this).data("id");
    idGanttDaModificare = idGanttPerModifica;
    resetModificaGanttModal();
    estraiGanttDaModificareById(idGanttPerModifica);
    popolaListaGruppiSelezionabili(gruppiListEstratti,listaGruppiGanttDaSalvare); // Inserisco qui se voglio modificare direttamente un gruppo, senza cliccare sul tasto [Cerca i Gruppi]
});

$(document).on("click", ".btnMostraStoricoGantt", function () {
    const idGanttPerStorico = $(this).data("id");
    estraiSpecificoStoricoGantt(idGanttPerStorico);
});

$(document).on("click", ".btnMostraAttivitaGantt", function () {
    const idGanttPerAttivita = $(this).data("id");
    estraiPoiMostraTutteLeAttivitaDelGantt(idGanttPerAttivita);
});


$(document).on("click", ".btnEliminaGantt", function () {
    let idGanttDaEliminare = $(this).data("id");
    idGanttDaCancellareDalDB = idGanttDaEliminare;
    apriModaleConfermaEliminaGantt();
    spinnerShowOff();
});

$("#modalConfirmEliminaGantt #btnConferma").click(function() {
      if(idGanttDaCancellareDalDB != null || idGanttDaCancellareDalDB != 0){
        eliminaInteroGanttById(idGanttDaCancellareDalDB);
      } else{
          $("#modalGenericGestioneGantt #messaggio").text("Non è stato possibile recuperare il Gantt da eliminare");
          $("#modalGenericGestioneGantt").modal();
      }
        $("#modalConfirmEliminaGantt").modal("hide");
});

  //METODI PAGINAZIONE - INIZIO
$(document).on('click', '#ganttMultipliPaginazione .selezionaPaginaUno', function() {
    paginaCorrente = this.getAttribute('data-label');
    estraiGanttMultipli();
});

$(document).on('click', '#ganttMultipliPaginazione .prevPage', function() {
    vaiAllaPaginaPrecedente();
});

$(document).on('click', '#ganttMultipliPaginazione .selezionaPagina', function() {
    paginaCorrente = this.getAttribute('data-label');
    estraiGanttMultipli();
});

$(document).on('click', '#ganttMultipliPaginazione .nextPage', function() {
    scorriAllaPaginaSuccessiva(this.getAttribute('data-numeroTotalePagine'));
});

$(document).on('click', '#ganttMultipliPaginazione .selezionaUltimaPagina', function() {
    paginaCorrente = this.getAttribute('data-label');
    estraiGanttMultipli();
});

  //click sul pulsante per selezionare gli elementi per pagina
$(document).on('click', '#ganttMultipliPaginazione .elementForPage', function() {
    selezionaElementiPerPagina(this.getAttribute('data-label'));
});

  //on change input cambio pagina
$(document).on('change', '#ganttMultipliPaginazione .jumpToInput', function() {
    vaiAllaPaginaSuccessiva(this.getAttribute('data-numeroTotalePagine'));
});

}


function vaiAllaPaginaSuccessiva(numeroPagine){
    let value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +numeroPagine) {
      paginaCorrente = +value;
      estraiGanttMultipli();
    }
}


function selezionaElementiPerPagina(label){
    if (elementiPerPaginaSelezionati != label) {
      paginaCorrente = 1;
      elementiPerPaginaSelezionati = label;
      estraiGanttMultipli();
    }
}


function scorriAllaPaginaSuccessiva(numeroTotalePagine){
    if (+paginaCorrente + 1 <= +numeroTotalePagine) {
      paginaCorrente = +paginaCorrente + 1;
      estraiGanttMultipli();
    }
}


function vaiAllaPaginaPrecedente(){
    if (+paginaCorrente - 1 > 0) {
      paginaCorrente = +paginaCorrente - 1;
      estraiGanttMultipli();
    }
}

function apriModaleConfermaSalvaGanttInCreazione(){
    $("#modalConfirmSalvaGanttInCreazione #messaggio").text("Si desidera procedere al salvataggio?");
    $("#modalConfirmSalvaGanttInCreazione").modal();
    $("#modificaGanttModal").modal("hide");
}

function chiudiModaleConfermaSalvaGanttInCreazione(){
    $("#modalConfirmSalvaGanttInCreazione").modal("hide");
    $("#modificaGanttModal").modal("show");
}


function apriModaleConfermaSalvaGanttInModifica(){
    $("#modalConfirmSalvaGanttInModifica #messaggio").text("Si desidera procedere alla modifica del Gantt?");
    $("#modalConfirmSalvaGanttInModifica").modal();
    $("#modificaGanttModal").modal("hide");
}

function chiudiModaleConfermaSalvaGanttInModifica(){
    $("#modalConfirmSalvaGanttInModifica").modal("hide");
    $("#modificaGanttModal").modal("show");
    estraiGanttMultipli();
}


function apriModaleConfermaApprovaGantt(nomeGanttDaApprovare){
    $("#modalConfirmApprovaGantt #messaggio").text("Si desidera Approvare il Gantt ["+nomeGanttDaApprovare+"] ?");
    $("#modalConfirmApprovaGantt").modal();
}

function chiudiModaleConfermaApprovaGantt(){
    $("#modalConfirmApprovaGantt").modal("hide");
}


function gestisciListaDinamicaDelleAttivitaGantt() {
  let indiceAttivita = $("#aggiungiAttivitaModal").data("index-attivita");
  let attivitaDaSalvare = creaValorizzaNuovoOggettoAttivita(indiceAttivita);
  attivitaDaSalvare.idStatoAttivita = attivitaDaSalvare.xtipoStatoAttivita?.id;
  // ✅ [BLOCCO AGGIUNTA NUOVA ATTIVITA]
  if (indiceAttivita == null || indiceAttivita == undefined) {
    const giaPresente = listaAttivitaGanttDaSalvare.some(a => a.id === attivitaDaSalvare.id);
    if (!giaPresente) {
      listaAttivitaGanttDaSalvare.push(attivitaDaSalvare);
      aggiungiNuovaAttivitaInListaDinamica(attivitaDaSalvare);
    }
  } else {
    // ✅ [BLOCCO MODIFICA ATTIVITA' ESISTENTE]
    const indexToUpdate = listaAttivitaGanttDaSalvare.findIndex(a => a.id == indiceAttivita);
    if (indexToUpdate !== -1) {
      // Recupera l’attività originale per mantenere struttura e proprietà
      let attivitaOriginale = listaAttivitaGanttDaSalvare[indexToUpdate];

      // Sovrascrive solo i campi modificabili
      attivitaOriginale = modificaAttivitaEsistenteConNuoviValoriModificati(attivitaOriginale, attivitaDaSalvare);

      // 🔄 Sincronizza anche xtipoStatoAttivita
      attivitaOriginale = sincronizzaXtipoStatoAttivitaSuAttivitaOriginale(attivitaOriginale,listaStatiAttivita);

      // Salva l’attività modificata in posizione corretta
      listaAttivitaGanttDaSalvare[indexToUpdate] = attivitaOriginale;
    }

    aggiornaListaAttivitaHtml(listaAttivitaGanttDaSalvare);
  }

  // 🔄 Reset e riapertura corretta delle modali
  $("#aggiungiAttivitaModal").removeData("index-attivita");
  $("#btnAggiungiAttivitaAlGantt").text("Aggiungi Al Gantt");
  resetAggiungiAttivitaModal();
  $("#aggiungiAttivitaModal").modal("hide");
  $("#modificaGanttModal").modal("show");
}


function sincronizzaXtipoStatoAttivitaSuAttivitaOriginale(attivitaOriginale,listaStatiAttivita){
      if (attivitaOriginale.statoAttivita) {
        const stato = listaStatiAttivita.find(s => s.id === parseInt(attivitaOriginale.statoAttivita));
        if (stato) {
          attivitaOriginale.xtipoStatoAttivita = stato;
          attivitaOriginale.idStatoAttivita = stato.id;
        }
      }
      return attivitaOriginale;
}


function modificaAttivitaEsistenteConNuoviValoriModificati(attivitaOriginale, attivitaDaSalvare){
      Object.assign(attivitaOriginale, {
        titolo: attivitaDaSalvare.titolo,
        flagEstemporanea: attivitaDaSalvare.flagEstemporanea,
        dataInizio: attivitaDaSalvare.dataInizio,
        dataFine: attivitaDaSalvare.dataFine,
        oraInizio: attivitaDaSalvare.oraInizio,
        oraFine: attivitaDaSalvare.oraFine,
        descrizione: attivitaDaSalvare.descrizione,
        jobCollegati: attivitaDaSalvare.jobCollegati,
        gruppoLavoro: attivitaDaSalvare.gruppoLavoro,
        note: attivitaDaSalvare.note,
        idPrototipoMailAssociata: attivitaDaSalvare.prototipoMailAssociato,
        percentualeAvanzamento: attivitaDaSalvare.percentualeAvanzamento,
        statoAttivita: attivitaDaSalvare.statoAttivita
      });
      return attivitaOriginale;
}



function modificaAttivitaGanttDellaListaDaSalvare(idAttivitaDaAggiornare) {
  // estraiTuttiGliStatiAttivita(); // non consentiva il funzionamento del cambio stato
  let attivita = null;
  if (idAttivitaDaAggiornare) { // && idAttivitaDaAggiornare.startsWith("tmp_")
    attivita = listaAttivitaGanttDaSalvare.find(a => a.id == idAttivitaDaAggiornare);
  }

 // cercaTuttiGliAliasTemplateMail(attivita);
  if (!attivita) return;

  inserisciGruppiSuNuovaAttivita(listaGruppiGanttDaSalvare);

  settaValoriDeiCampiSuAttivitaDelGantt(attivita,idAttivitaDaAggiornare);

  impostaStatoAttivitaSelect(attivita);
  impostaPrototipoMailSelect(attivita);

  // Ricostruisci il DOM da zero
  listaAttivitaGanttDaSalvare.forEach(a =>
    aggiungiNuovaAttivitaInListaDinamica(a)
  );

  $("#btnAggiungiAttivitaAlGantt").text("Salva Modifiche");
  $("#modificaGanttModal").modal("hide");
  $("#aggiungiAttivitaModal #titolo").text("Modifica Attività");
  $("#aggiungiAttivitaModal").modal("show");
}


function settaValoriDeiCampiSuAttivitaDelGantt(attivita, idAttivitaDaAggiornare){
  settaDataOraInizioFineSuAttivitaGantt(attivita); // questa va dentro la precedente.

  $("#titoloAttivitaGantt").val(attivita.titolo);
  $("#checkboxAttivitaEstemporanea").prop('checked', attivita.estemporanea);

  $("#descrizioneAttivitaGantt").val(attivita.descrizione);
 // $("#idSelectStatoAttivitaGanttModal").val(attivita.idStatoAttivita).change();
  $("#gruppoLavoroAttivitaGantt").val(attivita.gruppoLavoro);
  $("#jobCollegatiAttivitaGantt").val(attivita.jobCollegati);
  $("#percentualeAvanzamentoAttivitaGantt").val(attivita.percentualeAvanzamento);
  $("#noteAttivitaGantt").val(attivita.note);
    // Salva l’indice per la modifica
  $("#aggiungiAttivitaModal").data("index-attivita", idAttivitaDaAggiornare);

    // ✅ FIX: svuota la lista DOM per evitare duplicati
  $("#listaAttivita").html("");
}


function settaDataOraInizioFineSuAttivitaGantt(attivita){

  const dataInizioISO = attivita.dataInizio || "";
  const dataFineISO   = attivita.dataFine   || "";

  const dataInizio = dataInizioISO.substring(0, 10);
  const oraInizio = (attivita.oraInizio == null || attivita.oraInizio === "undefined")
    ? (dataInizioISO.length >= 16 ? dataInizioISO.substring(11, 16) : "00:00")
    : attivita.oraInizio;

  const dataFine = dataFineISO.substring(0, 10);
  const oraFine = (attivita.oraFine == null || attivita.oraFine === "undefined")
    ? (dataFineISO.length >= 16 ? dataFineISO.substring(11, 16) : "00:00")
    : attivita.oraFine;

  $("#dataInizioAttivitaGantt").val(dataInizio);
  $("#oraInizioAttivitaGantt").val(oraInizio);

  $("#dataFineAttivitaGantt").val(dataFine);
  $("#oraFineAttivitaGantt").val(oraFine);
}


 function impostaStatoAttivitaSelect(attivita) {
   if (!attivita) return;
   let idStatoAttivita = attivita.statoAttivita;
   if(idStatoAttivita == null || idStatoAttivita == undefined){
     idStatoAttivita = 1;
   }
   document.getElementById("idSelectStatoAttivitaGanttModal").selectedIndex = idStatoAttivita;
   $('#idSelectStatoAttivitaGanttModal').val(idStatoAttivita);
   $('#idSelectStatoAttivitaGanttModal').change();
 }


function impostaPrototipoMailSelect(attivita) {
  if (!attivita) return;
  let idProtipoMail = "";
  if(attivita.prototipoMail != null && attivita.prototipoMail != undefined){
    idProtipoMail = attivita.prototipoMail.id;
    if(idProtipoMail == null || idProtipoMail == undefined){
       idProtipoMail = 0;
    }
   document.getElementById("selectPrototipoMailAttivitaGantt").selectedIndex = idProtipoMail;
   $('#selectPrototipoMailAttivitaGantt').val(idProtipoMail);
   $('#selectPrototipoMailAttivitaGantt').change();
  }
}


function aggiungiNuovaAttivitaInListaDinamica(attivita) {
  /* Per ogni riga che rappresenta l'attività da inserire nella lista
     (setto l'indice che serve ad agganciare la riga con il pulsante btnModificaAttivitaGant)
     per poter eventualmente modificare l'attivita */
  let nuovaRiga = `
   <div class="rowAttivita border rounded p-3 mb-3" index-attivita="${attivita.id}">
      <div class="text-primary font-weight-bold mb-2" style="word-break: break-word; font-size: 1.1rem;">
        ${attivita.titolo}
      </div>
      <div class="d-flex justify-content-between align-items-center">
        <small>Inizio: ${attivita.dataInizio}, Fine: ${attivita.dataFine}</small>
        <div class="d-flex flex-nowrap">
         <button class="btn btn-secondary btn-sm me-4 btnModificaAttivitaGantt" index-attivita="${attivita.id}">Modifica</button> &nbsp
         <button class="btn btn-danger btn-sm btnEliminaAttivita" data-id="${attivita.id}">Rimuovi</button>
        </div>
      </div>
   </div>
  `; // ${index} --> coincide con l'ultimo elemento della lista (in cui viene inserita la nuova attivita)

  $("#listaAttivita").append(nuovaRiga);
}


/* La sezione div che contiene la lista dinamica, dopo l'aggiornamento di una attività o dopo la sua cancellazione
   viene svuotata e ricaricata con la lista (che ha un elemento modificato o un elemento in meno) */
function aggiornaListaAttivitaHtml(listaAttivitaGanttDaSalvare) {
  $("#listaAttivita").html(""); // svuota

  listaAttivitaGanttDaSalvare.forEach((attivita, index) => {
    let nuovaRiga = `
      <div class="rowAttivita border rounded p-3 mb-3" index-attivita="${attivita.id}">
        <div class="text-primary font-weight-bold mb-2" style="word-break: break-word; font-size: 1.1rem;">
          ${attivita.titolo}
        </div>
        <div class="d-flex justify-content-between align-items-center">
            <small>Inizio: ${attivita.dataInizio}, Fine: ${attivita.dataFine}</small>
            <div class="d-flex flex-nowrap">
              <button style="margin-right: 5px;" class="btn btn-secondary btn-sm me-2 btnModificaAttivitaGantt" index-attivita="${attivita.id}">Modifica</button>
              <button class="btn btn-danger btn-sm btnEliminaAttivita">Elimina</button>
            </div>
        </div>
      </div>
    `;
    $("#listaAttivita").append(nuovaRiga);
  });
}



function creaValorizzaNuovoOggettoAttivita(indiceAttivita){

      let dataInizioAttivita = $("#dataInizioAttivitaGantt").val();
      let oraInizioAttivita = $("#oraInizioAttivitaGantt").val();
      let strDataInizioAttivita = dataInizioAttivita+"T"+oraInizioAttivita; //+":00";

      let dataFineAttivita = $("#dataFineAttivitaGantt").val();
      let oraFineAttivita = $("#oraFineAttivitaGantt").val();
      let strDataFineAttivita = dataFineAttivita+"T"+oraFineAttivita; //+":00";

     // ⛔ Se non c'è un indice, genera un id temporaneo
     let idAttivitaDaAggiungere = indiceAttivita || ("tmp_" + Date.now());

    let attivita = {
      id: idAttivitaDaAggiungere,
      titolo: $("#titoloAttivitaGantt").val(),
      flagEstemporanea: $("#checkboxAttivitaEstemporanea").is(":checked"),
      dataInizio: strDataInizioAttivita,
      oraInizio: $("#oraInizioAttivitaGantt").val(),
      dataFine: strDataFineAttivita,
      oraFine: $("#oraFineAttivitaGantt").val(),
      descrizione: $("#descrizioneAttivitaGantt").val(),
      statoAttivita: $("#idSelectStatoAttivitaGanttModal").val(),
      gruppoDiLavoro: $("#gruppoLavoroAttivitaGantt").val(),
      jobCollegati: $("#jobCollegatiAttivitaGantt").val(),
      percentualeAvanzamento: $("#percentualeAvanzamentoAttivitaGantt").val(),
      note: $("#noteAttivitaGantt").val(),
      prototipoMailAssociato: $("#selectPrototipoMailAttivitaGantt").val()
    };

    return attivita;
}


function estraiGanttMultipli() {
          spinnerShowOn();
          $.ajax({
            type: "POST",
            url: CONTEXT_PATH + "/ganttMultipli/estraiGanttMultipli",
            data: {
              "nome": $("#ricercaGanttMultipli #txtNome").val(),
              "utenteCreatore": $("#ricercaGanttMultipli #txtUtenteCreatore").val(),
              "dataInizio": $("#ricercaGanttMultipli #dataInizioRicercaGanttMultipli").val(),
              "dataFine": $("#ricercaGanttMultipli #dataFineRicercaGanttMultipli").val(),
              "statoGantt": $("#ricercaGanttMultipli #idSelectStatoGantt").val(),
              "visibile":$("#ricercaGanttMultipli #idSelectVisibilitaGantt").val(),
              "paginaCorrente": paginaCorrente,
              "numeroElementiPerPagina": elementiPerPaginaSelezionati
            },
            success: function(response) {spinnerShowOff();
              gestisciChiamataEstraiGantt(statiGantt, response);
            },
            error: function(xhr, ajaxOptions, thrownError) {
              spinnerShowOff();
              $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
              $("#modalConfirmEstraiGantt").modal('hide');
              $("#modalGenericGestioneGantt").modal();
             }
          });
  }


function gestisciChiamataEstraiGantt(statiGantt, response){
      if (response.result == true) {
            ganttMultipliList = response.ganttMultipliList;
            changeTableGanttMultipli(statiGantt, ganttMultipliList, response.countGanttMultipliTotali);
      } else {
            $("#modalGenericGestioneGantt #messaggio").text(response.descrizioneErrore);
            $("#modalGenericGestioneGantt").modal();
      }
}



// Entry point: costruisce la tabella
function changeTableGanttMultipli(statiGantt, ganttMultipliList, countGanttMultipliTotali) {
  creaStrutturaTabellaGantt(); // struttura base
  let htmlTable = ""; // reset stringa per righe
  aggiungiGanttEstrattiInTabella(statiGantt, ganttMultipliList, countGanttMultipliTotali, htmlTable);
}


// Crea la struttura della tabella Gantt
function creaStrutturaTabellaGantt() {
  $("#gestioneGanttMultipli #divTableGanttMultipli").html("");
  let htmlTable = "<div class='col-md-12 mt-5'><table id='tableGanttMultipli' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th class='width: 15%;'>Nome</th><th class='width: 8%;'>Data Inizio</th><th class='width: 8%;'>Data Fine</th><th style='width: 10%;'>Stato</th><th class='width: 12%;'>Visibile </th><th style='width: 15%;'>Azioni</th></tr></thead><tbody></tbody></table></div><div id='ganttMultipliPaginazione' class='col-md-12'></div>";
  $("#gestioneGanttMultipli #divTableGanttMultipli").append(htmlTable);
  return ""; // ritorniamo stringa vuota per iniziare a costruire le righe
}



// Inserisce l'elenco dei Gantt estratti
function aggiungiGanttEstrattiInTabella(statiGantt, ganttMultipliList, countGanttMultipliTotali, htmlTable) {
  if (ganttMultipliList != null) {
    ganttMultipliList.forEach((item, index) => {
      htmlTable = inserisciRigaGanttInTabella(statiGantt, item, index, htmlTable);
    });

    $("#gestioneGanttMultipli #tableGanttMultipli").find('tbody').append(htmlTable);

    if (elementoPaginazione != null) {
      gestisciPaginazioneGantt(countGanttMultipliTotali);
    }
  } else {
   htmlTable = inserisciLabelNessunGanttTrovato();
  }

  return htmlTable;
}



function inserisciLabelNessunGanttTrovato(){
    let htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divLabelNessunGantt'>" +
                "<label id='lblNessunGantt' class='font-weight-bold w-100'>Nessun Gantt trovato</label></div></div>";
    $("#gestioneGanttMultipli #divTableGanttMultipli").append(htmlTable);
    return htmlTable;
}



function gestisciPaginazioneGantt(countGanttMultipliTotali){
      let origin = window.location.origin;
      let pathName = window.location.pathname;
      $("#gestioneGanttMultipli #ganttMultipliPaginazione").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
      listSize: countGanttMultipliTotali,
      paginaCorrente: paginaCorrente,
      elementiPerPaginaSelezionati: elementiPerPaginaSelezionati,
      idDivPaginazione: 'ganttMultipliPaginazione'
    },
    // questo è il callback che viene eseguito **dopo** il caricamento
    function(responseText, textStatus, jqXHR) {
      if (textStatus === "success") {
        console.log("Ho salvato in htmlPaginazione");
        // qui dentro puoi ulteriormente manipolare htmlPaginazione
      } else {
        console.error("Errore nella load:", textStatus);
      }
    }
  );
}


// Inserisce una singola riga Gantt
function inserisciRigaGanttInTabella(statiGantt, item, index, htmlTable) {
  htmlTable += "<tr>";

  let statoCorrente = statiGantt.find(stato => stato.id === item.stato.id);
  let stato = statoCorrente.descrizione;

  let badgeClass = assegnaBadgeClassInBaseAlloStatoGantt(stato);

  htmlTable = inserisciColonneSuRigaGantt(item, badgeClass, htmlTable);
  htmlTable = aggiungiPulsantiPerAzioniSulGantt(stato, item, index, htmlTable);

  htmlTable += "</div></td></tr>";
  return htmlTable;
}


function assegnaBadgeClassInBaseAlloStatoGantt(stato){
      let badgeClass = "";
      if (stato === "APPROVATO") badgeClass = "badge-success";
      else if (stato === "BOZZA") badgeClass = "badge-secondary";
      else if (stato === "DA APPROVARE") badgeClass = "badge-warning";
      else if (stato === "RESPINTO") badgeClass = "badge-danger";
      return badgeClass;
}



// Aggiunge i pulsanti azione sulla riga
function aggiungiPulsantiPerAzioniSulGantt(stato, item, index, htmlTable) {
  if (stato === "DA APPROVARE") {
    htmlTable += "<i id='btnApprovaGantt" + index + "' class='btnApprovaGantt' data-id='" + item.id + "' title='Approva il Gantt'>" +
                 "<svg class='icon cursorPointer icon-yellow-approva' style='width: 30px; height:30px;'>" +
                 "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-check-circle'></use></svg></i>";
  }

  htmlTable += "<i id='btnDettaglioGantt" + index + "' class='btnDettaglioGantt' data-id='" + item.id + "' title='Dettaglio Gantt'>" +
               "<svg class='icon cursorPointer' style='width: 30px; height:30px;'>" +
               "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-search'></use></svg></i>";

  htmlTable += "<i id='btnMostraStoricoGantt" + index + "' class='btnMostraStoricoGantt' data-id='" + item.id + "' title='Mostra Storico Stato'>" +
               "<svg class='icon cursorPointer' style='width: 30px; height:30px;'>" +
               "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-inbox'></use></svg></i>";

  htmlTable += "<i id='btnModificaGanttMultipli" + index + "' class='btnModificaGanttMultipli' data-id='" + item.id + "' title='Modifica il Gantt'>" +
               "<svg class='icon cursorPointer' style='width: 30px; height:30px;'>" +
               "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-pencil'></use></svg></i>";

  htmlTable += "<i id='btnMostraAttivitaGantt" + index + "' class='btnMostraAttivitaGantt' data-id='" + item.id + "' title='Mostra Attività del Gantt'>" +
               "<svg class='icon cursorPointer' style='width: 30px; height:30px;'>" +
               "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-list'></use></svg></i>";

 if (stato === "BOZZA" || stato === "DA APPROVARE") {
  htmlTable += "<i id='btnEliminaGantt" + index + "' class='btnEliminaGantt ml-1' data-id='" + item.id + "' title='Elimina Gantt'>" +
               "<svg class='icon cursorPointer' style='width: 30px; height:30px;'>" +
               "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-delete'></use></svg></i>";
 } else {
    // 🔹 Si aggiunge un placeholder invisibile con stessa larghezza/altezza per allineare i pulsanti
    htmlTable += "<span class='ml-1' style='display:inline-block; width:30px; height:30px;'></span>";
 }

  if (stato === "APPROVATO") {
    htmlTable += "<i id='btnVaiAlGraficoGantt" + index + "' class='btnVaiAlGraficoGantt ml-1' data-id='" + item.id + "' data-index='" + index + "' title='Vai direttamente al Grafico Gantt'>" +
                 "<svg class='icon cursorPointer' style='width: 30px; height:30px; fill: #28a745;'>" +
                 "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-arrow-right-circle'></use></svg></i>";
  } else {
    htmlTable += "<i id='btnVaiAlGraficoGantt" + index + "' class='btnVaiAlGraficoGantt ml-1' data-id='" + item.id + "' data-index='" + index + "' title='Prima Approva e poi Vai al Grafico Gantt'>" +
                 "<svg class='icon cursorPointer' style='width: 30px; height:30px;'>" +
                 "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-arrow-right'></use></svg></i>";
  }

  return htmlTable;
}


// Inserisce le colonne base di una riga Gantt
function inserisciColonneSuRigaGantt(item, badgeClass, htmlTable) {
  let visibile = item.visibile ? "SI" : "NO";

  let dataInizio = item.dataInizio
    ? item.dataInizio.substring(8, 10) + "/" + item.dataInizio.substring(5, 7) + "/" + item.dataInizio.substring(0, 4) + " " + item.dataInizio.substring(11, 13) + ":" + item.dataInizio.substring(14, 16)
    : "";

  let dataFine = item.dataFine
    ? item.dataFine.substring(8, 10) + "/" + item.dataFine.substring(5, 7) + "/" + item.dataFine.substring(0, 4) + " " + item.dataFine.substring(11, 13) + ":" + item.dataFine.substring(14, 16)
    : "";

  htmlTable += "<td style='width: 15%;'>" + item.nome + "</td>" +
               "<td style='width: 8%;'>" + dataInizio + "</td>" +
               "<td style='width: 8%;'>" + dataFine + "</td>" +
               "<td style='width: 10%;'><span class='badge " + badgeClass + "'>" + item.stato.descrizione + "</span></td>" +
               "<td style='width: 10%;'>" + visibile + "</td>";

  htmlTable += "<td style='width: 17%;'><div style='text-align: right; padding-right: 10px;'>";
  return htmlTable;
}



  function resettaCampiPerLaRicercaGanttMultipli(){
      $("#ricercaGanttMultipli #txtNome").val("");
      $("#ricercaGanttMultipli #txtUtenteCreatore").val("");
      $("#ricercaGanttMultipli input[type=date]").val("")
      $("#ricercaGanttMultipli #idSelectStatoGantt").val("");
      $("#ricercaGanttMultipli #idSelectVisibilitaGantt").val("");

      // Imposta il valore e la descrizione di default per il select "Stato del Gantt"
      const selectElement = $("#ricercaGanttMultipli #idSelectStatoGantt");
      selectElement.val("0"); // Imposta il valore su "0"
      selectElement.change();

      // Se l'opzione "TUTTI GLI STATI" non esiste, aggiungila e selezionala
      if (selectElement.find("option[value='0']").length === 0) {
        selectElement.prepend(new Option("TUTTI GLI STATI", "0"));
      }

      // Imposta il valore e la descrizione di default per il select "Stato del Gantt"
      const selectElementVisible = $("#ricercaGanttMultipli #idSelectVisibilitaGantt");
      selectElementVisible.val("qualsiasi"); // Imposta il valore su "0"
      selectElementVisible.change();

  }


function trovaSpecificoGantt(idGantt,ganttMultipliList){
    let ganttTrovato;
    if (ganttMultipliList != null) {
      ganttMultipliList.forEach((item) => {
        if (item.id == idGantt) {
          ganttTrovato = item;
        }
      });
    }
    return ganttTrovato;
}


function apriModaleDettaglioGantt(gruppiAssociatiAlGantt, statiGantt, gantt){
     spinnerShowOn();
     let dataInizio = gantt.dataInizio != null ? gantt.dataInizio.substring(8, 10) + "/" + gantt.dataInizio.substring(5, 7) + "/" + gantt.dataInizio.substring(0, 4) + " " + gantt.dataInizio.substring(11, 13) + ":" + gantt.dataInizio.substring(14, 16) : "";
     let dataFine = gantt.dataFine != null ? gantt.dataFine.substring(8, 10) + "/" + gantt.dataFine.substring(5, 7) + "/" + gantt.dataFine.substring(0, 4) + " " + gantt.dataFine.substring(11, 13) + ":" + gantt.dataFine.substring(14, 16) : "";

      /* check verifica date festive (per farle apparire in rosso nella modale di dettaglio attivita) */
       impostaColoreDataInizioDataFineGantt(dataInizio, dataFine);

       spinnerShowOff();
       setModalDettaglioGantt(gantt, dataInizio, dataFine, gruppiAssociatiAlGantt, statiGantt);
}


function impostaColoreDataInizioDataFineGantt(dataInizio, dataFine){
   let flagDataInizioFestiva =  checkDataFestiva(dataInizio);
   let flagDataFineFestiva =  checkDataFestiva(dataFine);
   if(flagDataInizioFestiva)
     document.getElementById("spanDataInizio").style.color = "red";
   else
     document.getElementById("spanDataInizio").style.color = "black";

   if(flagDataFineFestiva)
     document.getElementById("spanDataFine").style.color = "red";
   else
     document.getElementById("spanDataFine").style.color = "black";
}


/* MODAL DETTAGLIO ATTIVITA - METODI - INIZIO */
function setModalDettaglioGantt(gantt, dataInizio, dataFine, gruppiAssociatiAlGantt, statiGantt) {
  $("#modalDettaglioGantt #spanNomeGantt").html(gantt.nome);
  $("#modalDettaglioGantt #spanDataInizio").html(dataInizio);
  $("#modalDettaglioGantt #spanDataFine").html(dataFine);

  let statoCorrente = statiGantt.find(stato => stato.id === gantt.stato.id);
  $("#modalDettaglioGantt #spanStatoGantt").html(statoCorrente.descrizione);

    if (gruppiAssociatiAlGantt != null) {
      let gruppiUnici = gruppiAssociatiAlGantt.filter(
        (g, index, self) =>
          index === self.findIndex(
            t => t.id === g.id && t.nome === g.nome
          )
      );

      $("#modalDettaglioGantt #spanGruppoGantt").html(
        gruppiUnici.map(g => g.nome).join(", ") || "-"
      );
    }

  $("#modalDettaglioGantt #spanVisibileGantt").html(gantt.visibile ? "Si" : "No");

  $("#modalDettaglioGantt #spanPrioritaGantt").html(gantt.priorita?.descrizione || "-");
  $("#modalDettaglioGantt #spanDirezioneGantt").html(gantt.direzione?.descrizione || "-");

  $("#modalDettaglioGantt #spanDataPubblicazione").html(formattaData(gantt.dataPubblicazione));
  $("#modalDettaglioGantt #spanDataTest").html(formattaData(gantt.dataTest));
  $("#modalDettaglioGantt #spanDataProduzione").html(formattaData(gantt.dataProduzione));

  $("#modalDettaglioGantt #spanApplicazioniGantt").html(gantt.applicazioniList?.map(app => app.nomeApplicazione).join(", ") || "-");

  gantt = settaListaReferentiConReferentiDeiGruppiAssociati(gantt, gruppiAssociatiAlGantt, gruppiListEstratti);

  $("#modalDettaglioGantt #spanReferentiGantt").html(gantt.referentiList?.map(ref => `${ref.nome} ${ref.cognome}`).join(", ") || "-");

  $("#modalDettaglioGantt #spanAutoreGantt").html(gantt.utente || "-");

  $("#modalDettaglioGantt").modal();
}


function formattaData(data) {
  return data ? data.substring(8, 10) + "/" + data.substring(5, 7) + "/" + data.substring(0, 4) : "-";
}


function settaListaReferentiConReferentiDeiGruppiAssociati(gantt, gruppiAssociatiAlGantt, gruppiListEstratti) {
    if (!gantt || !Array.isArray(gruppiAssociatiAlGantt) || !Array.isArray(gruppiListEstratti)) {
        return gantt;
    }

    // Inizializza la lista referenti se non esiste
    gantt.referentiList = [];

    gruppiAssociatiAlGantt.forEach(gruppoAssoc => {
        // Trova il gruppo completo in gruppiListEstratti
        const gruppoCompleto = gruppiListEstratti.find(g => g.gruppoDTO && g.gruppoDTO.id === gruppoAssoc.id);

        if (gruppoCompleto && Array.isArray(gruppoCompleto.referenteDTOList)) {
            gruppoCompleto.referenteDTOList.forEach(ref => {
                // Evita duplicati (stesso id referente)
                if (!gantt.referentiList.some(r => r.id === ref.id)) {
                    gantt.referentiList.push(ref);
                }
            });
        }
    });

    return gantt;
}

function cercaGruppiAssociatiAlGantt(ganttCorrente){
          // spinnerShowOn();
           $.ajax({
             type: "POST",
             url: CONTEXT_PATH + "/gruppoDiLavoro/cercaGruppiByGanttId",
             data: {
               "idGantt": ganttCorrente.id,
             },
             success: function(response) {
             // spinnerShowOff();
               gestisciCercaGruppiAssociatiAlGantt(ganttCorrente, response);
             },
             error: function(xhr, ajaxOptions, thrownError) {
           //    spinnerShowOff();
               $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
              }
           });
}


function gestisciCercaGruppiAssociatiAlGantt(ganttCorrente,response){
  if(response.result == true){
   let gruppiAssociatiAlGanttEstratti = response.gruppiAssociatiAlGantt;
       if (gruppiAssociatiAlGantt != null) {
         let gruppiUnici = gruppiAssociatiAlGantt.filter(
           (g, index, self) =>
             index === self.findIndex(
               t => t.id === g.id && t.nome === g.nome
             )
         );
       }
   gruppiAssociatiAlGantt = gruppiAssociatiAlGanttEstratti;
   apriModaleDettaglioGantt(gruppiAssociatiAlGantt, statiGantt, ganttCorrente);
  }
  return gruppiAssociatiAlGantt;
}


function gestisciApriModalePerCreareUnNuovoGantt(){
   idGanttDaModificare = null;
   resetModificaGanttModal();
   // ✅ Deseleziona tutti i checkbox dei referenti (resettando visivamente la selezione)
   $("#ricercaReferentiGanttModal input[type=checkbox]").prop("checked", false);
   // ✅ Svuota anche l’array dei selezionati per sicurezza
   referentiGanttSelezionati = [];
   apriModalePerAggiungereUnNuovoGantt();
}


function apriModalePerAggiungereUnNuovoGantt(){
   listaGruppiGanttDaSalvare = [];
   $("#modificaGanttModal #titolo").text("Aggiungi un nuovo Gantt");
   $("#modificaGanttModal #nomeGanttModal").val("");
   $("#modificaGanttModal #dataInizioGanttModal").val("");
   $("#modificaGanttModal #dataFineGanttModal").val("");
   settaValoriBozzaDaApprovareNellaSelectDegliStati(statiGantt);
   $("#modificaGanttModal").modal();
}


function settaValoriBozzaDaApprovareNellaSelectDegliStati(statiGantt){
   let selectElement = document.getElementById("idSelectStatoGanttModal");
   if(selectElement != null){
      selectElement.innerHTML = ""; // Pulisce tutte le opzioni esistenti
        if (statiGantt != null) {
            // Aggiunge l'opzione iniziale disabilitata
            const optionDefault = document.createElement("option");
            optionDefault.value = "0";
            optionDefault.textContent = "Seleziona Stato";
            selectElement.appendChild(optionDefault);
            // Aggiungi tutte le altre opzioni dalla lista statiGantt
            statiGantt.forEach(function(stato) {
                if(stato.descrizione.toUpperCase() == "BOZZA" || stato.descrizione.toUpperCase() == "DA APPROVARE"){
                 let option = new Option(stato.descrizione.toUpperCase(), stato.id);
                 selectElement.appendChild(option);
                }
            });
        }
    }
}


function apriModalePerAggiungereUnaAttivitaAlGantt() {
  // Chiudo la modale di modifica Gantt
  $("#modificaGanttModal").modal("hide");

  // ✅ Resetto tutti i campi della modale attività
  resetAggiungiAttivitaModal();

  // ✅ Rimuovo eventuale indice di attività da modificare
  $("#aggiungiAttivitaModal").removeData("index-attivita");

  // ✅ Imposto titolo della modale
  $("#aggiungiAttivitaModal #titolo").text("Aggiungi Attività");

  // ✅ Apro la modale per aggiungere una nuova attività
  $("#aggiungiAttivitaModal").modal("show");
}


function apriModaleModificaGantt(){
    $("#aggiungiAttivitaModal").modal("hide");
    $("#modificaGanttModal").modal();
}

function chiudiModaleAggiungiGruppiDiLavoro(){
    $("#aggiungiGruppiDiLavoroModal").modal("hide");
    $("#modificaGanttModal").modal();
}



function resetAggiungiAttivitaModal() {

    $("#titoloAttivitaGantt").val("");
    $("#checkboxAttivitaEstemporanea").prop('checked', false);
    $("#dataInizioAttivitaGantt").val("");
    $("#oraInizioAttivitaGantt").val("");
    $("#dataFineAttivitaGantt").val("");
    $("#oraFineAttivitaGantt").val("");
    $("#descrizioneAttivitaGantt").val("");
    $("#idSelectStatoAttivitaGanttModal").val("");
    $("#gruppoLavoroAttivitaGantt").val("");
    $("#jobCollegatiAttivitaGantt").val("");
    $("#percentualeAvanzamentoAttivitaGantt").val("");
    $("#noteAttivitaGantt").val("");
    $("#selectPrototipoMailAttivitaGantt").val("");

    setSelectStatoAttivita("1"); //DG Imposto default a DA FARE
    esponiPrototipoMailAssociato("0");  // NESSUN PROTOTIPO MAIL impostato di default

    $("#elencoGruppiAssociatiAttivita").html("");
  }


  function setSelectStatoAttivita(id) {
          document.getElementById("idSelectStatoAttivitaGanttModal").selectedIndex = id;
          $('#idSelectStatoAttivitaGanttModal').val(id);
          $('#idSelectStatoAttivitaGanttModal').change();
  }


   function resetModificaGanttModal(){
       $("#checkboxAttivitaEstemporanea").prop('checked', false);
       $("#nomeGanttModal").val("");
       $("#dataPubblicazioneGanttModal").val("");
       $("#dataTestGanttModal").val("");
       $("#dataProduzioneGanttModal").val("");
       $("#listaComponentiPerGruppo").html("");
       $("#listaComponentiPerGruppo").html("");
       $("#listaAttivita").html("");
       listaAttivitaGanttDaSalvare = [];
       $("#listaGruppi").html("");
       listaGruppiGanttDaSalvare = [];
       applicazioniGanttSelezionate = [];
       $("#listaApplicazioni").html("");
       referentiGanttList = [];
       referentiGanttSelezionati = [];
       $("#listaReferenti").html("");

       $("#divElencoFile").html("");


       // Resetto l’input per permettere il ri-upload dello stesso file
       document.querySelector("#btnCaricaFileExcelAllegato").value = "";


       $('#modificaGanttModal #idSelectStatoGanttModal').val("0").trigger('change');

       $('#modificaGanttModal #idSelectPrioritaGantt').val("0").trigger('change');

       $('#modificaGanttModal #idSelectDirezioneGantt').val("0").trigger('change');
   }



function apriModaleAggiungiGruppiDiLavoro(){
   popolaListaGruppiSelezionabili(gruppiListEstratti,listaGruppiGanttDaSalvare);
   $("#modificaGanttModal").modal("hide");
   $("#aggiungiGruppiDiLavoroModal").modal();
}


function popolaListaGruppiSelezionabili(gruppiListEstratti,listaGruppiGanttDaSalvare) {
  const container = $("#listaGruppiSelezionabili");
  container.html("");

  const intestazione = `
    <div class="row font-weight-bold text-uppercase border-bottom pb-2 mb-2">
      <div class="col-5">Gruppo</div>
      <div class="col-3 text-center">Modificabile</div>
      <div class="col-4 text-center">Visualizzabile</div>
    </div>
  `;
  container.append(intestazione);

  if (!Array.isArray(gruppiListEstratti)) {
      return; // esce senza errori
  }

  gruppiListEstratti.forEach((gruppoConContenuto, index) => {
    // 🔁 verifica se questo gruppo è già stato selezionato in precedenza
    const gruppoSelezionato = listaGruppiGanttDaSalvare.find(g => g.id === gruppoConContenuto.gruppoDTO.id);

    const isModificabile = gruppoSelezionato?.modificabile ?? false;
    const isVisualizzabile = gruppoSelezionato?.visualizzabile ?? false;
    let riga = creaRigaGruppoSuAggiungiGruppiDiLavoroModal(gruppoConContenuto, isModificabile, isVisualizzabile, index);
    container.append(riga);
  });
}


function creaRigaGruppoSuAggiungiGruppiDiLavoroModal(gruppoConContenuto,isModificabile,isVisualizzabile, index){
    let rigaGruppo = `
      <div class="row align-items-center border rounded p-2 mb-2" data-id-gruppo="${gruppoConContenuto.gruppoDTO.id}">
        <div class="col-5 font-weight-bold text-primary">${gruppoConContenuto.gruppoDTO.nome.toUpperCase()}</div>
        <div class="col-3 text-center">
          <div class="form-check justify-content-center d-flex m-0">
            <input class="form-check-input checkboxGruppoModificabile" type="checkbox"
                   id="modificabile_${index}" ${isModificabile ? 'checked' : ''}>
            <label class="form-check-label ml-1" for="modificabile_${index}">Modifica Gantt</label>
          </div>
        </div>
        <div class="col-4 text-center">
          <div class="form-check justify-content-center d-flex m-0">
            <input class="form-check-input checkboxGruppoVisualizzabile" type="checkbox"
                   id="visualizzabile_${index}" ${isVisualizzabile ? 'checked' : ''}>
            <label class="form-check-label ml-1" for="visualizzabile_${index}">Visualizza Gantt</label>
          </div>
        </div>
      </div>
    `;
    return rigaGruppo;
}


function aggiungiGruppiNellaModaleDiCreazioneGantt() {
  $("#listaGruppi").html(""); // svuota la sezione gruppi

  gruppiListEstratti.forEach((gruppo, index) => {
    aggiornaListaGruppiDaSalvare(listaGruppiGanttDaSalvare, gruppo, index);
  });

  // Ricostruzione grafica
  listaGruppiGanttDaSalvare.forEach((gruppoDTO, idx) => {
     gestisciSingoloGruppoNellaSezioneDeiGanttMultipli(gruppoDTO, idx, gruppiListEstratti);
       // aggiorna la lista dei referenti dei gruppi da salvare
       if (gruppoDTO && Array.isArray(gruppoDTO.referenteDTOList)) {
           gruppoDTO.referenteDTOList.forEach(ref => {
               if (!referentiGanttSelezionati.some(r => r.id === ref.id)) {
                   referentiGanttSelezionati.push(ref);
               }
           });
       }
  });

  $("#aggiungiGruppiDiLavoroModal").modal("hide");
  $("#modificaGanttModal").modal("show");
}


function aggiornaListaGruppiDaSalvare(listaGruppiGanttDaSalvare, gruppo, index){
    const isModificabile = $(`#modificabile_${index}`).is(":checked");
    const isVisualizzabile = $(`#visualizzabile_${index}`).is(":checked");

    if (!isModificabile && !isVisualizzabile) return;

    let gruppoDTO = gruppo.gruppoDTO;

    let indexEsistente = listaGruppiGanttDaSalvare.findIndex(g => g.id === gruppoDTO.id);

    if (indexEsistente !== -1) {
      listaGruppiGanttDaSalvare[indexEsistente].modificabile = isModificabile;
      listaGruppiGanttDaSalvare[indexEsistente].visualizzabile = isVisualizzabile;
    } else {
      listaGruppiGanttDaSalvare.push({
        id: gruppoDTO.id,
        nome: gruppoDTO.nome,
        mail: gruppoDTO.mail,
        modificabile: isModificabile,
        visualizzabile: isVisualizzabile,
        componenteDTOList: gruppo.componenteDTOList || [],
        referenteDTOList: gruppo.referenteDTOList || []
      });
    }
}


function gestisciSingoloGruppoNellaSezioneDeiGanttMultipli(gruppoDTO, idx, gruppiListEstratti){
    let gruppo = gruppiListEstratti.find(g => g.gruppoDTO.id === gruppoDTO.id);
    let badgeClass = gruppoDTO.modificabile
      ? "badge-primary"
      : "badge-secondary";
    let badgeText = gruppoDTO.modificabile
      ? "Visualizza e Modifica le attività del Gantt"
      : "Visualizza soltanto le attività del Gantt";

    let html = creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal(gruppo, badgeText, badgeClass, idx);
    $("#listaGruppi").append(html);
}



function creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal(gruppo, badgeText, badgeClass, idx){
    let html = `
      <div class="rowGruppo border rounded p-3 mb-3" data-id-gruppo="${gruppo.id}">
        <div class="text-primary font-weight-bold mb-2" style="font-size: 1.1rem;">${gruppo.gruppoDTO.nome}</div>
        <div class="text-danger fw-bold mb-2"> <strong>${gruppo.gruppoDTO.mail || '-'}</strong></div>
        <div class="badge ${badgeClass} mb-2">${badgeText}</div>

        <div class="mb-2">
          <strong>ELENCO COMPONENTI:</strong><br/>
            ${Array.isArray(gruppo.componenteDTOList) ? gruppo.componenteDTOList.map(comp => `
              <div class="ml-2">- ${comp.nome || ''} ${comp.cognome || ''} (${comp.codiceFiscale || '-'})</div>
            `).join('') : '<div class="ml-2 text-muted">Nessun componente</div>'}
        </div>

        <hr class="my-2" style="border-top: 1px solid #ccc;" />

        <div class="mb-3">
          <strong>ELENCO REFERENTI:</strong><br/>
            ${Array.isArray(gruppo.referenteDTOList) ? gruppo.referenteDTOList.map(ref => `
              <div class="ml-2">- ${ref.nome || ''} ${ref.cognome || ''} (${ref.codiceFiscale || '-'})</div>
            `).join('') : '<div class="ml-2 text-muted">Nessun referente</div>'}
        </div>

        <div class="d-flex justify-content-end gap-2">
          <button class="btn btn-secondary btn-sm me-2 btnModificaGruppoGantt" data-index="${idx}">Modifica</button> &nbsp
         <button class="btn btn-danger btn-sm btnEliminaGruppo" data-id-gruppo="${gruppo.gruppoDTO.id}">Rimuovi</button>
        </div>
      </div>
    `;
    return html;
}


$(document).on("click", ".btnModificaGruppoGantt", function () {
  let index = $(this).data("index");
  let gruppo = listaGruppiGanttDaSalvare[index];
  let idDaModificare = gruppo.id; // ✅ necessario per il confronto

  $("#modificaGanttModal").modal("hide");
  $("#aggiungiGruppiDiLavoroModal").modal("show");

  setTimeout(() => {
    // Cicla su tutti i gruppi
    gruppiListEstratti.forEach((gruppoEstratto, i) => {
      const modificabileId = `#modificabile_${i}`;
      const visualizzabileId = `#visualizzabile_${i}`;

      if (gruppoEstratto.gruppoDTO.id === idDaModificare) {
        // ✅ Abilita solo questo
        $(modificabileId).prop("disabled", false).prop("checked", gruppo.modificabile);
        $(visualizzabileId).prop("disabled", false).prop("checked", gruppo.visualizzabile);
      } else {
        // ❌ Disabilita tutti gli altri
        $(modificabileId).prop("disabled", true).prop("checked", false);
        $(visualizzabileId).prop("disabled", true).prop("checked", false);
      }
    });

    // Scroll al gruppo selezionato
    const target = document.querySelector(`#modificabile_${index}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, 300);
});


$("#btnResetGruppi").click(function () {
  gruppiListEstratti.forEach((_, i) => {
    $(`#modificabile_${i}`).prop("disabled", false).prop("checked", false);
    $(`#visualizzabile_${i}`).prop("disabled", false).prop("checked", false);
  });
});

// Elimina gruppo
$(document).on("click", ".btnEliminaGruppo", function () {

    let idGruppo = $(this).data("id-gruppo");

    // 1️⃣ Trovo il gruppo da listaGruppiGanttDaSalvare
    const gruppoDaRimuovere = listaGruppiGanttDaSalvare.find(
        g => g.id === idGruppo
    );

    if (!gruppoDaRimuovere) {
        console.warn("Gruppo non trovato:", idGruppo);
        return;
    }

    // 2️⃣ Recupero gli id dei referenti del gruppo
    const referentiDelGruppoIds = (gruppoDaRimuovere.referenteDTOList || [])
        .map(ref => ref.id);

    // 3️⃣ Rimuovo i referenti dal Gantt selezionati
    referentiGanttSelezionati = referentiGanttSelezionati.filter(
        ref => !referentiDelGruppoIds.includes(ref.id)
    );

    // 4️⃣ (opzionale) rimuovo il gruppo dalla lista gruppi
    listaGruppiGanttDaSalvare = listaGruppiGanttDaSalvare.filter(
        g => g.id !== idGruppo
    );

    // 5️⃣ Rimuovo la riga dal DOM
    $(this).closest(".rowGruppo").remove();

    console.log("Referenti rimossi:", referentiDelGruppoIds);
    console.log("Referenti rimanenti:", referentiGanttSelezionati);
});



function caricaFileExcelAllegatoAlGantt(){
    filesExcelArray.push(document.querySelector("#btnCaricaFileExcelAllegato").files[0]);
    var html = aggiungiFileSottoIlTastoUpload();
    $("#modificaGanttModal #divElencoFile").append(html);
    indexFile = indexFile + 1;
}


function aggiungiFileSottoIlTastoUpload() {
  return `
    <div id="divAllegato-${indexFile}" class="row">
      <div class="col-xl-12">
        <div class="px-3 py-2 mb-2" style="border: 1px solid #28a745; border-radius: 6px; background-color: #eafaf1;">
          <strong class="text-success">${document.querySelector("#btnCaricaFileExcelAllegato").files[0].name}</strong>
          <span> - Dimensione: ${getDimensioneFile(document.querySelector("#btnCaricaFileExcelAllegato").files[0].size)}</span>
          <span title="Elimina" class="ms-2">
            <svg id="btnDelete-${indexFile}" data-index="${indexFile}" data-nomefile="${document.querySelector("#btnCaricaFileExcelAllegato").files[0].name}"
              class="icon icon-sm icon-danger btnDeleteFile cursorPointer">
              <use xlink:href="${CONTEXT_PATH}/dist/svg/sprite.svg#it-delete"></use>
            </svg>
          </span>
        </div>
      </div>
    </div>`;
}




function rimuoviFileAllegatoDalGantt(filesExcelArray,dataIndex, dataNomefile){
  // Elimino il file dall'array
  let objectIndex = filesExcelArray.findIndex((obj) => obj.name === dataNomefile);
  if (objectIndex > -1) {
    filesExcelArray.splice(objectIndex, 1);
  }

  // Rimuovo la riga visiva
  $("#divAllegato-" + dataIndex).remove();

  // Resetto l’input per permettere il ri-upload dello stesso file
  document.querySelector("#btnCaricaFileExcelAllegato").value = "";
}


function apriRicercaApplicazioniGanttModal(){
   // 1) Svuoto le selezioni precedenti
  //  applicazioniGanttSelezionate = [];
   // 2) Ripulisco eventuali ricerche precedenti
   resettaModaleDiRicercaApplicazioni();
   $("#modificaGanttModal").modal("hide");
   $("#ricercaApplicazioniGanttModal").modal();
}

function chiudiRicercaApplicazioniGanttModal(){
   $("#ricercaApplicazioniGanttModal").modal("hide");
   $("#modificaGanttModal").modal();
}


function cercaApplicazioniDaAggiungereAlGantt(){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/applicazione/ricercaApplicazionePerNome",
      data: {
        "nomeApplicazione": $("#ricercaApplicazioniGanttModal #idNomeApplicazione").val()
      },
      success: function(response) {
        spinnerShowOff();
        gestisciCercaApplicazioni(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
        $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
        $("#modalGenericGestioneGantt").modal();
      }
    });
}


function gestisciCercaApplicazioni(response) {
  const container = $("#listaApplicazioniTrovate");
  container.html(""); // Svuota il contenuto

  // 🔄 Elimina duplicati dalla lista applicazioniGanttSelezionate in base all'id
  applicazioniGanttSelezionate = eliminaDuplicazioniNellaListaApplicazioniSelezionate(applicazioniGanttSelezionate);

  if (response.result === true && response.applicazioneList != null && response.applicazioneList.length > 0) {
    applicazioniGanttList = response.applicazioneList;

    applicazioniGanttList.forEach((applicazione, index) => {
      const rowColor = index % 2 === 0 ? "#f8f9fa" : "#ffffff";

      // ✅ Verifica se questa applicazione è già presente nei selezionati
      const isChecked = applicazioniGanttSelezionate.some(app => app.id === applicazione.id);
      let riga = creaRigaApplicazioneSuRicercaApplicazioniGanttModal(applicazione, index, isChecked);
      container.append(riga);
    });

  } else {
    container.html(`<div class="text-danger font-weight-bold mt-3">Nessuna applicazione trovata</div>`);
  }
}


function eliminaDuplicazioniNellaListaApplicazioniSelezionate(applicazioniGanttSelezionate){
  const idUnici = new Set();
  applicazioniGanttSelezionate = applicazioniGanttSelezionate.filter(app => {
    if (idUnici.has(app.id)) return false;
    idUnici.add(app.id);
    return true;
  });
  return applicazioniGanttSelezionate;
}


function creaRigaApplicazioneSuRicercaApplicazioniGanttModal(applicazione, index, isChecked){
      let riga = `
          <div class="d-flex justify-content-center align-items-start mb-3">

            <!-- Checkbox fuori dal box colorato -->
            <div class="pe-3 pt-2">
              <input class="form-check-input" type="checkbox" value="${applicazione.id}"
                     id="appCheck_${index}" data-index="${index}" style="transform: scale(1.6);"
                     ${isChecked ? 'checked' : ''}>
            </div>

            <!-- Box colorato con tutte le info -->
            <div class="rowApplicazione flex-grow-1 rounded p-3 w-100"
                 style="background-color: #e7f3fc; font-size: 1rem; max-width: 1000px;">

              <!-- Nome applicazione centrato -->
              <div class="text-center mb-3">
                <strong style="font-size: 1.2rem; text-primary">${applicazione.nomeApplicazione || '-'}</strong>
              </div>

              <!-- Info dettagliate -->
              <div class="ms-2">
                <div><strong>Descrizione:</strong> ${applicazione.descrizioneApplicazione || '-'}</div>
                <div><strong>Codice Catalogo Esteso:</strong> ${applicazione.codiceCatalogoEsteso || '-'}</div>
                <div><strong>Codice Macro Area:</strong> ${applicazione.codiceMacroArea || '-'}</div>
                <div><strong>Nome Macro Area:</strong> ${applicazione.nomeMacroArea || '-'}</div>
                <div><strong>Codice Area Funzionale:</strong> ${applicazione.codiceAreaFunzionale || '-'}</div>
                <div><strong>Nome Area Funzionale:</strong> ${applicazione.nomeAreaFunzionale || '-'}</div>
                <div><strong>Codice Area Applicativa:</strong> ${applicazione.codiceAreaApplicativa || '-'}</div>
                <div><strong>Nome Area Applicativa:</strong> ${applicazione.nomeAreaApplicativa || '-'}</div>
              </div>

            </div>
          </div>
          <hr>
      `;
      return riga;
}


function aggiungiApplicazioniSuModificaGanttModal(applicazioniGanttList,applicazioniGanttSelezionate) {
  const container = $("#listaApplicazioni");

  // Scorri le checkbox selezionate
  $("#ricercaApplicazioniGanttModal input[type='checkbox']:checked").each(function () {
    const index = $(this).data("index");
    const app = applicazioniGanttList[index];

    // Verifica se è già stata aggiunta (usa codiceCatalogoEsteso come id univoco se manca app.id)
    const esisteGia = applicazioniGanttSelezionate.some(a => a.codiceCatalogoEsteso === app.codiceCatalogoEsteso);

    if (!esisteGia && app) {
      applicazioniGanttSelezionate.push(app);
    let riga = creaRigaApplicazioneSuModificaGanttModal(app);
    container.append(riga);
    }
  });

  $("#ricercaApplicazioniGanttModal").modal("hide");
  $("#modificaGanttModal").modal("show");
}


function creaRigaApplicazioneSuModificaGanttModal(app){
    let riga = `
     <div class="rowApplicazione border rounded mb-3 p-3" style="background-color: #E0FFFF;" data-id-app="${app.codiceCatalogoEsteso}">

        <div class="text-center mb-3">
          <span class="badge rounded-pill bg-success text-white px-4 py-2" style="font-size: 1.2rem;">
            ${app.nomeApplicazione || '-'}
          </span>
        </div>
        <div><strong><span class="fw-bold text-primary">Descrizione:</span> </strong> ${app.descrizioneApplicazione || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Codice Catalogo Esteso:</span> </strong> ${app.codiceCatalogoEsteso || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Codice Macro Area:</span> </strong> ${app.codiceMacroArea || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Nome Macro Area:</span> </strong> ${app.nomeMacroArea || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Codice Area Funzionale:</span> </strong> ${app.codiceAreaFunzionale || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Nome Area Funzionale:</span> </strong> ${app.nomeAreaFunzionale || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Codice Area Applicativa:</span> </strong> ${app.codiceAreaApplicativa || '-'}</div>
        <div><strong><span class="fw-bold text-primary">Nome Area Applicativa:</span> </strong> ${app.nomeAreaApplicativa || '-'}</div>

        <div class="text-center mt-3">
          <button class="btn btn-danger btn-sm btnEliminaApplicazione" data-id="${app.codiceCatalogoEsteso}">
            Rimuovi
          </button>
        </div>
     </div>
    `;
    return riga;
}



function resettaModaleDiRicercaApplicazioni(){
   $("#ricercaApplicazioniGanttModal #idNomeApplicazione").val(""); // svuota il campo di testo
   $("#ricercaApplicazioniGanttModal #listaApplicazioniTrovate").html(""); // svuota la lista delle applicazioni trovate
}



function confermaSalvaGanttCommon(){
  let flagControlloObbligatoriOk = controlloSuiCampiObbligatori();
  let flagControlloDate = null;
  if(flagControlloObbligatoriOk == true){
    flagControlloDate = controlloSulleDateInserite();
  }
  if(flagControlloDate == true){ // se ho true (vuol dire che le date sono valorizzate correttamente)
      if(idGanttDaModificare == null){
         apriModaleConfermaSalvaGanttInCreazione();
      }else{
         apriModaleConfermaSalvaGanttInModifica();
      }
  }
}


function controlloSuiCampiObbligatori(){

    let nomeGantt = $("#nomeGanttModal").val();
    let dataPubblicazione = $("#dataPubblicazioneGanttModal").val();
    let dataTest = $("#dataTestGanttModal").val();
    let dataProduzione =  $("#dataProduzioneGanttModal").val();

    // Conto gli elementi nelle liste
    let gruppiCount = $("#listaGruppi .rowGruppo").length;
    let applicazioniCount = $("#listaApplicazioni .rowApplicazione").length;
    let referentiCount = $("#listaReferenti .rowReferente").length;

    if(nomeGantt==null || nomeGantt=="" ||
       dataPubblicazione==null || dataPubblicazione=="" ||
       dataTest==null ||  dataTest=="" ||
       dataProduzione==null || dataProduzione==""){ //||
      // gruppiCount === 0 || applicazioniCount === 0 || referentiCount === 0){
          mostraMessaggioDiErrorePerCampiObbligatori();
          return false;
       }

    return true;
}


function mostraMessaggioDiErrorePerCampiObbligatori(){
    $("#modalGenericGestioneGantt #messaggio").html("Errore: Compilare tutti i campi obbligatori.");
    $("#modificaGanttModal").modal("hide");
    $("#modalGenericGestioneGantt").modal();
    return;
}


function controlloSulleDateInserite() {
    let dataPubblicazione = $("#dataPubblicazioneGanttModal").val();
    let dataTest = $("#dataTestGanttModal").val();
    let dataProduzione = $("#dataProduzioneGanttModal").val();

    // Converti le stringhe in oggetti Date (assumendo formato: yyyy-MM-dd)
    let pubbDate = new Date(dataPubblicazione);
    let testDate = new Date(dataTest);
    let prodDate = new Date(dataProduzione);

    // Esegui i controlli
    if (pubbDate < testDate && pubbDate < prodDate && testDate < prodDate) {
        console.log("Tutte le date sono corrette.");
    } else {
        mostraIlMessaggioDiErrorePerLeDate();
        return false;
    }
    return true;
}



function mostraIlMessaggioDiErrorePerLeDate(){
    $("#modalGenericGestioneGantt #messaggio").html("Errore sulle date.<br>Data Pubblicazione deve essere minore di Data Test e di Data Produzione.<br>Data Test deve essere minore di Data Produzione.");
    $("#modificaGanttModal").modal("hide");
    $("#modalGenericGestioneGantt").modal();
    return;
}


function salvaInteroGanttInCreazione(){
    // temporaneamte PER PROVA (FACCIO LA FIX COL TMP NEGLI ID DELLE ATTIVITA) CHE VANNO PUILTI.
    ripulisciIdFittiziSulleAttivitaDaSalvare(listaAttivitaGanttDaSalvare);
    let datiFormattati = impacchettaCampiPerSalvataggioGantt(null);
    salvaGanttInCreazione(datiFormattati);
}


function salvaInteroGanttInModifica(idGanttDaModificare){
    ripulisciIdFittiziSulleAttivitaDaSalvare(listaAttivitaGanttDaSalvare);
    let datiFormattati = impacchettaCampiPerSalvataggioGantt(idGanttDaModificare);
    salvaGanttInModifica(datiFormattati);
}


function impacchettaCampiPerSalvataggioGantt(idGanttDaModificare){
    let formData = new FormData();

    formData.append('nomeGantt', $("#nomeGanttModal").val());
    formData.append('dataPubblicazioneGantt', $("#dataPubblicazioneGanttModal").val());
    formData.append('dataTestGantt', $("#dataTestGanttModal").val());
    formData.append('dataProduzioneGantt', $("#dataProduzioneGanttModal").val());

    // Serializza in JSON le liste e gli oggetti complessi
    let selectStato = $("#idSelectStatoGanttModal");
    let selectedOptionStatoGantt = {
      id: selectStato.val(),
      descrizione: selectStato.find("option:selected").text()
    };

    let selectPriorita = $("#idSelectPrioritaGantt");
    let selectedOptionPrioritaGantt = {
      id: selectPriorita.val(),
      descrizione: selectPriorita.find("option:selected").text()
    };

    let selectDirezione = $("#idSelectDirezioneGantt");
    let selectedOptionDirezioneGantt = {
      id: selectDirezione.val(),
      descrizione: selectDirezione.find("option:selected").text()
    };


    formData.append("statoGantt", JSON.stringify(selectedOptionStatoGantt));
    formData.append("prioritaGantt", JSON.stringify(selectedOptionPrioritaGantt));
    formData.append("direzioneGantt", JSON.stringify(selectedOptionDirezioneGantt));
    formData.append("listaApplicazioniGantt", JSON.stringify(applicazioniGanttSelezionate));
    formData.append("listaReferentiGantt", JSON.stringify(referentiGanttSelezionati));
    formData.append("listaGruppiGantt", JSON.stringify(listaGruppiGanttDaSalvare));
    formData.append("listaAttivitaGantt", JSON.stringify(listaAttivitaGanttDaSalvare));

    if (filesExcelArray != null && filesExcelArray.length > 0) {
      filesExcelArray.forEach((item, index) => {
        formData.append("files", item);
      });
    }
    if(idGanttDaModificare != null){
      formData.append("idGanttDaModificare", idGanttDaModificare);
    }

    return formData;
}


function salvaGanttInCreazione(datiFormattati){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/ganttMultipli/salvaGanttInCreazione",
      enctype: 'multipart/form-data',
      data: datiFormattati,
      processData: false,
      contentType: false,
      success: function(response) {
        spinnerShowOff();
        gestisciSalvaGanttInCreazione(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
       //   gestisciErroreSalvaGantt();
      }
    });
}

function gestisciSalvaGanttInCreazione(response) {
    let messaggioSalvaGantt = "";
    if (response.result == true) {
      if(response.ganttConContenuto.ganttDTO.stato.descrizione == "BOZZA"){
        messaggioSalvaGantt = "Salvataggio completato con Successo!";
      }else if(response.ganttConContenuto.ganttDTO.stato.descrizione == "DA APPROVARE"){
        messaggioSalvaGantt = "Salvataggio completato con Successo! Inoltro Mail di Notifica!";
        inoltraMailDiNotificaPerSalvataggioGantt(response.ganttConContenuto);
      } // QUI METTERE UN ALTRO IF ELSE CON IL MESSAGGIO GANTT APPROVATO E COSI VIA...
      $("#modalGenericGestioneGantt #messaggio").text(messaggioSalvaGantt);
      $("#modalConfirmSalvaGanttInCreazione").modal("hide");
      $("#modificaGanttModal").modal("hide");
      $("#modalGenericGestioneGantt").modal("show");
    }else{
        creaMessaggioDiErrorePerSalvaGanttInCreazione(response);
    }
    filesExcelArray.length = 0;
}


function creaMessaggioDiErrorePerSalvaGanttInCreazione(response){
    if(response.message == "Errore durante la lettura del file Excel. Contenuto non conforme"){
       $("#modalConfirmSalvaGanttInCreazione").modal("hide");
       $("#modalGenericGestioneGantt #messaggio").text("Errore durante la lettura del file Excel. Contenuto non conforme");
       $("#modalGenericGestioneGantt").modal();
    }else{
       $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore durante il salvataggio ! ");
       $("#modalConfirmSalvaGanttInCreazione").modal("hide");
       $("#modalGenericGestioneGantt").modal();
    }
}



function salvaGanttInModifica(datiFormattati){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/ganttMultipli/salvaGanttInModifica",
      enctype: 'multipart/form-data',
      data: datiFormattati,
      processData: false,
      contentType: false,
      success: function(response) {
        spinnerShowOff();
        const statoJson = datiFormattati.get("statoGantt");
        gestisciSalvaGanttInModifica(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
      }
    });
}

function gestisciSalvaGanttInModifica(response) {
    let messaggioSalvaGantt = "";
    if (response.result == true) {
      let statoGanttAttuale = response.ganttConContenuto.ganttDTO.stato.descrizione;
      if(statoGanttAttuale == "BOZZA"){
        messaggioSalvaGantt = "Aggiornamento completato con Successo!";
      }else if(statoGanttPrecedente =="BOZZA" && statoGanttAttuale == "DA APPROVARE" ||
              (statoGanttPrecedente!="APPROVATO" && statoGanttAttuale == "APPROVATO")){
        messaggioSalvaGantt = "Aggiornamento completato con Successo! Inoltro Mail di Notifica!";
        inoltraMailDiNotificaPerSalvataggioGantt(response.ganttConContenuto);
      } else{
              messaggioSalvaGantt = "Aggiornamento completato con Successo!";
      }
      $("#modalGenericGestioneGantt #messaggio").text(messaggioSalvaGantt);
      $("#modalConfirmSalvaGanttInModifica").modal("hide");
      $("#modificaGanttModal").modal("hide");
      $("#modalGenericGestioneGantt").modal("show");
    }else{
         creaMessaggioDiErrorePerSalvaGanttInModifica(response);
    }
    filesExcelArray.length = 0;
}


function creaMessaggioDiErrorePerSalvaGanttInModifica(response){
     if(response.message == "Errore durante la lettura del file Excel. Contenuto non conforme"){
        $("#modalConfirmSalvaGanttInModifica").modal("hide");
        $("#modalGenericGestioneGantt #messaggio").text("Errore durante la lettura del file Excel. Contenuto non conforme");
        $("#modalGenericGestioneGantt").modal();
     }else{
        $("#modalConfirmSalvaGanttInModifica").modal("hide");
        $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore durante il salvataggio ! ");
        $("#modalGenericGestioneGantt").modal();
     }
}


function inoltraMailDiNotificaPerSalvataggioGantt(ganttConContenutoSalvato){
    let descrizioneOggettoMail = "";
    let destinatariMail = "";
    descrizioneOggettoMail = creaTestoOggettoMailPostSalvaGantt(ganttConContenutoSalvato);
    if(urlPaginaPerInvioMail.includes("localhost") || urlPaginaPerInvioMail.includes("sviluppo") ||
       urlPaginaPerInvioMail.includes("collaudo")){
           destinatariMail = "paolo.magliocco@dgsspa.com;paolomagliocco89@gmail.com";
       }else{
           destinatariMail = estraiMailReferenti(ganttConContenutoSalvato, gruppiListEstratti);
       }
     $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/prototipoMail/inviaMailDiSalvataggioGantt",
        data: {
          "titoloGantt" : ganttConContenutoSalvato.ganttDTO.nome,
          "statoGantt" : ganttConContenutoSalvato.ganttDTO.stato.descrizione,
          "prioritaGantt" : ganttConContenutoSalvato.ganttDTO.priorita.descrizione,
          "direzioneGantt" : ganttConContenutoSalvato.ganttDTO.direzione.descrizione,
          "nomeUtenteCreatore" : ganttConContenutoSalvato.ganttDTO.utente,
          "destinatariA" : destinatariMail,
          "destinatariCC" : "paolo.magliocco@dgsspa.com",
          "oggetto" : descrizioneOggettoMail
        },
      success: function(response) {
        spinnerShowOff();
       // gestisciInoltroMailPerSalvaGantt(response);
      }
    });
}


function creaTestoOggettoMailPostSalvaGantt(ganttConContenutoSalvato){
    let oggettoMail = "";
    let descrizioneStatoGantt = "";
    if(ganttConContenutoSalvato!= null && ganttConContenutoSalvato.ganttDTO != null && ganttConContenutoSalvato.ganttDTO.stato != null){
      descrizioneStatoGantt = ganttConContenutoSalvato.ganttDTO.stato.descrizione;
    }
    if(descrizioneStatoGantt == "DA APPROVARE"){
       oggettoMail = "Creazione Nuovo Gantt in Stato = DA APPROVARE";
    } else if(descrizioneStatoGantt == "APPROVATO"){
       oggettoMail = "Gantt creato in precedenza è ora in Stato = APPROVATO";
    }
    return oggettoMail;
}



function estraiMailReferenti(ganttConContenuto, gruppiListEstratti) {
  let mails = [];

  // 1️⃣ controllo che esista la lista dei gruppi nel Gantt
  if (ganttConContenuto && ganttConContenuto.gruppiDTOList) {
    ganttConContenuto.gruppiDTOList.forEach(gruppoGantt => {

      // aggiungo sempre la mail del gruppo del Gantt
      if (gruppoGantt.mail) {
        mails.push(gruppoGantt.mail);
      }

      // cerco il gruppo corrispondente dentro gruppiListEstratti (match per id)
      let gruppoEstratto = gruppiListEstratti
        ? gruppiListEstratti.find(g => g.gruppoDTO && g.gruppoDTO.id === gruppoGantt.id)
        : null;

      // se trovo il gruppo, estraggo le mail dei referenti
      if (gruppoEstratto && gruppoEstratto.referenteDTOList && gruppoEstratto.referenteDTOList.length > 0) {
        gruppoEstratto.referenteDTOList.forEach(ref => {
          if (ref.indirizzoEmail) { // campo visto nello screenshot
            mails.push(ref.indirizzoEmail);
          }
        });
      }
    });
  }

  // 2️⃣ rimuovo duplicati e unisco le mail con ";"
  return [...new Set(mails)].join(";");
}



/* function gestisciInoltroMailPerSalvaGantt(response){
         let messaggioInoltroMail = "";
         if (response.result == true) {
          messaggioInoltroMail = "Mail di Notifica inviata correttamente!";
          messaggioConEsitoMailInviata = messaggioInoltroMail;
          $("#modalGenericGestioneGantt #messaggio").text(messaggioInoltroMail);
          // definisco una variabile globale es. esitoMailInviata e poi quando chiudo la modale del salvataggio,
          // apro la modale questa sotto  che mostra il messaggio di esitoMailInviata = messaggioInoltroMail,
          // $("#modalGenericGestioneGantt").modal();
         }else{
           messaggioInoltroMail = "Si e' verificato un errore durante l'invio della mail";
           messaggioConEsitoMailInviata = messaggioInoltroMail;
           $("#modalGenericGestioneGantt #messaggio").text(messaggioInoltroMail);
           // $("#modalGenericGestioneGantt").modal();
         }
} */


function inserisciGruppiSuNuovaAttivita(listaGruppiGanttDaSalvare){
  const container = $("#aggiungiAttivitaModal #elencoGruppiAssociatiAttivita");
  container.html(""); // Pulisce prima

  if (listaGruppiGanttDaSalvare.length > 0) {
    listaGruppiGanttDaSalvare.forEach((gruppo, index) => {
      let rigaGruppoPerAttivita = creaRigaGruppoDentroAttivita(gruppo, index);
      container.append(rigaGruppoPerAttivita);
    });
  } else {
    container.html('<p class="text-muted">Nessun gruppo associato.</p>');
  }
}


function creaRigaGruppoDentroAttivita(gruppo, index){
  const bgColor = gruppo.modificabile ? "#e9f3fe" : "#f8f9fa"; // azzurro se modificabile, grigio chiaro se no
  const badgeText = gruppo.modificabile
    ? "Visualizza e Modifica le attività del Gantt"
    : "Visualizza soltanto le attività del Gantt";
  const badgeClass = gruppo.modificabile
    ? "badge badge-primary"
    : "badge badge-secondary";

  const riga = `
    <div class="border rounded p-3 mb-2" style="background-color: ${bgColor};">
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <strong>${gruppo.nome}</strong><br/>
          <span class="${badgeClass} mt-2">${badgeText}</span>
        </div>
      </div>
    </div>
  `;
  return riga;
}


function estraiGanttDaModificareById(idGanttDaModificare){
          spinnerShowOn();
          $.ajax({
            type: "POST",
            url: CONTEXT_PATH + "/ganttMultipli/estraiGanttDaModificareById",
            data: {
              "idGanttDaModificare": idGanttDaModificare
            },
            success: function(response) {
              gestisciEstraiGanttConContenutoDaModificare(response);
              spinnerShowOff();
            },
            error: function(xhr, ajaxOptions, thrownError) {
              spinnerShowOff();
              $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore: " + xhr.status);
              $("#modalConfirmEstraiGantt").modal('hide');
              $("#modalGenericGestioneGantt").modal();
             }
          });
}


function gestisciEstraiGanttConContenutoDaModificare(response){
       let classeTesto = "";
       let testoBadge = "";
      if (response.result == true) {
           let ganttEstratto = response.ganttConContenutoDTODaModificare;
           if(ganttEstratto != null && ganttEstratto.ganttDTO != null){
              statoGanttPrecedente = ganttEstratto.ganttDTO.stato.descrizione;
              idGanttModifica = ganttEstratto.ganttDTO.id;
           }
           valorizzaSerieDiCampiSuGanttDaModificare(ganttEstratto);

           valorizzaSelectStatoGanttSuGanttDaModificare(ganttEstratto, statiGantt);

           // Popola Applicazioni
           popolaApplicazioniGantt(response.ganttConContenutoDTODaModificare.applicazioniDTOList, applicazioniGanttSelezionate);
           // Popola Gruppi
           let gruppi = ganttEstratto.gruppiDTOList || [];
           let coniGantt = ganttEstratto.coniGanttDTOList || [];
           listaGruppiGanttDaSalvare = [];

           popolaGruppiGantt(gruppi, coniGantt, gruppiListEstratti);

           // Popola Attività (se serve, in apposita funzione)
           popolaListaAttivita(ganttEstratto, listaAttivitaGanttDaSalvare);

           // Mostra modale
           $("#modificaGanttModal").modal("show");
      } else {
            $("#modalGenericGestioneGantt #messaggio").text(response.descrizioneErrore);
            $("#modalGenericGestioneGantt").modal();
      }
}


function popolaListaAttivita(ganttEstratto, listaAttivitaGanttDaSalvare){
     // svuota l’array passato senza riassegnarlo
     listaAttivitaGanttDaSalvare.length = 0;

     if (ganttEstratto.attivitaDTOList) {
          ganttEstratto.attivitaDTOList.forEach((attivita, index) => {
           listaAttivitaGanttDaSalvare.push(attivita);
           aggiungiNuovaAttivitaInListaDinamica(attivita);
          });
     }
}


function valorizzaSerieDiCampiSuGanttDaModificare(ganttEstratto){
       $("#modificaGanttModal #nomeGanttModal").val(ganttEstratto.ganttDTO.nome);
       $("#modificaGanttModal #dataPubblicazioneGanttModal").val(ganttEstratto.ganttDTO.dataPubblicazione?.substring(0, 10));
       $("#modificaGanttModal #dataTestGanttModal").val(ganttEstratto.ganttDTO.dataTest?.substring(0, 10));
       $("#modificaGanttModal #dataProduzioneGanttModal").val(ganttEstratto.ganttDTO.dataProduzione?.substring(0, 10));

       if(ganttEstratto.ganttDTO.stato != null){
         $("#modificaGanttModal #idSelectStatoGanttModal").val(ganttEstratto.ganttDTO.stato.id);
       }
       if(ganttEstratto.ganttDTO.priorita != null){
         $("#modificaGanttModal #idSelectPrioritaGantt").val(ganttEstratto.ganttDTO.priorita.id);
       }
       if(ganttEstratto.ganttDTO.direzione != null){
         $("#modificaGanttModal #idSelectDirezioneGantt").val(ganttEstratto.ganttDTO.direzione.id);
       }
}


function valorizzaSelectStatoGanttSuGanttDaModificare(ganttEstratto, statiGantt){
      let selectElement = document.getElementById("idSelectStatoGanttModal");
      if(selectElement != null){
         selectElement.innerHTML = ""; // Pulisce tutte le opzioni esistenti
           if (statiGantt != null) {
               // Aggiunge l'opzione iniziale disabilitata
               const optionDefault = document.createElement("option");
               optionDefault.value = "0";
               optionDefault.textContent = "Seleziona Stato";
               selectElement.appendChild(optionDefault);
               // Aggiungi tutte le altre opzioni dalla lista statiGantt
               if(ganttEstratto.ganttDTO.stato.descrizione == "BOZZA"){
                   statiGantt.forEach(function(stato) {
                       if(stato.descrizione.toUpperCase() == "BOZZA" || stato.descrizione.toUpperCase() == "DA APPROVARE"){
                        let option = new Option(stato.descrizione.toUpperCase(), stato.id);
                        selectElement.appendChild(option);
                       }
                   });
               } else{
                   statiGantt.forEach(function(stato) {
                        let option = new Option(stato.descrizione.toUpperCase(), stato.id);
                        selectElement.appendChild(option);
                   });
               }
               if (ganttEstratto.ganttDTO.stato != null) {
                   $("#idSelectStatoGanttModal").val(ganttEstratto.ganttDTO.stato.id).change();
               }
           }
       }
       return selectElement;
}


function popolaApplicazioniGantt(applicazioniList, applicazioniGanttSelezionate) {
    if (!Array.isArray(applicazioniList) || applicazioniList.length === 0) {
        $('#listaApplicazioni').html('<div class="text-muted">Nessuna applicazione associata.</div>');
        return;
    }

    // svuota l’array passato senza riassegnarlo
    applicazioniGanttSelezionate.length = 0;

    let html = '';
    applicazioniList.forEach(app => {
         applicazioniGanttSelezionate.push(app);
         html = `
         <div class="rowApplicazione border rounded mb-3 p-3" style="background-color: #E0FFFF;" data-id-app="${app.codiceCatalogoEsteso}">

            <div class="text-center mb-3">
              <span class="badge rounded-pill bg-success text-white px-4 py-2" style="font-size: 1.2rem;">
                ${app.nomeApplicazione || '-'}
              </span>
            </div>
            <div><strong><span class="fw-bold text-primary">Descrizione:</span> </strong> ${app.descrizioneApplicazione || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Codice Catalogo Esteso:</span> </strong> ${app.codiceCatalogoEsteso || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Codice Macro Area:</span> </strong> ${app.codiceMacroArea || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Nome Macro Area:</span> </strong> ${app.nomeMacroArea || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Codice Area Funzionale:</span> </strong> ${app.codiceAreaFunzionale || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Nome Area Funzionale:</span> </strong> ${app.nomeAreaFunzionale || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Codice Area Applicativa:</span> </strong> ${app.codiceAreaApplicativa || '-'}</div>
            <div><strong><span class="fw-bold text-primary">Nome Area Applicativa:</span> </strong> ${app.nomeAreaApplicativa || '-'}</div>

            <div class="text-center mt-3">
              <button class="btn btn-danger btn-sm btnEliminaApplicazione" data-id="${app.codiceCatalogoEsteso}">
                Rimuovi
              </button>
            </div>
         </div>
        `;
    });

    $('#listaApplicazioni').html(html);
}



function aggiornaSpecificoGantt(idGanttDaModificare) {
          spinnerShowOn();
          $.ajax({
            type: "POST",
            url: CONTEXT_PATH + "/ganttMultipli/aggiornaSingoloGanttMultiplo",
            data: {
              "idGanttDaModificare": idGanttDaModificare
            },
            success: function(response) {spinnerShowOff();
              gestisciChiamataAggiornaSpecificoGantt(response);
            },
            error: function(xhr, ajaxOptions, thrownError) {
              spinnerShowOff();
              $("#modalGenericEstraiAttivita #messaggio").text("Si e' verificato un errore: " + xhr.status);
              $("#modalConfirmEstraiAttivita").modal('hide');
              $("#modalGenericEstraiAttivita").modal();
             }
          });
}

function gestisciChiamataAggiornaSpecificoGantt(response){
      if (response.result == true) {
            ganttMultipliList = response.ganttMultipliList;
            changeTableGanttMultipli(ganttMultipliList, response.countGanttMultipliTotali);
      } else {
            $("#modalGenericGestioneGantt #messaggio").text(response.descrizioneErrore);
            $("#modalGenericGestioneGantt").modal();
      }
}


function estraiSpecificoStoricoGantt(idGanttPerStorico) {
          spinnerShowOn();
          $.ajax({
            type: "POST",
            url: CONTEXT_PATH + "/storicoStatoGantt/ricercaStoricoStatoGanttByIdGantt",
            data: {
              "idGanttPerStorico": idGanttPerStorico
            },
            success: function(response) {spinnerShowOff();
              gestisciChiamataEstraiSpecificoGantt(response);
            },
            error: function(xhr, ajaxOptions, thrownError) {
              spinnerShowOff();
              $("#modalGenericEstraiAttivita #messaggio").text("Si e' verificato un errore: " + xhr.status);
              $("#modalConfirmEstraiAttivita").modal('hide');
              $("#modalGenericEstraiAttivita").modal();
             }
          });
}

function gestisciChiamataEstraiSpecificoGantt(response){
      if (response.result == true) {
            storicoStatoGanttListDaVisualizzare = response.storicoStatoGanttList;
            apriModaleDettaglioStoricoStatoGantt(storicoStatoGanttListDaVisualizzare);
      } else {
            $("#modalGenericGestioneGantt #messaggio").text(response.descrizioneErrore);
            $("#modalGenericGestioneGantt").modal();
      }
}

function apriModaleDettaglioStoricoStatoGantt(storicoStatoGanttListDaVisualizzare){
  settaCampiDiDettaglioStoricoGanttModal(storicoStatoGanttListDaVisualizzare);
  $("#modalDettaglioStoricoStatoGantt").modal();
}

function settaCampiDiDettaglioStoricoGanttModal(storicoList) {
  const container = $("#historicalTablesContainer");
  container.empty();

  // Definizione dei campi da confrontare
  const fields = [
    { label: "Nome",           prev: "nomePrecedente",         curr: "nomeAttuale" },
    { label: "Stato",          prev: "statoPrecedente",        curr: "statoAttuale" },
    { label: "Priorità",       prev: "prioritaPrecedente",     curr: "prioritaAttuale" },
    { label: "Direzione",      prev: "direzionePrecedente",    curr: "direzioneAttuale" },
    { label: "Data Inizio",    prev: "dataInizioPrecedente",   curr: "dataInizioAttuale" },
    { label: "Data Fine",      prev: "dataFinePrecedente",     curr: "dataFineAttuale" },
    { label: "Pubblicazione",  prev: "dataPubblicazionePrecedente", curr: "dataPubblicazioneAttuale" },
    { label: "Test",           prev: "dataTestPrecedente",     curr: "dataTestAttuale" },
    { label: "Produzione",     prev: "dataProduzionePrecedente",   curr: "dataProduzioneAttuale" },
    { label: "Visibile",       prev: "visiblePrecedente",      curr: "visibleAttuale" }
  ];

if(storicoList != null){
      storicoList.forEach((item, idx) => {
        // Format della data di modifica (campo timestamp)
        const modDate = item.timeStamp ? formattaValore(item.timeStamp) : "21 Maggio 2025";

        // Header con data accanto
        const header = $(
          `<div class="d-flex align-items-center justify-content-between mb-2">
             <h6 class="mb-0">[Modifica ${idx + 1}] ${modDate ? ' - ' + modDate : ''}</h6>
           </div>`
        );

        // Tabella con Bootstrap: striped + hover
        const table = $(
          `<table class="table table-sm table-striped table-hover border">
             <thead class="table-primary text-white">
               <tr>
                 <th scope="col">Campo</th>
                 <th scope="col">Valore precedente</th>
                 <th scope="col">Valore successivo</th>
               </tr>
             </thead>
             <tbody></tbody>
           </table>`
        );
        const tbody = table.find("tbody");

        // Aggiunge solo i campi modificati
        fields.forEach(f => {
          const prevVal = item[f.prev] != null ? String(item[f.prev]).toUpperCase() : "–";
          const currVal = item[f.curr] != null ? String(item[f.curr]).toUpperCase() : "–";
          if (prevVal !== currVal) {
            tbody.append(
              `<tr>
                 <td>${f.label}</td>
                 <td>${formattaValore(prevVal)}</td>
                 <td>${formattaValore(currVal)}</td>
               </tr>`
            );
          }
        });

        // Se non ci sono righe, inserisci un messaggio
        if (tbody.children().length === 0) {
          tbody.append(
            `<tr><td colspan="3" class="text-center text-muted">Nessuna variazione registrata</td></tr>`
          );
        }

        // Wrapper per separare con una riga orizzontale blu
        const wrapper = $('<div class="mb-4"></div>');
        wrapper.append(header).append(table);

        // Aggiunge hr blu sotto, tranne dopo l'ultima modifica
        if (idx < storicoList.length - 1) {
          wrapper.append(`<hr class="border-primary"/>`);
        }

        container.append(wrapper);
      });
  }
}

/**
 * Utility per formattare date ISO o booleani
 */
function formattaValore(v) {
  if (typeof v === "boolean") return v ? "Sì" : "No";
  if (/^\d{4}-\d{2}-\d{2}T/.test(v)) {
    const d = new Date(v);
    return d.toLocaleString();
  }
  return v;
}


function estraiPoiMostraTutteLeAttivitaDelGantt(idGantt){
          spinnerShowOn();
          $.ajax({
            type: "POST",
            url: CONTEXT_PATH + "/attivita/ricercaAttivitaByIdGantt",
            data: {
              "idGantt": idGantt
            },
            success: function(response) {
            spinnerShowOff();
              gestisciChiamatamostraAttivitaDelGantt(response);
            },
            error: function(xhr, ajaxOptions, thrownError) {
              spinnerShowOff();
              $("#modalGenericEstraiAttivita #messaggio").text("Si e' verificato un errore: " + xhr.status);
              $("#modalConfirmEstraiAttivita").modal('hide');
              $("#modalGenericEstraiAttivita").modal();
             }
          });
}

function gestisciChiamatamostraAttivitaDelGantt(response){
  let attivitaDelGantt = null;
      if (response.result == true) {
         if(response.dettaglioAttivitaListDTOByIdGantt != null){
           attivitaDelGantt  = response.dettaglioAttivitaListDTOByIdGantt.dettaglioAttivitaList;
         }
         apriModaleMostraAttivitaDelGantt(attivitaDelGantt);
      } else {
            $("#modalGenericGestioneGantt #messaggio").text(response.descrizioneErrore);
            $("#modalGenericGestioneGantt").modal();
      }
}


function apriModaleMostraAttivitaDelGantt(attivitaList) {
  const container = $("#attivitaCardsContainer");
  container.empty();
if (!attivitaList || attivitaList.length === 0) {
  container.append(`
    <div class="col-12 d-flex justify-content-center">
      <div
        class="alert alert-info mb-0 text-center text-nowrap w-auto"
        style="white-space: nowrap;"
      >
        Non sono presenti attività su questo Gantt.
      </div>
    </div>
  `);
  } else {
      attivitaList.forEach(att => {
        // formatta date ISO in locale
        const fmt = iso => iso ? new Date(iso).toLocaleString() : "-";
        const inizio    = fmt(att.dataInizio);
        const fine      = fmt(att.dataFine);
        const stato     = att.xtipoStatoAttivita?.descrizione || "-";
        const categoria = att.categoria   || "-";
        const autore    = att.autore      || "-";
        const perc      = att.percentualeAvanzamento || "-";
        const titolo    = att.titolo      || "-";
        const desc      = att.descrizione || "-";

        // crea card BootStrapItalia
        const card = $(`
          <div class="col-12 col-md-6 mb-2">
            <div class="card border border-secondary border-1 rounded-3 shadow-sm h-100">
              <div class="card-body">
                <h5 class="card-title">${titolo}</h5>
                <ul class="list-unstyled mb-0">
                  <li><strong>Stato:</strong> ${stato}</li>
                  <li><strong>Data Inizio:</strong> ${inizio}</li>
                  <li><strong>Data Fine:</strong> ${fine}</li>
                  <li><strong>Categoria:</strong> ${categoria}</li>
                  <li><strong>Autore:</strong> ${autore}</li>
                  <li><strong>Percentuale di Avanzamento:</strong> ${perc}</li>
                </ul>
              <p class="card-text">Descrizione : ${desc}</p>
              </div>
            </div>
          </div>
        `);
        container.append(card);
      });
  }

  // infine mostro la modale
  $("#modalElencoAttivitaGantt").modal("show");
}


function approvaGanttInModoDiretto(idGanttDaApprovare){
   if(idGanttDaApprovare != null){
    flagApprovazioneDiretta = true;
    salvaStatoGanttInApprovato(idGanttDaApprovare);
   }

   // alla fine di tutto resetto a null idGanttDaApprovare
   idGanttDaApprovare = null;
}

function salvaStatoGanttInApprovato(idGanttDaApprovare){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/ganttMultipli/salvaStatoGanttInApprovato",
      data: {
          "idGanttDaApprovare": idGanttDaApprovare
      },
      success: function(response) {
        spinnerShowOff();
        gestisciSalvaStatoGanttInApprovato(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
      }
    });
}

function gestisciSalvaStatoGanttInApprovato(response) {
    let messaggioApprovato = "";
    if (response.result == true) {
        ganttApprovato = response.ganttApprovato
        messaggioApprovato = "Gantt Approvato Correttamente. Inoltro Mail di Notifica !";
    }else{
           messaggioApprovato = "Errore in fase di Approvazione del Gantt!";
    }
    $("#modalGenericGestioneGantt #messaggio").text(messaggioApprovato);
    $("#modalConfirmApprovaGantt").modal("hide");
    $("#modalGenericGestioneGantt").modal("show");
    inoltraMailGanttApprovato(ganttApprovato);
}


function inoltraMailGanttApprovato(ganttApprovato){
    let descrizioneOggettoMail = "";
    let destinatariMail = "";
    if(ganttApprovato != null && ganttApprovato.stato != null){
      descrizioneOggettoMail = ganttApprovato.stato.descrizione;
    }

    if(urlPaginaPerInvioMail.includes("localhost") || urlPaginaPerInvioMail.includes("sviluppo") ||
       urlPaginaPerInvioMail.includes("collaudo")){
           destinatariMail = "paolo.magliocco@dgsspa.com;paolomagliocco89@gmail.com";
    }else{
           destinatariMail = estraiMailReferenti(ganttApprovato, gruppiListEstratti);
    }
    descrizioneOggettoMail = "Gantt creato in precedenza è ora in Stato = APPROVATO";
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/prototipoMail/inviaMailDiSalvataggioGantt",
        data: {
          "titoloGantt" : ganttApprovato.nome,
          "statoGantt" : ganttApprovato.stato.descrizione,
          "prioritaGantt" : ganttApprovato.priorita.descrizione,
          "direzioneGantt" : ganttApprovato.direzione.descrizione,
          "nomeUtenteCreatore" : ganttApprovato.utente,
          "destinatariA" : destinatariMail,
          "destinatariCC" : "paolo.magliocco@dgsspa.com",
          "oggetto" : descrizioneOggettoMail
        },
      success: function(response) {
        spinnerShowOff();
      //  gestisciInoltroMailPerSalvaGantt(response);
        ganttApprovato = null;
      }
    });
}


function ripulisciIdFittiziSulleAttivitaDaSalvare(listaAttivitaGanttDaSalvare){
    listaAttivitaGanttDaSalvare.forEach(attivita => {
      if (attivita.id && typeof attivita.id === "string" && attivita.id.startsWith("tmp_")) {
        attivita.id = null;
      }
    });
}


// DA UTILIZZARE DENTRO (VERSO LA FINE DI gestisciEstraiGanttConContenutoDaModificare)
function popolaGruppiGantt(gruppiDTOList, coniGanttDTOList, gruppiListEstratti) {
  $("#modificaGanttModal #listaGruppi").html(""); // pulisci div

  if (!gruppiDTOList || gruppiDTOList.length === 0) {
    $("#modificaGanttModal #listaGruppi").html("<p class='text-muted'>Nessun gruppo selezionato.</p>");
    return;
  }

  // ⚠️ Svuoto la lista globale che contiene i gruppi da sal
   listaGruppiGanttDaSalvare = [];

  gruppiDTOList.forEach(function (gruppoDTO, idx) {
    let gruppoCompleto = gruppiListEstratti.find(g => g.gruppoDTO.id === gruppoDTO.id);
    if (!gruppoCompleto) return;

    if (gruppoCompleto && Array.isArray(gruppoCompleto.referenteDTOList)) {
        gruppoCompleto.referenteDTOList.forEach(ref => {
            if (!referentiGanttSelezionati.some(r => r.id === ref.id)) {
                referentiGanttSelezionati.push(ref);
            }
        });
    }
    const coni = coniGanttDTOList.find(c => c.gruppoId === gruppoDTO.id);
    const modificabile = coni && coni.modificabile === true;
    const visualizzabile = coni && coni.visibile === true;

    // ✅ Popola la lista da salvare
    listaGruppiGanttDaSalvare.push({
      id: gruppoCompleto.gruppoDTO.id,
      nome: gruppoCompleto.gruppoDTO.nome,
      mail: gruppoCompleto.gruppoDTO.mail,
      modificabile: modificabile,
      visualizzabile: visualizzabile
    });

    // Genera HTML come nella creazione
    const badgeClass = modificabile ? "badge-primary" : "badge-secondary";
    const badgeText = modificabile
      ? "Visualizza e Modifica le attività del Gantt"
      : "Visualizza soltanto le attività del Gantt";

    let html = `
      <div class="rowGruppo border rounded p-3 mb-3" data-id-gruppo="${gruppoCompleto.gruppoDTO.id}">
        <div class="text-primary font-weight-bold mb-2" style="font-size: 1.1rem;">${gruppoCompleto.gruppoDTO.nome || ''}</div>
        <div class="text-danger fw-bold mb-2"><strong>${gruppoCompleto.gruppoDTO.mail || '-'}</strong></div>
        <div class="badge ${badgeClass} mb-2">${badgeText}</div>

        <div class="mb-2">
          <strong>ELENCO COMPONENTI:</strong><br/>
          ${Array.isArray(gruppoCompleto.componenteDTOList) && gruppoCompleto.componenteDTOList.length > 0
            ? gruppoCompleto.componenteDTOList.map(comp => `
              <div class="ml-2">- ${comp.nome || ''} ${comp.cognome || ''} (${comp.codiceFiscale || '-'})</div>
            `).join('')
            : '<div class="ml-2 text-muted">Nessun componente</div>'
          }
        </div>

        <hr class="my-2" style="border-top: 1px solid #ccc;" />

        <div class="mb-3">
          <strong>ELENCO REFERENTI:</strong><br/>
          ${Array.isArray(gruppoCompleto.referenteDTOList) && gruppoCompleto.referenteDTOList.length > 0
            ? gruppoCompleto.referenteDTOList.map(ref => `
              <div class="ml-2">- ${ref.nome || ''} ${ref.cognome || ''} (${ref.codiceFiscale || '-'})</div>
            `).join('')
            : '<div class="ml-2 text-muted">Nessun referente</div>'
          }
        </div>

        <div class="d-flex justify-content-end gap-2">
          <button class="btn btn-secondary btn-sm me-2 btnModificaGruppoGantt" data-index="${idx}">Modifica</button> &nbsp
          <button class="btn btn-danger btn-sm btnEliminaGruppo" data-id-gruppo="${gruppoCompleto.gruppoDTO.id}">Rimuovi</button>
        </div>
      </div>
    `;

    $("#modificaGanttModal #listaGruppi").append(html);
  });

  // Se ti serve come variabile globale, puoi fare:
  // window.listaGruppiGanttDaSalvare = listaGruppiGanttDaSalvare;

  console.log("GRUPPI DA SALVARE", listaGruppiGanttDaSalvare);
}


function vaiAlGraficoGanttSpecifico(ganttSelezionato){
   if(ganttSelezionato != null &&
   (ganttSelezionato.stato.descrizione == "APPROVATO") || (ganttSelezionato.stato.descrizione == "INSERITO")){
     sessionStorage.setItem("ganttSelezionato", JSON.stringify(ganttSelezionato));
     //  let ganttSelezionatoTestuale = encodeURIComponent(JSON.stringify(ganttSelezionato));
             window.location.href = CONTEXT_PATH + "/visualizzaGantt/visualizzaGantt.html?data=ganttSelezionato";
   }else if(ganttSelezionato != null &&
           (ganttSelezionato.stato.descrizione == "BOZZA" || ganttSelezionato.stato.descrizione == "DA APPROVARE")){
             $("#modalGenericGestioneGantt #messaggio").text("Non puoi visualizzare il Gantt se non è ancora stato approvato");
             $("#modalGenericGestioneGantt").modal();
   }
}


function rimuoviApplicazioneDaQuelleSelezionate(applicazioniGanttSelezionate, bottone){
 const codiceCatalogoEsteso = bottone.data("id");

  // 1. Rimuovo l'applicazione dal DOM
  bottone.closest(".rowApplicazione").remove();

  // Trova l'indice del referente da rimuovere
  let codiceTrovato = applicazioniGanttSelezionate.findIndex(app =>
    String(app.codiceCatalogoEsteso ?? "").trim() === codiceCatalogoEsteso
  );

  // Se trovato, rimuovi dall'array originale
  if (codiceTrovato !== -1) {
    applicazioniGanttSelezionate.splice(codiceTrovato, 1);
  }

}


function apriModaleConfermaEliminaGantt(){
    $("#modalConfirmEliminaGantt #messaggio").text("Si desidera procedere ad Eliminare il Gantt?");
    $("#modalConfirmEliminaGantt").modal();
    $("#modificaGanttModal").modal("hide");
}


function eliminaInteroGanttById(idGanttDaCancellareDalDB){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/ganttMultipli/eliminaInteroGanttById",
      data: {
        "idGantt": idGanttDaCancellareDalDB
      },
      success: function(response) {
        spinnerShowOff();
        gestisciEliminaInteroGantt(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
      }
    });
}

function gestisciEliminaInteroGantt(response) {
    let messaggioEliminaGantt = "";
    if (response.result == true) {
      messaggioEliminaGantt = "Gantt eliminato con Successo!";
      $("#modalGenericGestioneGantt #messaggio").text(messaggioEliminaGantt);
      $("#modalConfirmEliminaGantt").modal("hide");
      $("#modificaGanttModal").modal("hide");
      $("#modalGenericGestioneGantt").modal("show");
    }else{
      $("#modalGenericGestioneGantt #messaggio").text("Si e' verificato un errore durante operazione di elimina ! ");
      $("#modalGenericGestioneGantt").modal();
    }
}


  if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {inizializzaPagina, inserisciGliStatiDelGanttNelCampoDiSelezione, gestisciEstraiTuttiGliStatiDelGantt, estraiTuttiGliStatiDelGantt,
    inserisciGliStatiDiAttivitaNelCampoDiSelezione, gestisciEstraiTuttiGliStatiDelleAttivita, estraiTuttiGliStatiAttivita,
    inserisciLePrioritaNelCampoDiSelezione, gestisciEstraiTutteLePriorita, estraiTutteLePriorita, inserisciLeDirezioniNelCampoDiSelezione,
    gestisciEstraiTutteLeDirezioni, estraiTutteLeDirezioni, gestisciEstraiGruppiDiLavoro, estraiGruppiDiLavoro, esponiPrototipoMailAssociato,
    inserisciMailTemplateNelCampoDiSelezioneDiAttivita, gestisciCercaTuttiGliAliasTemplateMail, cercaTuttiGliAliasTemplateMail, gesticiTutteLeEstrazioni,
    resettaCampiPerLaRicercaGanttMultipli, vaiAlGraficoGanttSpecifico, trovaSpecificoGantt, formattaData, gestisciCercaGruppiAssociatiAlGantt,
    cercaGruppiAssociatiAlGantt, impostaColoreDataInizioDataFineGantt, setModalDettaglioGantt, apriModaleDettaglioGantt,
    resetModificaGanttModal, settaValoriBozzaDaApprovareNellaSelectDegliStati, apriModalePerAggiungereUnNuovoGantt,gestisciApriModalePerCreareUnNuovoGantt,
    setSelectStatoAttivita, resetAggiungiAttivitaModal, apriModalePerAggiungereUnaAttivitaAlGantt, inserisciGruppiSuNuovaAttivita,
    apriModaleModificaGantt, chiudiModaleAggiungiGruppiDiLavoro, creaValorizzaNuovoOggettoAttivita, aggiungiNuovaAttivitaInListaDinamica,
    modificaAttivitaEsistenteConNuoviValoriModificati, sincronizzaXtipoStatoAttivitaSuAttivitaOriginale, aggiornaListaAttivitaHtml,
    gestisciListaDinamicaDelleAttivitaGantt, creaRigaGruppoSuAggiungiGruppiDiLavoroModal, popolaListaGruppiSelezionabili, apriModaleAggiungiGruppiDiLavoro,
    creaRigaGruppoNellaSezioneGruppiDiModificaGanttModal, gestisciSingoloGruppoNellaSezioneDeiGanttMultipli, aggiornaListaGruppiDaSalvare,
    aggiungiGruppiNellaModaleDiCreazioneGantt, aggiungiFileSottoIlTastoUpload, caricaFileExcelAllegatoAlGantt, rimuoviFileAllegatoDalGantt,
    resettaModaleDiRicercaApplicazioni, apriRicercaApplicazioniGanttModal, chiudiRicercaApplicazioniGanttModal, creaRigaApplicazioneSuRicercaApplicazioniGanttModal,
    eliminaDuplicazioniNellaListaApplicazioniSelezionate, gestisciCercaApplicazioni, cercaApplicazioniDaAggiungereAlGantt,
    creaRigaApplicazioneSuModificaGanttModal, aggiungiApplicazioniSuModificaGanttModal, rimuoviApplicazioneDaQuelleSelezionate, apriModaleConfermaSalvaGanttInModifica,
    chiudiModaleConfermaSalvaGanttInModifica, apriModaleConfermaSalvaGanttInCreazione, chiudiModaleConfermaSalvaGanttInCreazione,
    estraiGanttMultipli, apriModaleConfermaApprovaGantt, chiudiModaleConfermaApprovaGantt, controlloSuiCampiObbligatori, mostraMessaggioDiErrorePerCampiObbligatori,
    controlloSulleDateInserite, mostraIlMessaggioDiErrorePerLeDate, confermaSalvaGanttCommon, ripulisciIdFittiziSulleAttivitaDaSalvare,
    impacchettaCampiPerSalvataggioGantt, creaMessaggioDiErrorePerSalvaGanttInCreazione, creaTestoOggettoMailPostSalvaGantt,
    inoltraMailDiNotificaPerSalvataggioGantt, gestisciSalvaGanttInCreazione, salvaGanttInCreazione,
    salvaInteroGanttInCreazione, vaiAllaPaginaPrecedente, scorriAllaPaginaSuccessiva, selezionaElementiPerPagina, vaiAllaPaginaSuccessiva, settaDataOraInizioFineSuAttivitaGantt,
    settaValoriDeiCampiSuAttivitaDelGantt, creaRigaGruppoDentroAttivita, impostaStatoAttivitaSelect, impostaPrototipoMailSelect, modificaAttivitaGanttDellaListaDaSalvare,
    creaStrutturaTabellaGantt, inserisciLabelNessunGanttTrovato, assegnaBadgeClassInBaseAlloStatoGantt, inserisciColonneSuRigaGantt,
    aggiungiPulsantiPerAzioniSulGantt, inserisciRigaGanttInTabella, gestisciPaginazioneGantt, aggiungiGanttEstrattiInTabella, changeTableGanttMultipli,
    gestisciChiamataEstraiGantt, creaMessaggioDiErrorePerSalvaGanttInModifica, gestisciSalvaGanttInModifica, salvaGanttInModifica, salvaInteroGanttInModifica,
    formattaValore, popolaListaAttivita, valorizzaSerieDiCampiSuGanttDaModificare, valorizzaSelectStatoGanttSuGanttDaModificare, popolaApplicazioniGantt,
    popolaGruppiGantt, gestisciEstraiGanttConContenutoDaModificare, estraiGanttDaModificareById, gestisciChiamataAggiornaSpecificoGantt, aggiornaSpecificoGantt,
    settaCampiDiDettaglioStoricoGanttModal, apriModaleDettaglioStoricoStatoGantt, gestisciChiamataEstraiSpecificoGantt, estraiSpecificoStoricoGantt,
    apriModaleConfermaEliminaGantt, eliminaInteroGanttById, gestisciEliminaInteroGantt, gestisciSalvaStatoGanttInApprovato, inoltraMailGanttApprovato,
    salvaStatoGanttInApprovato, approvaGanttInModoDiretto, gestisciChiamatamostraAttivitaDelGantt, apriModaleMostraAttivitaDelGantt, estraiPoiMostraTutteLeAttivitaDelGantt}; // gestisciInoltroMailPerSalvaGantt
  }
