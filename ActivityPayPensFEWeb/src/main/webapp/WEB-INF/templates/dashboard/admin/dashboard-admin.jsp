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
      <script type="text/javascript" src="${pageContext.request.contextPath}/dist/js/chart.umd.min.js"></script>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/dashboard/common/operazioni-attivita-common.js"></script>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/dashboard/common/operazioni-gantt-common.js"></script>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/dashboard/common/operazioni-gruppi-common.js"></script>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/dashboard/admin/dashboard-admin.js"></script>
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
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModalSupervisor" value="modalGenericSupervisor"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm.jsp"><jsp:param name="idDivModalConfirmSupervisor" value="modalConfirmSupervisor"/></jsp:include>
      <jsp:include page="../../attivita/dettaglio-attivita-modal.jsp"></jsp:include>
      <jsp:include page="../../visualizza-gantt/modifica-attivita-modal.jsp"></jsp:include>

      <jsp:include page="modal-generic-attivita-admin.jsp"></jsp:include>
      <jsp:include page="modal-generic-gantt-admin.jsp"></jsp:include>

         <!-- SEZIONE DASHBOARD UTENTE -->
    <main class="dashboard-admin-page my-5">

        <div class="dashboard-admin-wrapper">

            <!-- SCHEDA INFO UTENTE -->
            <jsp:include page="scheda-info-admin.jsp"/>

            <!-- SPAZIO -->
            <div class="mt-4"></div>

            <!-- PAGINA CHE MOSTRA GLI ANDAMENTI DEI GRAFICI -->
            <jsp:include page="area-grafici-admin.jsp"/>

            <!-- PULSANTI --> <br>
            <jsp:include page="elenco-pulsanti-admin.jsp"/>


            <!-- PAGINA DI RICERCA DI TUTTE LE ATTIVITA -->
            <jsp:include page="cerca-attivita-da-dashboard-admin.jsp"/>


            <!-- PAGINA DI RICERCA E DI GESTIONE DI TUTTI I GANTT -->
            <jsp:include page="cerca-gantt-da-dashboard-admin.jsp"/>


            <!-- PAGINA DI RICERCA GRUPPI -->
            <jsp:include page="cerca-gruppi-da-dashboard-admin.jsp"/>

        </div>

    </main>

      <jsp:include page="../../footer.jsp"></jsp:include>
   </body>
</html>