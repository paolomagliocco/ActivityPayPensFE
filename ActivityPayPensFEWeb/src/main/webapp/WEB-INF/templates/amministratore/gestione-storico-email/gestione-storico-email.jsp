<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page import="it.inps.activitypaypensfe.general.utility.Constants"%>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Gestione Mail</title>
        <style type="text/css">
          .pagination .page-link {
              border-radius: 50% !important;
              width: 30px;
              height: 30px;
              padding: 0;
              display: flex;
              justify-content: center;
              align-items: center;
          }

          .pagination .page-item.active .page-link {
              background-color: violet !important;
              border-color: violet !important;
              color: white;
          }

          /* Applica uno stile specifico alle celle della tabella */
              .table th, .table td {
                  font-size: 0.75rem;
                  padding: 0.3rem;
              }

              .table th, .table td {
                  line-height: 1.1;
              }

              .table th {
                  white-space: nowrap;
              }

              .table .icon {
                  width: 1em;
                  height: 1em;
              }
        </style>

      <jsp:include page="../../general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/amministratore/gestione-storico-email/gestione-storico-email.js"></script>
      <script>
         var CONTEXT_PATH = '${pageContext.request.contextPath}';
      </script>
      <script src="${pageContext.request.contextPath}/dist/js/moment.bundle.js"></script>
   </head>
   <body>
      <jsp:include page="../../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione"/></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneMail"/></jsp:include>
      <!-- <jsp:include page="../../modals/modal-confirm.jsp"><jsp:param name="idDivModal" value="modalConfirmGestioneMailSalva"/></jsp:include> -->
      <!-- <jsp:include page="../../modals/modal-confirm.jsp"><jsp:param name="idDivModal" value="modalConfirmGestioneMailElimina"/></jsp:include> -->
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneMailRiapriModificaMailModal"/></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneMailModalRicerca"/></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneMailRiapricaricaDestinatariModal"/></jsp:include>
      <jsp:include page="../../mail/modifica-mail-modal.jsp"></jsp:include>
       <div id="gestioneMail" class="divHeightScreen">
          <div class="container">
             <div class="form-row mt-5">
                <div class="col-md-12 mb-5">
                   <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                      <div class="it-header-block">
                         <h2 class="text-uppercase">Gestione Storico Mail</h2>
                      </div>
                   </div>
                </div>
             </div>
             <jsp:include page="ricerca-storico-mail.jsp"></jsp:include>
             <div class="form-row" id="divTableMail"></div>
             <div class="form-row" id="listaStoricoMail"></div>
             <div class="form-row" id="listaStoricoMailPaginated"></div>
             <div id="paginationControls" class="text-center">
                 <!-- I pulsanti di paginazione verranno generati qui -->
             </div>

          </div>
       </div>
      <jsp:include page="../../footer.jsp"></jsp:include>
   </body>
</html>