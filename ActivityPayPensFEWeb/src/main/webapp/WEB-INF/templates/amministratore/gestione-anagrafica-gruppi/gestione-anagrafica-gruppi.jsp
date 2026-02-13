<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<%@ page import="it.inps.activitypaypensfe.general.utility.Constants"%>
<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Gestione Anagrafica Gruppi</title>
      <style type="text/css">
      .gruppo-card {
        width: 45%;
        min-width: 280px;
      }
      </style>
      <jsp:include page="../../general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi.js"></script>
            <script>
               var CONTEXT_PATH = '${pageContext.request.contextPath}';
            </script>
   </head>
   <body>
      <jsp:include page="../../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione"/></jsp:include><br>
      <jsp:include page="modifica-gruppo-modal.jsp"></jsp:include>
      <jsp:include page="ricerca-componenti-gruppo-modal.jsp"></jsp:include>
      <jsp:include page="ricerca-referenti-gruppo-modal.jsp"></jsp:include>
      <jsp:include page="dettaglio-gruppo-modal.jsp"></jsp:include>
      <jsp:include page="dettaglio-componenti-referenti-gruppo-modal.jsp"></jsp:include>
      <jsp:include page="../../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericGestioneGruppi"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm-gruppi.jsp"><jsp:param name="idDivModal" value="modalConfirmEstraiGruppi"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm-gruppi.jsp"><jsp:param name="idDivModal" value="modalConfirmSalvaGruppoInCreazione"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm-gruppi.jsp"><jsp:param name="idDivModal" value="modalConfirmSalvaGruppoInModifica"/></jsp:include>
      <jsp:include page="../../modals/modal-confirm-gruppi.jsp"><jsp:param name="idDivModal" value="modalConfirmEliminaGruppo"/></jsp:include>

      <div id="gestioneAnagraficaGruppi" class="divHeightScreen">
         <div class="container">
             <div class="form-row mt-5">
                <div class="col-md-12 mb-5">
                   <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                      <div class="it-header-block">
                         <h2 class="text-uppercase">Gestione Anagrafica dei Gruppi</h2>
                      </div>
                   </div>
                </div>
             </div>
             <div class="form-row">
                    <div class="col-md-12">
                       <div class="d-flex justify-content-center elenco-btn-gruppi">
                             <button id="btnCreaNuovoGruppo" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                                <span class="rounded-icon">
                                   <svg class="icon cursorPointer">
                                      <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-plus"></use>
                                   </svg>
                                </span>
                                <span>Crea Nuovo Gruppo</span>
                             </button>
                       </div>
                    </div>
             </div>
            <div id="ricercaGruppiFiltrati" class="form-row mt-3 mb-5">
                 <div class="container">
                    <!-- FILTRO DI RICERCA PER ESTRARRE UN ELENCO DEI GRUPPI -->
                    <jsp:include page="ricerca-gruppi.jsp"></jsp:include>
                 </div>
            </div>

            <!-- TABELLA DINAMICA CHE CONTIENE LE VARIE RIGHE RELATIVE AI GRUPPI -->
            <div class="form-row" id="divTableGruppi"></div>
         </div>
      </div>
      <jsp:include page="../../footer.jsp"></jsp:include>
   </body>
</html>