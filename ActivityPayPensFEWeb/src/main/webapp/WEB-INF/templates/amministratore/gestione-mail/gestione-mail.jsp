<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page import="it.inps.activitypaypensfe.general.utility.Constants"%>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Gestione Mail</title>
      <style type="text/css"></style>
      <jsp:include page="../../general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/amministratore/gestione-mail/gestione-mail.js"></script>
      <script>
         var CONTEXT_PATH = '${pageContext.request.contextPath}';
      </script>
   </head>
   <body>
      <jsp:include page="../../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione"/></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneMail"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm.jsp"><jsp:param name="idDivModal" value="modalConfirmGestioneMailSalva"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm.jsp"><jsp:param name="idDivModal" value="modalConfirmGestioneMailElimina"/></jsp:include>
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
                         <h2 class="text-uppercase">Gestione Mail</h2>
                      </div>
                   </div>
                </div>
             </div>
             <jsp:include page="../../mail/ricerca-mail.jsp"></jsp:include>
             <div class="form-row mt-3 mb-3">
                   <div class="col-md-12">
                      <button id="btnAggiungiPrototipoMail" class="btn btn-outline-primary btn-lg btn-icon">
                         <span class="rounded-icon">
                            <svg class="icon cursorPointer">
                               <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-plus"></use>
                            </svg>
                         </span>
                         <span>Aggiungi Prototipo Mail</span>
                      </button>
                   </div>
                </div>
                <div class="form-row" id="divTableMail"></div>
          </div>
       </div>
      <jsp:include page="../../footer.jsp"></jsp:include>
   </body>
</html>