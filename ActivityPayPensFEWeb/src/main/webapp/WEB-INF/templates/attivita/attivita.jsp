<%@ page import="it.inps.activitypaypensfe.general.utility.Constants"%>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Attivita</title>
      <style type="text/css">
      </style>
      <script src="${pageContext.request.contextPath}/dist/js/moment.bundle.js"></script>
      <jsp:include page="../general-css-js-loader.jsp"></jsp:include>
      <script>
         var CONTEXT_PATH = '${pageContext.request.contextPath}';
         var AMMINISTRATORE_FLAG = '${utenteInSessione.isAmministratore}';
         var UTENTE_IN = '${utenteInSessione.nome} ${utenteInSessione.cognome}'
         var MODIFICA_PERMESSI_FLAG = '${utenteInSessione.modificaPermessiFlag}';
         var X_TIPO_STATO_ATTIVITA_DA_FARE = "<%=Constants.X_TIPO_STATO_ATTIVITA_DA_FARE %>";
         var X_TIPO_STATO_ATTIVITA_INIZIATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_INIZIATA %>";
         var X_TIPO_STATO_ATTIVITA_ANNULLATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_ANNULLATA %>";
         var X_TIPO_STATO_ATTIVITA_COMPLETATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_COMPLETATA %>";
         var X_TIPO_STATO_ATTIVITA_ELIMINATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_ELIMINATA %>";
         var X_TIPO_STATO_ATTIVITA_IN_ERRORE = "<%=Constants.X_TIPO_STATO_ATTIVITA_IN_ERRORE %>";
      </script>
   </head>
   <body>
      <jsp:include page="../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione" /></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGeneric"/></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalSalvaAttivita"/></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalErroreDateRicerca"/></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalEliminaAttivita"/></jsp:include>
      <jsp:include page="../modals/modal-confirm-cerca-attivita.jsp"><jsp:param name="idDivModal" value="modalConfirmSalvaAttivita"/></jsp:include>
            <jsp:include page="../modals/modal-confirm-cerca-attivita.jsp"><jsp:param name="idDivModal" value="modalConfirmEliminaAttivita"/></jsp:include>
      <jsp:include page="../modals/modal-confirm.jsp"><jsp:param name="idDivModal" value="modalConfirmAttivita"/></jsp:include>
      <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericPrototipoMail"/></jsp:include>
      <jsp:include page="dettaglio-attivita-modal.jsp"></jsp:include>
      <jsp:include page="../visualizza-gantt/modifica-attivita-modal.jsp"></jsp:include>
      <jsp:include page="../visualizza-gantt/ricerca-gantt-modal.jsp"></jsp:include>
      <jsp:include page="../visualizza-gantt/ricerca-attivita-collegate-modal.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/attivita/attivita.js"></script>
      <div id="attivita" class="divHeightScreen">
         <div class="container">
            <div class="form-row mt-5">
               <div class="col-md-12 mb-5">
                  <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                     <div class="it-header-block">
                        <h2 class="text-uppercase">Attività</h2>
                     </div>
                  </div>
               </div>
            </div>
            <jsp:include page="ricerca-attivita.jsp"></jsp:include>
            <div class="form-row" id="divTableAttivita"></div>
         </div>
      </div>

     <!-- Modal per visualizzare i log delle modifiche -->
     <div class="modal fade" id="modalLogModifiche" data-backdrop="static" tabindex="-1" role="dialog" aria-hidden="true">
         <div class="modal-dialog modal-dialog-scrollable" role="document">
             <div class="modal-content">
                 <!-- Modal Header -->
                 <div class="modal-header">
                     <h5 class="modal-title">Log delle Modifiche</h5>
                     <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                         <span aria-hidden="true">&times;</span>
                     </button>
                 </div>

                 <!-- Legenda -->
                 <div class="legenda-stato sticky-top bg-white border-bottom">
                     <div class="row">
                         <div class="col">
                             <div class="d-flex align-items-center justify-content-start p-2">
                                 <h6 class="mr-2 mb-0 ml-3">Legenda Stato</h6>
                                 <span class="badge badge-outline-success mr-1">Attuale</span>
                                 <span class="badge badge-outline-danger">Precedente</span>
                             </div>
                         </div>
                     </div>
                 </div>

                 <div class="modal-body">
                     <!-- I log saranno inseriti qui -->
                 </div>
                 <div class="modal-footer">
                     <button type="button" class="btn btn-secondary" data-dismiss="modal">Chiudi</button>
                 </div>
             </div>
         </div>
     </div>


      <jsp:include page="../footer.jsp"></jsp:include>
   </body>
</html>