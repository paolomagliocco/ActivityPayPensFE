<div class="modal fade" id="ricercaComponentiGruppoModal" tabindex="-1" role="dialog" data-backdrop="static">
   <div class="modal-dialog modal-lg" role="document">
     <div class="modal-content">

       <div class="modal-header">
         <h5 class="modal-title font-weight-bold">CERCA E AGGIUNGI I COMPONENTI CHE FANNO PARTE DEL GRUPPO</h5>
        <button class="close btnClose" type="button" onclick="document.getElementById('btnCloseRicercaComponentiGruppo').click();" aria-label="Close">
          <svg class="icon">
            <use xlink:href="${pageContext.request.contextPath}/dist/svg/sprite.svg#it-close"></use>
          </svg>
        </button>
       </div>

       <div class="modal-body">

           <div class="form-row" id="idRicercaComponentiGruppo">
              <div class="col-md-12">
                 <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">
                    <div class="collapse-header" id="heading1-sc1">
                       <button data-toggle="collapse" data-target="#collapse-ricerca-componenti" aria-expanded="true" aria-controls="collapse-ricerca-componenti">
                       Clicca qui per effettuare una ricerca
                       </button>
                    </div>

                    <div id="collapse-ricerca-componenti" class="collapse show text-center" role="tabpanel" aria-labelledby="heading1-sc1">
                       <div class="collapse-body">
                            <div class="row">
                                  <div class="col-md-6">
                                    <label for="nomeComponente" class="font-weight-bold w-100 active">Nome <span class="asterisco">*</span></label>
                                    <input type="text" id="nomeComponente" name="nomeComponente" class="form-control" placeholder="Inserire il nome del Componente" required />
                                  </div>
                                  <div class="col-md-6">
                                    <label for="cognomeComponente" class="font-weight-bold w-100 active">Cognome <span class="asterisco">*</span></label>
                                    <input type="text" id="cognomeComponente" name="cognomeComponente" class="form-control" placeholder="Inserire il cognome del Componente" required />
                                  </div>
                                  <div class="col-md-12 text-center mt-4">
                                     <button type="button" id="btnResetRicercaComponentiGruppo" class="btn btn-outline-primary">Reset</button>
                                     <button type="button" id="btnCercaComponentiGruppo" class="btn btn-primary">Cerca</button>
                                  </div>
                            </div>
                       </div>
                    </div>

                 </div>
              </div>
           </div>

            <div class="form-row">
              <div class="col-md-8 offset-md-2">
                <div id="listaComponentiGruppoTrovati" class="mt-4">
                    <%-- Le card saranno generate via JS --%>
                </div>
              </div>
            </div>
       </div>

       <!-- Separatore -->
       <hr class="my-4">

       <div class="modal-footer text-center">
        <button type="button" id="btnCloseRicercaComponentiGruppo" class="btn btn-outline-primary btn-sm" onclick="$('#ricercaComponentiGruppoModal').modal('hide');" aria-label="Close">Chiudi</button>
        <button type="button" id="btnAggiungiComponentiSelezionati" class="btn btn-primary">Aggiungi Componente</button>
       </div>
     </div>
  </div>
</div>
