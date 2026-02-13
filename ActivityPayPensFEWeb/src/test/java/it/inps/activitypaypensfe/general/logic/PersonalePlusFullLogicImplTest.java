package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.PersonalePlusFullDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.PersonalePlusFullService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
class PersonalePlusFullLogicImplTest {

    @InjectMocks
    private PersonalePlusFullLogicImpl personalePlusFullLogic;

    @Mock
    private PersonalePlusFullService personalePlusFullServiceMock;

   private UtenteInSessioneDTO utenteInSessioneDTO;

    HttpServletRequest httpServletRequestMock = new MockHttpServletRequest();


    @BeforeEach
    void settaUtente() {

        utenteInSessioneDTO = new UtenteInSessioneDTO();
        utenteInSessioneDTO.setNome("Mario");
        utenteInSessioneDTO.setCognome("Rossi");
        utenteInSessioneDTO.setIsAmministratore(Boolean.TRUE);
        utenteInSessioneDTO.setCodiceFiscale("RSSMRI100RIOM");
        utenteInSessioneDTO.setIdTipoUtente(1L);
        utenteInSessioneDTO.setRuoli(new ArrayList<>());

        httpServletRequestMock.getSession().setAttribute("utenteInSessione", utenteInSessioneDTO);
    }

    @Test
    void testCercaComponentiPerGruppoByNomeCognome() throws Exception {
        Map<String,Object> mapStoricoStatoGanttMock = creaMapComponentiPerPersonalePlusFullDTOMock();
        when(personalePlusFullServiceMock.cercaComponentiPerGruppoByNomeCognome(any(HttpServletRequest.class), any(PersonalePlusFullDTO.class))).thenReturn(mapStoricoStatoGanttMock);
        Map<String, Object> result  = personalePlusFullLogic.cercaComponentiPerGruppoByNomeCognome(httpServletRequestMock, "Ornella","Abate");
        assertNotNull(result);
    }

    @Test
    void testCercaComponentiPerGruppoByNomeCognome_exception() throws Exception {

        when(personalePlusFullServiceMock.cercaComponentiPerGruppoByNomeCognome(any(HttpServletRequest.class), any(PersonalePlusFullDTO.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = personalePlusFullLogic.cercaComponentiPerGruppoByNomeCognome(httpServletRequestMock, "Ornella","Abate");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }


    @Test
    void testCercaReferentiPerGruppoByNomeCognome() throws Exception {
        Map<String,Object> mapStoricoStatoGanttMock = creaMapComponentiPerPersonalePlusFullDTOMock();
        when(personalePlusFullServiceMock.cercaReferentiPerGruppoByNomeCognome(any(HttpServletRequest.class), any(PersonalePlusFullDTO.class))).thenReturn(mapStoricoStatoGanttMock);
        Map<String, Object> result  = personalePlusFullLogic.cercaReferentiPerGruppoByNomeCognome(httpServletRequestMock, "Lucia","Fuoco");
        assertNotNull(result);
    }

    @Test
    void testCercaReferentiPerGruppoByNomeCognome_exception() throws Exception {

        when(personalePlusFullServiceMock.cercaReferentiPerGruppoByNomeCognome(any(HttpServletRequest.class), any(PersonalePlusFullDTO.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = personalePlusFullLogic.cercaReferentiPerGruppoByNomeCognome(httpServletRequestMock, "Ornella","Abate");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    private Map<String, Object> creaMapComponentiPerPersonalePlusFullDTOMock() {
        Map<String, Object> persona = new HashMap<>();
        persona.put("matrAnag", "00000120");
        persona.put("cognome", "ABATE");
        persona.put("nome", "ORNELLA");
        persona.put("codiceSap", "518000");
        persona.put("sedeAttuale", "518000");
        persona.put("dataCess", null);
        persona.put("codFis", "BTARLL61D64A508S");
        persona.put("dataPass", null);
        persona.put("regAttuale", "15");
        persona.put("regione", "CAMPANIA");
        persona.put("telUfficio", null);
        persona.put("email", null);
        persona.put("dataNasc", "1961-04-24T00:00:00");
        persona.put("codAtt", null);
        persona.put("desQualb", null);
        persona.put("codiceQual", null);
        persona.put("decQual", null);
        persona.put("profilo", null);
        persona.put("decProf", null);
        persona.put("descProgb", null);
        persona.put("dataSs", "2009-05-21T00:00:00");
        persona.put("sap", null);
        persona.put("codDecreto", null);
        persona.put("descrDecreto", null);
        persona.put("codAnnot", null);
        persona.put("descrAnnotb", null);
        persona.put("profilo4", null);
        persona.put("descProgb4", null);

        List<Map<String, Object>> personalePlusFullList = new ArrayList<>();
        personalePlusFullList.add(persona);

        Map<String, Object> responseMap = new HashMap<>();
        responseMap.put("result", true);
        responseMap.put("countPersonalePlusFullTotali", 1);
        responseMap.put("personalePlusFullList", personalePlusFullList);

        return responseMap;
    }


    private Map<String, Object> creaMapReferentiPerPersonalePlusFullDTOMock() {
        Map<String, Object> referente = new HashMap<>();
        referente.put("matrAnag", "82570000");
        referente.put("cognome", "FUOCO");
        referente.put("nome", "LUCIA");
        referente.put("codiceSap", "498000");
        referente.put("sedeAttuale", "498000");
        referente.put("dataCess", null);
        referente.put("codFis", "FCULCU72A53D086W");
        referente.put("dataPass", null);
        referente.put("regAttuale", "04");
        referente.put("regione", "LOMBARDIA");
        referente.put("telUfficio", "0285621204");
        referente.put("email", "lucia.fuoco@inps.it");
        referente.put("dataNasc", "1972-01-13T00:00:00");
        referente.put("codAtt", "C000");
        referente.put("desQualb", "FUNZIONARIO");
        referente.put("codiceQual", "FUNZI");
        referente.put("decQual", "2022-11-01T00:00:00");
        referente.put("profilo", "EI");
        referente.put("decProf", "2022-11-01T00:00:00");
        referente.put("descProgb", "FUNZI/INF");

        // Aggiungi eventuali altri campi null se ti servono per completezza

        List<Map<String, Object>> referentiPlusFullList = new ArrayList<>();
        referentiPlusFullList.add(referente);

        Map<String, Object> responseMap = new HashMap<>();
        responseMap.put("result", true);
        responseMap.put("countReferentiPlusFullList", 1);
        responseMap.put("referentiPlusFullList", referentiPlusFullList);

        return responseMap;
    }




}
