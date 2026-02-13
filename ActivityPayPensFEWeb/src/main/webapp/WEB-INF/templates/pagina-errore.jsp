<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Pagina Errore</title>
      <style type="text/css">
      </style>
      <jsp:include page="general-css-js-loader.jsp"></jsp:include>
   </head>
   <body>
      <jsp:include page="nome-applicativo.jsp"></jsp:include>
      <jsp:include page="header.jsp">
         <jsp:param name="utenteInSessione" value="utenteInSessione" />
      </jsp:include>
      <div id="paginaErrore" class="divHeightScreen">
         <div class="form-row">
            <div class="col-md-12 text-center">
               <h1 class="font-weight-bold display-1">Pagina Errore </h1>
               <h2 class="font-weight-bold display-3">
               Descrizione Errore:
               <h3>
               ${descrizioneErrore}
            </div>
         </div>
      </div>
      <jsp:include page="footer.jsp"></jsp:include>
   </body>
</html>