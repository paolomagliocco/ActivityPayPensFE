package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.utility.Utility;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.*;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;
import java.net.URI;
import java.util.ArrayList;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

//@ExtendWith(SpringExtension.class)
@ExtendWith(MockitoExtension.class)
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class AutenticazioneServiceImplTest {

    @InjectMocks
    private AutenticazioneServiceImpl autenticazioneServiceImplUnderTest;

    @Mock
    private RestTemplate restTemplate ;

    //private MockRestServiceServer mockServer;

    //private ObjectMapper mapper = new ObjectMapper();

    HttpServletRequest request = new MockHttpServletRequest();

    UtenteInSessioneDTO utenteInSessioneDTO;

    @BeforeAll
    void setUp() {

        utenteInSessioneDTO = new UtenteInSessioneDTO();

        utenteInSessioneDTO.setNome("Mario");
        utenteInSessioneDTO.setCognome("Rossi");
        utenteInSessioneDTO.setIsAmministratore(Boolean.TRUE);
        utenteInSessioneDTO.setCodiceFiscale("RSSMRI100RIOM");
        utenteInSessioneDTO.setIdTipoUtente(1L);
        utenteInSessioneDTO.setRuoli(new ArrayList<>());

        request.getSession().setAttribute("utenteInSessione", utenteInSessioneDTO);

        //mockServer = MockRestServiceServer.createServer(restTemplate);
    }

    @Test
    void testAutenticazione() throws Exception {
        // Setup
        HttpEntity<UtenteInSessioneDTO> entity = new HttpEntity<>(utenteInSessioneDTO, Utility.creaHeaders("RSSMRI100RIOM",true));
        //String json = "{}";

        Mockito.when(restTemplate.postForObject(
                Utility.getMicroservizioMsOrchestratoreUrl() + "autenticazione/autenticazione",
                        entity,
                        String.class))
                //.thenReturn(json)
                .then(i -> "{}");

        // Run the test
        Map<java.lang.String, Object> result = autenticazioneServiceImplUnderTest.autenticazione(request,
                utenteInSessioneDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAutenticazione2() throws Exception {
        // Setup
        HttpEntity<UtenteInSessioneDTO> entity = new HttpEntity<>(utenteInSessioneDTO, Utility.creaHeaders("RSSMRI100RIOM",true));
        //String json = "{}";

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "autenticazione/autenticazione",
                        entity,
                        String.class))
                //.thenReturn(json)
                .then(i -> null);

        // Run the test
        Map<java.lang.String, Object> result = autenticazioneServiceImplUnderTest.autenticazione(request,
                utenteInSessioneDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testAutenticazione_ThrowsActivityPayPensFEException() {
        // Setup
        HttpEntity<UtenteInSessioneDTO> entity = new HttpEntity<>(utenteInSessioneDTO, Utility.creaHeaders("RSSMRI100RIOM",true));
        Mockito.when(
                        restTemplate.postForObject(Utility.getMicroservizioMsOrchestratoreUrl() + "amministratore/gestioneMail",
                                entity,
                                String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(
                () -> autenticazioneServiceImplUnderTest.autenticazione(request, utenteInSessioneDTO))
                .isInstanceOf(ActivityPayPensFEException.class);
    }
}
