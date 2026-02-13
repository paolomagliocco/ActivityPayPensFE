<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page contentType="text/html; charset=UTF-8" %>
<style type="text/css">
    #modificaAttivitaModal .marginBottomZero {
        margin-bottom: 0px!important;
    }
    #modificaAttivitaModal .form-group label.active{
        font-size: 1rem;
        padding: 0;
    }

    #modificaAttivitaModal .select-wrapper{
        border-bottom: 1px solid black;
    }
    </style>
</style>
<script>
   var CONTEXT_PATH = '${pageContext.request.contextPath}';
</script>
<div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="aggiungiAttivitaModal" data-keyboard="false" data-backdrop="static">
   <div class="modal-dialog modal-lg" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 id="titolo" class="modal-title"></h5>
            <button class="close btnClose" type="button" onclick="document.getElementById('btnCloseAttivitaGantt').click();" aria-label="Close">
              <svg class="icon">
                <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
              </svg>
            </button>
         </div>
         <div class="modal-body">
            <div class="form-row align-items-center">
                 <div id='divAggiungiSottoattivita' class='col-md-8'></div>
                 <div class='col-md-4'>
                    <div class='form-check'>
                        <input id='checkboxAttivitaEstemporanea' type='checkbox'>
                        <label for='checkboxAttivitaEstemporanea' class='font-weight-bold w-100'>Attività Estemporanea</label>
                    </div>
                </div>
            </div>
            <br/>
            <div class="form-row">
                <div class="form-group col-md-12">
                    <label class="font-weight-bold w-100 active">Titolo <span class="asterisco">*</span></label>
                    <textarea type="textarea" id="titoloAttivitaGantt" name="titoloAttivitaGantt" class="form-control" rows="1" cols="50" placeholder="Inserire Titolo"></textarea>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group col-md-3">
                    <label class="font-weight-bold w-100 active" for="dataInizioAttivitaGantt">Data Inizio <span class="asterisco">*</span></label>
                    <input type="date" id="dataInizioAttivitaGantt">
                </div>
                <div class="form-group col-md-3">
                    <label class="font-weight-bold w-100 active" for="oraInizioAttivitaGantt">Ora Inizio <span class="asterisco">*</span></label>
                    <input class="form-control" id="oraInizioAttivitaGantt" type="time">
                </div>
               <div class="form-group col-md-3">
                    <label class="font-weight-bold w-100 active" for="dataFineAttivitaGantt">Data Fine <span class="asterisco">*</span></label>
                    <input type="date" id="dataFineAttivitaGantt" name="dataFineAttivitaGantt">
               </div>
               <div class="form-group col-md-3">
                    <label class="font-weight-bold w-100 active" for="oraFineAttivitaGantt">Ora Fine <span class="asterisco">*</span></label>
                    <input class="form-control" id="oraFineAttivitaGantt" type="time">
               </div>
            </div>

            <div class="form-row"">
                <div class="form-group col-md-12">
                     <label class="font-weight-bold w-100 active" for="descrizioneAttivitaGantt">Descrizione <span class="asterisco">*</span></label>
                     <textarea type="textarea" id="descrizioneAttivitaGantt" name="descrizioneAttivitaGantt" class="form-control" rows="2" cols="50" placeholder="Inserire Descrizione"></textarea>
                </div>
            </div>


            <div class="row">
                <div class="col-md-6 form-group">
                        <label for="idSelectStatoAttivitaGanttModal" class="active">Stato Attività <span class="text-danger fw-bold">*</span></label>
                        <div class="select-wrapper">
                               <select id="idSelectStatoAttivitaGanttModal" class="form-control-plaintext btn">
                               </select>
                        </div>

                </div>
                <div class="col-md-6 form-group">
                        <label for="idSelectPrototipoMail" class="active">Prototipo Mail Associato</label>
                        <div class="select-wrapper">
                            <select id="selectPrototipoMailAttivitaGantt" class="form-control-plaintext btn">
                            </select>
                        </div>

                </div>
            </div>

            <div class="form-row">
                <div class="form-group col-md-6">
                    <label class="font-weight-bold w-100 active" for="jobCollegatiAttivitaGantt">Job Collegati</label>
                    <input type="text" class="form-control" id="jobCollegatiAttivitaGantt" placeholder="Inserire Job Collegati">
               </div>
                <div class="form-group col-md-6">
                    <label class="font-weight-bold w-100 active">Percentuale Avanzamento </label>
                    <input type="text" class="form-control" id="percentualeAvanzamentoAttivitaGantt" value = "0%" placeholder="0%">
                </div>
            </div>

            <div class="form-row">
                <div class="form-group col-md-12">
                     <label class="font-weight-bold w-100 active" for="noteAttivitaGantt">Note</label>
                     <textarea type="textarea" id="noteAttivitaGantt" name="noteAttivitaGantt" class="form-control" rows="1" cols="50" placeholder="Inserire Note"></textarea>
                </div>
            </div>

           <div class="form-row text-center">
                <div class="col-md-12 text-center mt-3">
                  <h5 class="font-weight-bold text-center">Gruppi associati a questa Attività </h5>
                </div>
                 <div class="card border-info">
                   <div class="card-body p-3 text-center" id="elencoGruppiAssociatiAttivita">
                     <!-- I gruppi saranno aggiunti qui via JS -->
                     <p class="text-muted mb-0 text-center">Nessun gruppo selezionato</p>
                   </div>
                 </div>
           </div>
         </div>

         <div class="modal-footer">
            <div class="form-row">
                <div class="col-md-12 text-center">
                    <button type="button" id="btnCloseAttivitaGantt" class="btn btn-outline-primary btn-sm" onclick="$('#aggiungiAttivitaModal').modal('hide');" aria-label="Close">Chiudi</button>
                    <button id="btnResetAttivitaGantt" type="button" class="btn btn-secondary btn-sm">Reset</button>
                    <button id="btnAggiungiAttivitaAlGantt" type="button" class="btn btn-primary btn-sm">Aggiungi Al Gantt</button>
                </div>
            </div>
         </div>
      </div>
   </div>
</div>