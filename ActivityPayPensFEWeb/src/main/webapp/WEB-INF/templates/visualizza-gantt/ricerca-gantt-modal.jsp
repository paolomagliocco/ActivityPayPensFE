<div class="modal fade" id="idRicercaGanttModal" tabindex="-1" role="dialog" data-backdrop="static">
   <div class="modal-dialog modal-lg" role="document">
     <div class="modal-content">

       <div class="modal-header">
         <h5 class="modal-title font-weight-bold">CERCA E AGGIUNGI I GANTT PER LA CONDIVISIONE ATTIVITA</h5>
        <button class="close btnClose" type="button" onclick="document.getElementById('btnCloseRicercaGanttCondivisi').click();" aria-label="Close">
          <svg class="icon">
            <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
          </svg>
        </button>
       </div>

       <div class="modal-body">

           <div class="form-row" id="idRicercaGanttCondivisi">
              <div class="col-md-12">
                 <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">
                    <div class="collapse-header" id="heading1-sc1">
                       <button data-toggle="collapse" data-target="#collapse-ricerca-gantt-condivisi" aria-expanded="true" aria-controls="collapse-ricerca-gantt-condivisi">
                       Clicca qui per effettuare una ricerca
                       </button>
                    </div>

                    <div id="collapse-ricerca-gantt-condivisi" class="collapse show text-center" role="tabpanel" aria-labelledby="heading1-sc1">
                       <div class="collapse-body">

                            <div class="form-row">
                              <div class="col-md-6 mt-5 mx-auto"> <!-- centrato orizzontalmente -->
                                    <div class="form-group">
                                        <label class="font-weight-bold w-100 active" for="idNomeGanttCondiviso" style="font-size: 16px;">Nome<span class="asterisco">*</span></label>
                                        <input type="text" class="form-control" id="idNomeGanttCondiviso" placeholder="Inserire il nome del Gantt">
                                    </div>
                              </div>
                              <div class="col-md-12 text-center">
                                 <button type="button" id="btnResetRicercaGanttCondivisi" class="btn btn-outline-primary">Reset</button>
                                 <button type="button" id="btnCercaGanttPerCondivisione" class="btn btn-primary">Cerca</button>
                              </div>
                            </div>
                        </div>
                       </div>
                    </div>
               </div>
            </div>

            <div class="form-row">
              <div class="col-md-8 offset-md-2">
                <div id="listaGanttDaCondividereTrovati" class="mt-4"></div>
              </div>
            </div>
       </div>

       <!-- Separatore -->
       <hr class="my-4">

       <div class="modal-footer text-center">
        <button type="button" id="btnCloseRicercaGanttCondivisi" class="btn btn-outline-primary btn-sm" onclick="$('#idRicercaGanttModal').modal('hide');" aria-label="Close">Chiudi</button>
        <button type="button" id="btnAggiungiGanttSelezionati" class="btn btn-primary">Aggiungi Gantt</button>
       </div>
    </div>
  </div>
</div>
