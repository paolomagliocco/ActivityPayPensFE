      <div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="${param.idDivModal}" data-keyboard="false" data-backdrop="static">
         <div class="modal-dialog" role="document">
            <div class="modal-content">
               <div class="modal-header">
                  <h5 id="titolo" class="modal-title">Avviso</h5>
                  <button class="close ${param.idDivModal}-btn-close" type="button" onclick="$('#${param.idDivModal}').modal('hide');" aria-label="Close">
                     <svg class="icon conferma-operazioni-attivita" id="closeConfirmCerca">
                        <use xlink:href="${pageContext.request.contextPath}/bootstrap-italia/svg/sprite.svg#it-close"></use>
                     </svg>
                  </button>
               </div>
               <div class="modal-body">
                  <p id="messaggio"></p>
               </div>
               <div class="modal-footer">
                  <button id="btnClose" class="btn btn-outline-primary btn-sm ${param.idDivModal}-btn-close" type="button" onclick="$('#${param.idDivModal}').modal('hide');" aria-label="Close">Chiudi</button>
                  <button id="btnConferma" type="button" class="btn btn-primary btn-sm">Conferma</button>
               </div>
            </div>
         </div>
      </div>