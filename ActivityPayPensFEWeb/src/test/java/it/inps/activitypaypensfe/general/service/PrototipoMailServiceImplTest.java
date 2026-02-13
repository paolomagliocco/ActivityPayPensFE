package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.InvioMailDTO;
import it.inps.activitypaypensfe.general.model.PrototipoMailDTO;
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
import org.springframework.http.HttpEntity;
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
class PrototipoMailServiceImplTest {

    @InjectMocks
    private PrototipoMailServiceImpl prototipoMailServiceImplUnderTest;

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
    void testRicercaMail() throws Exception {
        // Setup
        final PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<PrototipoMailDTO> entity = new HttpEntity<>(prototipoMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/ricercaMail",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = prototipoMailServiceImplUnderTest.ricercaMail(request, prototipoMailDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaMail2() throws Exception {
        // Setup
        final PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<PrototipoMailDTO> entity = new HttpEntity<>(prototipoMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/ricercaMail",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = prototipoMailServiceImplUnderTest.ricercaMail(request, prototipoMailDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testRicercaMail_ThrowsActivityPayPensFEException() {
        // Setup
        final PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<PrototipoMailDTO> entity = new HttpEntity<>(prototipoMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/ricercaMail",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> prototipoMailServiceImplUnderTest.ricercaMail(request, prototipoMailDTO))
                .isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testEliminaPrototipoMailById() throws Exception {
        // Setup
        final PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .id(0L)
                .build();

        HttpEntity<Long> entity = new HttpEntity<>(prototipoMailDTO.getId(), Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/eliminaPrototipoMailById",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = prototipoMailServiceImplUnderTest.eliminaPrototipoMailById(request,prototipoMailDTO.getId());

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEliminaPrototipoMailById2() throws Exception {
        // Setup
        final PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .id(0L)
                .build();

        HttpEntity<Long> entity = new HttpEntity<>(prototipoMailDTO.getId(), Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/eliminaPrototipoMailById",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = prototipoMailServiceImplUnderTest.eliminaPrototipoMailById(request,prototipoMailDTO.getId());

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testEliminaPrototipoMailById_ThrowsActivityPayPensFEException() {
        // Setup
        final PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .id(0L)
                .build();

        HttpEntity<Long> entity = new HttpEntity<>(prototipoMailDTO.getId(), Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/eliminaPrototipoMailById",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> prototipoMailServiceImplUnderTest.eliminaPrototipoMailById(request,prototipoMailDTO.getId()))
                .isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testSalvaPrototipoMail() throws Exception {
        // Setup
        final PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .id(10L)
                .destinatarioMailA("aaa@bbb.ccc")
                .oggetto("oggetto")
                .testo("testo")
                .build();

        HttpEntity<PrototipoMailDTO> entity = new HttpEntity<>(prototipoMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/salvaPrototipoMail",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = prototipoMailServiceImplUnderTest.salvaPrototipoMail(request,
                prototipoMailDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaPrototipoMail2() throws Exception {
        // Setup
        final PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .id(10L)
                .destinatarioMailA("aaa@bbb.ccc")
                .oggetto("oggetto")
                .testo("testo")
                .build();

        HttpEntity<PrototipoMailDTO> entity = new HttpEntity<>(prototipoMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/salvaPrototipoMail",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = prototipoMailServiceImplUnderTest.salvaPrototipoMail(request,
                prototipoMailDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testSalvaPrototipoMail_ThrowsActivityPayPensFEException() {
        // Setup
        final PrototipoMailDTO prototipoMailDTO = PrototipoMailDTO.builder()
                .id(10L)
                .destinatarioMailA("aaa@bbb.ccc")
                .oggetto("oggetto")
                .testo("testo")
                .build();

        HttpEntity<PrototipoMailDTO> entity = new HttpEntity<>(prototipoMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/salvaPrototipoMail",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(
                () -> prototipoMailServiceImplUnderTest.salvaPrototipoMail(request, prototipoMailDTO))
                .isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testInviaMail2() throws Exception {
        // Setup
        final InvioMailDTO invioMailDTO = InvioMailDTO.builder()
                .destinatarioMailA("aaa@bbb.ccc")
                .oggetto("oggetto")
                .testo("testo")
                .build();

        HttpEntity<InvioMailDTO> entity = new HttpEntity<>(invioMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/inviaMail",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = prototipoMailServiceImplUnderTest.inviaMail(request, invioMailDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testInviaMail_ThrowsActivityPayPensFEException() {
        // Setup
        final InvioMailDTO invioMailDTO = InvioMailDTO.builder()
                .destinatarioMailA("aaa@bbb.ccc")
                .oggetto("oggetto")
                .testo("testo")
                .build();

        HttpEntity<InvioMailDTO> entity = new HttpEntity<>(invioMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/inviaMail",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> prototipoMailServiceImplUnderTest.inviaMail(request, invioMailDTO))
                .isInstanceOf(ActivityPayPensFEException.class);
    }
}
