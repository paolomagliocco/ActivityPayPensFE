<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/functions" prefix="fn" %>
<%@ page import="it.inps.activitypaypensfe.general.utility.Constants"%>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>App Home</title>
      <style type="text/css">
        .dashboard-supervisor-page {
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .dashboard-supervisor-wrapper {
          width: 100%;
          max-width: 1600px;   /* 🔥 STESSA LARGHEZZA PER TUTTO */
          padding: 0 24px;     /* aria ai lati */
        }

      </style>
      <jsp:include page="../../general-css-js-loader.jsp"></jsp:include>
      <script src="${pageContext.request.contextPath}/dist/js/moment.bundle.js"></script>
      <script src="${pageContext.request.contextPath}/dist/js/chart.umd.min.js"></script>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/dashboard/supervisor/dashboard-supervisor.js"></script>
      <script>
           var CONTEXT_PATH = '${pageContext.request.contextPath}';
           var AMMINISTRATORE_FLAG = '${utenteInSessione.isAmministratore}';
           var MODIFICA_FLAG = '${utenteInSessione.isAmministratore}';
           var X_TIPO_STATO_ATTIVITA_DA_FARE = "<%=Constants.X_TIPO_STATO_ATTIVITA_DA_FARE %>";
           var X_TIPO_STATO_ATTIVITA_INIZIATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_INIZIATA %>";
           var X_TIPO_STATO_ATTIVITA_ANNULLATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_ANNULLATA %>";
           var X_TIPO_STATO_ATTIVITA_COMPLETATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_COMPLETATA %>";
           var X_TIPO_STATO_ATTIVITA_ELIMINATA = "<%=Constants.X_TIPO_STATO_ATTIVITA_ELIMINATA %>";
           var X_TIPO_STATO_ATTIVITA_IN_ERRORE = "<%=Constants.X_TIPO_STATO_ATTIVITA_IN_ERRORE %>";
     </script>
   </head>
   <body>
      <jsp:include page="../../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione"/></jsp:include>
      <jsp:include page="modal-generic-elimina-attivita-supervisor.jsp"></jsp:include>
      <jsp:include page="modal-confirm-elimina-attivita-supervisor.jsp"></jsp:include>
      <jsp:include page="modal-generic-salva-attivita-supervisor.jsp"></jsp:include>
      <jsp:include page="modal-confirm-salva-attivita-supervisor.jsp"></jsp:include>
      <jsp:include page="../../attivita/dettaglio-attivita-modal.jsp"></jsp:include>
      <jsp:include page="../../visualizza-gantt/modifica-attivita-modal.jsp"></jsp:include>
      <jsp:include page="../../visualizza-gantt/ricerca-attivita-collegate-modal.jsp"></jsp:include>
      <jsp:include page="../../visualizza-gantt/ricerca-gantt-modal.jsp"></jsp:include>
      <jsp:include page="../../amministratore/gestione-gantt-multipli/dettaglio-gantt-modal.jsp"></jsp:include>
      <jsp:include page="../../amministratore/gestione-gantt-multipli/modifica-gantt-modal.jsp"></jsp:include>
      <jsp:include page="../../amministratore/gestione-gantt-multipli/ricerca-applicazioni-gantt-modal.jsp"></jsp:include>

         <!-- SEZIONE DASHBOARD UTENTE -->
    <main class="dashboard-supervisor-page my-5">

        <div class="dashboard-supervisor-wrapper">

            <!-- SCHEDA INFO UTENTE -->
            <jsp:include page="scheda-info-supervisor.jsp"/>

            <!-- SPAZIO -->
            <div class="mt-4"></div>

            <!-- PAGINA CHE MOSTRA GLI ANDAMENTI DEI GRAFICI -->
            <jsp:include page="area-grafici-supervisor.jsp"/>

            <!-- PULSANTI --> <br>
            <jsp:include page="elenco-pulsanti-supervisor.jsp"/>

            <!-- PAGINA DI RICERCA ATTIVITA DEI GRUPPI CHE GESTISCE -->
            <jsp:include page="cerca-attivita-da-dashboard-supervisor.jsp"/>

            <!-- PAGINA DI RICERCA GANTT GESTITI DAL SUPERVISOR -->
            <jsp:include page="cerca-gantt-da-dashboard-supervisor.jsp"/>

            <!-- PAGINA DI RICERCA GRUPPI DOVE IL SUPERVISOR E REFERENTE -->
            <jsp:include page="cerca-gruppi-da-dashboard-supervisor.jsp"/>

            <!-- PAGINA DI CARICAMENTO CALENDARIO SCADENZE DEL SUPERVISOR -->
            <jsp:include page="controllo-scadenze-da-dashboard-supervisor.jsp"/>


            <!-- PAGINA CHE REALIZZA LA PAGINAZIONE DELLA TABELLA ATTIVITA' -->
            <jsp:include page="paginazione-attivita-supervisor.jsp"/>

           <!-- PAGINA CHE REALIZZA LA PAGINAZIONE DELLA TABELLA GANTT -->
            <jsp:include page="paginazione-gantt-supervisor.jsp"/>
        </div>

    </main>

      <jsp:include page="popup-attivita-grafico-torta-supervisor.jsp"/>
      <jsp:include page="popup-attivita-gantt-istogramma-supervisor.jsp"/>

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
      <jsp:include page="../../footer.jsp"></jsp:include>
   </body>
</html>