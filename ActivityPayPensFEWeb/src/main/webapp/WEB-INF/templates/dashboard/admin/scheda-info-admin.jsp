<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>

<style>
  /* ===============================
     DASHBOARD USER – STILE INPS
     =============================== */

  .dashboard-admin-card {
    border: 1px solid #d9e1ec;
    border-radius: 8px;
    background-color: #ffffff;
  }

  .dashboard-admin-header {
    background-color: #0066CC;
    color: #ffffff;
    padding: 12px 20px;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
    font-weight: 600;
    text-align: center;
    letter-spacing: .5px;
  }

  .dashboard-admin-body {
    padding: 28px 32px;
  }

  /* Campo label + valore */
  .dashboard-field {
    display: flex;
    align-items: baseline;
    gap: 10px;
    flex-wrap: wrap;           /* 🔑 evita sovrapposizioni */
  }

  .dashboard-label {
    font-weight: 600;
    color: #003a8f;
    font-size: 0.95rem;
    white-space: nowrap;
  }

  .dashboard-label::after {
    content: ":";
  }

  .dashboard-value {
    color: #333;
    font-size: 1rem;
    word-break: break-word;    /* 🔑 per codici lunghi */
  }

  .dashboard-sezione-fissa {
    background-color: #f5f7fa;
    border-left: 1px solid #d9e1ec;
    height: 100%;
    min-height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #003a8f;
    font-size: 0.85rem;
    text-align: center;
    border-radius: 0 0 8px 0;
  }
</style>

<section id="schedaInfoAdmin" class="dashboard-admin-card shadow-sm">

  <!-- HEADER -->
  <div class="dashboard-admin-header">
    DASHBOARD PERSONALIZZATA : PROFILO [ADMIN]
  </div>

  <!-- BODY -->
  <div class="dashboard-admin-body">
    <div class="row g-4">

      <!-- DATI UTENTE -->
      <div class="col-lg-10">

        <!-- RIGA 1 -->
        <div class="row g-4 mb-3">
          <div class="col-md-6 col-xl-4">
            <div class="dashboard-field">
              <span class="dashboard-label">Nome</span>
              <span class="dashboard-value">${utenteInSessione.nome}</span>
            </div>
          </div>

          <div class="col-md-6 col-xl-4">
            <div class="dashboard-field">
              <span class="dashboard-label">Cognome</span>
              <span class="dashboard-value">${utenteInSessione.cognome}</span>
            </div>
          </div>

          <div class="col-md-6 col-xl-4">
            <div class="dashboard-field">
              <span class="dashboard-label">Codice Fiscale</span>
              <span class="dashboard-value">${utenteInSessione.codiceFiscale}</span>
            </div>
          </div>

        </div>

        <!-- RIGA 2 -->
        <div class="row g-4">
          <div class="col-md-6 col-xl-4">
            <div class="dashboard-field">
              <span class="dashboard-label">Matricola</span>
              <span class="dashboard-value">${utenteInSessione.matricola}</span>
            </div>
          </div>

          <div class="col-md-6 col-xl-4">
            <div class="dashboard-field">
              <span class="dashboard-label">Codice Utente</span>
              <span class="dashboard-value">${utenteInSessione.accountRete}</span>
            </div>
          </div>

          <div class="col-md-6 col-xl-4">
            <div class="dashboard-field">
              <span class="dashboard-label">Profilo</span>
              <span class="dashboard-value">
               Admin
               <!--  <c:out value="${utenteInSessione.profiloVega}" default="—"/> -->
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>

</section>
