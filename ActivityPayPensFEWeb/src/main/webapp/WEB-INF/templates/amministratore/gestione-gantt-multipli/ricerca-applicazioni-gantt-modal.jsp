<div class="modal fade" id="ricercaApplicazioniGanttModal" tabindex="-1" role="dialog" data-backdrop="static">
   <div class="modal-dialog modal-lg" role="document">
     <div class="modal-content">

       <div class="modal-header">
         <h5 class="modal-title font-weight-bold">CERCA E AGGIUNGI LE APPLICAZIONI DA ASSOCIARE AL GANTT</h5>
        <button class="close btnClose" type="button" onclick="document.getElementById('btnCloseRicercaApplicazioni').click();" aria-label="Close">
          <svg class="icon">
            <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
          </svg>
        </button>
       </div>

       <div class="modal-body">

           <div class="form-row" id="idRicercaApplicazioni">
              <div class="col-md-12">
                 <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">
                    <div class="collapse-header" id="heading1-sc1">
                       <button data-toggle="collapse" data-target="#collapse-ricerca-applicazioni" aria-expanded="true" aria-controls="collapse-ricerca-applicazioni">
                       Clicca qui per effettuare una ricerca
                       </button>
                    </div>

                    <div id="collapse-ricerca-applicazioni" class="collapse show text-center" role="tabpanel" aria-labelledby="heading1-sc1">
                       <div class="collapse-body">

                            <div class="form-row">
                              <div class="col-md-6 mt-5 mx-auto"> <!-- centrato orizzontalmente -->
                                    <div class="form-group">
                                        <label class="font-weight-bold w-100 active" for="idNomeApplicazione">Nome</label>
                                        <input type="text" class="form-control" id="idNomeApplicazione" placeholder="Inserire il nome dell'Applicativo">
                                    </div>
                              </div>
                              <div class="col-md-12 text-center">
                                 <button type="button" id="btnResetRicercaApplicazioni" class="btn btn-outline-primary">Reset</button>
                                 <button type="button" id="btnCercaApplicazioni" class="btn btn-primary">Cerca</button>
                              </div>
                            </div>
                        </div>
                       </div>
                    </div>
               </div>
            </div>

            <div class="form-row">
              <div class="col-md-8 offset-md-2">
                <div id="listaApplicazioniTrovate" class="mt-4"></div>
              </div>
            </div>
       </div>

       <!-- Separatore -->
       <hr class="my-4">

       <div class="modal-footer text-center">
        <button type="button" id="btnCloseRicercaApplicazioni" class="btn btn-outline-primary btn-sm" onclick="$('#ricercaApplicazioniGanttModal').modal('hide');" aria-label="Close">Chiudi</button>
        <button type="button" id="btnAggiungiApplicazioniSelezionate" class="btn btn-primary">Aggiungi Applicazioni</button>
       </div>
    </div>
  </div>
</div>
