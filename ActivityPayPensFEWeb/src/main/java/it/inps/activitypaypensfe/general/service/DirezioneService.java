package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DirezioneDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface DirezioneService {

    Map<String, Object> estraiTutteLeDirezioni(HttpServletRequest request, DirezioneDTO direzioneDTO) throws ActivityPayPensFEException;
}
