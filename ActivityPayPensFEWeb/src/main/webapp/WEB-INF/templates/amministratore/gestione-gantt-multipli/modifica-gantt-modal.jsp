<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page contentType="text/html; charset=UTF-8" %>
<style type="text/css">
    #modificaGanttModal .marginBottomZero {
        margin-bottom: 0px!important;
    }
    #modificaGanttModal .form-group label.active{
        font-size: 1rem;
        padding: 0;
    }

    #modificaGanttModal .select-wrapper{
        border-bottom: 1px solid black;
    }


    #attivitaContainer, #gruppiContainer, #applicazioniContainer, #referentiContainer{
        display: flex;
        flex-direction: column;
        align-items: center; /* Centra orizzontalmente */
        justify-content: center; /* Centra verticalmente */
        text-align: center; /* Centra il testo interno */
    }

    #attivitaContainer h5,  #gruppiContainer h5, applicazioniContainer h5, referentiContainer h5 {
        text-transform: uppercase;   /* Testo maiuscolo */
        font-size: 1.2rem;          /* Dimensione del testo */
        font-weight: bold;          /* Grassetto */
        color: #06c;                /* Colore del testo */
        border-bottom: 2px solid #ccc;  /* Linea di separazione in basso */
        padding-bottom: 5px;        /* Spazio sotto il testo */
        margin-bottom: 10px;        /* Distanza dal contenuto sottostante */
    }

    .rowAttivita {
      background-color: #f8f9fa;
      transition: background-color 0.3s;
    }
    .rowAttivita:hover {
      background-color: #e9ecef;
    }

    .badge {
        display: inline-block;
        padding: 0.35em 0.75em;
        font-size: 0.85em;
        font-weight: 600;
        border-radius: 20px;
        color: #fff;
    }

    .badge-success {
        background-color: #28a745;
    }

    .badge-danger {
        background-color: #dc3545;
    }

    .badge-purple {
        background-color: #6f42c1;
    }

    .rowApplicazione, .rowReferente, .rowAttivita, .rowGruppo{
      background-color: #e7f3ff;
      transition: background-color 0.3s ease;
    }
    .rowApplicazione:hover, .rowReferente:hover, .rowAttivita:hover, .rowGruppo:hover{
      background-color: #d4e8f8;
    }

</style>
<script>
   var CONTEXT_PATH = '${pageContext.request.contextPath}';
</script>
<div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="modificaGanttModal" data-keyboard="false" data-backdrop="static">
   <div class="modal-dialog modal-lg" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 id="titolo" class="modal-title"></h5>
            <button class="close" type="button" aria-label="Close" onclick="$('#modificaGanttModal').modal('hide');" >
               <svg class="icon">
                  <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
               </svg>
            </button>
         </div>
         <div class="modal-body">
            <div class="form-row">
                <div class="form-group col-md-12">
                    <label class="font-weight-bold w-100 active">Nome <span class="asterisco">*</span></label>
                    <textarea type="textarea" id="nomeGanttModal" name="nomeGanttModal" class="form-control" rows="1" cols="50" placeholder="Inserire Nome"></textarea>
                </div>
            </div>
            <div class="form-row justify-content-center">
                <div class="form-group col-md-3">
                    <label class="font-weight-bold w-100 active" for="dataPubblicazioneGanttModal">Data Pubblicazione <span class="asterisco">*</span></label>
                    <input type="date" id="dataPubblicazioneGanttModal">
                </div> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
               <div class="form-group col-md-3">
                    <label class="font-weight-bold w-100 active" for="dataTestGanttModal">Data Test <span class="asterisco">*</span></label>
                    <input type="date" id="dataTestGanttModal" name="dataTestGanttModal">
               </div> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
               <div class="form-group col-md-3">
                   <label class="font-weight-bold w-100 active" for="dataProduzioneGanttModal">Data Produzione <span class="asterisco">*</span></label>
                   <input type="date" id="dataProduzioneGanttModal" name="dataProduzioneGanttModal">
               </div>
            </div>


            <div class="form-row justify-content-center">
                <div class="form-group col-md-4">
                    <label class="font-weight-bold w-100 active">Stato Gantt <span class="asterisco">*</span></label>
                         <div class="select-wrapper">
                               <select id="idSelectStatoGanttModal" class="form-control-plaintext btn">
                                    <option value="0">Seleziona lo Stato</option>
                                </select>
                         </div>
                </div>
                <div class="form-group col-md-4">
                   <label class="font-weight-bold w-100 active" for="prioritaGantt">Priorità del Gantt <span class="asterisco">*</span></label>
                   <div class="select-wrapper">
                     <select id="idSelectPrioritaGantt" name="prioritaGantt" class="form-control-plaintext btn" required>
                       <option value="0">Seleziona la Priorità</option>
                     </select>
                   </div>
                </div>
                <div class="form-group col-md-4">
                    <label class="font-weight-bold w-100 active">Tipi/Direzioni <span class="asterisco">*</span></label>
                    <div class="select-wrapper">
                        <select id="idSelectDirezioneGantt" class="form-control-plaintext btn">
                            <option value="0">Seleziona la Direzione</option>
                            <c:forEach items="${direzioneGanttList}" var="row">
                                <option value="${row.id}">${row.descrizione}</option>
                            </c:forEach>
                        </select>
                    </div>
                </div>
            </div>

            <div id="idDivCollapseApplicazioni" class="collapse-div collapse-background-active" role="tablist">
               <div class="collapse-header" id="heading1-sc1">
                  <button data-toggle="collapse" data-target="#collapseApplicazioni" aria-expanded="true" aria-controls="collapseApplicazioni">
                   CERCA LE APPLICAZIONI DA ASSOCIARE AL GANTT
                  </button>
               </div>
               <div id="collapseApplicazioni" class="collapse show" role="tabpanel" aria-labelledby="heading1-sc1">
                  <div class="collapse-body">
                       <div id="applicazioniContainer" class="mt-3">

                           <div id="listaApplicazioni" class="col-md-12 text-center"></div>
                              <button type="button" class="btn btn-outline-primary btn-sm text-center" id="btnRicercaApplicazioniSuModificaGanttModal">
                              Cerca le Applicazioni</button>
                       </div>
                  </div>
               </div>
            </div>

          <!-- Separatore -->
          <hr class="my-4">

          <div id="idDivCollapseGruppiDiLavoro" class="collapse-div collapse-background-active" role="tablist">
               <div class="collapse-header" id="heading1-sc1">
                  <button data-toggle="collapse" data-target="#collapseGruppiDiLavoro" aria-expanded="true" aria-controls="collapseGruppiDiLavoro">
                   CERCA I GRUPPI CHE DEVONO LAVORARE SUL GANTT
                  </button>
               </div>
               <div id="collapseGruppiDiLavoro" class="collapse show" role="tabpanel" aria-labelledby="heading1-sc1">
                  <div class="collapse-body">
                       <div id="gruppiContainer" class="mt-3">

                           <div id="listaGruppi" class="col-md-12 text-center"></div>
                              <button type="button" class="btn btn-outline-primary btn-sm text-center" id="btnAggiungiGruppiSuModificaGanttModal">
                              Cerca i Gruppi</button>
                       </div>
                  </div>
               </div>
          </div>

            <!-- Separatore -->
            <hr class="my-4">

          <div id="idDivCollapseAttivitaGantt" class="collapse-div collapse-background-active" role="tablist">
               <div class="collapse-header" id="heading1-sc1">
                  <button data-toggle="collapse" data-target="#collapseAttivitaGantt" aria-expanded="true" aria-controls="collapseAttivitaGantt">
                   CARICA UNA PER VOLTA LE SINGOLE ATTIVITA DEL GANTT
                  </button>
               </div>
               <div id="collapseAttivitaGantt" class="collapse show" role="tabpanel" aria-labelledby="heading1-sc1">
                  <div class="collapse-body">
                       <div id="attivitaContainer" class="mt-3">

                           <div id="listaAttivita" class="col-md-12 text-center"></div>
                              <button type="button" class="btn btn-outline-primary btn-sm text-center" id="btnAggiungiAttivitaSuModificaGanttModal">
                              Aggiungi Nuova Attivita</button>
                       </div>
                  </div>
               </div>
          </div>

            <div class="form-row">
               <div class="col-md-12 mt-5">
                  <input type="file" name="btnCaricaFileExcelAllegato" id="btnCaricaFileExcelAllegato" class="upload" multiple/>
                  <label for="btnCaricaFileExcelAllegato">
                     <svg class="icon icon-sm" aria-hidden="true">
                        <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-upload"></use>
                     </svg>
                     <span>Carica File Excel Allegato delle Attività</span>
                  </label>
               </div>
               <div id="divElencoFile"></div>
            </div>

         </div>
         <br>
         <div class="modal-footer">
            <div class="form-row">
                <div class="col-md-12 text-center">
                    <button id="btnCloseGantt" type="button" class="btn btn-outline-primary btn-sm" onclick="$('#modificaGanttModal').modal('hide');" aria-label="Close">Chiudi</button>
                    <button id="btnResetGantt" type="button" class="btn btn-secondary btn-sm">Reset</button>
                    <button id="btnSalvaGantt" type="button" class="btn btn-primary btn-sm">Salva</button>
                  <!--  <button id="btnEliminaGantt" type="button" class="btn btn-danger btn-sm">Elimina</button> -->
                </div>
            </div>
         </div>
      </div>
   </div>
</div>