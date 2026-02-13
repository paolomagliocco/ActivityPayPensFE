<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>

<style>
  .dashboard-user-actions {
    width: 100%;
    display: flex;
    justify-content: center; /* 🔥 centra il blocco */
  }

  .dashboard-user-actions-inner {
    width: 100%;
    max-width: 1200px; /* leggermente più stretto della scheda */
  }

  .dashboard-action-btn {
    width: 100%;
    padding: 14px 16px;
    font-size: 0.95rem;
    font-weight: 600;
    border-radius: 6px;
    border: 1px solid #0d6efd;
    background-color: #ffffff;
    color: #0d6efd;
    transition: all .2s ease;
  }

  .dashboard-action-btn:hover {
    background-color: #0d6efd;
    color: #ffffff;
  }
</style>

<section id="elencoPulsantiUser" class="dashboard-user-actions">


  <div class="dashboard-user-actions-inner">

    <!-- 🔥 ROW CENTRATA -->
    <div class="row g-3 justify-content-center">

              <button id="btnCercaAttivitaUser" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                 <span class="rounded-icon">
                    <svg class="icon cursorPointer">
                       <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                    </svg>
                 </span>
                 <span>Le mie Attivita</span>
              </button>
                  <button id="btnCercaGanttUser" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                     <span class="rounded-icon">
                        <svg class="icon cursorPointer">
                           <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-chart-line"></use>
                        </svg>
                     </span>
                     <span>I miei Gantt</span>
                  </button>
              <button id="btnCaricaCalendarUser" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                 <span class="rounded-icon">
                    <svg class="icon cursorPointer">
                       <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-calendar"></use>
                    </svg>
                 </span>
                 <span>Le mie Scadenze</span>
              </button>
           <button id="btnCercaGruppiUser" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
              <span class="rounded-icon">
                 <svg class="icon cursorPointer">
                    <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-user"></use>
                 </svg>
              </span>
              <span>I miei Gruppi</span>
           </button>
         </div>
      </div>


</section>
