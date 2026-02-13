<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>404</title>
      <style type="text/css">
      </style>
      <jsp:include page="general-css-js-loader.jsp"></jsp:include>
   </head>
   <body>
      <jsp:include page="nome-applicativo.jsp"></jsp:include>
      <jsp:include page="header.jsp">
         <jsp:param name="utenteInSessione" value="utenteInSessione" />
      </jsp:include>
      <div id="404" class="divHeightScreen">
         <div class="container">
            <div class="form-row mt-5 mb-5">
               <div class="col-md-12">
                  <img src="${pageContext.request.contextPath}/images/page_not_found.png" alt="Page not found" class="imgResponsive"/>
               </div>
            </div>
         </div>
      </div>
      <jsp:include page="footer.jsp"></jsp:include>
   </body>
</html>