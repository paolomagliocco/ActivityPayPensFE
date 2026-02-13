<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>

<style>
  /* ===============================
     DASHBOARD USER – STILE INPS
     =============================== */

    .chart-container-admin {
        position: relative;
        width: 80%;
        height: 500px; /* aumenta qui */
    }

    plugins: [{
        id: 'shadowPlugin',
        beforeDatasetsDraw(chart) {
            const ctx = chart.ctx;
            ctx.save();
            ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
            ctx.shadowBlur = 8;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 4;
        }
    }]


</style>

<section id="area-grafici-admin" class="grafici-admin-card shadow-sm">


      <div class="form-row" id="areaGraficiAdmin">
        <div class="col-md-12">
          <div id="collapseDiv1-sc1" class="collapse-div collapse-background-active" role="tablist">

            <div class="collapse-header justify-content-center" id="heading1-sc1">
              <button data-toggle="collapse" data-target="#collapse-area-grafici-admin"
                      aria-expanded="true" aria-controls="collapse-area-grafici-admin">
                SEZIONE DEGLI ANDAMENTI DEI GRAFICI ASSOCIATI AD [ATTIVITA - GRUPPI - GANTT] GESTITI DALLA TUA UTENZA
              </button>
            </div>

            <div id="collapse-area-grafici-admin" class="collapse show" role="tabpanel">
              <div class="collapse-body">
                <div class="row mb-3">
                  <div class="col-12">
                    <div class="d-flex justify-content-center">
                      <span class="d-block text-uppercase font-weight-bold" style="color:#003a8f;">
                        GRAFICO A BARRE PER MONITORARE TUTTE LE ATTIVITA NEI DIVERSI STATI
                      </span>
                    </div>
                        <!-- disegno il grafico a barre -->
                        <div class="row my-4">
                          <div class="col-12 d-flex justify-content-center">
                            <div class="chart-container-admin">
                              <canvas id="graficoBarrePerAttivitaAdmin"></canvas>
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
                        GRAFICO A CIAMBELLA PER MONITORARE TUTTI I GANTT
                      </span>
                    </div>
                        <!-- disegno il grafico a ciambella -->
                        <div class="row my-4">
                          <div class="col-12 d-flex justify-content-center">
                            <div class="chart-container-admin">
                              <canvas id="graficoCiambellaDeiGanttAdmin"></canvas>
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
                        GRAFICO AD AREA PER MONITORARE TUTTI I GRUPPI / REFERENTI
                      </span>
                    </div>
                    <!-- disegno il grafico ad area -->
                    <div class="row my-4">
                      <div class="col-12">
                        <div class="chart-container-admin">
                          <canvas id="graficoAdAreaPerTuttiGruppi" style="height: 500px;"></canvas>
                        </div>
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
