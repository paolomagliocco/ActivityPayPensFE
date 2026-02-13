package it.inps.activitypaypensfe.general.utility;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import it.inps.AMLib.AMLib;
import it.inps.AMLib.AMUser;
import it.inps.activitypaypensfe.general.config.ActivityPayPensFEProperties;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.model.UtenteRegistratoDTO;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Base64;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@Component
public class Utility {

    private static ActivityPayPensFEProperties activityPayPensFEProperties;

    private static AMLib amLib;

    public static final int EXEC_TIME = 1;

    @Autowired
    public Utility(ActivityPayPensFEProperties activityPayPensFEProperties, AMLib amLib) {
        this.activityPayPensFEProperties = activityPayPensFEProperties;
        this.amLib = amLib;
    }

    public static String getMicroservizioMsOrchestratoreUrl() {
        return activityPayPensFEProperties.getMicroservizioMsOrchestratoreUrl();
    }

    public static String getAppVersion() {
        return activityPayPensFEProperties.getAppVersion();
    }

    //questo metodo trasforma la dataString es 01-01-2022 in localdatetime
    public static LocalDateTime dateStringToLocalDateTime(String dateString) throws ActivityPayPensFEException {
        try {
            return LocalDateTime.parse((dateString).replace("/", "-"));
        } catch (Exception e) {
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    //questo metodo trasforma la localDateTimeString es 01-01-2022T00:00:00 in localdatetime
    public static LocalDateTime localDateTimeStringToLocalDateTime(String dateString) throws ActivityPayPensFEException {
        try {
            return LocalDateTime.parse(dateString);
        } catch (Exception e) {
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    public static String localDateTimeToDateString(LocalDateTime localDateTime, String dateFormat) throws ActivityPayPensFEException {
        DateTimeFormatter customFormat = DateTimeFormatter.ofPattern(dateFormat);
        return localDateTime.format(customFormat);
    }

    public static Date dateStringToDate(String dateString, String dateFormat) throws ActivityPayPensFEException {
        try {
            return new SimpleDateFormat(dateFormat).parse(dateString);
        } catch (Exception e) {
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    public static UtenteInSessioneDTO amUserToUtenteInSessione(AMUser amUser) throws ActivityPayPensFEException {
        UtenteInSessioneDTO utenteInSessioneDTO = null;
        if (amUser != null) {
            utenteInSessioneDTO = UtenteInSessioneDTO.builder()
//                    .idTipoUtente(xTipoProfiloDTO.getId())
//                    .descrizioneTipoUtente(xTipoProfiloDTO.getDescrizione())
                    .matricola(amUser.getmatricola())
                    .nome(amUser.getnome())
                    .cognome(amUser.getcognome())
                    .nominativo(amUser.getnominativo())
                    .accountRete(amUser.getaccountRete())
                    .codiceFiscale(amUser.getcodiceFiscale())
                    .codiceSede4(amUser.getcodiceSede4())
                    .codiceSedeVega(amUser.getcodiceSedeVega())
                    .email(amUser.getemail())
                    .profiloVega(amUser.getprofiloVega())
                    .qualificaVega(amUser.getqualificaVega())
                    .ruoli(amUser.getruoli())
                    .build();
        } else {
            throw new ActivityPayPensFEException(Constants.NESSUN_UTENTE);
        }

        return utenteInSessioneDTO;
    }

    public static UtenteInSessioneDTO getUtenteInSessione(HttpServletRequest request) throws ActivityPayPensFEException {
        try {
            HttpSession session = request.getSession();
            UtenteInSessioneDTO utenteInSessioneDTO = (UtenteInSessioneDTO) session.getAttribute(Constants.KEY_UTENTE_IN_SESSIONE);
            if (utenteInSessioneDTO == null) {
                throw new ActivityPayPensFEException(Constants.UTENTE_NON_IN_SESSIONE);
            }
            return utenteInSessioneDTO;
        } catch (Exception e) {
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    public static UtenteRegistratoDTO getUtenteRegistratoDTO(HttpServletRequest request) throws ActivityPayPensFEException {
        try {
            HttpSession session = request.getSession();
            UtenteRegistratoDTO utenteRegistratoDTO = (UtenteRegistratoDTO) session.getAttribute(Constants.KEY_UTENTE_REGISTRATO);
            if (utenteRegistratoDTO == null) {
                throw new ActivityPayPensFEException(Constants.KEY_UTENTE_REGISTRATO);
            }
            return utenteRegistratoDTO;
        } catch (Exception e) {
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    public static ModelAndView paginaErrore(UtenteInSessioneDTO utenteInSessioneDTO, String descrizioneErrore) {
        ModelAndView modelAndView = new ModelAndView("pagina-errore");
        modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);
        modelAndView.addObject(Constants.DESCRIZIONE_ERRORE, descrizioneErrore);
        return modelAndView;
    }

    public static void amLibWriteLog(HttpServletRequest req, int idEvento, String parametri, int execTime, int retCode, String errDesc) {
        try {
            amLib.writeLog(req, idEvento, parametri, execTime, retCode, errDesc);
        } catch (Exception e) {
            log.error("UTILITY - amLibWriteLog - error", e.getMessage());
        }
    }

    public static Map<String, Object> setErrorMap(Boolean result, String descrizioneErrore) {
        Map<String, Object> responseMap = new HashMap<>();
        responseMap.put(Constants.RESULT, result);
        responseMap.put(Constants.DESCRIZIONE_ERRORE, descrizioneErrore);
        return responseMap;
    }

    public static void setUtenteInSessione(HttpServletRequest request, UtenteInSessioneDTO utente) throws ActivityPayPensFEException {
        if (utente == null) throw new ActivityPayPensFEException("Utente AMlib vuoto");
        if (utente.getRuoli() == null || (utente.getRuoli() != null && utente.getRuoli().size() == 0)) {
            throw new ActivityPayPensFEException("Ruoli in utente AMlib vuoti");
        }
        HttpSession session = request.getSession();
        session.setAttribute(Constants.KEY_UTENTE_IN_SESSIONE, utente);
    }

    public static void setUtenteRegistrato(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException {
        if (utenteRegistratoDTO == null) throw new ActivityPayPensFEException("Utente AMlib vuoto");
        if (utenteRegistratoDTO.getTipoProfiloUtenteDTO() == null || (utenteRegistratoDTO.getTipoProfiloUtenteDTO() != null && utenteRegistratoDTO.getTipoProfiloUtenteDTO().getAmlibCodiciRuolo().size() == 0)) {
            throw new ActivityPayPensFEException("Ruoli in utente AMlib vuoti");
        }
        HttpSession session = request.getSession();
        utenteRegistratoDTO.getTipoProfiloUtenteDTO().getDescrizione();
        session.setAttribute(Constants.KEY_UTENTE_REGISTRATO, utenteRegistratoDTO);
    }

    public static ObjectMapper getObjectMapper() {
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.setSerializationInclusion(JsonInclude.Include.NON_NULL);
        objectMapper.setSerializationInclusion(JsonInclude.Include.NON_EMPTY);
        //le seguenti due righe servono per fare in modo che l objectMapper sia in grado di trattare il localdatetime
        objectMapper.registerModule(new JavaTimeModule());
        objectMapper.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);
        return objectMapper;
    }

    public static LocalDateTime addDays(LocalDateTime date, Long days) {
        return date.plusDays(days);
    }

    public static byte[] inputStreamToByteArray(InputStream input) throws ActivityPayPensFEException {

        try {
            ByteArrayOutputStream buffer = new ByteArrayOutputStream();

            int nRead;
            byte[] data = new byte[16384];

            while ((nRead = input.read(data, 0, data.length)) != -1) {
                buffer.write(data, 0, nRead);
            }

            return buffer.toByteArray();
        } catch (Exception e) {
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }




    /* TOKEN - INIZIO */

    public static String getConnId() { return activityPayPensFEProperties.getConnId(); }

    public static String getConnSecret() { return activityPayPensFEProperties.getConnSecret(); }
    /* TOKEN - FINE */

    public static HttpHeaders creaHeaders(String codfis, Boolean content) {

        HttpHeaders headers = new HttpHeaders();

        headers.set("X-IBM-Client-Id", Utility.getConnId());
        headers.set("X-IBM-Client-Secret", Utility.getConnSecret());
        headers.set("Authorization", "Bearer " + creaToken(codfis));
        if(Boolean.TRUE.equals(content)) { headers.setContentType(MediaType.APPLICATION_JSON); }

        return headers;

    }

    public static HttpHeaders creaHeadersWithUtenteInSessione(String codfis, Boolean content, UtenteInSessioneDTO utenteInSessioneDTO) throws JsonProcessingException {
        HttpHeaders headers = new HttpHeaders();

        headers.set("X-IBM-Client-Id", Utility.getConnId());
        headers.set("X-IBM-Client-Secret", Utility.getConnSecret());
        headers.set("Authorization", "Bearer " + creaToken(codfis));
        if (Boolean.TRUE.equals(content)) {
            headers.setContentType(MediaType.APPLICATION_JSON);
        }

        // Serializza l'oggetto UtenteInSessioneDTO e lo aggiunge all'header
        ObjectMapper objectMapper = new ObjectMapper();
        headers.add("UtenteInSessione", objectMapper.writeValueAsString(utenteInSessioneDTO));

        return headers;
    }

    public static String creaToken(String codfis) {
        String token = null;

        String header = "{\"alg\": \"none\"}";
        String payload = "{\"UserId\": \""+codfis+"\",\"IdentityProvider\": \"NetINPS\"}";

        token= Base64.getEncoder().encodeToString(header.getBytes())+"."+Base64.getEncoder().encodeToString(payload.getBytes())+".";

        return token.replace("=","");

    }

}
