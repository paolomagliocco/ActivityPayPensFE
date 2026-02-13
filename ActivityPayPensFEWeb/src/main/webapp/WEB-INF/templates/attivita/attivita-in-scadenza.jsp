<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Attivita In Scadenza</title>
      <style type="text/css">
      #attivitaInScadenza .cardBodyCustom {
          min-height: 150px!important;
          max-height: 150px!important;
          overflow-y: auto;
          }
          #attivitaInScadenza .headerTagsCustomCustom {
                       min-height: 50px!important;
                       max-height: 50px!important;
                       overflow-y: auto;
                    }
                    #attivitaInScadenza .categoriaCustomCustom {
                        min-width: 65%;
                        max-width: 50%;
                        overflow: auto;
                         }
      </style>
      <jsp:include page="../general-css-js-loader.jsp"></jsp:include>
      <script type="text/javascript" src="${pageContext.request.contextPath}/js/attivita/attivita-in-scadenza.js"></script>
      <script>
        var CONTEXT_PATH = '${pageContext.request.contextPath}';
      </script>
   </head>
   <body>
      <jsp:include page="../nome-applicativo.jsp"></jsp:include>
      <jsp:include page="../header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione" /></jsp:include>
      <div id="attivitaInScadenza" class="divHeightScreen">
         <div class="container">
            <div class="form-row">
               <div class="col-md-12 text-center">
                  <jsp:include page="../modals/modal-generic.jsp"><jsp:param name="idDivModal" value="modalGenericAttivitaInScadenza"/></jsp:include>
                  <jsp:include page="dettaglio-attivita-modal.jsp"></jsp:include>
                  <div id="attivitaInScadenza" class="container">
                     <div class="divHeightScreen">
                        <div class="form-row mt-5">
                           <div class="col-md-12 mb-5">
                              <div class="it-carousel-wrapper it-carousel-landscape-abstract-three-cols">
                                 <div class="it-header-block">
                                    <h2 class="text-uppercase">Attivita In Scadenza</h2>
                                 </div>
                              </div>
                           </div>
                        </div>
                        <jsp:include page="ricerca-attivita.jsp"></jsp:include>
                        <div class="form-row mt-5 mb-5" id="divCardsAttivita"></div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
      <jsp:include page="../footer.jsp"></jsp:include>
   </body>
</html>