<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page import="it.inps.activitypaypensfe.general.utility.Constants"%>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Gestione Destinatari</title>
      <style type="text/css">
      </style>
      <jsp:include page="../../general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/amministratore/gestione-destinatari/gestione-destinatari.js"></script>
      <script>
        var CONTEXT_PATH = '${pageContext.request.contextPath}';
      </script>
   </head>
   <body>
      <jsp:include page="../../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione"/></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneDestinatari"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm.jsp"><jsp:param name="idDivModal" value="modalConfirmGestioneDestinatariSalva"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm.jsp"><jsp:param name="idDivModal" value="modalConfirmGestioneDestinatarElimina"/></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneDestinatariRicercaSalva"/></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneDestinatariRicercaElimina"/></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneDestinatariRiapriModale"/></jsp:include>
      <jsp:include page="../../destinatari/dettaglio-destinatari-modal.jsp"></jsp:include>
      <div id="gestioneDestinatari" class="divHeightScreen">
         <div class="container">
            <div class="form-row mt-5">
               <div class="col-md-12 mb-5">
                  <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                     <div class="it-header-block">
                        <h2 class="text-uppercase">Gestione Indirizzi Mail</h2>
                     </div>
                  </div>
               </div>
            </div>
            <jsp:include page="../../destinatari/ricerca-destinatari.jsp"></jsp:include>
            <div class="form-row mt-3 mb-3">
               <div class="col-md-12">
                  <button id="btnAggiungiDestinatario" class="btn btn-outline-primary btn-lg btn-icon">
                     <span class="rounded-icon">
                        <svg class="icon cursorPointer">
                           <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-plus"></use>
                        </svg>
                     </span>
                     <span>Aggiungi Indirizzo Mail</span>
                  </button>
               </div>
            </div>
            <div class="form-row" id="divTableDestinatari"></div>
         </div>
      </div>
      <jsp:include page="../../footer.jsp"></jsp:include>
   </body>
</html>