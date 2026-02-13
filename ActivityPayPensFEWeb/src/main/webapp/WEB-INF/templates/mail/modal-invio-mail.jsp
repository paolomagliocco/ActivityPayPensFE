<style>
#modalInvioMail .testoHeight{
    height: 200px!important;
}
</style>
<script type="text/javascript" src="${pageContext.request.contextPath}/js/mail/modal-invio-mail.js"></script>
<script>
   var CONTEXT_PATH = '${pageContext.request.contextPath}';
</script>
<jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericInvioMail"/></jsp:include>
<jsp:include page="../modals/modal-confirm.jsp"><jsp:param name="idDivModal" value="modalConfirmInvioMail"/></jsp:include>
<jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericInvioMailRiapriModalInvioMail"/></jsp:include>
<jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericInvioMailRiapriModalCaricaMail"/></jsp:include>
<jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericInvioMailRiapricaricaDestinatariModal"/></jsp:include>
<jsp:include page="../destinatari/carica-destinatari-modal.jsp"></jsp:include>
<jsp:include page="carica-mail-modal.jsp"></jsp:include>
<jsp:include page="modifica-mail-modal.jsp"></jsp:include>
<div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="modalInvioMail" data-keyboard="false" data-backdrop="static">
   <div class="modal-dialog modal-xl" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <div class="col-md-2">
                <h5 id="titolo" class="modal-title">
                    Invio Mail
                </h5>
            </div>
            <div class="col-md-6"></div>
            <div class="col-md-4">
                <button class="close" type="button" onclick="$('#modalInvioMail').modal('hide');" aria-label="Close">
                   <svg class="icon">
                      <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-close"></use>
                   </svg>
                </button>
                <button id="btnCaricaTemplateMail" title="Carica Template Mail" type="button" class="btn btn-outline-primary btn-md btn-icon float-right ml-2">
                    <svg class="icon icon-white cursorPointer">
                       <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                    </svg>
                    Carica prototipo
                </button>
            </div>
         </div>
         <div class="modal-body">
            <div class="form-row mt-5">
               <div class="col-md-12">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Destinatari A <span class="asterisco">*</span> (Se presenti pi&ugrave; destinatari separarli con un ; senza spazi)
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
               <div class="col-md-12 mb-5">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Oggetto <span class="asterisco">*</span>
                     <input type="text" class="form-control" id="txtOggetto" placeholder="Inserire Oggetto">
                     </label>
                  </div>
               </div>
            </div>
            <div class="form-row testoHeight">
               <div class="col-md-12">
                  <div class="form-group">
                     <label class="font-weight-bold w-100">Testo <span class="asterisco">*</span>
                     <textarea type="textarea" id="txtTesto" class="form-control" rows="8" cols="50" placeholder="Inserire Testo"></textarea>
                     </label>
                  </div>
               </div>
            </div>
            <div class="form-row mt-5">
               <div class="col-md-12 mt-5">
                  <input type="file" name="btnCaricaAllegato" id="btnCaricaAllegato" class="upload" multiple/>
                  <label for="btnCaricaAllegato">
                     <svg class="icon icon-sm" aria-hidden="true">
                        <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-upload"></use>
                     </svg>
                     <span>Carica Allegato</span>
                  </label>
               </div>
            </div>
            <div id="divElencoFile"></div>
         </div>
         <div class="modal-footer">
            <div class="form-row mt-5">
               <div class="col-md-12 text-center">
                  <button id="btnClose" class="btn btn-outline-primary btn-sm" type="button" onclick="$('#modalInvioMail').modal('hide');" aria-label="Close">Chiudi</button>
                  <button id="btnReset" type="button" class="btn btn-secondary btn-sm">Reset</button>
                  <button id="btnInvia" type="button" class="btn btn-primary btn-sm">Invia</button>
               </div>
            </div>
         </div>
      </div>
   </div>
</div>