let paginaCorrente;
let elementiPerPaginaSelezionati;
let gruppiEstrattiList;
let elementoPaginazione;
let componentiEstrattiList;
let componentiListAssociatiAlGruppo;
let referentiEstrattiList;
let referentiListAssociatiAlGruppo;
let idGruppoDaModificare;
let gruppoDaEliminare;
let flagModificaGruppo = false;


$(document).ready(function() {
  inizializzaPagina();
  gestisciEventiClickDeiGruppi();
});


function inizializzaPagina(){
  paginaCorrente = 1;
  elementiPerPaginaSelezionati = 10;
  elementoPaginazione = $("#gestioneAnagraficaGruppi #gruppiPaginazione");
}

function gestisciEventiClickDeiGruppi(){

  $("#btnCercaGruppi").click(function() {
    estraiGruppi();
  });

   /* Si apre la modale (di modifica) per creare un nuovo Gruppo */
  $("#btnCreaNuovoGruppo").click(function() {
      flagModificaGruppo = false;
      idGruppoDaModificare = null;
      resetModaleModificaGruppo();
      apriModalePerCreareUnNuovoGruppo();
  });

  $(document).on('click', '#modificaGruppoModal #btnRicercaComponentiDelGruppo', function() {
    resetRicercaComponentiGruppoModal();
    apriModaleDiRicercaComponentiGruppo();
  });

  $(document).on('click', '#modificaGruppoModal #btnResetGruppo', function() {
      resetModaleModificaGruppo();
  });


  $(document).on('click', '#ricercaComponentiGruppoModal #btnCloseRicercaComponentiGruppo', function() {
    chiudiModaleDiRicercaComponentiGruppo();
  });

  $(document).on('click', '#ricercaComponentiGruppoModal #btnCercaComponentiGruppo', function() {
      let flagCampiValorizzati = verificaCampiObbligatoriPerRicercaComponenti();
      if(flagCampiValorizzati == true){
        cercaComponentiPerGruppoByNomeCognome();
      }
  });

  $(document).on('click', '#ricercaComponentiGruppoModal #btnResetRicercaComponentiGruppo', function() {
      resetRicercaComponentiGruppoModal();
  });


  $(document).on('click', '#ricercaReferentiGruppoModal #btnResetRicercaReferentiGruppo', function() {
        resetRicercaReferentiGruppoModal();
  });


  $(document).on('click', '#ricercaComponentiGruppoModal #btnAggiungiComponentiSelezionati', function() {
        associaComponenteSelezionatoAlGruppo(componentiEstrattiList,componentiListAssociatiAlGruppo);
  });

  $(document).on("click", ".btn-rimuovi-componente", function () {
      let matricolaComponenteDaRimuovere = $(this).data("matr");
      rimuoviComponenteDalGruppo(matricolaComponenteDaRimuovere, componentiListAssociatiAlGruppo, this);
  });



  $(document).on('click', '#modalGenericGestioneGruppi #btnClose', function() {
      chiudiModalGenericGestioneGruppi();
  });


  $(document).on('click', '#modificaGruppoModal #btnRicercaReferentiDelGruppo', function() {
        resetRicercaReferentiGruppoModal();
        apriRicercaReferentiGruppoModal();
  });


  $(document).on('click', '#ricercaReferentiGruppoModal #btnCercaReferentiGruppo', function() {
       let flagCampiValorizzati = verificaCampiObbligatoriPerRicercaReferenti();
       if(flagCampiValorizzati == true){
         cercaReferentiPerGruppoByNomeCognome();
       }
  });


  $(document).on('click', '#ricercaReferentiGruppoModal #btnAggiungiReferentiSelezionati', function() {
        associaReferenteSelezionatoAlGruppo(referentiEstrattiList);
  });

   $(document).on("click", ".btn-rimuovi-referente", function () {
        let matricolaReferenteDaRimuovere = $(this).data("matr");
        rimuoviReferenteDalGruppo(matricolaReferenteDaRimuovere, referentiListAssociatiAlGruppo, this);
   });

  $(document).on('click', '#ricercaReferentiGruppoModal #btnCloseRicercaReferentiGruppo', function() {
     chiudiModaleDiRicercaReferentiGruppo();
  });


  $(document).on('click', '#modificaGruppoModal #btnSalvaGruppo', function() {
    let flagControlloObbligatori = controlloSuiCampiObbligatori();
    if(flagControlloObbligatori == true){
        if(idGruppoDaModificare == null){
           apriModaleConfermaSalvaGruppoInCreazione();
        }else{
           apriModaleConfermaSalvaGruppoInModifica();
        }
    }
  });

$("#modalConfirmSalvaGruppoInCreazione #btnConferma").click(function() {
  salvaGruppoInCreazione();
  $("#modificaGruppoModal").modal("hide");
});

$("#modalConfirmSalvaGruppoInCreazione #btnClose").click(function() {
  chiudiModaleConfermaSalvaGruppoInCreazione();
});

$("#modalConfirmSalvaGruppoInModifica #btnConferma").click(function() {
  salvaGruppoInModifica(idGruppoDaModificare);
  $("#modificaGruppoModal").modal("hide");
});

$("#modalConfirmSalvaGruppoInModifica #btnClose").click(function() {
  chiudiModaleConfermaSalvaGruppoInModifica();
});

$("#ricercaGruppi #btnResetRicercaGruppi").click(function() {
  resetFiltroRicercaGruppi();
});

$(document).on("click", ".btnModificaGruppo", function () {
    flagModificaGruppo = true;
    const idGruppoPerModifica = $(this).data("id");
    idGruppoDaModificare = idGruppoPerModifica;
    resetModaleModificaGruppo();
    estraiGruppoDaModificareById(idGruppoPerModifica);
});

  // Quando si clicca sull'icona "lente di ingrandimento" su un gantt dell'elenco, si apre la sua scheda di dettaglio
  $(document).on("click", ".btnDettaglioGruppo", function() {
    spinnerShowOn();
    let gruppoCorrente = trovaSpecificoGruppo(gruppiEstrattiList, this.getAttribute('data-id'));
    apriDettaglioGruppoModal(gruppoCorrente);
    spinnerShowOff();
  });

  $(document).on("click", ".btnMostraComponenti", function() {
    spinnerShowOn();
    let gruppoCorrente = trovaSpecificoGruppo(gruppiEstrattiList, this.getAttribute('data-id'));
    apriModaleDettaglioComponentiReferentiGruppo(gruppoCorrente);
    spinnerShowOff();
  });

  $(document).on("click", ".btnEliminaGruppo", function() {
    let gruppoCorrente = trovaSpecificoGruppo(gruppiEstrattiList, this.getAttribute('data-id'));
    gruppoDaEliminare = gruppoCorrente;
    apriModaleConfermaEliminaGruppo();
    spinnerShowOff();
  });


  $("#modalConfirmEliminaGruppo #btnConferma").click(function() {
      if(gruppoDaEliminare != null && (gruppoDaEliminare.ganttDTOList == null || gruppoDaEliminare.ganttDTOList.length == 0)){
        eliminaInteroGruppo(gruppoDaEliminare);
      } else{
          $("#modalGenericGestioneGruppi #messaggio").text("Il Gruppo è associato ad 1 o più Gantt e non può essere eliminato!");
          $("#modalGenericGestioneGruppi").modal();
      }
        $("#modalConfirmEliminaGruppo").modal("hide");
  });

//METODI PAGINAZIONE - INIZIO
  $(document).on('click', '#gruppiPaginazione .selezionaPaginaUno', function() {
     paginaCorrente = this.getAttribute('data-label');
     estraiGruppi();
  });

  $(document).on('click', '#gruppiPaginazione .prevPage', function() {
     vaiAllaPaginaPrecedente();
  });

  $(document).on('click', '#gruppiPaginazione .selezionaPagina', function() {
     paginaCorrente = this.getAttribute('data-label');
     estraiGruppi();
  });

  $(document).on('click', '#gruppiPaginazione .nextPage', function() {
     scorriAllaPaginaSuccessiva(this.getAttribute('data-numeroTotalePagine'));
  });

  $(document).on('click', '#gruppiPaginazione .selezionaUltimaPagina', function() {
     paginaCorrente = this.getAttribute('data-label');
     estraiGruppi();
  });

   //click sul pulsante per selezionare gli elementi per pagina
  $(document).on('click', '#gruppiPaginazione .elementForPage', function() {
     selezionaElementiPerPagina(this.getAttribute('data-label'));
  });

   //on change input cambio pagina
  $(document).on('change', '#gruppiPaginazione .jumpToInput', function() {
     vaiAllaPaginaSuccessiva( this.getAttribute('data-numeroTotalePagine'));
  });

   //METODI PAGINAZIONE - FINE
}


function apriModalePerCreareUnNuovoGruppo(){
   $("#modificaGruppoModal #titolo").text("Crea un Nuovo Gruppo");
   $("#modificaGruppoModal").modal();
}

function estraiGruppi() {
          spinnerShowOn();
          $.ajax({
            type: "POST",
            url: CONTEXT_PATH + "/gruppoDiLavoro/estraiGruppiConFiltro",
            data: {
              "nomeGruppo": $("#ricercaGruppi #idNomeGruppo").val(),
              "emailGruppo": $("#ricercaGruppi #idEmailGruppo").val(),
              "referenteGruppo": $("#ricercaGruppi #idReferenteGruppo").val(),
              "paginaCorrente": paginaCorrente,
              "numeroElementiPerPagina": elementiPerPaginaSelezionati
            },
            success: function(response) {spinnerShowOff();
              gestisciChiamataEstraiGruppi(response);
            },
            error: function(xhr, ajaxOptions, thrownError) {
              spinnerShowOff();
              $("#modalGenericGestioneGruppi #messaggio").text("Si e' verificato un errore: " + xhr.status);
              $("#modalConfirmEstraiGruppi").modal('hide');
              $("#modalGenericGestioneGruppi").modal();
             }
          });
}

function gestisciChiamataEstraiGruppi(response){
      if (response.result == true) {
            gruppiEstrattiList = response.gruppiDiLavoroList;
            caricaTabellaDeiGruppi(gruppiEstrattiList, response.countGruppiTotali);
      } else {
            $("#modalGenericGestioneGruppi #messaggio").text(response.descrizioneErrore);
            $("#modalGenericGestioneGruppi").modal();
      }
}

function caricaTabellaDeiGruppi(gruppiEstrattiList, countGruppiTotali) {
      let htmlTable = "";
      htmlTable = creaStrutturaTabellaGruppi();
      htmlTable = "";
      aggiungiGruppiEstrattiInTabella(gruppiEstrattiList,countGruppiTotali, htmlTable);
 }


 function creaStrutturaTabellaGruppi(){
       $("#gestioneAnagraficaGruppi #divTableGruppi").html("");
       let htmlTable = "<div class='col-md-12 mt-5'><table id='tableGruppi' class='table table-borderless table-striped table-hover'><thead class='bg-primary'><tr><th class='width: 12%;'>Nome</th><th class='width: 15%;'>Indirizzo Email</th><th class='width: 12%;'>N° Componenti</th><th style='width: 10%;'>N° Referenti</th><th style='width: 10%; display:none;'>N° Gantt</th><th style='width: 15%;'>Azioni</th></tr></thead><tbody></tbody></table></div><div id='gruppiPaginazione' class='col-md-12'></div>";
       $("#gestioneAnagraficaGruppi #divTableGruppi").append(htmlTable);
       return htmlTable;
 }


 function aggiungiGruppiEstrattiInTabella(gruppiEstrattiList, countGruppiTotali, htmlTable) {
   if (gruppiEstrattiList != null) {
     gruppiEstrattiList.forEach((item, index) => {
       htmlTable = htmlTable+creaRigaDelSingoloGruppoInTabella(item,index);
     });
     $("#gestioneAnagraficaGruppi #tableGruppi").find('tbody').append(htmlTable);
     if (elementoPaginazione != null) {
       gestisciPaginazioneTabellaDeiGruppi(countGruppiTotali);
     }
   } else {
     htmlTable = generaTabellaDeiGruppiVuota();
   }
   return htmlTable;
 }


 function creaRigaDelSingoloGruppoInTabella(gruppoCorrente,index){
      let htmlRigaTabellaPerGruppo = "";
      let numeroComponenti = 0;
      let numeroReferenti = 0;
      let numeroGantt = 0;
        if(gruppoCorrente.componenteDTOList != null && gruppoCorrente.componenteDTOList != undefined ){
         numeroComponenti = gruppoCorrente.componenteDTOList.length;
        }
        if(gruppoCorrente.referenteDTOList != null && gruppoCorrente.referenteDTOList != undefined ){
         numeroReferenti = gruppoCorrente.referenteDTOList.length;
        }
        if(gruppoCorrente.ganttDTOList != null && gruppoCorrente.ganttDTOList != undefined ){
         numeroGantt = gruppoCorrente.ganttDTOList.length;
        }
        htmlRigaTabellaPerGruppo += "<tr>";
        htmlRigaTabellaPerGruppo += "<td style='width: 12%;'>" + gruppoCorrente.gruppoDTO.nome + "</td>" +
                     "<td style='width: 15%;'>" + gruppoCorrente.gruppoDTO.mail + "</td>" +
                     "<td style='width: 12%;'> <i class='bi bi-person-fill me-1'></i>"+ numeroComponenti + "</td>" +
                     "<td style='width: 10%;'>" + numeroReferenti + "</td>" +
                     "<td style='width: 10%; display:none;'>" + numeroGantt + "</td>";

        htmlRigaTabellaPerGruppo += "<td style='width: 17%;'>";

        htmlRigaTabellaPerGruppo += "<i id='btnDettaglioGruppo" + index + "' class='btnDettaglioGruppo' data-id='" + gruppoCorrente.gruppoDTO.id + "' title='Dettaglio Gruppo'>" +
                     "<svg class='icon cursorPointer' style='width: 30px; height:30px;'>" +
                     "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-search'></use></svg></i>";

        htmlRigaTabellaPerGruppo += "<i id='btnModificaGruppo" + index + "' class='btnModificaGruppo' data-id='" + gruppoCorrente.gruppoDTO.id + "' title='Modifica il Gruppo'>" +
                     "<svg class='icon cursorPointer' style='width: 30px; height:30px;'>" +
                     "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-pencil'></use></svg></i>";

        htmlRigaTabellaPerGruppo += "<i id='btnMostraComponenti" + index + "' class='btnMostraComponenti' data-id='" + gruppoCorrente.gruppoDTO.id + "' title='Dettaglio Componenti del Gruppo'>" +
                     "<svg class='icon cursorPointer' style='width: 30px; height:30px;'>" +
                     "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-user'></use></svg></i>";

        htmlRigaTabellaPerGruppo += "<i id='btnEliminaGruppo" + index + "' class='btnEliminaGruppo ml-1' data-id='" + gruppoCorrente.gruppoDTO.id + "' title='Elimina Gruppo'>" +
                     "<svg class='icon cursorPointer' style='width: 30px; height:30px;'>" +
                     "<use xlink:href='" + CONTEXT_PATH + "/dist/svg/sprite.svg#it-delete'></use></svg></i>";

        htmlRigaTabellaPerGruppo += "</div></td></tr>";
        return htmlRigaTabellaPerGruppo;
 }


function gestisciPaginazioneTabellaDeiGruppi(countGruppiTotali){
      let origin = window.location.origin;
      let pathName = window.location.pathname;
      $("#gestioneAnagraficaGruppi #gruppiPaginazione").load((window.location.origin + '/' + window.location.pathname.split('/')[1] + '/') + "paginazione/paginazione.html", {
      listSize: countGruppiTotali,
      paginaCorrente: paginaCorrente,
      elementiPerPaginaSelezionati: elementiPerPaginaSelezionati,
      idDivPaginazione: 'gruppiPaginazione'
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


function generaTabellaDeiGruppiVuota(){
    let htmlTable = "<div class='form-row'><div class='col-md-12 mb-5' id='divLabelNessunGruppo'>" +
                 "<label id='lblNessunGruppo' class='font-weight-bold w-100'>Nessun Gruppo trovato</label></div></div>";
     $("#gestioneAnagraficaGruppi #divTableGruppi").append(htmlTable);
     return htmlTable;
}


function apriModaleDiRicercaComponentiGruppo(){
   $("#ricercaComponentiGruppoModal #titolo").text("Cerca e Seleziona i componenti del gruppo");
   $("#modificaGruppoModal").modal("hide");
   $("#ricercaComponentiGruppoModal").modal();
}


function chiudiModaleDiRicercaComponentiGruppo(){
   $("#ricercaComponentiGruppoModal").modal("hide");
   $("#modificaGruppoModal").modal();
}


function verificaCampiObbligatoriPerRicercaComponenti(){
      let nomeComponente = $("#ricercaComponentiGruppoModal #nomeComponente").val();
      let cognomeComponente = $("#ricercaComponentiGruppoModal #cognomeComponente").val();
      if((nomeComponente == null || nomeComponente == "") && (cognomeComponente == null || cognomeComponente == "")){
        mostraMessaggioCampiObbligatoriPerComponenti();
        return false;
      }
      return true;
}


function mostraMessaggioCampiObbligatoriPerComponenti(){
   $("#modalGenericGestioneGruppi #messaggio").text("Campi per Componente : [Nome e Cognome] sono Obbligatori !");
   $("#modalGenericGestioneGruppi").modal();
   $("#ricercaComponentiGruppoModal").modal("hide");
}


function chiudiModalGenericGestioneGruppi(){
  $("#modalGenericGestioneGruppi").modal("hide");
  let messaggioModalGeneric = $("#modalGenericGestioneGruppi #messaggio").text();
  if(messaggioModalGeneric == "Campi per Componente : [Nome e Cognome] sono Obbligatori !"){
     $("#ricercaComponentiGruppoModal").modal();
  }
  if(messaggioModalGeneric == "Campi per Referente : [Nome e Cognome] sono Obbligatori !"){
     $("#ricercaReferentiGruppoModal").modal();
  }
  else if(messaggioModalGeneric == "Errore: Compilare tutti i campi obbligatori."){
     $("#modificaGruppoModal").modal();
  } else if(messaggioModalGeneric == "Salvataggio Gruppo completato con Successo!"){
     resetFiltroRicercaGruppi();
     estraiGruppi();
  }else if(messaggioModalGeneric == "Aggiornamento Gruppo completato con Successo!"){
      resetFiltroRicercaGruppi();
      estraiGruppi();
  }else if(messaggioModalGeneric == "Componente già presente nel gruppo !"){
      $("#modificaGruppoModal").modal();
  }else if(messaggioModalGeneric == "Referente già presente nel gruppo !"){
      $("#modificaGruppoModal").modal();
  }else if(messaggioModalGeneric == "Gruppo eliminato con Successo!"){
       resetFiltroRicercaGruppi();
       estraiGruppi();
  }
}


function cercaComponentiPerGruppoByNomeCognome(){
      spinnerShowOn();
      $.ajax({
        type: "POST",
        url: CONTEXT_PATH + "/personalePlusFull/cercaComponentiPerGruppoByNomeCognome",
        data: {
          "nomeComponente": $("#ricercaComponentiGruppoModal #nomeComponente").val(),
          "cognomeComponente": $("#ricercaComponentiGruppoModal #cognomeComponente").val(),
        },
        success: function(response) {spinnerShowOff();
          gestisciChiamataCercaComponentiPerGruppo(response);
        },
        error: function(xhr, ajaxOptions, thrownError) {
          spinnerShowOff();
          $("#modalGenericGestioneGruppi #messaggio").text("Si e' verificato un errore: " + xhr.status);
          $("#ricercaComponentiGruppoModal").modal('hide');
          $("#modalGenericGestioneGruppi").modal();
         }
      });
}

function gestisciChiamataCercaComponentiPerGruppo(response){
      if (response.result == true) {
            componentiEstrattiList = response.personalePlusFullList;
               const container = $("#listaComponentiGruppoTrovati");
               container.html(""); // pulizia

               if (!componentiEstrattiList || componentiEstrattiList.length === 0) {
                   container.append('<div class="col-12 text-danger">Nessun componente trovato.</div>');
                   return;
               }

                componentiEstrattiList.forEach((componente, index) => {
                  let card =  creaCardComponenteSuRicercaComponentiGruppoModal(componente, index);
                  container.append(card);
               });
      } else {
            $("#modalGenericGestioneGruppi #messaggio").text(response.descrizioneErrore);
            $("#modalGenericGestioneGruppi").modal();
      }
}


function creaCardComponenteSuRicercaComponentiGruppoModal(componente, index){
     let nomeCompleto = `${componente.nome?.trim() || ""} ${componente.cognome?.trim() || ""}`;
     let dataNascita = componente.dataNasc?.split("T")[0] || "-";
     let regione = componente.regione?.trim() || "-";
     let codFis = componente.codFis || "-";
     let matr = componente.matrAnag || "-";

    let cardComponente =  costruisciCardHtmlComponentePostRicerca(nomeCompleto, dataNascita, regione, codFis, matr,index,componente);
    return cardComponente;

}


function costruisciCardHtmlComponentePostRicerca(nomeCompleto, dataNascita, regione, codFis, matr,index,componente){
    let card = `
    <div class="mb-4 pb-3">
      <div class="d-flex align-items-start"> <!-- cambio qui -->
        <input class="form-check-input me-3" type="radio" name="componenteSelezionato"
               id="componente_${index}" value="${matr}"
               style="width: 18px; height: 18px; margin-top: 0.35rem;">
        <div class="w-100">
          <label class="form-check-label fw-bold mb-2 d-block" for="componente_${index}" style="font-size: 1.2rem;">
            ${nomeCompleto}
          </label>
          <div>
            <div>Codice Fiscale: <strong>${codFis}</strong></div>
            <div>Matricola: ${matr}</div>
            <div>Regione: ${regione}</div>
            <div>Data di Nascita: ${dataNascita}</div>
          </div>
        </div>
      </div>
      <hr style="border-top: 1px solid #0073e6;" />
    </div>`;
    return card;
}


function resetRicercaComponentiGruppoModal(){
  // Svuota la variabile globale
  componentiEstrattiList = [];

  // Svuota i campi input
  $("#ricercaComponentiGruppoModal #nomeComponente").val('');
  $("#ricercaComponentiGruppoModal #cognomeComponente").val('');

  // Svuota l'HTML dei risultati
  $("#listaComponentiGruppoTrovati").html('');
}


function associaComponenteSelezionatoAlGruppo(componentiEstrattiList,componentiListAssociatiAlGruppo){
  let idSelezionato = $('input[name="componenteSelezionato"]:checked').val();
  if (!idSelezionato) return;

  let nuovoComponente = componentiEstrattiList.find(componente => componente.matrAnag === idSelezionato);
  if (!nuovoComponente) return;

  if (!componentiListAssociatiAlGruppo) {
    componentiListAssociatiAlGruppo = [];
  }

  let giàPresente = verificaSeComponenteGiaAssociatoAlGruppo(componentiListAssociatiAlGruppo,nuovoComponente);
   $("#ricercaComponentiGruppoModal").modal("hide");
  if (giàPresente) {
    // Mostra messaggio nella modale di gestione gruppi
    $("#modalGenericGestioneGruppi #messaggio").text("Componente già presente nel gruppo !");
    $("#modalGenericGestioneGruppi").modal();
  } else if (!giàPresente) {
    componentiListAssociatiAlGruppo.push(nuovoComponente);
    aggiornaListaComponentiNelGruppo(componentiListAssociatiAlGruppo);
    $("#modificaGruppoModal").modal();
  }
}


function verificaSeComponenteGiaAssociatoAlGruppo(componentiListAssociatiAlGruppo,nuovoComponente){
  let codiceFiscaleNuovoComponente = nuovoComponente.codiceFiscale ?? nuovoComponente.codFis;
  let flagPresente = componentiListAssociatiAlGruppo.some(componente => {
        let codiceFiscaleEsistente = componente.codiceFiscale ?? componente.codFis;
        if(codiceFiscaleEsistente == codiceFiscaleNuovoComponente){
           return true;
        }else{
           return false;
        }
    });
    return flagPresente;
}


function aggiornaListaComponentiNelGruppo(componentiListAssociatiAlGruppo) {
  const container = $("#listaComponentiPerGruppo");
  container.html("");

  if (!componentiListAssociatiAlGruppo || componentiListAssociatiAlGruppo.length === 0) {
    container.append('<div class="text-muted">Nessun componente associato</div>');
    return;
  }

  componentiListAssociatiAlGruppo.forEach((c, index) => {
    let cardDelComponente = creaComponenteCardNellaSezioneDiModificaGruppoModal(c, index);
    container.append(cardDelComponente);
  });
}


function creaComponenteCardNellaSezioneDiModificaGruppoModal(componente, index){
    let nomeComponente = "";
    let cognomeComponente = "";
    let regioneComponente = "";
    let codiceFiscaleComponente = "";
    let matricolaComponente = "";
    let dataNascitaComponente = "";

    nomeComponente = componente.nome?.trim() || "";
    cognomeComponente = componente.cognome?.trim() || "";
    regioneComponente = componente.regione?.trim() || "-";

    codiceFiscaleComponente = componente.codFis || componente.codiceFiscale || "-";
    matricolaComponente = componente.matrAnag || componente.matricolaAnagrafica || "-";
    let rawDataNascita = componente.dataNasc || componente.dataNascita;
    if(rawDataNascita != null && rawDataNascita != undefined){
      dataNascitaComponente = rawDataNascita ? rawDataNascita.split("T")[0] : "-";
    }
    let card = costruisciCardHtmlDelComponente(nomeComponente, cognomeComponente, codiceFiscaleComponente, matricolaComponente, regioneComponente, dataNascitaComponente);
    return card;
}


function costruisciCardHtmlDelComponente(nomeComponente, cognomeComponente, codiceFiscaleComponente, matricolaComponente, regioneComponente, dataNascitaComponente){
    let componenteCard = $(`
      <div class="card mb-3 p-3 shadow-sm border-left border-primary componente-card" data-matr="${matricolaComponente}">
        <div class="row align-items-center">
          <div class="col-md-10">
            <h6 class="mb-2 font-weight-bold">${nomeComponente} ${cognomeComponente}</h6>
            <div>Codice Fiscale: <strong>${codiceFiscaleComponente}</strong></div>
            <div>Matricola: ${matricolaComponente}</div>
            <div>Regione: ${regioneComponente}</div>
            <div>Data di Nascita: ${dataNascitaComponente}</div>
          </div>
          <div class="col-md-2 text-center">
            <button type="button" class="btn btn-danger btn-sm btn-rimuovi-componente" data-matr="${matricolaComponente}">
              <span class="it-close"></span> Rimuovi
            </button>
          </div>
        </div>
      </div>
    `);
    return componenteCard;
}


function rimuoviComponenteDalGruppo(matricolaComponenteDaRimuovere, componentiListAssociatiAlGruppo, pulsanteRimuoviComponente) {
  const target = String(matricolaComponenteDaRimuovere).trim();

  // Trova l'indice dell'elemento da rimuovere
  const index = componentiListAssociatiAlGruppo.findIndex(c =>
    String(c.matrAnag ?? c.matricolaAnagrafica ?? "").trim() === target
  );

  // Se trovato, rimuovi dall'array originale
  if (index !== -1) {
    componentiListAssociatiAlGruppo.splice(index, 1);
  }

  // Rimuove la card dal DOM
  $(pulsanteRimuoviComponente).closest(".componente-card").remove();

  // Se lista vuota, mostra messaggio
  if (componentiListAssociatiAlGruppo.length === 0) {
    $("#listaComponentiPerGruppo").html('<div class="text-muted">Nessun componente associato</div>');
  }
}



function apriRicercaReferentiGruppoModal(){
            $("#ricercaReferentiGruppoModal #titolo").text("Cerca e Seleziona i referenti del gruppo");
            $("#modificaGruppoModal").modal("hide");
            $("#ricercaReferentiGruppoModal").modal();
}

function verificaCampiObbligatoriPerRicercaReferenti(){
      let nomeReferente = $("#ricercaReferentiGruppoModal #nomeReferente").val();
      let cognomeReferente = $("#ricercaReferentiGruppoModal #cognomeReferente").val();
      if((nomeReferente == null || nomeReferente == "") && (cognomeReferente == null || cognomeReferente == "")){
        mostraMessaggioCampiObbligatoriPerReferenti();
        return false;
      }
      return true;
}

function mostraMessaggioCampiObbligatoriPerReferenti(){
   $("#modalGenericGestioneGruppi #messaggio").text("Campi per Referente : [Nome e Cognome] sono Obbligatori !");
   $("#modalGenericGestioneGruppi").modal();
   $("#ricercaReferentiGruppoModal").modal("hide");
}



function cercaReferentiPerGruppoByNomeCognome(){
      spinnerShowOn();
      $.ajax({
        type: "POST",
        url: CONTEXT_PATH + "/personalePlusFull/cercaReferentiPerGruppoByNomeCognome",
        data: {
          "nomeReferente": $("#ricercaReferentiGruppoModal #nomeReferente").val(),
          "cognomeReferente": $("#ricercaReferentiGruppoModal #cognomeReferente").val(),
        },
        success: function(response) {spinnerShowOff();
          gestisciChiamataCercaReferentiPerGruppo(response);
        },
        error: function(xhr, ajaxOptions, thrownError) {
          spinnerShowOff();
          $("#modalGenericGestioneGruppi #messaggio").text("Si e' verificato un errore: " + xhr.status);
          $("#ricercaReferentiGruppoModal").modal('hide');
          $("#modalGenericGestioneGruppi").modal();
         }
      });
}

// DA MODIFICARE E SISTEMARE PER I REFERENTI RESTITUITI E DA INSERIRE DENTRO L APPOSITA SEZIONE
function gestisciChiamataCercaReferentiPerGruppo(response){
      if (response.result == true) {
            referentiEstrattiList = response.referentiPlusFullList;
               const container = $("#listaReferentiGruppoTrovati");
               container.html(""); // pulizia

               if (!referentiEstrattiList || referentiEstrattiList.length === 0) {
                   container.append('<div class="col-12 text-danger">Nessun referente trovato.</div>');
                   return;
               }

                referentiEstrattiList.forEach((referente, index) => {
                let cardReferente = creaCardReferenteSuRicercaReferentiGruppoModal(referente,index);
                container.append(cardReferente);
               });
      } else {
            $("#modalGenericGestioneGruppi #messaggio").text(response.descrizioneErrore);
            $("#modalGenericGestioneGruppi").modal();
      }
}


function creaCardReferenteSuRicercaReferentiGruppoModal(referente,index){
       let nomeCompleto = `${referente.nome?.trim() || ""} ${referente.cognome?.trim() || ""}`;
       let dataNascita = referente.dataNasc?.split("T")[0] || "-";
       let regione = referente.regione?.trim() || "-";
       let codFis = referente.codFis || "-";
       let matr = referente.matrAnag || "-";
       let card  = costruisciCardHtmlReferentePostRicerca(nomeCompleto,dataNascita,regione,codFis,matr,index,referente);
       return card;
}


function costruisciCardHtmlReferentePostRicerca(nomeCompleto,dataNascita,regione,codFis,matr,index,referente){
       let referenteCard = `
       <div class="mb-4 pb-3">
         <div class="d-flex align-items-start">
           <input class="form-check-input me-3" type="radio" name="referenteSelezionato"
                  id="referente_${index}" value="${matr}"
                  style="width: 18px; height: 18px; margin-top: 0.35rem;">
           <div class="w-100">
             <label class="form-check-label fw-bold mb-2 d-block" for="referente{index}" style="font-size: 1.2rem;">
               ${nomeCompleto}
             </label>
             <div>
               <div>Codice Fiscale: <strong>${codFis}</strong></div>
               <div>Matricola: ${matr}</div>
               <div>Regione: ${regione}</div>
               <div>Data di Nascita: ${dataNascita}</div>
             </div>
           </div>
         </div>
         <hr style="border-top: 1px solid #0073e6;" />
       </div>`;
       return referenteCard;
}


function associaReferenteSelezionatoAlGruppo(referentiEstrattiList){
  let idSelezionato = $('input[name="referenteSelezionato"]:checked').val();
  if (!idSelezionato) return;

  let nuovoReferente = referentiEstrattiList.find(referente => referente.matrAnag === idSelezionato);
  if (!nuovoReferente) return;

  let codiceFiscaleNuovoReferente = nuovoReferente.codiceFiscale ?? nuovoReferente.codFis;

  if (!referentiListAssociatiAlGruppo) {

  }

  let giàPresente = verificaSeReferenteGiaAssociatoAlGruppo(referentiListAssociatiAlGruppo, codiceFiscaleNuovoReferente);
  $("#ricercaReferentiGruppoModal").modal("hide");

    if (giàPresente) {
      // Mostra messaggio nella modale di gestione gruppi
      $("#modalGenericGestioneGruppi #messaggio").text("Referente già presente nel gruppo !");
      $("#modalGenericGestioneGruppi").modal();
    } else if (!giàPresente) {
      referentiListAssociatiAlGruppo.push(nuovoReferente);
      aggiornaListaReferentiNelGruppo(referentiListAssociatiAlGruppo);
      $("#modificaGruppoModal").modal();
    }
}


function verificaSeReferenteGiaAssociatoAlGruppo(referentiListAssociatiAlGruppo, codiceFiscaleNuovoReferente){
  let flagPresente = referentiListAssociatiAlGruppo.some(referente => {
          let codiceFiscaleEsistente = referente.codiceFiscale ?? referente.codFis;
          if(codiceFiscaleEsistente == codiceFiscaleNuovoReferente){
             return true;
          }else{
             return false;
          }
      });
  return flagPresente;
}

function aggiornaListaReferentiNelGruppo(referentiListAssociatiAlGruppo) {
  const container = $("#listaReferentiGruppo");
  container.html("");

  if (!referentiListAssociatiAlGruppo || referentiListAssociatiAlGruppo.length === 0) {
    container.append('<div class="text-muted">Nessun Referente associato</div>');
    return;
  }

  referentiListAssociatiAlGruppo.forEach((r, index) => {
    let card = creaReferenteCardNellaSezioneDiModificaGruppoModal(r, index);
    container.append(card);
  });
}


function creaReferenteCardNellaSezioneDiModificaGruppoModal(referente, index){
    let nomeReferente = "";
    let cognomeReferente = "";
    let regioneReferente = "";
    let matricolaReferente = "";
    let codiceFiscaleReferente = "";
    let dataNascitaReferente = "";

    nomeReferente = referente.nome?.trim() || "";
    cognomeReferente = referente.cognome?.trim() || "";
    regioneReferente = referente.regione?.trim() || "-";

    codiceFiscaleReferente = referente.codFis || referente.codiceFiscale || "-";
    matricolaReferente = referente.matrAnag || referente.matricolaAnagrafica || "-";
    let rawDataNascita = referente.dataNasc || referente.dataNascita;
    if(rawDataNascita != null && rawDataNascita != undefined){
        dataNascitaReferente = rawDataNascita ? rawDataNascita.split("T")[0] : "-";
    }

    let cardReferente = costruisciCardHtmlDelReferente(nomeReferente, cognomeReferente, regioneReferente, codiceFiscaleReferente, matricolaReferente, dataNascitaReferente);
    return cardReferente;
}


function costruisciCardHtmlDelReferente(nomeReferente, cognomeReferente, regioneReferente, codiceFiscaleReferente, matricolaReferente, dataNascitaReferente){
    let referenteCard = $(`
      <div class="card mb-3 p-3 shadow-sm border-left border-primary referente-card" data-matr="${matricolaReferente}">
        <div class="row align-items-center">
          <div class="col-md-10">
            <h6 class="mb-2 font-weight-bold">${nomeReferente} ${cognomeReferente}</h6>
            <div>Codice Fiscale: <strong>${codiceFiscaleReferente}</strong></div>
            <div>Matricola: ${matricolaReferente}</div>
            <div>Regione: ${regioneReferente}</div>
            <div>Data di Nascita: ${dataNascitaReferente}</div>
          </div>
          <div class="col-md-2 text-center">
            <button type="button" class="btn btn-danger btn-sm btn-rimuovi-referente" data-matr="${matricolaReferente}">
              <span class="it-close"></span> Rimuovi
            </button>
          </div>
        </div>
      </div>
    `);
    return referenteCard;
}


function rimuoviReferenteDalGruppo(matricolaReferenteDaRimuovere, referentiListAssociatiAlGruppo, pulsanteRimuoviReferente){

  const target = String(matricolaReferenteDaRimuovere).trim();

  // Trova l'indice del referente da rimuovere
  const index = referentiListAssociatiAlGruppo.findIndex(r =>
    String(r.matrAnag ?? r.matricolaAnagrafica ?? "").trim() === target
  );

  // Se trovato, rimuovi dall'array originale
  if (index !== -1) {
    referentiListAssociatiAlGruppo.splice(index, 1);
  }

  // Rimuovi la card dal DOM
  $(pulsanteRimuoviReferente).closest(".referente-card").remove();

  // Se lista vuota, mostra messaggio
  if (referentiListAssociatiAlGruppo.length === 0) {
    $("#listaReferentiGruppo").html('<div class="text-muted">Nessun referente associato</div>');
  }
}


function resetRicercaReferentiGruppoModal(){
  // Svuota la variabile globale
  referentiEstrattiList = [];

  // Svuota i campi input
  $("#ricercaReferentiGruppoModal #nomeReferente").val('');
  $("#ricercaReferentiGruppoModal #cognomeReferente").val('');

  // Svuota l'HTML dei risultati
  $("#listaReferentiGruppoTrovati").html('');
}


function chiudiModaleDiRicercaReferentiGruppo(){
   $("#ricercaReferentiGruppoModal").modal("hide");
   $("#modificaGruppoModal").modal();
}


function resetModaleModificaGruppo(){
    $("#modificaGruppoModal #nomeGruppo").val("");
    $("#modificaGruppoModal #emailGruppo").val("");
    $("#modificaGruppoModal #listaComponentiPerGruppo").html("");
    $("#modificaGruppoModal #listaReferentiGruppo").html("");
    componentiEstrattiList = [];
    componentiListAssociatiAlGruppo = [];
    referentiEstrattiList = [];
    referentiListAssociatiAlGruppo = [];
}


function controlloSuiCampiObbligatori(){
    let nomeGruppo= $("#modificaGruppoModal #nomeGruppo").val();
    let emailGruppo = $("#modificaGruppoModal #emailGruppo").val();

    if(nomeGruppo == null || nomeGruppo == "" ||
       emailGruppo == null || emailGruppo == ""){
          mostraMessaggioDiErrorePerCampiObbligatori();
          return false;
       }

    return true;
}

function mostraMessaggioDiErrorePerCampiObbligatori(){
    $("#modalGenericGestioneGruppi #messaggio").html("Errore: Compilare tutti i campi obbligatori.");
    $("#modificaGruppoModal").modal("hide");
    $("#modalGenericGestioneGruppi").modal();
    return;
}



function apriModaleConfermaSalvaGruppoInCreazione(){
    $("#modalConfirmSalvaGruppoInCreazione #messaggio").text("Si desidera procedere al salvataggio?");
    $("#modalConfirmSalvaGruppoInCreazione").modal();
    $("#modificaGruppoModal").modal("hide");
}

function chiudiModaleConfermaSalvaGruppoInCreazione(){
    $("#modalConfirmSalvaGruppoInCreazione").modal("hide");
    $("#modificaGruppoModal").modal("show");
}


function apriModaleConfermaSalvaGruppoInModifica(){
    $("#modalConfirmSalvaGruppoInModifica #messaggio").text("Si desidera procedere alla modifica del Gruppo?");
    $("#modalConfirmSalvaGruppoInModifica").modal();
    $("#modificaGruppoModal").modal("hide");
}

function chiudiModaleConfermaSalvaGruppoInModifica(){
    $("#modalConfirmSalvaGruppoInModifica").modal("hide");
    $("#modificaGruppoModal").modal("show");
}


function salvaGruppoInCreazione(){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/gruppoDiLavoro/salvaGruppoInCreazione",
      data: {
        "nomeGruppo": $("#modificaGruppoModal #nomeGruppo").val(),
        "emailGruppo": $("#modificaGruppoModal #emailGruppo").val(),
        "listaComponentiGruppo": JSON.stringify(componentiListAssociatiAlGruppo),
        "listaReferentiGruppo": JSON.stringify(referentiListAssociatiAlGruppo)
      },
      success: function(response) {
        spinnerShowOff();
        gestisciSalvaGruppoInCreazione(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
      }
    });
}


function gestisciSalvaGruppoInCreazione(response) {
    let messaggioSalvaGruppo = "";
    if (response.result == true) {
      mostraMessaggioSalvaGruppoInCreazioneOk();
    }else{
      mostraMessaggioSalvaGruppoInCreazioneKo();
    }
}


function mostraMessaggioSalvaGruppoInCreazioneOk(){
      messaggioSalvaGruppo = "Salvataggio Gruppo completato con Successo!";
      $("#modalGenericGestioneGruppi #messaggio").text(messaggioSalvaGruppo);
      $("#modalConfirmSalvaGruppoInCreazione").modal("hide");
      $("#modificaGruppoModal").modal("hide");
      $("#modalGenericGestioneGruppi").modal("show");
}


function mostraMessaggioSalvaGruppoInCreazioneKo(){
      $("#modalGenericGestioneGruppi #messaggio").text("Si e' verificato un errore durante il salvataggio ! ");
      $("#modalGenericGestioneGruppi").modal();
}


function resetFiltroRicercaGruppi(){
  $("#ricercaGruppi #idNomeGruppo").val('');
  $("#ricercaGruppi #idEmailGruppo").val('');
  $("#ricercaGruppi #idReferenteGruppo").val('');
}


function estraiGruppoDaModificareById(idGruppoDaModificare){
          spinnerShowOn();
          $.ajax({
            type: "POST",
            url: CONTEXT_PATH + "/gruppoDiLavoro/estraiGruppoDaModificareById",
            data: {
              "idGruppoDaModificare": idGruppoDaModificare
            },
            success: function(response) {
              gestisciEstraiGruppoConContenutoDaModificare(response);
              spinnerShowOff();
            },
            error: function(xhr, ajaxOptions, thrownError) {
              spinnerShowOff();
              $("#modalGenericGestioneGruppi #messaggio").text("Si e' verificato un errore: " + xhr.status);
              $("#modalConfirmEstraiGantt").modal('hide');
              $("#modalGenericGestioneGruppi").modal();
             }
          });
}



function gestisciEstraiGruppoConContenutoDaModificare(response){
       let classeTesto = "";
       let testoBadge = "";
      if (response.result == true) {
           let gruppoEstratto = response.gruppoConContenutoDaModificare;
           if(gruppoEstratto != null && gruppoEstratto.gruppoDTO != null){
               popolaCampiSuModificaGruppoModal(gruppoEstratto);
           }
       // Mostra modale ()modificaGruppoModalO
       $("#modificaGruppoModal").modal("show");
      } else {
            $("#modalGenericGestioneGruppi #messaggio").text(response.descrizioneErrore);
            $("#modalGenericGestioneGruppi").modal();
      }
}


function popolaCampiSuModificaGruppoModal(gruppoEstratto){
        // Setta titolo modale
        $("#modificaGruppoModal #titolo").text("Modifica Gruppo");

        // Setta nome e mail nei campi input
        $("#modificaGruppoModal #nomeGruppo").val(gruppoEstratto.gruppoDTO.nome || '');
        $("#modificaGruppoModal #emailGruppo").val(gruppoEstratto.gruppoDTO.mail || '');

        // Popolo dinamicamente la lista dei componenti e dei referenti (chiamando le apposite funzioni)
        componentiListAssociatiAlGruppo = [];
        componentiListAssociatiAlGruppo = gruppoEstratto.componenteDTOList || [];
        aggiornaListaComponentiNelGruppo(componentiListAssociatiAlGruppo);

        referentiListAssociatiAlGruppo = [];
        referentiListAssociatiAlGruppo = gruppoEstratto.referenteDTOList || [];
        aggiornaListaReferentiNelGruppo(referentiListAssociatiAlGruppo);
}


function salvaGruppoInModifica(idGruppoDaModificare){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/gruppoDiLavoro/salvaGruppoInModifica",
      data: {
        "idGruppoDaModificare": idGruppoDaModificare,
        "nomeGruppo": $("#modificaGruppoModal #nomeGruppo").val(),
        "emailGruppo": $("#modificaGruppoModal #emailGruppo").val(),
        "listaComponentiGruppo": JSON.stringify(componentiListAssociatiAlGruppo),
        "listaReferentiGruppo": JSON.stringify(referentiListAssociatiAlGruppo)
      },
      success: function(response) {
        spinnerShowOff();
        gestisciSalvaGruppoInModifica(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
      }
    });
}

function gestisciSalvaGruppoInModifica(response) {
    let messaggioSalvaGruppo = "";
    if (response.result == true) {
      mostraMessaggioSalvaGruppoInModificaOk();
    }else{
      mostraMessaggioSalvaGruppoInModificaKo();
    }
}


function mostraMessaggioSalvaGruppoInModificaOk(){
      messaggioSalvaGruppo = "Aggiornamento Gruppo completato con Successo!";
      $("#modalGenericGestioneGruppi #messaggio").text(messaggioSalvaGruppo);
      $("#modalConfirmSalvaGruppoInModifica").modal("hide");
      $("#modificaGruppoModal").modal("hide");
      $("#modalGenericGestioneGruppi").modal("show");
}


function mostraMessaggioSalvaGruppoInModificaKo(){
      $("#modalGenericGestioneGruppi #messaggio").text("Si e' verificato un errore durante il salvataggio ! ");
      $("#modalGenericGestioneGruppi").modal();
}


function trovaSpecificoGruppo(gruppiEstrattiList, idGruppo){
    let gruppoTrovato;
    if (gruppiEstrattiList != null) {
      gruppiEstrattiList.forEach((item) => {
        if (item.gruppoDTO.id == idGruppo) {
          gruppoTrovato = item;
        }
      });
    }
    return gruppoTrovato;
}


function apriDettaglioGruppoModal(gruppo){
    settaModaleDiDettaglioGruppo(gruppo);
    $("#dettaglioGruppoModal").modal("show");
}


function settaModaleDiDettaglioGruppo(gruppo) {
    // Titolo
    creaSezioneInformazioniGeneraliDelGruppo(gruppo);

    // Componenti inseriti dinamicamente nella sezione della pagina con [id=listaComponentiDettaglio]
    creaSezioneElencoDeiComponentiDelGruppo(gruppo);

    // Referenti inseriti dinamicamente nella sezione della pagina con [id=listaReferentiDettaglio]
    creaSezioneElencoDeiReferentiDelGruppo(gruppo);
}


function creaSezioneInformazioniGeneraliDelGruppo(gruppo){
    $("#nomeGruppoDettaglio").text(gruppo.gruppoDTO.nome ?? "-");
    document.getElementById("mailGruppoDettaglio").innerHTML = `
      <span style="font-size: 1.5rem;">
        <strong style="color: #000000;">Indirizzo Mail :</strong>
        <strong style="color: #8B0000;">${gruppo.gruppoDTO.mail?.trim() ?? "-"}</strong>
      </span>
    `;
}


function creaSezioneElencoDeiComponentiDelGruppo(gruppo){
    let htmlComponenti = "";
    if (gruppo.componenteDTOList && gruppo.componenteDTOList.length > 0) {
        gruppo.componenteDTOList.forEach(componente => {
            htmlComponenti += `
                <p>
                    <strong>Nome:</strong> ${componente.nome?.trim() ?? "-"}<br>
                    <strong>Cognome:</strong> ${componente.cognome?.trim() ?? "-"}<br>
                    <strong>Codice Fiscale:</strong> ${componente.codiceFiscale ?? "-"}
                </p><hr>`;
        });
    } else {
        htmlComponenti = "<p class='text-muted fst-italic text-center'>Nessun componente associato al gruppo</p>";
    }
    $("#listaComponentiDettaglio").html(htmlComponenti);
}


function creaSezioneElencoDeiReferentiDelGruppo(gruppo){
    let htmlReferenti = "";
    if (gruppo.referenteDTOList && gruppo.referenteDTOList.length > 0) {
        gruppo.referenteDTOList.forEach(referente => {
            htmlReferenti += `
                <p>
                    <strong>Nome:</strong> ${referente.nome?.trim() ?? "-"}<br>
                    <strong>Cognome:</strong> ${referente.cognome?.trim() ?? "-"}<br>
                    <strong>Codice Fiscale:</strong> ${referente.codiceFiscale ?? "-"}
                </p><hr>`;
        });
    } else {
        htmlReferenti = "<p class='text-muted fst-italic text-center'>Nessun referente associato al gruppo</p>";
    }
    $("#listaReferentiDettaglio").html(htmlReferenti);
}


function apriModaleDettaglioComponentiReferentiGruppo(gruppo){
    settaCampiDettaglioComponentiReferentiGruppoModal(gruppo);
    $("#dettaglioComponentiReferentiGruppoModal").modal("show");
}


function settaCampiDettaglioComponentiReferentiGruppoModal(gruppo) {
  $("#nomeGruppoComponentiReferenti").text(gruppo.gruppoDTO?.nome?.trim().toUpperCase() ?? "-");
  // Informazioni su elenco dei Componenti
  let htmlComponenti = creaSezioneInformazioniSuiComponentiDelGruppo(gruppo);

  // Informazioni su elenco dei Referenti
   let htmlReferenti = creaSezioneInformazioniSuiReferentiDelGruppo(gruppo);

   let htmlFinale = unisciLeDueSezioniComponentiReferenti(htmlComponenti,htmlReferenti);

   $("#listaPersonaleGruppo").html(htmlFinale);
}


function creaSezioneInformazioniSuiComponentiDelGruppo(gruppo){
  let htmlComponenti = "";
  if (gruppo.componenteDTOList?.length > 0) {
    for (let i = 0; i < gruppo.componenteDTOList.length; i += 2) {
      const isRigaDispari = (i + 1 >= gruppo.componenteDTOList.length);
      const alignClass = isRigaDispari ? "justify-content-start" : "justify-content-center";

      htmlComponenti += `<div class="d-flex flex-wrap ${alignClass} mb-4">`;

      const comp1 = gruppo.componenteDTOList[i];
      htmlComponenti += `
        <div class="gruppo-card" style="width: 45%; min-width: 350px; margin: 0 10px;">
          <div class="card shadow-sm border border-secondary h-100">
            <div class="card-body">
              <p class="mb-1"><strong>Nome:</strong> ${comp1.nome?.trim() ?? "-"}</p>
              <p class="mb-1"><strong>Cognome:</strong> ${comp1.cognome?.trim() ?? "-"}</p>
              <p class="mb-1"><strong>Codice Fiscale:</strong> ${comp1.codiceFiscale ?? "-"}</p>
              <p class="mb-1"><strong>Regione:</strong> ${comp1.regione?.trim() ?? "-"}</p>
              <p class="mb-1"><strong>Email:</strong> ${comp1.indirizzoEmail ?? "-"}</p>
              <p class="mb-1"><strong>Telefono:</strong> ${comp1.telefono ?? "-"}</p>
            </div>
          </div>
        </div>`;

      if (i + 1 < gruppo.componenteDTOList.length) {
        const comp2 = gruppo.componenteDTOList[i + 1];
        htmlComponenti += `
          <div class="gruppo-card" style="width: 45%; min-width: 350px; margin: 0 10px;">
            <div class="card shadow-sm border border-secondary h-100">
              <div class="card-body">
                <p class="mb-1"><strong>Nome:</strong> ${comp2.nome?.trim() ?? "-"}</p>
                <p class="mb-1"><strong>Cognome:</strong> ${comp2.cognome?.trim() ?? "-"}</p>
                <p class="mb-1"><strong>Codice Fiscale:</strong> ${comp2.codiceFiscale ?? "-"}</p>
                <p class="mb-1"><strong>Regione:</strong> ${comp2.regione?.trim() ?? "-"}</p>
                <p class="mb-1"><strong>Email:</strong> ${comp2.indirizzoEmail ?? "-"}</p>
                <p class="mb-1"><strong>Telefono:</strong> ${comp2.telefono ?? "-"}</p>
              </div>
            </div>
          </div>`;
      }

      htmlComponenti += `</div>`;
    }
  } else {
    htmlComponenti = `<div class="text-center text-muted fst-italic w-100">Nessun componente associato al gruppo</div>`;
  }
    return htmlComponenti;
}


function creaSezioneInformazioniSuiReferentiDelGruppo(gruppo){
  let htmlReferenti = "";
  if (gruppo.referenteDTOList?.length > 0) {
    for (let i = 0; i < gruppo.referenteDTOList.length; i += 2) {
      const isRigaDispari = (i + 1 >= gruppo.referenteDTOList.length);
      const alignClass = isRigaDispari ? "justify-content-start" : "justify-content-center";

      htmlReferenti += `<div class="d-flex flex-wrap ${alignClass} mb-4">`;

      const ref1 = gruppo.referenteDTOList[i];
      htmlReferenti += `
        <div class="gruppo-card" style="width: 45%; min-width: 350px; margin: 0 10px;">
          <div class="card shadow-sm border border-secondary h-100">
            <div class="card-body">
              <p class="mb-1"><strong>Nome:</strong> ${ref1.nome?.trim() ?? "-"}</p>
              <p class="mb-1"><strong>Cognome:</strong> ${ref1.cognome?.trim() ?? "-"}</p>
              <p class="mb-1"><strong>Codice Fiscale:</strong> ${ref1.codiceFiscale ?? "-"}</p>
              <p class="mb-1"><strong>Regione:</strong> ${ref1.regione?.trim() ?? "-"}</p>
              <p class="mb-1"><strong>Email:</strong> ${ref1.indirizzoEmail ?? "-"}</p>
              <p class="mb-1"><strong>Telefono:</strong> ${ref1.telefono ?? "-"}</p>
            </div>
          </div>
        </div>`;

      if (i + 1 < gruppo.referenteDTOList.length) {
        const ref2 = gruppo.referenteDTOList[i + 1];
        htmlReferenti += `
          <div class="gruppo-card" style="width: 45%; min-width: 350px; margin: 0 10px;">
            <div class="card shadow-sm border border-secondary h-100">
              <div class="card-body">
                <p class="mb-1"><strong>Nome:</strong> ${ref2.nome?.trim() ?? "-"}</p>
                <p class="mb-1"><strong>Cognome:</strong> ${ref2.cognome?.trim() ?? "-"}</p>
                <p class="mb-1"><strong>Codice Fiscale:</strong> ${ref2.codiceFiscale ?? "-"}</p>
                <p class="mb-1"><strong>Regione:</strong> ${ref2.regione?.trim() ?? "-"}</p>
                <p class="mb-1"><strong>Email:</strong> ${ref2.indirizzoEmail ?? "-"}</p>
                <p class="mb-1"><strong>Telefono:</strong> ${ref2.telefono ?? "-"}</p>
              </div>
            </div>
          </div>`;
      }

      htmlReferenti += `</div>`;
    }
  } else {
    htmlReferenti = `<div class="text-center text-muted fst-italic w-100">Nessun referente associato al gruppo</div>`;
  }
  return htmlReferenti;
}


function unisciLeDueSezioniComponentiReferenti(htmlComponenti,htmlReferenti){
  let htmlFinale = `
    <div class="border-top border-primary border-2 pt-3 mb-4">
      <h6 class="text-center text-primary fw-bold mb-3">COMPONENTI</h6>
      ${htmlComponenti}
    </div>
    <div class="border-top border-primary border-2 pt-3">
      <h6 class="text-center text-primary fw-bold mb-3">REFERENTI</h6>
      ${htmlReferenti}
    </div>
  `;
  return htmlFinale;
}


function apriModaleConfermaEliminaGruppo(){
    $("#modalConfirmEliminaGruppo #messaggio").text("Si desidera procedere ad Eliminare il Gruppo?");
    $("#modalConfirmEliminaGruppo").modal();
    $("#modificaGruppoModal").modal("hide");
}


function eliminaInteroGruppo(gruppoDaEliminare){
    spinnerShowOn();
    $.ajax({
      type: "POST",
      url: CONTEXT_PATH + "/gruppoDiLavoro/eliminaInteroGruppo",
      data: {
        "gruppoConContenutoDTO": JSON.stringify(gruppoDaEliminare)
      },
      success: function(response) {
        spinnerShowOff();
        gestisciEliminaInteroGruppo(response);
      },
      error: function(xhr, ajaxOptions, thrownError) {
        spinnerShowOff();
      }
    });
}

function gestisciEliminaInteroGruppo(response) {
    let messaggioSalvaGruppo = "";
    if (response.result == true) {
      messaggioSalvaGruppo = "Gruppo eliminato con Successo!";
      $("#modalGenericGestioneGruppi #messaggio").text(messaggioSalvaGruppo);
      $("#modalConfirmEliminaGruppo").modal("hide");
      $("#modificaGruppoModal").modal("hide");
      $("#modalGenericGestioneGruppi").modal("show");
    }else{
      $("#modalGenericGestioneGruppi #messaggio").text("Si e' verificato un errore durante operazione di elimina ! ");
      $("#modalGenericGestioneGruppi").modal();
    }
}


function vaiAllaPaginaSuccessiva(numeroPagine){
    let value = document.getElementById("jumpToInput").value;
    if (isNumeric(value) && value > 0 && +value <= +numeroPagine) {
      paginaCorrente = +value;
      estraiGruppi();
    }
}


function scorriAllaPaginaSuccessiva(numeroTotalePagine){
    if (+paginaCorrente + 1 <= +numeroTotalePagine) {
      paginaCorrente = +paginaCorrente + 1;
      estraiGruppi();
    }
}

function selezionaElementiPerPagina(label){
    if (elementiPerPaginaSelezionati != label) {
      paginaCorrente = 1;
      elementiPerPaginaSelezionati = label;
      estraiGruppi();
    }
}

function vaiAllaPaginaPrecedente(){
    if (+paginaCorrente - 1 > 0) {
      paginaCorrente = +paginaCorrente - 1;
      estraiGruppi();
    }
}

  if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = {inizializzaPagina, generaTabellaDeiGruppiVuota, gestisciPaginazioneTabellaDeiGruppi, creaRigaDelSingoloGruppoInTabella,
    aggiungiGruppiEstrattiInTabella, creaStrutturaTabellaGruppi, caricaTabellaDeiGruppi, gestisciChiamataEstraiGruppi, estraiGruppi, resetModaleModificaGruppo,
    apriModalePerCreareUnNuovoGruppo, resetRicercaComponentiGruppoModal, apriModaleDiRicercaComponentiGruppo, chiudiModaleDiRicercaComponentiGruppo,
    mostraMessaggioCampiObbligatoriPerComponenti, verificaCampiObbligatoriPerRicercaComponenti, costruisciCardHtmlComponentePostRicerca,
    creaCardComponenteSuRicercaComponentiGruppoModal, gestisciChiamataCercaComponentiPerGruppo, cercaComponentiPerGruppoByNomeCognome,
    verificaSeComponenteGiaAssociatoAlGruppo, aggiornaListaComponentiNelGruppo, costruisciCardHtmlDelComponente, creaComponenteCardNellaSezioneDiModificaGruppoModal,
    associaComponenteSelezionatoAlGruppo, rimuoviComponenteDalGruppo, chiudiModalGenericGestioneGruppi, resetRicercaReferentiGruppoModal, apriRicercaReferentiGruppoModal,
    mostraMessaggioCampiObbligatoriPerReferenti, verificaCampiObbligatoriPerRicercaReferenti, costruisciCardHtmlReferentePostRicerca, creaCardReferenteSuRicercaReferentiGruppoModal,
    gestisciChiamataCercaReferentiPerGruppo, cercaReferentiPerGruppoByNomeCognome, verificaSeReferenteGiaAssociatoAlGruppo, costruisciCardHtmlDelReferente,
    creaReferenteCardNellaSezioneDiModificaGruppoModal, aggiornaListaReferentiNelGruppo, associaReferenteSelezionatoAlGruppo, rimuoviReferenteDalGruppo, chiudiModaleDiRicercaReferentiGruppo,
    apriModaleConfermaSalvaGruppoInCreazione, apriModaleConfermaSalvaGruppoInModifica, chiudiModaleConfermaSalvaGruppoInCreazione,
    chiudiModaleConfermaSalvaGruppoInModifica, mostraMessaggioSalvaGruppoInCreazioneKo, mostraMessaggioSalvaGruppoInCreazioneOk, gestisciSalvaGruppoInCreazione, salvaGruppoInCreazione,
    mostraMessaggioSalvaGruppoInModificaKo, mostraMessaggioSalvaGruppoInModificaOk, gestisciSalvaGruppoInModifica, salvaGruppoInModifica, popolaCampiSuModificaGruppoModal,
    gestisciEstraiGruppoConContenutoDaModificare, estraiGruppoDaModificareById, creaSezioneElencoDeiReferentiDelGruppo, creaSezioneElencoDeiComponentiDelGruppo,
    creaSezioneInformazioniGeneraliDelGruppo, settaModaleDiDettaglioGruppo, apriDettaglioGruppoModal, unisciLeDueSezioniComponentiReferenti,
    creaSezioneInformazioniSuiReferentiDelGruppo, creaSezioneInformazioniSuiComponentiDelGruppo, settaCampiDettaglioComponentiReferentiGruppoModal,
    apriModaleDettaglioComponentiReferentiGruppo, trovaSpecificoGruppo, apriModaleConfermaEliminaGruppo, gestisciEliminaInteroGruppo, eliminaInteroGruppo,
    mostraMessaggioDiErrorePerCampiObbligatori, controlloSuiCampiObbligatori, resetFiltroRicercaGruppi, gestisciEventiClickDeiGruppi, vaiAllaPaginaSuccessiva,
    scorriAllaPaginaSuccessiva, vaiAllaPaginaPrecedente, selezionaElementiPerPagina};
  }