package it.inps.activitypaypensfe.general.logic;

import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.AMLib.AMLib;
import it.inps.AMLib.AMUser;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.TipoProfiloUtenteDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.model.UtenteRegistratoDTO;
import it.inps.activitypaypensfe.general.service.AutenticazioneService;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Slf4j
@Service
public class AutenticazioneLogicImpl implements AutenticazioneLogic {

    @Autowired
    private AMLib amLib;

    @Autowired
    private AutenticazioneService autenticazioneService;

    @Autowired
    private HomeLogic homeLogic;


    @Autowired
    private DashboardLogic dashboardLogic;

    @Autowired
    private UtenteRegistratoLogic utenteRegistratoLogic;

    @Override
    public ModelAndView autenticazione(HttpServletRequest request) throws ActivityPayPensFEException {
        UtenteInSessioneDTO utenteInSessioneDTO = null;
        try {
            AMUser amUser = this.amLib.getAMUser(request);
            UtenteInSessioneDTO utente = Utility.amUserToUtenteInSessione(amUser);
            Utility.amLibWriteLog(request, Constants.CLOG_ID_EVENTO_LOGIN, "CodiceFiscale: " + utente.getCodiceFiscale(), Utility.EXEC_TIME, 0, null);

            Map<String, Object> responseMap = this.autenticazioneService.autenticazione(request, utente);

            if (responseMap != null && responseMap.get("utenteInSessione") != null) {
                ObjectMapper mapper = Utility.getObjectMapper();
                utenteInSessioneDTO = mapper.convertValue(responseMap.get("utenteInSessione"), UtenteInSessioneDTO.class);
                log.info("Metodo  autenticazione() di : AutenticazioneLogicImpl");
                log.info("Utente Loggato : ", utenteInSessioneDTO.toString());
                Utility.setUtenteInSessione(request, utenteInSessioneDTO);
            } else {
                throw new ActivityPayPensFEException(Constants.UTENTE_NON_IN_SESSIONE);
            }

            if(Utility.getAppVersion().contains("LOCAL")) {
               return creaGiroAutenticazioneInLocale(request,utenteInSessioneDTO);
            }else {
                return this.homeLogic.home(request);
            }
        } catch (Exception e) {
            Utility.amLibWriteLog(request, Constants.CLOG_ID_EVENTO_LOGIN, null, Utility.EXEC_TIME, 0, e.getMessage());
            return new ModelAndView("pagina-errore", "descrizioneErrore", e.getMessage());
        }
    }


    public ModelAndView creaGiroAutenticazioneInLocale(HttpServletRequest request, UtenteInSessioneDTO utenteInSessioneDTO) throws ActivityPayPensFEException {
        ModelAndView modelAndViewDashboardUtente = null;
        UtenteRegistratoDTO utenteRegistratoDTO = null;
      //  UtenteInSessioneDTO utente = creaUtenteConProfilo(utenteInSessioneDTO,"User");
      //  UtenteInSessioneDTO utente = creaUtenteConProfilo(utenteInSessioneDTO,"Supervisor");
        UtenteInSessioneDTO utente = creaUtenteConProfilo(utenteInSessioneDTO,"Admin");
        utenteRegistratoDTO = verificaEsistenzaUtenteRegistrato(request,utenteInSessioneDTO);
        if(utenteRegistratoDTO == null){
            utenteRegistratoDTO = creaUtenteRegistratoDaUtenteInSessione(utente);
          //  utenteRegistratoDTO = inserisciUtenteInTabellaUtentiRegistrati(request, utenteRegistratoDTO);
        }
        Utility.setUtenteRegistrato(request, utenteRegistratoDTO);
        modelAndViewDashboardUtente = accediAllaDashboardPersonalizzata(request, utenteRegistratoDTO);
         return modelAndViewDashboardUtente;
    }


    private UtenteRegistratoDTO creaUtenteRegistratoDaUtenteInSessione(UtenteInSessioneDTO utenteInSessioneDTO) {

        UtenteRegistratoDTO utenteRegistratoDTODaInserire = new UtenteRegistratoDTO();
        utenteRegistratoDTODaInserire.setNome(utenteInSessioneDTO.getNome());
        utenteRegistratoDTODaInserire.setCognome(utenteInSessioneDTO.getCognome());
        utenteRegistratoDTODaInserire.setNominativo(utenteInSessioneDTO.getNominativo());
        utenteRegistratoDTODaInserire.setMatricola(utenteInSessioneDTO.getMatricola());
        utenteRegistratoDTODaInserire.setCodiceFiscale(utenteInSessioneDTO.getCodiceFiscale());
        utenteRegistratoDTODaInserire.setEmail(utenteInSessioneDTO.getEmail());
        utenteRegistratoDTODaInserire.setCodiceSedeVega(utenteInSessioneDTO.getCodiceSedeVega());
        utenteRegistratoDTODaInserire.setProfiloVega(utenteInSessioneDTO.getProfiloVega());
        utenteRegistratoDTODaInserire.setQualificaVega(utenteInSessioneDTO.getQualificaVega());
        utenteRegistratoDTODaInserire.setCodiceSede4(utenteInSessioneDTO.getCodiceSede4());
        if(utenteInSessioneDTO != null && utenteInSessioneDTO.getRuoli() != null){
            TipoProfiloUtenteDTO tipoProfiloDTO = new TipoProfiloUtenteDTO();
            tipoProfiloDTO.setAmlibCodiciRuolo(utenteInSessioneDTO.getRuoli());
            utenteRegistratoDTODaInserire.setTipoProfiloUtenteDTO(tipoProfiloDTO);
            utenteRegistratoDTODaInserire = settaDescrizioneTipoProfiloSuUtenteDaInserire(utenteInSessioneDTO,utenteRegistratoDTODaInserire);
        }
        return utenteRegistratoDTODaInserire;
    }


    private UtenteRegistratoDTO settaDescrizioneTipoProfiloSuUtenteDaInserire(UtenteInSessioneDTO utenteInSessioneDTO, UtenteRegistratoDTO utenteRegistratoDTO) {
        if (utenteInSessioneDTO.getRuoli() != null) {

            boolean flagAdmin = utenteInSessioneDTO.getRuoli().stream()
                    .filter(Objects::nonNull)
                    .anyMatch(ruolo -> ruolo.equalsIgnoreCase("A8066:P12884"));

            boolean flagSupervisor = utenteInSessioneDTO.getRuoli().stream()
                    .filter(Objects::nonNull)
                    .anyMatch(ruolo -> ruolo.equalsIgnoreCase("A8067:P12885"));

            boolean flagUser = utenteInSessioneDTO.getRuoli().stream()
                    .filter(Objects::nonNull)
                    .anyMatch(ruolo -> ruolo.equalsIgnoreCase("A8068:P12886"));

            if (flagAdmin) {
                utenteRegistratoDTO.getTipoProfiloUtenteDTO().setDescrizione("Admin");
            }
            if (flagSupervisor) {
                utenteRegistratoDTO.getTipoProfiloUtenteDTO().setDescrizione("Supervisor");
            }
            if (flagUser) {
                utenteRegistratoDTO.getTipoProfiloUtenteDTO().setDescrizione("User");
            }
        }
        return utenteRegistratoDTO;
    }


    // Mario Rossi è il nostro Utente con Profilo [User]
    private UtenteInSessioneDTO creaUtenteConProfilo(UtenteInSessioneDTO utenteInSessioneDTO,String tipoUtente) {
        List<String> ruoli = new ArrayList<>();

        if(tipoUtente.equalsIgnoreCase("User")) {
            utenteInSessioneDTO.setNominativo("Mario Rossi");
            utenteInSessioneDTO.setQualificaVega("Utente");
            utenteInSessioneDTO.setMatricola("INPS-040886");
            utenteInSessioneDTO.setProfiloVega("Profilo 01");
            ruoli.add("A8068:P12886");
        } else if(tipoUtente.equalsIgnoreCase("Supervisor")) {
            utenteInSessioneDTO.setNome("Paolo");
            utenteInSessioneDTO.setCognome("Magliocco");
            utenteInSessioneDTO.setNominativo("Paolo Magliocco");
            utenteInSessioneDTO.setCodiceFiscale("MGLPLA89R05A511T");
            utenteInSessioneDTO.setCodiceSede4("02-SEDE-4");
            utenteInSessioneDTO.setCodiceSedeVega("02-VEGA");
            utenteInSessioneDTO.setQualificaVega("Supervisore");
            utenteInSessioneDTO.setProfiloVega("Profilo 02");
            utenteInSessioneDTO.setEmail("paolo.magliocco@inps.it");
            utenteInSessioneDTO.setMatricola("INPS-091089");
            utenteInSessioneDTO.setAccountRete("pmagliocco");
            ruoli.add("A8067:P12885");
        } else if(tipoUtente.equalsIgnoreCase("Admin")) {
            utenteInSessioneDTO.setNome("Angelo");
            utenteInSessioneDTO.setCognome("Zammataro");
            utenteInSessioneDTO.setNominativo("Angelo Zammataro");
            utenteInSessioneDTO.setCodiceFiscale("AGLZMR875R12A671P");
            utenteInSessioneDTO.setCodiceSede4("02-SEDE-4");
            utenteInSessioneDTO.setCodiceSedeVega("03-VEGA");
            utenteInSessioneDTO.setProfiloVega("Profilo 03");
            utenteInSessioneDTO.setQualificaVega("Admin");
            utenteInSessioneDTO.setEmail("angelo.zammataro@inps.it");
            utenteInSessioneDTO.setMatricola("INPS-120575");
            utenteInSessioneDTO.setAccountRete("azammataro");
            ruoli.add("A8066:P12884");
        }
        utenteInSessioneDTO.setRuoli(ruoli);
        return utenteInSessioneDTO;
    }


    public UtenteRegistratoDTO verificaEsistenzaUtenteRegistrato(HttpServletRequest request, UtenteInSessioneDTO utenteInSessioneDTO) throws ActivityPayPensFEException {
        UtenteRegistratoDTO utenteTrovato = null;
        String matricolaUtente = "";
        if(utenteInSessioneDTO != null)
            matricolaUtente = utenteInSessioneDTO.getMatricola();
        utenteTrovato = utenteRegistratoLogic.cercaUtenteRegistratoByMatricola(request, matricolaUtente);
        return utenteTrovato;
    }


    public UtenteRegistratoDTO inserisciUtenteInTabellaUtentiRegistrati(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException {
        UtenteRegistratoDTO utenteInseritoDTO = utenteRegistratoLogic.inserisciNuovoUtenteRegistrato(request, utenteRegistratoDTO);
        return utenteInseritoDTO;
    }


    public ModelAndView accediAllaDashboardPersonalizzata(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException {
        ModelAndView vistaDashboardUtente = null;
        String tipoProfiloUtente = "";
        if(utenteRegistratoDTO != null && utenteRegistratoDTO.getTipoProfiloUtenteDTO() != null){
            tipoProfiloUtente = utenteRegistratoDTO.getTipoProfiloUtenteDTO().getDescrizione();
        }
        switch (tipoProfiloUtente){
            case "User":
                log.info("Utente Semplice : [Accesso a DashBoard User]");
                vistaDashboardUtente = dashboardLogic.dashboardUserPersonalizzata(request);
                break;
                case "Supervisor":
                log.info("Utente Supervisore : [Accesso a DashBoard Supervisor]");
                vistaDashboardUtente = dashboardLogic.dashboardSupervisorPersonalizzata(request);
                break;
                case "Admin":
                log.info("Utente Amministratore : [Accesso a DashBoard Admin]");
                vistaDashboardUtente = dashboardLogic.dashboardAdminPersonalizzata(request);
                break;
                default:
                log.info("Scelta non consentita");
        }
        return vistaDashboardUtente;
    }

}
