<!DOCTYPE html>
<html lang="en">
   <head>
      <%@ page contentType="text/html; charset=UTF-8" %>
      <title>Title</title>
      <style type="text/css">
         #spinner .overlay {
             position: fixed;
             width: 100%;
             height: 100%;
             z-index: 10000;
             top: 40%;
         }
         #spinner .mySpinner {
             width: 10rem;
             height: 10rem;
             z-index: 10000;
         }
      </style>
   </head>
   <body>
   <div id="spinner" class="d-none" data-keyboard="false" data-backdrop="static">
      <div class="overlay">
         <div class="d-flex justify-content-center">
            <div class="progress-spinner progress-spinner-active mySpinner">
               <span class="sr-only">Caricamento...</span>
            </div>
         </div>
      </div>
    </div>
   </body>
</html>