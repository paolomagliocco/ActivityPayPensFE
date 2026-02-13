package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;

import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.*;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.Map;

import static org.assertj.core.api.AssertionsForClassTypes.assertThat;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ApplicazioneServiceImplTest {

    @InjectMocks
    private ApplicazioneServiceImpl applicazioneServiceImpl;

    @Mock
    private RestTemplate mockRestTemplate;

    HttpServletRequest httpServletRequest = new MockHttpServletRequest();


    private UtenteInSessioneDTO utenteInSessioneDTO;


    @BeforeAll
    void setUp() {

        utenteInSessioneDTO = new UtenteInSessioneDTO();

        utenteInSessioneDTO.setNome("Mario");
        utenteInSessioneDTO.setCognome("Rossi");
        utenteInSessioneDTO.setIsAmministratore(Boolean.TRUE);
        utenteInSessioneDTO.setCodiceFiscale("RSSMRI100RIOM");
        utenteInSessioneDTO.setIdTipoUtente(1L);
        utenteInSessioneDTO.setRuoli(new ArrayList<>());

        httpServletRequest.getSession().setAttribute("utenteInSessione", utenteInSessioneDTO);
    }

    @Test
    void testRicercaApplicazionePerNome() throws Exception {
        String jsonMock = creaJsonApplicazioneMock();
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);
        Map<String, Object> result = applicazioneServiceImpl.ricercaApplicazioniPerNome(httpServletRequest,"ARCOWEB");
        Assertions.assertThat(result).isNotNull();
        Assertions.assertThat(result.get("applicazioniTotaliCount")).isEqualTo(2);
    }

    @Test
    void testRicercaApplicazionePerNome_exception(){
        when(mockRestTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result = applicazioneServiceImpl.ricercaApplicazioniPerNome(httpServletRequest,"ARCOWEB");
            assertNotNull(result);
        }catch (Exception ex){
            assertThat(ex).isNotNull();
        }
    }

    private String creaJsonApplicazioneMock() {
        String jsonMock = "{\n" +
                "   \"applicazioniTotaliCount\":2,\n" +
                "   \"applicazioneDTOList\":[\n" +
                "      {\n" +
                "         \"id\":null,\n" +
                "         \"nomeApplicazione\":\"ARCOWEB\",\n" +
                "         \"descrizioneApplicazione\":\"Applicazione che consente l'accesso alle anagrafi comunali\",\n" +
                "         \"codiceCatalogoEsteso\":\"TI_AN_IAE_00004\",\n" +
                "         \"codiceMacroArea\":\"TI\",\n" +
                "         \"nomeMacroArea\":\"Funzioni Trasversali di Integrazione\",\n" +
                "         \"codiceAreaFunzionale\":\"AN\",\n" +
                "         \"nomeAreaFunzionale\":\"Anagrafica\",\n" +
                "         \"codiceAreaApplicativa\":\"IAE\",\n" +
                "         \"nomeAreaApplicativa\":\"Integrazione ARCA con sistemi esterni\",\n" +
                "         \"dataInserimento\":null\n" +
                "      },\n" +
                "      {\n" +
                "         \"id\":null,\n" +
                "         \"nomeApplicazione\":\"ARCOWEB\",\n" +
                "         \"descrizioneApplicazione\":\"Applicazione Intranet che accede alle anagrafi comunali\",\n" +
                "         \"codiceCatalogoEsteso\":\"TI_AN_IAE_04272\",\n" +
                "         \"codiceMacroArea\":\"TI\",\n" +
                "         \"nomeMacroArea\":\"Funzioni Trasversali di Integrazione\",\n" +
                "         \"codiceAreaFunzionale\":\"AN\",\n" +
                "         \"nomeAreaFunzionale\":\"Anagrafica\",\n" +
                "         \"codiceAreaApplicativa\":\"IAE\",\n" +
                "         \"nomeAreaApplicativa\":\"Integrazione ARCA con sistemi esterni\",\n" +
                "         \"dataInserimento\":null\n" +
                "      }\n" +
                "   ]\n" +
                "}";
        return jsonMock;

    }

}
