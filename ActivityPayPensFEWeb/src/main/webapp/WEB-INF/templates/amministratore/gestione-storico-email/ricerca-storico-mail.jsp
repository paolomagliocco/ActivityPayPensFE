<div class="form-row" id="ricercaMail">
   <div class="col-md-12">
      <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">
         <div class="collapse-header" id="heading1-sc1">
            <button data-toggle="collapse" data-target="#collapse-ricerca-mail" aria-expanded="true" aria-controls="collapse-ricerca-mail">
            Clicca qui per effettuare una ricerca
            </button>
         </div>
         <div id="collapse-ricerca-mail" class="collapse show" role="tabpanel" aria-labelledby="heading1-sc1">
            <div class="collapse-body">
               <div class="form-row">
                  <!-- Mittente -->
                  <div class="col-md-4 mt-5 ">
                     <div class="form-group">
                        <label class="font-weight-bold w-100">Mittente
                        <input type="text" class="form-control" id="txtMittenteStoricoMail" placeholder="Inserire Mittente">
                        </label>
                     </div>
                  </div>
                  <!-- Oggetto -->
                  <div class="col-md-4 mt-5 ">
                     <div class="form-group">
                        <label class="font-weight-bold w-100">Oggetto
                        <input type="text" id="txtOggettoStoricoMail" class="form-control" placeholder="Inserire Oggetto">
                        </label>
                     </div>
                  </div>
                  <!-- Testo -->
                  <div class="col-md-4 mt-5 ">
                     <div class="form-group">
                        <label class="font-weight-bold w-100">Testo
                        <input type="text" id="txtTestoStoricoMail" class="form-control" placeholder="Inserire Testo">
                        </label>
                     </div>
                  </div>
               </div>
               <div class="form-row">
                  <!-- Destinatario A -->
                  <div class="col-md-4 mt-5 ">
                     <div class="form-group">
                        <label class="font-weight-bold w-100">Destinatario A
                        <input type="text" class="form-control" id="txtDestinatarioAStoricoMail" placeholder="Inserire Destinatario A">
                        </label>
                     </div>
                  </div>
                  <!-- Destinatario CC -->
                  <div class="col-md-4 mt-5 ">
                     <div class="form-group">
                        <label class="font-weight-bold w-100">Destinatario CC
                        <input type="text" id="txtDestinatarioCCStoricoMail" class="form-control" placeholder="Inserire Destinatario CC">
                        </label>
                     </div>
                  </div>
                  <!-- Destinatario CCN -->
                  <div class="col-md-4 mt-5 ">
                     <div class="form-group">
                        <label class="font-weight-bold w-100">Destinatario CCN
                        <input type="text" id="txtDestinatarioCCNStoricoMail" class="form-control" placeholder="Inserire Destinatario CCN">
                        </label>
                     </div>
                  </div>
               </div>
               <div class="form-row">
                  <!-- Data e ora invio -->
                  <div class="col-md-6 mt-5 ">
                     <div class="form-group">
                        <label class="font-weight-bold w-100">Data e ora inizio
                        <input type="datetime-local" id="txtTimestampInizioStoricoMail" class="form-control" placeholder="Selezionare Data e ora inizio">
                        </label>
                     </div>
                  </div>
                  <!-- Data e ora invio -->
                  <div class="col-md-6 mt-5 ">
                     <div class="form-group">
                        <label class="font-weight-bold w-100">Data e ora fine
                        <input type="datetime-local" id="txtTimestampFineStoricoMail" class="form-control" placeholder="Selezionare Data e ora fine">
                        </label>
                     </div>
                  </div>
                  <!-- Esito Invio -->
                  <div class="col-md-12 mt-5 d-flex justify-content-center">
                     <div class="form-group w-50">
                        <label class="font-weight-bold w-100">Esito Invio
                        <select id="selectEsitoInvioStoricoMail" class="form-control">
                           <option value="">Qualsiasi</option>
                           <option value="true">Inviato con successo</option>
                           <option value="false">Errore di invio</option>
                        </select>
                        </label>
                     </div>
                  </div>
               </div>
               <div class="form-row mt-5">
                  <div class="col-md-12 mt-5 text-center">
                     <button type="button" id="btnResetStoricoEmail" class="btn btn-outline-primary">Reset</button>
                     <button type="button" id="btnRicercaStoricoEmail" class="btn btn-primary">Cerca</button>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>
</div>
