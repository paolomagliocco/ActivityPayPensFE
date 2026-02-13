package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface HomeService {

    Map<String, Object> home(HttpServletRequest request) throws ActivityPayPensFEException;

}
