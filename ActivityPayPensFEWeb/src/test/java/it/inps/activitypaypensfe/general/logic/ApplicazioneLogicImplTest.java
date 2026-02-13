package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.ApplicazioneService;
import org.junit.jupiter.api.*;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
class ApplicazioneLogicImplTest {

    @InjectMocks
    private ApplicazioneLogicImpl applicazioneLogicImpl;

    @Mock
    private ApplicazioneService applicazioneServiceMock;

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
    void testRicercaApplicazioniPerNome() throws Exception {

        Map<String,Object> mapApplicazioneMock = creaMapApplicazioneListDTOMock();

        when(applicazioneServiceMock.ricercaApplicazioniPerNome(any(HttpServletRequest.class), any(String.class))).thenReturn(mapApplicazioneMock);
        Map<String, Object> result  = applicazioneLogicImpl.ricercaApplicazionePerNome(httpServletRequestMock,"ARCOWEB");
        assertNotNull(result);
        assertNotNull(result.get("nomeApplicazione"));
    }

    @Test
    void testRicercaApplicazioniPerNome_exception() throws Exception {

        when(applicazioneServiceMock.ricercaApplicazioniPerNome(any(HttpServletRequest.class), any(String.class))).thenThrow(new RuntimeException("Errore simulato"));
        try{
            String jsonMock = "ARCOWEB";
            Map<String, Object> result  = applicazioneLogicImpl.ricercaApplicazionePerNome(httpServletRequestMock,"ARCOWEB");
            assertNotNull(result);
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }

    private Map<String,Object> creaMapApplicazioneListDTOMock() {
        Map<String, Object> mapApplicazioneMock = new HashMap<>();
        mapApplicazioneMock.put("id", null);
        mapApplicazioneMock.put("nomeApplicazione", "ARCOWEB");
        mapApplicazioneMock.put("descrizioneApplicazione", "Applicazione che consente l'accesso alle anagrafi comunali");
        mapApplicazioneMock.put("codiceCatalogoEsteso", "TI_AN_IAE_00004");
        mapApplicazioneMock.put("codiceMacroArea", "TI");
        mapApplicazioneMock.put("nomeMacroArea", "Funzioni Trasversali di Integrazione");
        mapApplicazioneMock.put("codiceAreaFunzionale", "AN");
        mapApplicazioneMock.put("nomeAreaFunzionale", "Anagrafica");
        mapApplicazioneMock.put("codiceAreaApplicativa", "IAE");
        mapApplicazioneMock.put("nomeAreaApplicativa", "Integrazione ARCA con sistemi esterni");
        mapApplicazioneMock.put("dataInserimento", null);

        return mapApplicazioneMock;
    }


}
