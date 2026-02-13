package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.utility.Utility;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@ExtendWith(MockitoExtension.class)
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class HomeServiceImplTest {

    @InjectMocks
    private HomeServiceImpl homeServiceImplUnderTest;

    @Mock
    private RestTemplate restTemplate ;

    MockHttpServletRequest request = new MockHttpServletRequest();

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
    }

    @Test
    void testHome() throws Exception {

        HttpEntity<String> entity = new HttpEntity<>(
                utenteInSessioneDTO.getCodiceFiscale(),
                Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));
        String json = new String("{}");
        Mockito.when(
                        restTemplate.exchange(Utility.getMicroservizioMsOrchestratoreUrl() + "home/home",
                                HttpMethod.GET,
                                entity,
                                String.class))
                .thenReturn(
                        new ResponseEntity<>(json,
                                HttpStatus.OK));

        // Run the test
        final Map<String, Object> result = homeServiceImplUnderTest.home(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testHome2() throws Exception {

        HttpEntity<String> entity = new HttpEntity<>(
                utenteInSessioneDTO.getCodiceFiscale(),
                Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));
        String json = null;
        Mockito.when(
                        restTemplate.exchange(Utility.getMicroservizioMsOrchestratoreUrl() + "home/home",
                                HttpMethod.GET,
                                entity,
                                String.class))
                .thenReturn(
                        new ResponseEntity<>(json,
                                HttpStatus.OK));

        // Run the test
        final Map<String, Object> result = homeServiceImplUnderTest.home(request);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testHome_ThrowsActivityPayPensFEException() {
        // Setup
        HttpEntity<String> entity = new HttpEntity<>(utenteInSessioneDTO.getCodiceFiscale(),
                Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));
        Mockito.when(
                        restTemplate.exchange(Utility.getMicroservizioMsOrchestratoreUrl() + "home/home",
                                HttpMethod.GET,
                                entity,
                                String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> homeServiceImplUnderTest.home(request)).isInstanceOf(ActivityPayPensFEException.class);
    }

}
