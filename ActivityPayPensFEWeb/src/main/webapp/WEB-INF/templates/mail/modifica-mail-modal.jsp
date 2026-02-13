<jsp:include page="../destinatari/carica-destinatari-modal.jsp"></jsp:include>
<div class="modal fade" tabindex="-1" role="dialog" id="modificaMailModal" data-keyboard="false" data-backdrop="static">
   <div class="modal-dialog modal-xl" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 id="titolo" class="modal-title"></h5>
            <button class="close btnClose" type="button" onclick="$('#modificaMailModal').modal('hide');" aria-label="Close">
               <svg class="icon">
                  <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-close"></use>
               </svg>
            </button>
         </div>
         <div class="modal-body overflow-auto">
            <div class="form-row">
               <div class="col-md-12">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Alias  <span class="asterisco">*</span> (Nickname con cui si vuole cercare la mail)
                     <input type="text" class="form-control" id="txtAlias" placeholder="Inserire Alias">
                     </label>
                  </div>
               </div>
            </div>
            <div class="form-row mt-5">
               <div class="col-md-12">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Destinatari A (Se presenti pi&ugrave; destinatari separarli con un ; senza spazi)
                     <span id="aggiungiDestinatarioA" class="sottolineato float-right cursorPointer">Cerca Destinatario</span>
                     <input type="text" class="form-control" id="txtDestinatariA" placeholder="Inserire Destinatari A">
                     </label>
                  </div>
               </div>
            </div>
            <div class="form-row mt-5">
               <div class="col-md-12">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Destinatari CC (Se presenti pi&ugrave; destinatari separarli con un ; senza spazi)
                        <span id="aggiungiDestinatarioCC" class="sottolineato float-right cursorPointer">Cerca Destinatario</span>
                     <input type="text" class="form-control" id="txtDestinatariCC" placeholder="Inserire Destinatari CC">
                     </label>
                  </div>
               </div>
            </div>
            <div class="form-row d-none mt-5" id="divCCN">
               <div class="col-md-12">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Destinatari CCN (Se presenti pi&ugrave; destinatari separarli con un ; senza spazi)
                          <span id="aggiungiDestinatarioCCN" class="sottolineato float-right cursorPointer">Cerca Destinatario</span>
                     <input type="text" class="form-control" id="txtDestinatariCCN" placeholder="Inserire Destinatari CCN">
                     </label>
                  </div>
               </div>
            </div>
            <div class="form-row mt-5" id="aggiungiCCNdiv">
                <div class="col-md-12">
                    <div class="form-group">
                        <label class="font-weight-bold w-100">
                        <span id="aggiungiCCN" class="sottolineato float-right cursorPointer mr-2">Aggiungi CCN</span>
                        </label>
                    </div>
                </div>
            </div>
            <div class="form-row mt-5">
               <div class="col-md-12">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Oggetto <span class="asterisco">*</span>
                     <input type="text" class="form-control" id="txtOggetto" placeholder="Inserire Oggetto">
                     </label>
                  </div>
               </div>
            </div>
            <div class="form-row mt-5 mb-5">
               <div class="col-md-12 mb-5">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Testo <span class="asterisco">*</span>
                     <textarea type="textarea" id="txtTesto" class="form-control" rows="8" cols="50" placeholder="Inserire Testo"></textarea>
                     </label>
                  </div>
               </div>
            </div>
            <div class="form-row mt-5">
               <div class="col-md-12 mt-5">
                  <div class="form-group mt-5">
                     <label class="font-weight-bold w-100 mt-5">Note (Attenzione: le note non verranno inviate nella mail)
                     <textarea type="textarea" id="txtNote" class="form-control" rows="3" cols="50" placeholder="Inserire Note"></textarea>
                     </label>
                  </div>
               </div>
            </div>
         </div>
         <div class="modal-footer">
            <div class="form-row">
               <div class="col-md-12 text-center">
                  <button id="btnClose" class="btn btn-outline-primary btn-sm btnClose" type="button" onclick="$('#modificaMailModal').modal('hide');" aria-label="Close">Chiudi</button>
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