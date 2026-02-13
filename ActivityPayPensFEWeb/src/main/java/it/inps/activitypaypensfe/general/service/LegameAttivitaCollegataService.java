package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

public interface LegameAttivitaCollegataService {

    Map<String, Object> salvaLegamiAttivitaCollegate(HttpServletRequest request, String idAttivita, List<DettaglioAttivitaDTO> attivitaCollegateDTOList) throws ActivityPayPensFEException;

    Map<String, Object> ricercaLegamiAttivitaCollegateByIdAttivita(HttpServletRequest request, Long idAttivita) throws ActivityPayPensFEException;
}
