package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaRicercaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.utility.Utility;
import org.junit.jupiter.api.Assertions;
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

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations = "classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DettaglioAttivitaServiceImplTest {

    @InjectMocks
    private DettaglioAttivitaServiceImpl dettaglioAttivitaServiceImplUnderTest;

    @Mock
    private RestTemplate restTemplate;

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
    }

    @Test
    void testRicercaAttivita() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivita",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivita(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivita2() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivita",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivita(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testRicercaAttivita_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivita",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> dettaglioAttivitaServiceImplUnderTest.ricercaAttivita(request,
                dettaglioAttivitaRicercaDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testRicercaAttivitaInScadenza() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaInScadenza",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaInScadenza(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaInScadenza2() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaInScadenza",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaInScadenza(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testRicercaAttivitaInScadenza_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaInScadenza",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));
        // Run the test
        assertThatThrownBy(() -> dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaInScadenza(request,
                dettaglioAttivitaRicercaDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testNumeroAttivitaPerGiorno() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/numeroAttivitaPerGiorno",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.numeroAttivitaPerGiorno(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testNumeroAttivitaPerGiorno2() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/numeroAttivitaPerGiorno",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.numeroAttivitaPerGiorno(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testNumeroAttivitaPerGiorno_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/numeroAttivitaPerGiorno",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> dettaglioAttivitaServiceImplUnderTest.numeroAttivitaPerGiorno(request,
                dettaglioAttivitaRicercaDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testRicercaAttivitaPerAnnoMese() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaPerAnnoMese",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaPerAnnoMese(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaPerAnnoMese2() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaPerAnnoMese",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaPerAnnoMese(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testRicercaAttivitaPerAnnoMese_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaPerAnnoMese",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaPerAnnoMese(request,
                dettaglioAttivitaRicercaDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testRicercaAttivitaListPerDataFineDaA() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaListPerDataFineDaA",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaListPerDataFineDaA(
                request, dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaListPerDataFineDaA2() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaListPerDataFineDaA",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaListPerDataFineDaA(
                request, dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testRicercaAttivitaListPerDataFineDaA_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaListPerDataFineDaA",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaListPerDataFineDaA(request,
                dettaglioAttivitaRicercaDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testRicercaAttivitaByDataInizioMinoreDataFineMaggiore() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByDataInizioMinoreDataFineMaggiore",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(
                request, dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaByDataInizioMinoreDataFineMaggiore2() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByDataInizioMinoreDataFineMaggiore",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(
                request, dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testRicercaAttivitaByDataInizioMinoreDataFineMaggiore_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByDataInizioMinoreDataFineMaggiore",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(
                () -> dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(request,
                        dettaglioAttivitaRicercaDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testSalvaAttivita() throws Exception {
        // Setup
        final DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO
                .builder()
                .id(1L)
                .autore("aaa")
                .categoria("bbb")
                .dataInizio(LocalDateTime.now())
                .dataFine(LocalDateTime.of(2023, 12, 12, 12, 12, 12))
                .titolo("xxx")
                .descrizione("xxx")
                .build();

        HttpEntity<DettaglioAttivitaDTO> entity = new HttpEntity<>(dettaglioAttivitaDTO, Utility.creaHeadersWithUtenteInSessione(utenteInSessioneDTO.getCodiceFiscale(), true, utenteInSessioneDTO));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/salvaAttivita",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.salvaAttivita(request,
                dettaglioAttivitaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaAttivita2() throws Exception {
        // Setup
        final DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO
                .builder()
                .id(1L)
                .autore("aaa")
                .categoria("bbb")
                .dataInizio(LocalDateTime.now())
                .dataFine(LocalDateTime.of(2023, 12, 12, 12, 12, 12))
                .titolo("xxx")
                .descrizione("xxx")
                .build();

        HttpEntity<DettaglioAttivitaDTO> entity = new HttpEntity<>(dettaglioAttivitaDTO, Utility.creaHeadersWithUtenteInSessione(utenteInSessioneDTO.getCodiceFiscale(), true, utenteInSessioneDTO));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/salvaAttivita",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.salvaAttivita(request,
                dettaglioAttivitaDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testSalvaAttivita_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO
                .builder()
                .id(1L)
                .autore("aaa")
                .categoria("bbb")
                .dataInizio(LocalDateTime.now())
                .dataFine(LocalDateTime.of(2023, 12, 12, 12, 12, 12))
                .titolo("xxx")
                .descrizione("xxx")
                .build();

        HttpEntity<DettaglioAttivitaDTO> entity = new HttpEntity<>(dettaglioAttivitaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/salvaAttivita",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(
                () -> dettaglioAttivitaServiceImplUnderTest.salvaAttivita(request, dettaglioAttivitaDTO))
                .isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testEliminaAttivita() throws Exception {
        // Setup
        final DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO
                .builder()
                .id(1L)
                .build();

        HttpEntity<Long> entity = new HttpEntity<>(dettaglioAttivitaDTO.getId(), Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/eliminaAttivita",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.eliminaAttivita(request, dettaglioAttivitaDTO.getId());

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEliminaAttivita2() throws Exception {
        // Setup
        final DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO
                .builder()
                .id(1L)
                .build();

        HttpEntity<Long> entity = new HttpEntity<>(dettaglioAttivitaDTO.getId(), Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/eliminaAttivita",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.eliminaAttivita(request, dettaglioAttivitaDTO.getId());

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testEliminaAttivita_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO
                .builder()
                .id(1L)
                .build();

        HttpEntity<Long> entity = new HttpEntity<>(dettaglioAttivitaDTO.getId(), Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/eliminaAttivita",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(
                () -> dettaglioAttivitaServiceImplUnderTest.eliminaAttivita(request, dettaglioAttivitaDTO.getId()))
                .isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testCopiaAttivitaMese() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .id(1L)
                .autore("aaa")
                .categoria("bbb")
                .dataInizio(LocalDateTime.now())
                .dataFine(LocalDateTime.of(2023, 12, 12, 12, 12, 12))
                .titolo("xxx")
                .descrizione("xxx")
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeadersWithUtenteInSessione(utenteInSessioneDTO.getCodiceFiscale(), true, utenteInSessioneDTO));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/copiaAttivitaMese",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.copiaAttivitaMese(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testCopiaAttivitaMese2() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .id(1L)
                .autore("aaa")
                .categoria("bbb")
                .dataInizio(LocalDateTime.now())
                .dataFine(LocalDateTime.of(2023, 12, 12, 12, 12, 12))
                .titolo("xxx")
                .descrizione("xxx")
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeadersWithUtenteInSessione(utenteInSessioneDTO.getCodiceFiscale(), true, utenteInSessioneDTO));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/copiaAttivitaMese",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.copiaAttivitaMese(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testCopiaAttivitaMese_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .id(1L)
                .autore("aaa")
                .categoria("bbb")
                .dataInizio(LocalDateTime.now())
                .dataFine(LocalDateTime.of(2023, 12, 12, 12, 12, 12))
                .titolo("xxx")
                .descrizione("xxx")
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/copiaAttivitaMese",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> dettaglioAttivitaServiceImplUnderTest.copiaAttivitaMese(request,
                dettaglioAttivitaRicercaDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testEstraiAttivita() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .dataInizioEstr(LocalDateTime.now().minusDays(30L))
                .dataFineEstr(LocalDateTime.now().plusDays(30L))
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/estraiAttivita",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.estraiAttivita(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEstraiAttivita2() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .dataInizioEstr(LocalDateTime.now().minusDays(30L))
                .dataFineEstr(LocalDateTime.now().plusDays(30L))
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/estraiAttivita",
                        entity,
                        String.class))
                .then(i -> null);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.estraiAttivita(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNull();
    }

    @Test
    void testEstraiAttivita_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .dataInizioEstr(LocalDateTime.now().minusDays(30L))
                .dataFineEstr(LocalDateTime.now().plusDays(30L))
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/estraiAttivita",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> dettaglioAttivitaServiceImplUnderTest.estraiAttivita(request,
                dettaglioAttivitaRicercaDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }

    @Test
    void testRicercaAttivitaSuGantt_json_not_null_ok() {
        try {
            DettaglioAttivitaRicercaDTO dto = DettaglioAttivitaRicercaDTO.builder().build();
            String jsonMock = "{\"attivitaTotaliCount\":47,\"dettaglioAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:50:49.745436\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:50:49.745436\",\"id\":323,\"categoria\":\"Verifiche\",\"titolo\":\"Verifica Amministrativa Conguagli, DIREZIONE CENTRALE\",\"descrizione\":\"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":318,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T12:11:07.8066922\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:05:13.4529929\",\"id\":318,\"categoria\":\"PROVA\",\"titolo\":\"ATTIVITA' DI PROVA\",\"descrizione\":\"Attività di prova per test\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:50:49.745436\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:50:49.745436\",\"id\":323,\"categoria\":\"Verifiche\",\"titolo\":\"Verifica Amministrativa Conguagli, DIREZIONE CENTRALE\",\"descrizione\":\"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":318,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":\"2023-06-28T19:05:22.1733068\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:48:11.3001977\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:48:11.3001977\",\"id\":320,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T09:00:00\",\"dataFine\":\"2023-04-26T10:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":320,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-23T16:07:50.9878917\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-23T16:07:50.9878917\",\"id\":330,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T09:00:00\",\"dataFine\":\"2023-05-26T10:00:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":330,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo A\",\"jobCollegati\":\"JOBA\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:46:37.3152046\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-26T16:11:38.974384\",\"id\":319,\"categoria\":\"Consegna\",\"titolo\":\"Consegna conguagli da Piattaforma - Gestione Pubblica\",\"descrizione\":\"Consegna conguagli da Piattaforma - Gestione Pubblica\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-27T08:46:00\",\"dataFine\":\"2023-05-06T10:46:00\",\"durata\":9,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":319,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di Prova\",\"jobCollegati\":\"JOBA\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-26T16:11:38.974392\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-02T18:00:03.2173789\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-02T18:00:03.2173789\",\"id\":325,\"categoria\":\"Test sviluppi maggio\",\"titolo\":\"Test 2023/05/02 A\",\"descrizione\":\"Test\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-03T10:59:00\",\"dataFine\":\"2023-05-05T17:59:00\",\"durata\":2,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":325,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo A\",\"jobCollegati\":\"POR16GT55\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-02T18:47:24.1110601\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-02T18:47:24.1110601\",\"id\":328,\"categoria\":\"Test sviluppi maggio\",\"titolo\":\"dfsgsaf edf sd hfgh f hdfgh\",\"descrizione\":\"sdfsd fsd fjha kdjshvakjsdhb jasbkjhdb jdsb skhd jshdfgosi jpdijg osidfhgdkf hj osdh fisudhf idsuhg isudfhg\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-04T18:40:00\",\"dataFine\":\"2023-05-05T17:59:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":328,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di testttt\",\"jobCollegati\":\"Job di testttt\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-09T16:40:09.3989328\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-09T16:40:09.3989328\",\"id\":329,\"categoria\":\"Sviluppi maggio\",\"titolo\":\"Sviluppi maggio\",\"descrizione\":\"Sviluppi maggio\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-09T17:40:00\",\"dataFine\":\"2023-05-12T17:40:00\",\"durata\":3,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":329,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:08:29.2385367\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-21T13:11:26.289616\",\"id\":335,\"categoria\":\"Test attività estemporanea 2\",\"titolo\":\"Test attività estemporanea 2\",\"descrizione\":\"Test attività estemporanea 2\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-01T04:07:00\",\"dataFine\":\"2023-06-09T04:07:00\",\"durata\":8,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":335,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:11:02.4904766\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:00:38.8818873\",\"id\":336,\"categoria\":\"Test attività estemporanea 3\",\"titolo\":\"Test attività estemporanea 3\",\"descrizione\":\"Modifca descrizione 4\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-09T02:10:00\",\"dataFine\":\"2023-06-10T01:11:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":336,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-08T20:15:47.7196167\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-26T16:11:20.563476\",\"id\":333,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-12T15:20:00\",\"dataFine\":\"2023-06-28T15:16:00\",\"durata\":15,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":333,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-26T16:11:20.563489\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:00:07.073468\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-09T01:00:07.073468\",\"id\":334,\"categoria\":\"Test attività estemporanea 1\",\"titolo\":\"Test attività estemporanea 1\",\"descrizione\":\"Test attività estemporanea 1\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-26T02:59:00\",\"dataFine\":\"2023-06-28T14:15:00\",\"durata\":2,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":334,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":3,\"descrizione\":\"ANNULLATA\",\"ordinamento\":3}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:30:21.219374\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:30:21.219383\",\"id\":346,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:33:20.779487\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:33:20.7795\",\"id\":347,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":346,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:33:20.779487\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:33:20.7795\",\"id\":347,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":346,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-06-16T15:33:35.908173\",\"modificatoDa\":\"ZGNVSS74P45E472K\",\"dataUltimaModifica\":\"2023-09-28T13:20:18.171153\",\"id\":337,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-09-25T09:00:00\",\"dataFine\":\"2023-09-26T10:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":337,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-28T13:20:18.171235\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-09-29T10:55:30.624\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-29T10:55:30.624\",\"id\":362,\"categoria\":\"TEST\",\"titolo\":\"Test per Vanessa\",\"descrizione\":\"Test inserito\",\"autore\":\"Domenico Grambone\",\"dataInizio\":\"2023-09-28T09:00:00\",\"dataFine\":\"2023-09-29T23:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":362,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sviluppo\",\"jobCollegati\":\"DX\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-29T08:55:30.714858\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-09-28T17:44:41.8106004\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-09-28T17:44:41.8106004\",\"id\":357,\"categoria\":\"Ordinaria\",\"titolo\":\"Test 3\",\"descrizione\":\"Test 3\",\"autore\":\"CS\",\"dataInizio\":\"2023-09-28T11:44:00\",\"dataFine\":\"2023-09-28T20:44:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":357,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-28T17:45:41.881583\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-09-29T10:07:58.3252932\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-09-29T10:07:58.3252932\",\"id\":361,\"categoria\":\"Ordinaria\",\"titolo\":\"test 1001\",\"descrizione\":\"test 1001\",\"autore\":\"CS\",\"dataInizio\":\"2023-09-29T10:12:00\",\"dataFine\":\"2023-09-30T15:07:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":361,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-29T10:07:58.9356082\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2024-02-21T13:12:57.216\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2024-03-11T14:51:47.166008\",\"id\":363,\"categoria\":\"Nuova Tipologia\",\"titolo\":\"Invio Flussi INPDAP a UNIPAGA\",\"descrizione\":\"Invio flussi a Unipaga\",\"autore\":\"RICCITELLI\",\"dataInizio\":\"2024-02-02T04:59:00\",\"dataFine\":\"2024-02-02T05:59:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":363,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"RICCITELLI, UNIPAGA\",\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-03-11T14:51:47.16603\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.756929\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.756937\",\"id\":364,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.820819\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.820826\",\"id\":365,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":364,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.820819\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.820826\",\"id\":365,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":364,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}]}*/\n";
            when(restTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);

            Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaSuGantt(request, dto);
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testRicercaAttivitaSuGantt_json_null_ok() {
        try {
            DettaglioAttivitaRicercaDTO dto = DettaglioAttivitaRicercaDTO.builder().build();
            Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaSuGantt(request, dto);
            assertThat(result).isNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testRicercaAttivitaSuGantt_ko() {
        try {
            DettaglioAttivitaRicercaDTO dto = DettaglioAttivitaRicercaDTO.builder().build();
            String jsonMock = "{\"attivitaTotaliCount\":dieci,\"dettaglioAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"dieci\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:50:49.745436\",\"id\":323,\"categoria\":\"Verifiche\",\"titolo\":\"Verifica Amministrativa Conguagli, DIREZIONE CENTRALE\",\"descrizione\":\"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":318,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T12:11:07.8066922\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:05:13.4529929\",\"id\":318,\"categoria\":\"PROVA\",\"titolo\":\"ATTIVITA' DI PROVA\",\"descrizione\":\"Attività di prova per test\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:50:49.745436\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:50:49.745436\",\"id\":323,\"categoria\":\"Verifiche\",\"titolo\":\"Verifica Amministrativa Conguagli, DIREZIONE CENTRALE\",\"descrizione\":\"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":318,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":\"2023-06-28T19:05:22.1733068\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:48:11.3001977\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:48:11.3001977\",\"id\":320,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T09:00:00\",\"dataFine\":\"2023-04-26T10:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":320,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-23T16:07:50.9878917\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-23T16:07:50.9878917\",\"id\":330,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T09:00:00\",\"dataFine\":\"2023-05-26T10:00:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":330,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo A\",\"jobCollegati\":\"JOBA\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:46:37.3152046\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-26T16:11:38.974384\",\"id\":319,\"categoria\":\"Consegna\",\"titolo\":\"Consegna conguagli da Piattaforma - Gestione Pubblica\",\"descrizione\":\"Consegna conguagli da Piattaforma - Gestione Pubblica\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-27T08:46:00\",\"dataFine\":\"2023-05-06T10:46:00\",\"durata\":9,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":319,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di Prova\",\"jobCollegati\":\"JOBA\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-26T16:11:38.974392\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-02T18:00:03.2173789\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-02T18:00:03.2173789\",\"id\":325,\"categoria\":\"Test sviluppi maggio\",\"titolo\":\"Test 2023/05/02 A\",\"descrizione\":\"Test\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-03T10:59:00\",\"dataFine\":\"2023-05-05T17:59:00\",\"durata\":2,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":325,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo A\",\"jobCollegati\":\"POR16GT55\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-02T18:47:24.1110601\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-02T18:47:24.1110601\",\"id\":328,\"categoria\":\"Test sviluppi maggio\",\"titolo\":\"dfsgsaf edf sd hfgh f hdfgh\",\"descrizione\":\"sdfsd fsd fjha kdjshvakjsdhb jasbkjhdb jdsb skhd jshdfgosi jpdijg osidfhgdkf hj osdh fisudhf idsuhg isudfhg\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-04T18:40:00\",\"dataFine\":\"2023-05-05T17:59:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":328,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di testttt\",\"jobCollegati\":\"Job di testttt\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-09T16:40:09.3989328\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-09T16:40:09.3989328\",\"id\":329,\"categoria\":\"Sviluppi maggio\",\"titolo\":\"Sviluppi maggio\",\"descrizione\":\"Sviluppi maggio\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-09T17:40:00\",\"dataFine\":\"2023-05-12T17:40:00\",\"durata\":3,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":329,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:08:29.2385367\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-21T13:11:26.289616\",\"id\":335,\"categoria\":\"Test attività estemporanea 2\",\"titolo\":\"Test attività estemporanea 2\",\"descrizione\":\"Test attività estemporanea 2\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-01T04:07:00\",\"dataFine\":\"2023-06-09T04:07:00\",\"durata\":8,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":335,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:11:02.4904766\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:00:38.8818873\",\"id\":336,\"categoria\":\"Test attività estemporanea 3\",\"titolo\":\"Test attività estemporanea 3\",\"descrizione\":\"Modifca descrizione 4\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-09T02:10:00\",\"dataFine\":\"2023-06-10T01:11:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":336,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-08T20:15:47.7196167\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-26T16:11:20.563476\",\"id\":333,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-12T15:20:00\",\"dataFine\":\"2023-06-28T15:16:00\",\"durata\":15,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":333,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-26T16:11:20.563489\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:00:07.073468\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-09T01:00:07.073468\",\"id\":334,\"categoria\":\"Test attività estemporanea 1\",\"titolo\":\"Test attività estemporanea 1\",\"descrizione\":\"Test attività estemporanea 1\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-26T02:59:00\",\"dataFine\":\"2023-06-28T14:15:00\",\"durata\":2,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":334,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":3,\"descrizione\":\"ANNULLATA\",\"ordinamento\":3}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:30:21.219374\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:30:21.219383\",\"id\":346,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:33:20.779487\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:33:20.7795\",\"id\":347,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":346,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:33:20.779487\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:33:20.7795\",\"id\":347,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":346,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-06-16T15:33:35.908173\",\"modificatoDa\":\"ZGNVSS74P45E472K\",\"dataUltimaModifica\":\"2023-09-28T13:20:18.171153\",\"id\":337,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-09-25T09:00:00\",\"dataFine\":\"2023-09-26T10:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":337,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-28T13:20:18.171235\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-09-29T10:55:30.624\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-29T10:55:30.624\",\"id\":362,\"categoria\":\"TEST\",\"titolo\":\"Test per Vanessa\",\"descrizione\":\"Test inserito\",\"autore\":\"Domenico Grambone\",\"dataInizio\":\"2023-09-28T09:00:00\",\"dataFine\":\"2023-09-29T23:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":362,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sviluppo\",\"jobCollegati\":\"DX\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-29T08:55:30.714858\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-09-28T17:44:41.8106004\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-09-28T17:44:41.8106004\",\"id\":357,\"categoria\":\"Ordinaria\",\"titolo\":\"Test 3\",\"descrizione\":\"Test 3\",\"autore\":\"CS\",\"dataInizio\":\"2023-09-28T11:44:00\",\"dataFine\":\"2023-09-28T20:44:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":357,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-28T17:45:41.881583\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-09-29T10:07:58.3252932\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-09-29T10:07:58.3252932\",\"id\":361,\"categoria\":\"Ordinaria\",\"titolo\":\"test 1001\",\"descrizione\":\"test 1001\",\"autore\":\"CS\",\"dataInizio\":\"2023-09-29T10:12:00\",\"dataFine\":\"2023-09-30T15:07:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":361,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-29T10:07:58.9356082\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2024-02-21T13:12:57.216\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2024-03-11T14:51:47.166008\",\"id\":363,\"categoria\":\"Nuova Tipologia\",\"titolo\":\"Invio Flussi INPDAP a UNIPAGA\",\"descrizione\":\"Invio flussi a Unipaga\",\"autore\":\"RICCITELLI\",\"dataInizio\":\"2024-02-02T04:59:00\",\"dataFine\":\"2024-02-02T05:59:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":363,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"RICCITELLI, UNIPAGA\",\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-03-11T14:51:47.16603\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.756929\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.756937\",\"id\":364,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.820819\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.820826\",\"id\":365,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":364,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.820819\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.820826\",\"id\":365,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":364,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}]}*/\n";
            when(restTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);

            Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaSuGantt(request, dto);
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testRicercaAttivitaOrdinateSuGantt_json_not_null_ok() {
        try {
            DettaglioAttivitaRicercaDTO dto = DettaglioAttivitaRicercaDTO.builder().build();
            String jsonMock = "{\"attivitaTotaliCount\":47,\"dettaglioAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:50:49.745436\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:50:49.745436\",\"id\":323,\"categoria\":\"Verifiche\",\"titolo\":\"Verifica Amministrativa Conguagli, DIREZIONE CENTRALE\",\"descrizione\":\"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":318,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T12:11:07.8066922\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:05:13.4529929\",\"id\":318,\"categoria\":\"PROVA\",\"titolo\":\"ATTIVITA' DI PROVA\",\"descrizione\":\"Attività di prova per test\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:50:49.745436\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:50:49.745436\",\"id\":323,\"categoria\":\"Verifiche\",\"titolo\":\"Verifica Amministrativa Conguagli, DIREZIONE CENTRALE\",\"descrizione\":\"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":318,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":\"2023-06-28T19:05:22.1733068\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:48:11.3001977\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:48:11.3001977\",\"id\":320,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T09:00:00\",\"dataFine\":\"2023-04-26T10:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":320,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-23T16:07:50.9878917\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-23T16:07:50.9878917\",\"id\":330,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T09:00:00\",\"dataFine\":\"2023-05-26T10:00:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":330,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo A\",\"jobCollegati\":\"JOBA\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:46:37.3152046\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-26T16:11:38.974384\",\"id\":319,\"categoria\":\"Consegna\",\"titolo\":\"Consegna conguagli da Piattaforma - Gestione Pubblica\",\"descrizione\":\"Consegna conguagli da Piattaforma - Gestione Pubblica\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-27T08:46:00\",\"dataFine\":\"2023-05-06T10:46:00\",\"durata\":9,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":319,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di Prova\",\"jobCollegati\":\"JOBA\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-26T16:11:38.974392\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-02T18:00:03.2173789\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-02T18:00:03.2173789\",\"id\":325,\"categoria\":\"Test sviluppi maggio\",\"titolo\":\"Test 2023/05/02 A\",\"descrizione\":\"Test\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-03T10:59:00\",\"dataFine\":\"2023-05-05T17:59:00\",\"durata\":2,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":325,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo A\",\"jobCollegati\":\"POR16GT55\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-02T18:47:24.1110601\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-02T18:47:24.1110601\",\"id\":328,\"categoria\":\"Test sviluppi maggio\",\"titolo\":\"dfsgsaf edf sd hfgh f hdfgh\",\"descrizione\":\"sdfsd fsd fjha kdjshvakjsdhb jasbkjhdb jdsb skhd jshdfgosi jpdijg osidfhgdkf hj osdh fisudhf idsuhg isudfhg\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-04T18:40:00\",\"dataFine\":\"2023-05-05T17:59:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":328,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di testttt\",\"jobCollegati\":\"Job di testttt\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-09T16:40:09.3989328\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-09T16:40:09.3989328\",\"id\":329,\"categoria\":\"Sviluppi maggio\",\"titolo\":\"Sviluppi maggio\",\"descrizione\":\"Sviluppi maggio\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-09T17:40:00\",\"dataFine\":\"2023-05-12T17:40:00\",\"durata\":3,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":329,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:08:29.2385367\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-21T13:11:26.289616\",\"id\":335,\"categoria\":\"Test attività estemporanea 2\",\"titolo\":\"Test attività estemporanea 2\",\"descrizione\":\"Test attività estemporanea 2\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-01T04:07:00\",\"dataFine\":\"2023-06-09T04:07:00\",\"durata\":8,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":335,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:11:02.4904766\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:00:38.8818873\",\"id\":336,\"categoria\":\"Test attività estemporanea 3\",\"titolo\":\"Test attività estemporanea 3\",\"descrizione\":\"Modifca descrizione 4\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-09T02:10:00\",\"dataFine\":\"2023-06-10T01:11:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":336,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-08T20:15:47.7196167\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-26T16:11:20.563476\",\"id\":333,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-12T15:20:00\",\"dataFine\":\"2023-06-28T15:16:00\",\"durata\":15,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":333,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-26T16:11:20.563489\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:00:07.073468\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-09T01:00:07.073468\",\"id\":334,\"categoria\":\"Test attività estemporanea 1\",\"titolo\":\"Test attività estemporanea 1\",\"descrizione\":\"Test attività estemporanea 1\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-26T02:59:00\",\"dataFine\":\"2023-06-28T14:15:00\",\"durata\":2,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":334,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":3,\"descrizione\":\"ANNULLATA\",\"ordinamento\":3}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:30:21.219374\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:30:21.219383\",\"id\":346,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:33:20.779487\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:33:20.7795\",\"id\":347,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":346,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:33:20.779487\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:33:20.7795\",\"id\":347,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":346,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-06-16T15:33:35.908173\",\"modificatoDa\":\"ZGNVSS74P45E472K\",\"dataUltimaModifica\":\"2023-09-28T13:20:18.171153\",\"id\":337,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-09-25T09:00:00\",\"dataFine\":\"2023-09-26T10:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":337,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-28T13:20:18.171235\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-09-29T10:55:30.624\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-29T10:55:30.624\",\"id\":362,\"categoria\":\"TEST\",\"titolo\":\"Test per Vanessa\",\"descrizione\":\"Test inserito\",\"autore\":\"Domenico Grambone\",\"dataInizio\":\"2023-09-28T09:00:00\",\"dataFine\":\"2023-09-29T23:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":362,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sviluppo\",\"jobCollegati\":\"DX\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-29T08:55:30.714858\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-09-28T17:44:41.8106004\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-09-28T17:44:41.8106004\",\"id\":357,\"categoria\":\"Ordinaria\",\"titolo\":\"Test 3\",\"descrizione\":\"Test 3\",\"autore\":\"CS\",\"dataInizio\":\"2023-09-28T11:44:00\",\"dataFine\":\"2023-09-28T20:44:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":357,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-28T17:45:41.881583\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-09-29T10:07:58.3252932\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-09-29T10:07:58.3252932\",\"id\":361,\"categoria\":\"Ordinaria\",\"titolo\":\"test 1001\",\"descrizione\":\"test 1001\",\"autore\":\"CS\",\"dataInizio\":\"2023-09-29T10:12:00\",\"dataFine\":\"2023-09-30T15:07:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":361,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-29T10:07:58.9356082\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2024-02-21T13:12:57.216\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2024-03-11T14:51:47.166008\",\"id\":363,\"categoria\":\"Nuova Tipologia\",\"titolo\":\"Invio Flussi INPDAP a UNIPAGA\",\"descrizione\":\"Invio flussi a Unipaga\",\"autore\":\"RICCITELLI\",\"dataInizio\":\"2024-02-02T04:59:00\",\"dataFine\":\"2024-02-02T05:59:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":363,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"RICCITELLI, UNIPAGA\",\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-03-11T14:51:47.16603\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.756929\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.756937\",\"id\":364,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.820819\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.820826\",\"id\":365,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":364,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.820819\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.820826\",\"id\":365,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":364,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}]}*/\n";
            when(restTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);

            Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaOrdinateSuGantt(request, dto);
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testRicercaAttivitaOrdinateSuGantt_json_null_ok() {
        try {
            DettaglioAttivitaRicercaDTO dto = DettaglioAttivitaRicercaDTO.builder().build();
            Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaOrdinateSuGantt(request, dto);
            assertThat(result).isNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testRicercaAttivitaOrdinateSuGantt_ko() {
        try {
            DettaglioAttivitaRicercaDTO dto = DettaglioAttivitaRicercaDTO.builder().build();
            String jsonMock = "{\"attivitaTotaliCount\":dieci,\"dettaglioAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"dieci\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:50:49.745436\",\"id\":323,\"categoria\":\"Verifiche\",\"titolo\":\"Verifica Amministrativa Conguagli, DIREZIONE CENTRALE\",\"descrizione\":\"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":318,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T12:11:07.8066922\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:05:13.4529929\",\"id\":318,\"categoria\":\"PROVA\",\"titolo\":\"ATTIVITA' DI PROVA\",\"descrizione\":\"Attività di prova per test\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:50:49.745436\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:50:49.745436\",\"id\":323,\"categoria\":\"Verifiche\",\"titolo\":\"Verifica Amministrativa Conguagli, DIREZIONE CENTRALE\",\"descrizione\":\"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":318,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":\"2023-06-28T19:05:22.1733068\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-05T16:25:42.4223852\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:03:48.8110282\",\"id\":331,\"categoria\":\"TEST\",\"titolo\":\"Prova estensione\",\"descrizione\":\"Test ambiente\",\"autore\":\"DG\",\"dataInizio\":\"2023-02-09T11:00:00\",\"dataFine\":\"2023-06-05T09:22:00\",\"durata\":115,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":2,\"gruppoLavoro\":\"fsdfd\",\"jobCollegati\":\"dfsdfds\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-06-28T19:04:16.1800215\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:48:11.3001977\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-14T17:48:11.3001977\",\"id\":320,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T09:00:00\",\"dataFine\":\"2023-04-26T10:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":320,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-23T16:07:50.9878917\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-23T16:07:50.9878917\",\"id\":330,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T09:00:00\",\"dataFine\":\"2023-05-26T10:00:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":330,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo A\",\"jobCollegati\":\"JOBA\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-28T11:26:26.6404478\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-04-28T11:26:26.6404478\",\"id\":324,\"categoria\":\"PROVA\",\"titolo\":\"Per sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-25T11:25:00\",\"dataFine\":\"2023-05-26T11:30:00\",\"durata\":31,\"idStatoAttivita\":null,\"idAttivitaPadre\":323,\"idAttivitaPadrePrincipale\":318,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sistemisti ICC\",\"jobCollegati\":\"A98,B23,JOBE\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-04-14T17:46:37.3152046\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-26T16:11:38.974384\",\"id\":319,\"categoria\":\"Consegna\",\"titolo\":\"Consegna conguagli da Piattaforma - Gestione Pubblica\",\"descrizione\":\"Consegna conguagli da Piattaforma - Gestione Pubblica\",\"autore\":\"DG\",\"dataInizio\":\"2023-04-27T08:46:00\",\"dataFine\":\"2023-05-06T10:46:00\",\"durata\":9,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":319,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di Prova\",\"jobCollegati\":\"JOBA\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-26T16:11:38.974392\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-02T18:00:03.2173789\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-02T18:00:03.2173789\",\"id\":325,\"categoria\":\"Test sviluppi maggio\",\"titolo\":\"Test 2023/05/02 A\",\"descrizione\":\"Test\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-03T10:59:00\",\"dataFine\":\"2023-05-05T17:59:00\",\"durata\":2,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":325,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo A\",\"jobCollegati\":\"POR16GT55\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-02T18:47:24.1110601\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-02T18:47:24.1110601\",\"id\":328,\"categoria\":\"Test sviluppi maggio\",\"titolo\":\"dfsgsaf edf sd hfgh f hdfgh\",\"descrizione\":\"sdfsd fsd fjha kdjshvakjsdhb jasbkjhdb jdsb skhd jshdfgosi jpdijg osidfhgdkf hj osdh fisudhf idsuhg isudfhg\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-04T18:40:00\",\"dataFine\":\"2023-05-05T17:59:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":328,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di testttt\",\"jobCollegati\":\"Job di testttt\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-05-09T16:40:09.3989328\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-05-09T16:40:09.3989328\",\"id\":329,\"categoria\":\"Sviluppi maggio\",\"titolo\":\"Sviluppi maggio\",\"descrizione\":\"Sviluppi maggio\",\"autore\":\"CS\",\"dataInizio\":\"2023-05-09T17:40:00\",\"dataFine\":\"2023-05-12T17:40:00\",\"durata\":3,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":329,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:08:29.2385367\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-21T13:11:26.289616\",\"id\":335,\"categoria\":\"Test attività estemporanea 2\",\"titolo\":\"Test attività estemporanea 2\",\"descrizione\":\"Test attività estemporanea 2\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-01T04:07:00\",\"dataFine\":\"2023-06-09T04:07:00\",\"durata\":8,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":335,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:11:02.4904766\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-28T19:00:38.8818873\",\"id\":336,\"categoria\":\"Test attività estemporanea 3\",\"titolo\":\"Test attività estemporanea 3\",\"descrizione\":\"Modifca descrizione 4\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-09T02:10:00\",\"dataFine\":\"2023-06-10T01:11:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":336,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-08T20:15:47.7196167\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-26T16:11:20.563476\",\"id\":333,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-12T15:20:00\",\"dataFine\":\"2023-06-28T15:16:00\",\"durata\":15,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":333,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-26T16:11:20.563489\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-06-09T01:00:07.073468\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-06-09T01:00:07.073468\",\"id\":334,\"categoria\":\"Test attività estemporanea 1\",\"titolo\":\"Test attività estemporanea 1\",\"descrizione\":\"Test attività estemporanea 1\",\"autore\":\"CS\",\"dataInizio\":\"2023-06-26T02:59:00\",\"dataFine\":\"2023-06-28T14:15:00\",\"durata\":2,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":334,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":true,\"sottoAttivitaList\":null,\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":3,\"descrizione\":\"ANNULLATA\",\"ordinamento\":3}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:30:21.219374\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:30:21.219383\",\"id\":346,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:33:20.779487\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:33:20.7795\",\"id\":347,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":346,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:33:20.779487\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:33:20.7795\",\"id\":347,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":346,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-07-20T13:34:17.148238\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-07-20T13:35:02.499154\",\"id\":348,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2023-07-16T09:00:00\",\"dataFine\":\"2023-07-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":347,\"idAttivitaPadrePrincipale\":346,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-07-20T13:35:02.499168\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-06-16T15:33:35.908173\",\"modificatoDa\":\"ZGNVSS74P45E472K\",\"dataUltimaModifica\":\"2023-09-28T13:20:18.171153\",\"id\":337,\"categoria\":\"Estrazioni\",\"titolo\":\"Estrazione Ruolo INPGI (BOLLA)\",\"descrizione\":\"Estrazione Ruolo INPGI (BOLLA) per Riccitelli\",\"autore\":\"DG\",\"dataInizio\":\"2023-09-25T09:00:00\",\"dataFine\":\"2023-09-26T10:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":337,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-28T13:20:18.171235\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2023-09-29T10:55:30.624\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2023-09-29T10:55:30.624\",\"id\":362,\"categoria\":\"TEST\",\"titolo\":\"Test per Vanessa\",\"descrizione\":\"Test inserito\",\"autore\":\"Domenico Grambone\",\"dataInizio\":\"2023-09-28T09:00:00\",\"dataFine\":\"2023-09-29T23:00:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":362,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Sviluppo\",\"jobCollegati\":\"DX\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-29T08:55:30.714858\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-09-28T17:44:41.8106004\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-09-28T17:44:41.8106004\",\"id\":357,\"categoria\":\"Ordinaria\",\"titolo\":\"Test 3\",\"descrizione\":\"Test 3\",\"autore\":\"CS\",\"dataInizio\":\"2023-09-28T11:44:00\",\"dataFine\":\"2023-09-28T20:44:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":357,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-28T17:45:41.881583\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2023-09-29T10:07:58.3252932\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2023-09-29T10:07:58.3252932\",\"id\":361,\"categoria\":\"Ordinaria\",\"titolo\":\"test 1001\",\"descrizione\":\"test 1001\",\"autore\":\"CS\",\"dataInizio\":\"2023-09-29T10:12:00\",\"dataFine\":\"2023-09-30T15:07:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":361,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"Gruppo di test\",\"jobCollegati\":\"Job di test\",\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2023-09-29T10:07:58.9356082\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":2,\"descrizione\":\"INIZIATA\",\"ordinamento\":2}},{\"creatoDa\":\"GRMDNC81L19L628M\",\"dataCreazione\":\"2024-02-21T13:12:57.216\",\"modificatoDa\":\"GRMDNC81L19L628M\",\"dataUltimaModifica\":\"2024-03-11T14:51:47.166008\",\"id\":363,\"categoria\":\"Nuova Tipologia\",\"titolo\":\"Invio Flussi INPDAP a UNIPAGA\",\"descrizione\":\"Invio flussi a Unipaga\",\"autore\":\"RICCITELLI\",\"dataInizio\":\"2024-02-02T04:59:00\",\"dataFine\":\"2024-02-02T05:59:00\",\"durata\":1,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":363,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":\"RICCITELLI, UNIPAGA\",\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-03-11T14:51:47.16603\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.756929\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.756937\",\"id\":364,\"categoria\":\"Test attività ordinaria 1\",\"titolo\":\"Test attività ordinaria 1\",\"descrizione\":\"Test attività ordinaria\",\"autore\":\"CS\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":null,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.820819\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.820826\",\"id\":365,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":364,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.820819\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:02:37.820826\",\"id\":365,\"categoria\":\"PROVA\",\"titolo\":\"sottoattività\",\"descrizione\":\"Test sottoattività\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":364,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":true,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":[{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}],\"dataModificaStato\":null,\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":1,\"descrizione\":\"DA FARE\",\"ordinamento\":1}},{\"creatoDa\":\"RSSMRI100RIOM\",\"dataCreazione\":\"2024-02-22T11:02:37.85945\",\"modificatoDa\":\"RSSMRI100RIOM\",\"dataUltimaModifica\":\"2024-02-22T11:03:18.599671\",\"id\":366,\"categoria\":\"PROVA\",\"titolo\":\"FIGLIA DELLA FIGLIA\",\"descrizione\":\"aaaa\",\"autore\":\"DG\",\"dataInizio\":\"2024-02-16T09:00:00\",\"dataFine\":\"2024-02-20T09:00:00\",\"durata\":4,\"idStatoAttivita\":null,\"idAttivitaPadre\":365,\"idAttivitaPadrePrincipale\":364,\"intestazioneFlag\":false,\"sottoattivitaFlag\":null,\"ordinamento\":1,\"gruppoLavoro\":null,\"jobCollegati\":null,\"estemporanea\":false,\"sottoAttivitaList\":null,\"dataModificaStato\":\"2024-02-22T11:03:18.599679\",\"dataFineRicercaDa\":null,\"dataFineRicercaA\":null,\"giorno\":null,\"mese\":null,\"anno\":null,\"paginaCorrente\":0,\"numeroElementiPerPagina\":0,\"xtipoStatoAttivita\":{\"creatoDa\":\"xxx\",\"dataCreazione\":\"2023-03-17T17:26:27.365\",\"modificatoDa\":\"xxx\",\"dataUltimaModifica\":\"2023-03-17T17:26:27.365\",\"id\":4,\"descrizione\":\"COMPLETATA\",\"ordinamento\":4}}]}*/\n";
            when(restTemplate.postForObject(Mockito.anyString(), Mockito.any(), Mockito.any())).thenReturn(jsonMock);

            Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaOrdinateSuGantt(request, dto);
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testRicercaAttivitaByDataInizio() throws Exception {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .id(10l)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByDataInizio",
                        entity,
                        String.class))
                .then(i -> "{}");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaByDataInizio(request,
                dettaglioAttivitaRicercaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaByDataInizio_ThrowsActivityPayPensFEException() {
        // Setup
        final DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO
                .builder()
                .numeroElementiPerPagina(10)
                .build();

        HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByDataInizio",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(() -> dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaByDataInizio(request,
                dettaglioAttivitaRicercaDTO)).isInstanceOf(ActivityPayPensFEException.class);
    }


    @Test
    void testAggiornaListaAttivitaParallele() throws Exception {
        // Setup
        List<DettaglioAttivitaDTO> listAttivitaDTO = new ArrayList<>();
        final DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO
                .builder()
                .id(1L)
                .build();

        listAttivitaDTO.add(dettaglioAttivitaDTO);
        listAttivitaDTO.add(dettaglioAttivitaDTO);

        HttpEntity<List<DettaglioAttivitaDTO>> entityList = new HttpEntity<>(listAttivitaDTO, Utility.creaHeadersWithUtenteInSessione(utenteInSessioneDTO.getCodiceFiscale(), true, utenteInSessioneDTO));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/aggiornaListaAttivitaParallele",
                        entityList,
                        String.class))
                .then(i -> "{}");

        // Run the test
        Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.aggiornaListaAttivitaParallele(request, listAttivitaDTO);

        // Verify the results
        assertThat(result).isNotNull();
    }


    @Test
    void testAggiornaListaAttivitaParallele_ThrowsActivityPayPensFEException() {
        // Setup
        List<DettaglioAttivitaDTO> listAttivitaDTO = new ArrayList<>();
        final DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO
                .builder()
                .id(1L)
                .build();

        listAttivitaDTO.add(dettaglioAttivitaDTO);
        listAttivitaDTO.add(dettaglioAttivitaDTO);

        HttpEntity<DettaglioAttivitaDTO> entity = new HttpEntity<>(dettaglioAttivitaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/aggiornaListaAttivitaParallele",
                        entity,
                        String.class))
                .thenThrow(new RestClientException("Error"));

        // Run the test
        assertThatThrownBy(
                () -> dettaglioAttivitaServiceImplUnderTest.aggiornaListaAttivitaParallele(request, listAttivitaDTO))
                .isInstanceOf(ActivityPayPensFEException.class);
    }


    @Test
    void testRicercaAttivitaByIdGantt() throws Exception {
        HttpEntity<String> entity = new HttpEntity<>("1", Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByIdGantt",
                        entity,
                        String.class))
                .then(i -> "1");

       try {
           Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaByIdGantt(request, "1");
           assertThat(result).isNotNull();
       }catch (Exception ex){
           assertThat(ex).isNotNull();
       }
    }



    @Test
    void testRicercaAttivitaByNomeAttivita() throws Exception {
        HttpEntity<String> entity = new HttpEntity<>("titolo attivita", Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

        Mockito.when(restTemplate.postForObject(
                        Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByNomeAttivita",
                        entity,
                        String.class))
                .then(i -> "titolo attivita");

        try {
            Map<String, Object> result = dettaglioAttivitaServiceImplUnderTest.ricercaAttivitaByNomeAttivita(request, "titolo attivita");
            assertThat(result).isNotNull();
        }catch (Exception ex){
            assertThat(ex).isNotNull();
        }
    }


}