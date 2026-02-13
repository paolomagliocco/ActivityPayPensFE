<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/functions" prefix="fn" %>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>App Home</title>
      <style type="text/css">
        .dashboard-user-page {
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .dashboard-user-wrapper {
          width: 100%;
          max-width: 1600px;   /* 🔥 STESSA LARGHEZZA PER TUTTO */
          padding: 0 24px;     /* aria ai lati */
        }

      </style>
      <jsp:include page="../../general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/dashboard/user/dashboard-user.js"></script>
      <script> var CONTEXT_PATH = '${pageContext.request.contextPath}'; </script>
   </head>
   <body>
      <jsp:include page="../../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione"/></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModalUser" value="modalGenericUser"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm.jsp"><jsp:param name="idDivModalConfirmUser" value="modalConfirmUser"/></jsp:include>
         <!-- SEZIONE DASHBOARD UTENTE -->
    <main class="dashboard-user-page my-5">

        <div class="dashboard-user-wrapper">

            <!-- SCHEDA INFO UTENTE -->
            <jsp:include page="scheda-info-user.jsp"/>

            <!-- SPAZIO -->
            <div class="mt-4"></div>

            <!-- PULSANTI -->
            <jsp:include page="elenco-pulsanti-user.jsp"/>

            <!-- PAGINA DI RICERCA ATTIVITA DEI GRUPPI DI CUI FA PARTE L UTENTE -->
            <jsp:include page="cerca-attivita-da-dashboard-user.jsp"/>

            <!-- PAGINA DI RICERCA GANTT DEI GRUPPI DI CUI FA PARTE L UTENTE -->
            <jsp:include page="cerca-gantt-da-dashboard-user.jsp"/>

            <!-- TABELLA DINAMICA CHE CONTIENE LE VARIE RIGHE RELATIVE AI GRUPPI -->
            <div class="form-row" id="divTableAttivitaUser"></div>

        </div>

    </main>


      <jsp:include page="../../footer.jsp"></jsp:include>
   </body>
</html>