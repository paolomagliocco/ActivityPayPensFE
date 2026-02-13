package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.service.TipoStatoAttivitaService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class TipoStatoAttivitaLogicImpl implements TipoStatoAttivitaLogic {

    @Autowired
    private TipoStatoAttivitaService tipoStatoAttivitaService;

    @Override
    public Map<String, Object> findAll(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.tipoStatoAttivitaService.findAll(request);
    }
}
