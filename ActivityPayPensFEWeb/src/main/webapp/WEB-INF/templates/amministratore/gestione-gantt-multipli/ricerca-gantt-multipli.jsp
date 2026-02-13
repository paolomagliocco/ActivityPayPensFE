   <div class="form-row justify-content-center" id="ricercaGanttMultipli">
      <div class="col-md-10">
          <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">
              <div class="collapse-header" id="heading1-sc1">
                  <button data-toggle="collapse" data-target="#collapse1-sc1" aria-expanded="true" aria-controls="collapse1-sc1">
                      Campi per la ricerca
                  </button>
              </div>
              <div id="collapse1-sc1" class="collapse show" role="tabpanel" aria-labelledby="heading1-sc1">
                  <div class="collapse-body">
                      <div class="form-row justify-content-center">
                          <div class="form-group col-md-4 mt-5">
                              <label class="font-weight-bold w-100 active" for="txtNome">Nome</label>
                              <input type="text" id="txtNome" class="form-control" placeholder="Inserire Nome">
                          </div>
                         <!-- <div class="form-group col-md-4 mt-5" id="divUtenteCreatore">
                              <label class="font-weight-bold w-100 active" for="txtUtenteCreatore">Utente Creatore</label>
                              <input type="text" id="txtUtenteCreatore" class="form-control" placeholder="Inserire Utente Creatore">
                          </div> -->
                           <div class="form-group col-md-4 mt-5">
                               <label class="font-weight-bold w-100 active">Stato del Gantt</label>
                               <div class="select-wrapper">
                                   <select id="idSelectStatoGantt" class="form-control-plaintext btn">
                                   </select>
                               </div>
                           </div>
                           <div class="form-group col-md-4 mt-5">
                               <label class="font-weight-bold w-100 active">Visibile</label>
                               <div class="select-wrapper">
                                   <select id="idSelectVisibilitaGantt" class="form-control-plaintext btn">
                                     <option value="qualsiasi">QUALSIASI</option>
                                     <option value="si">SI</option>
                                     <option value="no">NO</option>
                                   </select>
                               </div>
                           </div>
                      </div>
                      <div class="form-row justify-content-center">
                          <div class="form-group col-md-6" id="divDataInizio">
                              <label class="font-weight-bold w-100 active" for="dataInizioRicercaGanttMultipli">Data Pubblicazione / Data Inizio</label>
                              <input type="date" id="dataInizioRicercaGanttMultipli" name="dataInizio" class="form-control">
                          </div>
                          <div class="form-group col-md-6" id="divDataFine">
                              <label class="font-weight-bold w-100 active" for="dataFineRicercaGanttMultipli">Data Produzione / Data Fine</label>
                              <input type="date" id="dataFineRicercaGanttMultipli" name="dataFine" class="form-control">
                          </div>
                      </div>
                      <div class="form-row justify-content-center">
                          <div class="col-md-12 mt-5 text-center">
                              <button type="button" id="btnResetRicercaGanttMultipli" class="btn btn-outline-primary">Reset</button>
                              <button type="button" id="btnCercaGanttMultipli" class="btn btn-primary">Cerca</button>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  </div>
