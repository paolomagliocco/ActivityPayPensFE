package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteRegistratoDTO;

import javax.servlet.http.HttpServletRequest;

public interface UtenteRegistratoService {

    UtenteRegistratoDTO cercaUtenteRegistratoByMatricola(HttpServletRequest request, String matricolaUtente) throws ActivityPayPensFEException;

    UtenteRegistratoDTO inserisciNuovoUtenteRegistrato(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO);
}
