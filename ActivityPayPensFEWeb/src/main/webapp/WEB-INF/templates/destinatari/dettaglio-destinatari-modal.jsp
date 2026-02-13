<div class="modal fade" tabindex="-1" role="dialog" id="dettaglioDestinatariModal" data-keyboard="false" data-backdrop="static">
   <div class="modal-dialog modal-xl" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 id="titolo" class="modal-title"></h5>
            <button class="close btnClose" type="button" onclick="$('#dettaglioDestinatariModal').modal('hide');" aria-label="Close">
               <svg class="icon">
                  <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-close"></use>
               </svg>
            </button>
         </div>
         <div class="modal-body">
            <div class="form-row">
               <div class="col-md-12">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Alias  <span class="asterisco">*</span> (Nickname associato al destinatario)
                     <input type="text" class="form-control" id="txtAlias" placeholder="Inserire Alias">
                     </label>
                  </div>
               </div>
            </div>
            <div class="form-row mt-5">
               <div class="col-md-12">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Nominativo <span class="asterisco">*</span>
                     <input type="text" class="form-control" id="txtNominativo" placeholder="Inserire Nominativo">
                     </label>
                  </div>
               </div>
            </div>
            <div class="form-row mt-5">
               <div class="col-md-12">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Indirizzo Mail <span class="asterisco">*</span>
                     <input type="text" class="form-control" id="txtIndirizzoMail" placeholder="Inserire Indirizzo Mail">
                     </label>
                  </div>
               </div>
            </div>
         </div>
         <div class="modal-footer">
            <div class="form-row mt-5">
               <div class="col-md-12 text-center">
                  <button id="btnClose" class="btn btn-outline-primary btn-sm btnClose" type="button" onclick="$('#dettaglioDestinatariModal').modal('hide');" aria-label="Close">Chiudi</button>
                  <span id="buttons">
                      <button id="btnReset" type="button" class="btn btn-secondary btn-sm">Reset</button>
                      <button id="btnSalva" type="button" class="btn btn-primary btn-sm">Salva</button>
                  </span>
               </div>
            </div>
         </div>
      </div>
   </div>
</div>