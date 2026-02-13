<div class="modal fade" id="ricercaReferentiGruppoModal" tabindex="-1" role="dialog" data-backdrop="static">
   <div class="modal-dialog modal-lg" role="document">
     <div class="modal-content">

       <div class="modal-header">
         <h5 class="modal-title font-weight-bold">CERCA E AGGIUNGI I REFERENTI CHE FANNO PARTE DEL GRUPPO</h5>
        <button class="close btnClose" type="button" onclick="document.getElementById('btnCloseRicercaReferentiGruppo').click();" aria-label="Close">
          <svg class="icon">
            <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
          </svg>
        </button>
       </div>

       <div class="modal-body">

           <div class="form-row" id="idRicercaReferentiGruppo">
              <div class="col-md-12">
                 <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">
                    <div class="collapse-header" id="heading1-sc1">
                       <button data-toggle="collapse" data-target="#collapse-ricerca-referenti" aria-expanded="true" aria-controls="collapse-ricerca-referenti">
                       Clicca qui per effettuare una ricerca
                       </button>
                    </div>

                    <div id="collapse-ricerca-referenti" class="collapse show text-center" role="tabpanel" aria-labelledby="heading1-sc1">
                       <div class="collapse-body">
                            <div class="row">
                                  <div class="col-md-6">
                                    <label for="nomeReferente" class="font-weight-bold w-100 active">Nome <span class="asterisco">*</span></label>
                                    <input type="text" id="nomeReferente" name="nomeReferente" class="form-control" placeholder="Inserire il nome del Referente" required />
                                  </div>
                                  <div class="col-md-6">
                                    <label for="cognomeReferente" class="font-weight-bold w-100 active">Cognome <span class="asterisco">*</span></label>
                                    <input type="text" id="cognomeReferente" name="cognomeReferente" class="form-control" placeholder="Inserire il cognome del Referente" required />
                                  </div>
                                  <div class="col-md-12 text-center mt-4">
                                     <button type="button" id="btnResetRicercaReferentiGruppo" class="btn btn-outline-primary">Reset</button>
                                     <button type="button" id="btnCercaReferentiGruppo" class="btn btn-primary">Cerca</button>
                                  </div>
                            </div>
                       </div>
                    </div>

                 </div>
              </div>
           </div>

            <div class="form-row">
              <div class="col-md-8 offset-md-2">
                <div id="listaReferentiGruppoTrovati" class="mt-4">
                    <%-- Le card saranno generate via JS --%>
                </div>
              </div>
            </div>
       </div>

       <!-- Separatore -->
       <hr class="my-4">

       <div class="modal-footer text-center">
        <button type="button" id="btnCloseRicercaReferentiGruppo" class="btn btn-outline-primary btn-sm" onclick="$('#ricercaReferentiGruppoModal').modal('hide');" aria-label="Close">Chiudi</button>
        <button type="button" id="btnAggiungiReferentiSelezionati" class="btn btn-primary">Aggiungi Referente</button>
       </div>
     </div>
  </div>
</div>
