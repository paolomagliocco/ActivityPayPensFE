<!DOCTYPE html>
<html lang="it">
   <head>
      <title>Pagina Benvenuto</title>
      <link href="bootstrap-italia/dist/css/bootstrap-italia.bundle.css" rel="stylesheet">
      <style>
         body, html {
              height: 100%;
              margin: 0;
         }
          .bgimg {
              background-image: url('images/index_inps.jpeg');
              height: 100%;
              background-position: center;
              background-size: cover;
              position: relative;
              color: white;
              font-family: "Courier New", Courier, monospace;
              font-size: 25px;
         }
          .middle {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              text-align: center;
         }
          a {
              color: white;
         }
      </style>
   </head>
   <body>
      <div id="paginaBenvenuto">
         <div class="bgimg">
            <div class="middle">
               <h1>App</h1>
               <h2>BENVENUTO OPERATORE</h2>
               <h3>${nominativoOperatore}</h3>
               <hr>
               <h4>
                  <a href="${pageContext.request.contextPath}/home/home.html">ACCEDI</a>
               </h4>
            </div>
         </div>
      </div>
   </body>
</html>