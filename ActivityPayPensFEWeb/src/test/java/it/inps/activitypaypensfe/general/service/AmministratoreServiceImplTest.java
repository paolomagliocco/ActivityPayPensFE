package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.EmailSearchCriteriaDTO;
import it.inps.activitypaypensfe.general.model.EmailTracciamentoDTO;
import it.inps.activitypaypensfe.general.model.PaginatedResponse;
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
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.*;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;

@ExtendWith(MockitoExtension.class)
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class AmministratoreServiceImplTest {

    @InjectMocks
    private AmministratoreServiceImpl amministratoreServiceImplUnderTest;

    @Mock
    private RestTemplate restTemplate;

    HttpServletRequest request = new MockHttpServletRequest();

    @BeforeAll
    void setUp() {

        UtenteInSessioneDTO utenteInSessioneDTO = new UtenteInSessioneDTO();

        utenteInSessioneDTO.setNome("Mario");
        utenteInSessioneDTO.setCognome("Rossi");
        utenteInSessioneDTO.setIsAmministratore(Boolean.TRUE);
        utenteInSessioneDTO.setCodiceFiscale("RSSMRI100RIOM");
        utenteInSessioneDTO.setIdTipoUtente(1L);
        utenteInSessioneDTO.setRuoli(new ArrayList<>());

        request.getSession().setAttribute("utenteInSessione", utenteInSessioneDTO);
    }

    @Test
    void testGestioneMail() throws Exception {

        HttpEntity<String> entity = new HttpEntity<>(null, Utility.creaHeaders("RSSMRI100RIOM",true));
        String json = new String("{}");
        Mockito.when(
                restTemplate.exchange(Utility.getMicroservizioMsOrchestratoreUrl() + "amministratore/gestioneMail",
                        HttpMethod.GET,
                        entity,
                        String.class))
                .thenReturn(
                        new ResponseEntity<>(json,
                                HttpStatus.OK));

        // Run the test
        final Map<String, Object> result = amministratoreServiceImplUnderTest.gestioneMail(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testGestioneMail2() throws Exception {

        HttpEntity<String> entity = new HttpEntity<>(null, Utility.creaHeaders("RSSMRI100RIOM",true));
        String json = null;
        Mockito.when(
                        restTemplate.exchange(Utility.getMicroservizioMsOrchestratoreUrl() + "amministratore/gestioneMail",
                                HttpMethod.GET,
                                entity,
                                String.class))
                .thenReturn(
                        new ResponseEntity<>(json,
                                HttpStatus.OK));

        // Run the test
        final Map<String, Object> result = amministratoreServiceImplUnderTest.gestioneMail(request);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testGestioneMail_ThrowsActivityPayPensFEException() {

        // Setup
        HttpEntity<String> entity = new HttpEntity<>(null, Utility.creaHeaders("RSSMRI100RIOM",true));
        Mockito.when(
                        restTemplate.exchange(Utility.getMicroservizioMsOrchestratoreUrl() + "amministratore/gestioneMail",
                                HttpMethod.GET,
                                entity,
                                String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> amministratoreServiceImplUnderTest.gestioneMail(request))
                .isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testGestioneStoricoEmailPaginated_Success() throws Exception {
        // Given
        EmailSearchCriteriaDTO searchCriteria = new EmailSearchCriteriaDTO();
        searchCriteria.setPage(1);
        searchCriteria.setSize(10);
        // other criteria setup if needed

        String url = Utility.getMicroservizioMsOrchestratoreUrl() + "trackedEmails/searchTrackedEmailsPaginated" +
                "?page=" + searchCriteria.getPage() + "&size=" + searchCriteria.getSize();

        HttpHeaders headers = Utility.creaHeaders("RSSMRI100RIOM", true);
        HttpEntity<EmailSearchCriteriaDTO> entity = new HttpEntity<>(searchCriteria, headers);

        PaginatedResponse<EmailTracciamentoDTO> paginatedResponse = new PaginatedResponse<>();
        // setup the paginatedResponse if needed

        Mockito.when(restTemplate.exchange(
                eq(url),
                eq(HttpMethod.POST),
                eq(entity),
                any(ParameterizedTypeReference.class)
        )).thenReturn(new ResponseEntity<>(paginatedResponse, HttpStatus.OK));

        // When
        PaginatedResponse<EmailTracciamentoDTO> result = amministratoreServiceImplUnderTest.gestioneStoricoEmailPaginated(request, searchCriteria);

        // Then
        assertThat(result).isNotNull();
        // Add more assertions to validate the result
    }

    @Test
    void testGestioneStoricoEmailPaginated_ThrowsActivityPayPensFEException() {
        // Given
        EmailSearchCriteriaDTO searchCriteria = new EmailSearchCriteriaDTO();
        searchCriteria.setPage(1);
        searchCriteria.setSize(10);
        // other criteria setup if needed

        String url = Utility.getMicroservizioMsOrchestratoreUrl() + "trackedEmails/searchTrackedEmailsPaginated" +
                "?page=" + searchCriteria.getPage() + "&size=" + searchCriteria.getSize();

        HttpHeaders headers = Utility.creaHeaders("RSSMRI100RIOM", true);
        HttpEntity<EmailSearchCriteriaDTO> entity = new HttpEntity<>(searchCriteria, headers);

        Mockito.when(restTemplate.exchange(
                eq(url),
                eq(HttpMethod.POST),
                eq(entity),
                any(ParameterizedTypeReference.class)
        )).thenThrow(new RestClientException("Error"));

        // When + Then
        assertThatThrownBy(() -> amministratoreServiceImplUnderTest.gestioneStoricoEmailPaginated(request, searchCriteria))
                .isInstanceOf(ActivityPayPensFEException.class);
    }

}
