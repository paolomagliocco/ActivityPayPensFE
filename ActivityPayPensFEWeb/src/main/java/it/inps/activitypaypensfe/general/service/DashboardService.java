package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.RicercaAttivitaSupervisorDTO;
import it.inps.activitypaypensfe.general.model.UtenteRegistratoDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

public interface DashboardService {

    Map<String, Object> cercaTutteAttivitaLegateAlTipoUtente(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException;

    Map<String, Object> cercaGanttPerTipoUtenteByIdGantt(HttpServletRequest request, List<Long> idGanttList, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException;

    Map<String, Object> cercaTuttiGruppiLegatiAlTipoUtente(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException;
}
