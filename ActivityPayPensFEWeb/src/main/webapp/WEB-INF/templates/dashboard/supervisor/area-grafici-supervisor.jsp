<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>

<style>
  /* ===============================
     DASHBOARD USER – STILE INPS
     =============================== */

  .grafici-supervisor-card {
    border: 1px solid #d9e1ec;
    border-radius: 8px;
    background-color: #ffffff;
  }

  .grafici-supervisor-header {
    background-color: #003a8f;
    color: #ffffff;
    padding: 12px 20px;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
    font-weight: 600;
    text-align: center;
    letter-spacing: .5px;
  }

  .dashboard-supervisor-body {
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

  .grafico-wrapper-torta {
      max-width: 500px;   /* dimensione equilibrata */
      width: 100%;
  }

/*  .grafico-wrapper-istogramma {
      width: 100%;
      max-width: 800px;   /* opzionale ma consigliato */
      margin: 0 auto;      /* centra SOLO se max-width è attivo */
  } */

</style>

<section id="area-grafici-supervisor" class="grafici-supervisor-card shadow-sm">


      <div class="form-row" id="areaGraficiSupervisor">
        <div class="col-md-12">
          <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">

            <div class="collapse-header" id="heading1-sc1">
              <button data-toggle="collapse" data-target="#collapse-area-grafici-supervisor"
                      aria-expanded="true" aria-controls="collapse-area-grafici-supervisor">
                SEZIONE DEGLI ANDAMENTI DEI GRAFICI ASSOCIATI AD [ATTIVITA - GRUPPI - GANTT] GESTITI DALLA TUA UTENZA
              </button>
            </div>

            <div id="collapse-area-grafici-supervisor" class="collapse show" role="tabpanel">
              <div class="collapse-body">
                <div class="row mb-3">
                  <div class="col-12">
                    <div class="d-flex justify-content-center">
                      <span class="d-block text-uppercase font-weight-bold" style="color:#003a8f;">
                        GRAFICO A TORTA DELLE ATTIVITA GESTITE DA TUTTI I TUOI GRUPPI
                      </span>
                    </div>
                        <!-- disegno il grafico a torta -->
                        <div class="row my-4">
                          <div class="col-12 d-flex justify-content-center">
                            <div class="grafico-wrapper-torta">
                              <canvas id="graficoTortaAttivitaGruppi"></canvas>
                            </div>
                          </div>
                        </div>
                  </div>
                </div>

                <hr class="my-4 border-secondary">

                <div class="row mb-3">
                  <div class="col-12 d-flex justify-content-center">
                    <div class="d-flex justify-content-center">
                      <span class="d-block text-uppercase font-weight-bold" style="color:#003a8f;">
                        GRAFICO A ISTOGRAMMA PER LE ATTIVITA DEI GANTT DA TE GESTITI
                      </span>
                    </div>
                    <!-- disegno il grafico a istogramma -->
                    <div class="row my-4">
                      <div class="col-12 d-flex justify-content-center">
                        <div class="grafico-wrapper-ciambella">
                          <canvas id="graficoIstogrammaAttivitaGantt" style="height: 500px;"></canvas>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <hr class="my-4 border-secondary">

                <div class="row mb-3">
                  <div class="col-12">
                    <div class="d-flex justify-content-center">
                      <span class="d-block text-uppercase font-weight-bold" style="color:#003a8f;">
                        GRAFICO A LINEE PER MONITORARE LE PRESTAZIONI DEI TUOI GRUPPI
                      </span>
                    </div>
                    <!-- disegno il grafico a istogramma -->
                    <div class="row my-4">
                      <div class="col-12">

                          <canvas id="graficoLineeAttivitaGruppiNeiMesi" style="height: 500px;"></canvas>

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

</section>
