<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Title</title>
      <style type="text/css">
      </style>
      <jsp:include page="general-css-js-loader.jsp"></jsp:include>
   </head>
   <body>
      <jsp:include page="nome-applicativo.jsp"></jsp:include>
      <jsp:include page="header.jsp"><jsp:param name="utenteInSessione" value="utenteInSessione"/></jsp:include>
      <div class="divHeightScreen">
         <div class="container">
            <div class="form-row">
               <div class="col-md-12 text-center">
                  prototipo
               </div>
            </div>
         </div>
      </div>
      <jsp:include page="footer.jsp"></jsp:include>
   </body>
</html>