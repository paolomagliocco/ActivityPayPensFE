<style type="text/css">
 #caricaMailModal input[type=checkbox] {
     transform: scale(1.5);
}
</style>
<div class="modal fade overflow-auto" tabindex="-1" role="dialog" id="caricaMailModal" data-keyboard="false" data-backdrop="static">
   <div class="modal-dialog modal-xl" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 class="modal-title">Aggiungi Template Mail</h5>
            <button class="close btnClose" type="button"aria-label="Close">
               <svg class="icon">
                  <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-close"></use>
               </svg>
            </button>
         </div>
         <div class="modal-body">
            <jsp:include page="ricerca-mail.jsp"></jsp:include>
            <div class="form-row" id="divTableTemplateMail"></div>
         </div>
         <div class="modal-footer" id="divFooter" hidden>
            <div class="form-row">
               <div class="col-md-12 text-center">
                  <button id="btnClose" type="button" class="btn btn-outline-primary btn-sm btnClose" aria-label="Close">Chiudi</button>
                  <button id="btnSeleziona" type="button" class="btn btn-primary btn-sm">Seleziona</button>
               </div>
            </div>
         </div>
      </div>
   </div>
</div>