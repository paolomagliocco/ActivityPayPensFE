package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.service.LegameAttivitaCollegataService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class LegameAttivitaCollegataLogicImpl implements LegameAttivitaCollegataLogic {

    @Autowired
    private LegameAttivitaCollegataService legameAttivitaCollegataService;


    @Override
    public Map<String, Object> salvaLegamiAttivitaCollegate(HttpServletRequest request, String idAttivita, List<DettaglioAttivitaDTO> attivitaCollegateDTOList) throws ActivityPayPensFEException {
        return this.legameAttivitaCollegataService.salvaLegamiAttivitaCollegate(request,idAttivita, attivitaCollegateDTOList);
    }

    @Override
    public Map<String, Object> ricercaLegamiAttivitaCollegateByIdAttivita(HttpServletRequest request, Long idAttivita) throws ActivityPayPensFEException {
        return this.legameAttivitaCollegataService.ricercaLegamiAttivitaCollegateByIdAttivita(request, idAttivita);
    }

}
