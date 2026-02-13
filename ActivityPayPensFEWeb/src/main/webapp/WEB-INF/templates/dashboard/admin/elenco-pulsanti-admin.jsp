<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>

<style>
  .dashboard-admin-actions {
    width: 100%;
    display: flex;
    justify-content: center; /* 🔥 centra il blocco */
  }

  .dashboard-admin-actions-inner {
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

<section id="elencoPulsantiAdmin" class="dashboard-admin-actions">


  <div class="dashboard-admin-actions-inner">

    <!-- 🔥 ROW CENTRATA -->
    <div class="row g-3 justify-content-center">

              <button id="btnCercaAttivitaAdmin" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                 <span class="rounded-icon">
                    <svg class="icon cursorPointer">
                       <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-search"></use>
                    </svg>
                 </span>
                 <span>Cerca e Gestisci le Attivita</span>
              </button>
              <button id="btnCercaGanttAdmin" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                 <span class="rounded-icon">
                    <svg class="icon cursorPointer">
                       <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-chart-line"></use>
                    </svg>
                 </span>
                 <span>Gestisci i Gantt</span>
              </button>
              <button id="btnCercaGruppiAdmin" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                <span class="rounded-icon">
                   <svg class="icon cursorPointer">
                      <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-user"></use>
                   </svg>
                </span>
                <span>Gestisci i Gruppi</span>
              </button>
              <button id="btnCaricaCalendarAdmin" class="btn btn-outline-primary btn-lg btn-icon float-right ml-2">
                 <span class="rounded-icon">
                    <svg class="icon cursorPointer">
                       <use xlink:href="${pageContext.request.contextPath}/svg/sprite.svg#it-calendar"></use>
                    </svg>
                 </span>
                 <span>Controlla Tutte le Scadenze</span>
              </button>
         </div>
      </div>


</section>
