<style type="text/css">
 #caricaDestinatariModal input[type=checkbox] {
     transform: scale(1.5);
}
 #caricaDestinatariModal .marginLeft {
     margin-left: 5px;
}
</style>
<jsp:include page="dettaglio-destinatari-modal.jsp"></jsp:include>
<div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="caricaDestinatariModal" data-keyboard="false" data-backdrop="static">
   <div class="modal-dialog modal-xl" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 class="modal-title">Aggiungi Destinatari</h5>
            <button class="close btnClose" type="button"aria-label="Close">
               <svg class="icon">
                  <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-close"></use>
               </svg>
            </button>
         </div>
         <div class="modal-body">
            <jsp:include page="ricerca-destinatari.jsp"></jsp:include>
            <div class="form-row" id="divTableDestinatari"></div>
         </div>
         <div class="modal-footer" id="divFooter" hidden>
            <div class="form-row">
               <div class="col-md-12 text-center">
                  <button id="btnClose" type="button" class="btn btn-outline-primary btn-sm btnClose" aria-label="Close">Chiudi</button>
                  <button id="btnAggiungi" type="button" class="btn btn-primary btn-sm">Aggiungi</button>
               </div>
            </div>
         </div>
      </div>
   </div>
</div>