package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.*;
import it.inps.activitypaypensfe.general.service.UtenteRegistratoService;
import lombok.extern.slf4j.Slf4j;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;

@Slf4j
@Service
public class UtenteRegistratoLogicImpl implements UtenteRegistratoLogic {

    @Autowired
    private UtenteRegistratoService utenteRegistratoService;


    @Override
    public UtenteRegistratoDTO cercaUtenteRegistratoByMatricola(HttpServletRequest request, String matricolaUtente) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        UtenteRegistratoDTO utenteRegistratoDTO = null;
        try {
            utenteRegistratoDTO = utenteRegistratoService.cercaUtenteRegistratoByMatricola(request,matricolaUtente);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return utenteRegistratoDTO;
        } catch (Exception e) {
            return null;
        }
    }


    @Override
    public UtenteRegistratoDTO inserisciNuovoUtenteRegistrato(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        UtenteRegistratoDTO utenteRegistratoInseritoDTO = null;
        try {
            utenteRegistratoInseritoDTO = utenteRegistratoService.inserisciNuovoUtenteRegistrato(request, utenteRegistratoDTO);
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return utenteRegistratoDTO;
        } catch (Exception e) {
            return null;
        }
    }


}
