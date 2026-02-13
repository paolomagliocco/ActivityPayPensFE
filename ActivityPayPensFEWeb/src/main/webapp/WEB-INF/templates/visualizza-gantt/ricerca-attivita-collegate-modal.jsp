<div class="modal fade" id="idRicercaAttivitaCollegateModal" tabindex="-1" role="dialog" data-backdrop="static">
   <div class="modal-dialog modal-lg" role="document">
     <div class="modal-content">

       <div class="modal-header">
         <h5 class="modal-title font-weight-bold">CERCA E COLLEGA UNA ATTIVITA COME PREDECESSORE O SUCCESSORE</h5>
        <button class="close btnClose" type="button" onclick="document.getElementById('btnCloseRicercaAttivitaCollegate').click();" aria-label="Close">
          <svg class="icon">
            <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
          </svg>
        </button>
       </div>

       <div class="modal-body">

           <div class="form-row" id="idRicercaAttivitaCollegatePrecSucc">
              <div class="col-md-12">
                 <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">
                    <div class="collapse-header" id="heading1-sc1">
                       <button data-toggle="collapse" data-target="#collapse-ricerca-attivita-collegate-prec-succ" aria-expanded="true" aria-controls="collapse-ricerca-gantt-condivisi">
                       Clicca qui per effettuare una ricerca
                       </button>
                    </div>

                    <div id="collapse-ricerca-attivita-collegate-prec-succ" class="collapse show text-center" role="tabpanel" aria-labelledby="heading1-sc1">
                       <div class="collapse-body">

                            <div class="form-row">
                              <div class="col-md-6 mt-5 mx-auto"> <!-- centrato orizzontalmente -->
                                    <div class="form-group">
                                        <label class="font-weight-bold w-100 active" for="idNomeAttivitaDaCollegare" style="font-size: 16px;">Nome Attivita<span class="asterisco">*</span></label>
                                        <input type="text" class="form-control" id="idNomeAttivita" placeholder="Inserire il nome attivita da collegare">
                                    </div>
                              </div>
                              <div class="col-md-12 text-center">
                                 <button type="button" id="btnResetRicercaAttivitaCollegatePrecSucc" class="btn btn-outline-primary">Reset</button>
                                 <button type="button" id="btnCercaAttivitaCollegatePrecSucc" class="btn btn-primary">Cerca</button>
                              </div>
                            </div>
                        </div>
                       </div>
                    </div>
               </div>
            </div>

            <div class="form-row">
              <div class="col-md-8 offset-md-2">
                <div id="listaAttivitaDaCollegareTrovate" class="mt-4"></div>
              </div>
            </div>
       </div>

       <!-- Separatore -->
       <hr class="my-4">

       <div class="modal-footer text-center">
        <button type="button" id="btnCloseRicercaAttivitaCollegate" class="btn btn-outline-primary btn-sm" onclick="$('#idRicercaAttivitaCollegateModal').modal('hide');" aria-label="Close">Chiudi</button>
        <button type="button" id="btnCaricaAttivitaSelezionate" class="btn btn-primary">Carica Attivita</button>
       </div>
    </div>
  </div>
</div>
