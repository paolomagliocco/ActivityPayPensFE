package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.GruppoConContenutoDTO;
import it.inps.activitypaypensfe.general.model.GruppoDTO;
import it.inps.activitypaypensfe.general.model.PersonalePlusFullDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface PersonalePlusFullService {

    Map<String, Object> cercaComponentiPerGruppoByNomeCognome(HttpServletRequest request, PersonalePlusFullDTO personalePlusFullDTO) throws ActivityPayPensFEException;

    Map<String, Object> cercaReferentiPerGruppoByNomeCognome(HttpServletRequest request, PersonalePlusFullDTO personalePlusFullDTO) throws ActivityPayPensFEException;
}
