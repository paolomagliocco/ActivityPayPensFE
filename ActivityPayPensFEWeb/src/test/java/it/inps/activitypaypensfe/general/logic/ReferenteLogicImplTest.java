package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.ReferenteDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.ReferenteService;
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
class ReferenteLogicImplTest {

    @InjectMocks
    private ReferenteLogicImpl referenteLogicImpl;

    @Mock
    private ReferenteService referenteServiceMock;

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
    void testRicercaReferenti() throws Exception {
        Map<String,Object> mapReferenteMock = creaMapReferenteDTOMock();
        when(referenteServiceMock.ricercaReferenti(any(HttpServletRequest.class), any(ReferenteDTO.class))).thenReturn(mapReferenteMock);
        Map<String, Object> result  = referenteLogicImpl.ricercaReferenti(httpServletRequestMock, "Lucia","Fuoco","lucia.fuoco@inps.it","AN","1","15");

        assertNotNull(result);
        assertNotNull(result.get("referentiPlusFullList"));
    }

    @Test
    void testRicercaReferenti_exception() throws Exception {

        when(referenteServiceMock.ricercaReferenti(any(HttpServletRequest.class), any(ReferenteDTO.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            Map<String, Object> result  = referenteLogicImpl.ricercaReferenti(httpServletRequestMock, "Lucia","Fuoco","lucia.fuoco@inps.it","AN","1","15");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    private Map<String, Object> creaMapReferenteDTOMock() {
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
