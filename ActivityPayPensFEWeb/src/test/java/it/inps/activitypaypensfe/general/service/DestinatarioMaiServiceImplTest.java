package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DestinatarioMailDTO;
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
class DestinatarioMaiServiceImplTest {

    @InjectMocks
    private DestinatarioMaiServiceImpl destinatarioMaiServiceImplUnderTest;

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
    void testRicercaDestinatari() throws Exception {
        // Setup
        final DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DestinatarioMailDTO> entity = new HttpEntity<>(destinatarioMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "destinatarioMail/ricercaDestinatari",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = destinatarioMaiServiceImplUnderTest.ricercaDestinatari(request,
                destinatarioMailDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaDestinatari2() throws Exception {
        // Setup
        final DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DestinatarioMailDTO> entity = new HttpEntity<>(destinatarioMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "destinatarioMail/ricercaDestinatari",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = destinatarioMaiServiceImplUnderTest.ricercaDestinatari(request,
                destinatarioMailDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testRicercaDestinatari_ThrowsActivityPayPensFEException() {

        final DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DestinatarioMailDTO> entity = new HttpEntity<>(destinatarioMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "destinatarioMail/ricercaDestinatari",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        assertThatThrownBy(() -> destinatarioMaiServiceImplUnderTest.ricercaDestinatari(request,
                destinatarioMailDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }


    @Test
    void testSalvaDestinatarioMail() throws Exception {
        // Setup
        final DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .id(new Long(1))
                .indirizzoMail("aaa@bbb.ccc")
                .alias("aaa")
                .nominativo("bbb")
                .build();

        HttpEntity<DestinatarioMailDTO> entity = new HttpEntity<>(destinatarioMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "destinatarioMail/salvaDestinatarioMail",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = destinatarioMaiServiceImplUnderTest.salvaDestinatarioMail(
                request,
                destinatarioMailDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaDestinatarioMail2() throws Exception {
        // Setup
        final DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .id(new Long(1))
                .indirizzoMail("aaa@bbb.ccc")
                .alias("aaa")
                .nominativo("bbb")
                .build();

        HttpEntity<DestinatarioMailDTO> entity = new HttpEntity<>(destinatarioMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "destinatarioMail/salvaDestinatarioMail",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = destinatarioMaiServiceImplUnderTest.salvaDestinatarioMail(
                request,
                destinatarioMailDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testSalvaDestinatarioMail_ThrowsActivityPayPensFEException() {
        // Setup
        final DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .id(new Long(1))
                .indirizzoMail("aaa@bbb.ccc")
                .alias("aaa")
                .nominativo("bbb")
                .build();

        HttpEntity<DestinatarioMailDTO> entity = new HttpEntity<>(destinatarioMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "destinatarioMail/salvaDestinatarioMail",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> destinatarioMaiServiceImplUnderTest.salvaDestinatarioMail(request,
                destinatarioMailDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testEliminaDestinatarioMailById() throws Exception {

        final DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .id(new Long(1))
                .indirizzoMail("aaa@bbb.ccc")
                .alias("aaa")
                .nominativo("bbb")
                .build();

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "destinatarioMail/eliminaDestinatarioMailById",
                        destinatarioMailDTO.getId(),
                        String.class))
                .then(i -> "{}");

        // Setup
        // Run the test
        final Map<String, Object> result = destinatarioMaiServiceImplUnderTest.eliminaDestinatarioMailById(request, destinatarioMailDTO.getId());

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEliminaDestinatarioMailById2() throws Exception {

        final DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .id(new Long(1))
                .indirizzoMail("aaa@bbb.ccc")
                .alias("aaa")
                .nominativo("bbb")
                .build();

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "destinatarioMail/eliminaDestinatarioMailById",
                        destinatarioMailDTO.getId(),
                        String.class))
                .then(i -> null);

        // Setup
        // Run the test
        final Map<String, Object> result = destinatarioMaiServiceImplUnderTest.eliminaDestinatarioMailById(request, destinatarioMailDTO.getId());

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testEliminaDestinatarioMailById_ThrowsActivityPayPensFEException() {
        // Setup
        final DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .id(new Long(1))
                .indirizzoMail("aaa@bbb.ccc")
                .alias("aaa")
                .nominativo("bbb")
                .build();

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "destinatarioMail/eliminaDestinatarioMailById",
                        destinatarioMailDTO.getId(),
                        String.class))
                .thenThrow(new RestClientException("Error"));
        // Run the test
        assertThatThrownBy(() -> destinatarioMaiServiceImplUnderTest.eliminaDestinatarioMailById(request, destinatarioMailDTO.getId()))
                .isInstanceOf(ActivityPayPensFEException.class);
    }
}
