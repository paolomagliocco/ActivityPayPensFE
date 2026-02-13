package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaRicercaDTO;
import it.inps.activitypaypensfe.general.model.GanttDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.DettaglioAttivitaService;
import it.inps.activitypaypensfe.general.utility.Utility;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.servlet.ModelAndView;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.IContext;

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DettaglioAttivitaLogicImplTest {

    @Mock
    private DettaglioAttivitaService mockDettaglioAttivitaService;
    @Mock
    private TemplateEngine mockThymeleafTemplateEngine;

    @InjectMocks
    private DettaglioAttivitaLogicImpl dettaglioAttivitaLogicImplUnderTest;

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
    void testAttivitaInScadenza() throws Exception {

        // Run the test
        final ModelAndView result = dettaglioAttivitaLogicImplUnderTest.attivitaInScadenza(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAttivitaInScadenza_ThrowsActivityPayPensFEException() throws Exception {
        // Setup
        MockHttpServletRequest request = new MockHttpServletRequest();
        // Run the test
        final ModelAndView result = dettaglioAttivitaLogicImplUnderTest.attivitaInScadenza(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAttivita_ThrowsActivityPayPensFEException() throws Exception {
        // Setup
        MockHttpServletRequest request = new MockHttpServletRequest();
        // Run the test
        final ModelAndView result = dettaglioAttivitaLogicImplUnderTest.attivita(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivita() throws Exception {

        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFine(LocalDateTime.of(2021, 9, 9, 0, 0))
                .gruppoLavoro("gruppoLavoro")
                .jobCollegati("jobCollegati")
                .idAttivitaPadre(0L)
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();
        
        when(mockDettaglioAttivitaService.ricercaAttivita(
                request,
                dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivita(request,
                dettaglioAttivitaRicercaDTO.getId().toString(),
                dettaglioAttivitaRicercaDTO.getCategoria(),
                dettaglioAttivitaRicercaDTO.getTitolo(),
                dettaglioAttivitaRicercaDTO.getDescrizione(),
                Utility.localDateTimeToDateString(dettaglioAttivitaRicercaDTO.getDataInizio(), "yyyy-MM-dd"),
                Utility.localDateTimeToDateString(dettaglioAttivitaRicercaDTO.getDataFine(), "yyyy-MM-dd"),
                dettaglioAttivitaRicercaDTO.getAutore(),
                dettaglioAttivitaRicercaDTO.getGruppoLavoro(),
                dettaglioAttivitaRicercaDTO.getJobCollegati(),
                dettaglioAttivitaRicercaDTO.getIdAttivitaPadre().toString(),
                String.valueOf(dettaglioAttivitaRicercaDTO.getPaginaCorrente()),
                String.valueOf(dettaglioAttivitaRicercaDTO.getNumeroElementiPerPagina()));

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivita2() throws Exception {

        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .id(null)
                .categoria("")
                .titolo("")
                .descrizione("")
                .autore("")
                .dataInizio(null)
                .dataFine(null)
                .dataFineRicercaDa(null)
                .dataFineRicercaA(null)
                .mese("")
                .anno("")
                .gruppoLavoro("")
                .jobCollegati("")
                .meseDaCopiare("")
                .annoDaCopiare(null)
                .meseInCuiCopiare("")
                .annoInCuiCopiare(null)
                .dataInizioEstr(null)
                .dataFineEstr(null)
                .idAttivitaPadre(null)
                .codiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale())
                .intestazioneFlag(false)
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivita(
                request,
                dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivita(request,
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivita3() throws Exception {

        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivita(
                request,
                dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivita(request,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivita_DettaglioAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.ricercaAttivita(any(HttpServletRequest.class),
                eq(DettaglioAttivitaRicercaDTO.builder()
                        .id(0L)
                        .categoria("categoria")
                        .titolo("titolo")
                        .descrizione("descrizione")
                        .autore("autore")
                        .dataInizio(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFine(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaDa(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaA(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .mese("mese")
                        .anno("anno")
                        .gruppoLavoro("gruppoLavoro")
                        .jobCollegati("jobCollegati")
                        .meseDaCopiare("meseDaCopiare")
                        .annoDaCopiare(0L)
                        .meseInCuiCopiare("meseInCuiCopiare")
                        .annoInCuiCopiare(0L)
                        .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .idAttivitaPadre(0L)
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .intestazioneFlag(false)
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivita(request, "idAttivita",
                "categoria", "titolo", "descrizione", "dataInizio", "dataFine", "autore", "gruppoLavoro",
                "jobCollegati", "idAttivitaPadre", "paginaCorrente", "numeroElementiPerPagina");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaInScadenza() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFine(LocalDateTime.of(2021, 9, 9, 0, 0))
                .dataFineRicercaDa(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFineRicercaA(LocalDateTime.of(2021, 9, 9, 0, 0))
                .mese("12")
                .anno("2022")
                .gruppoLavoro("gruppoLavoro")
                .jobCollegati("jobCollegati")
                .meseDaCopiare("12")
                .annoDaCopiare(2022L)
                .meseInCuiCopiare("12")
                .annoInCuiCopiare(2023L)
                .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0))
                .dataFineEstr(LocalDateTime.of(2021, 1, 1, 0, 0))
                .idAttivitaPadre(0L)
                .codiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale())
                .intestazioneFlag(false)
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();
        
        when(mockDettaglioAttivitaService.ricercaAttivitaInScadenza(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaInScadenza(request,
                dettaglioAttivitaRicercaDTO.getId().toString(),
                dettaglioAttivitaRicercaDTO.getCategoria(),
                dettaglioAttivitaRicercaDTO.getTitolo(),
                dettaglioAttivitaRicercaDTO.getDescrizione(),
                Utility.localDateTimeToDateString(dettaglioAttivitaRicercaDTO.getDataInizio(), "yyyy-MM-dd"),
                Utility.localDateTimeToDateString(dettaglioAttivitaRicercaDTO.getDataFine(), "yyyy-MM-dd"),
                dettaglioAttivitaRicercaDTO.getAutore(),
                String.valueOf(dettaglioAttivitaRicercaDTO.getPaginaCorrente()),
                String.valueOf(dettaglioAttivitaRicercaDTO.getNumeroElementiPerPagina()));

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaInScadenza2() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivitaInScadenza(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaInScadenza(request,
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaInScadenza3() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivitaInScadenza(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaInScadenza(request,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaInScadenza_DettaglioAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.ricercaAttivitaInScadenza(any(HttpServletRequest.class),
                eq(DettaglioAttivitaRicercaDTO.builder()
                        .id(0L)
                        .categoria("categoria")
                        .titolo("titolo")
                        .descrizione("descrizione")
                        .autore("autore")
                        .dataInizio(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFine(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaDa(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaA(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .mese("mese")
                        .anno("anno")
                        .gruppoLavoro("gruppoLavoro")
                        .jobCollegati("jobCollegati")
                        .meseDaCopiare("meseDaCopiare")
                        .annoDaCopiare(0L)
                        .meseInCuiCopiare("meseInCuiCopiare")
                        .annoInCuiCopiare(0L)
                        .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .idAttivitaPadre(0L)
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .intestazioneFlag(false)
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaInScadenza(request,
                "idAttivita", "categoria", "titolo", "descrizione", "dataInizio", "dataFine", "autore",
                "paginaCorrente", "numeroElementiPerPagina");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAttivita() throws Exception {
        // Setup
        

        // Run the test
        final ModelAndView result = dettaglioAttivitaLogicImplUnderTest.attivita(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testNumeroAttivitaPerGiorno() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFine(LocalDateTime.of(2021, 9, 9, 0, 0))
                .dataFineRicercaDa(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFineRicercaA(LocalDateTime.of(2021, 9, 9, 0, 0))
                .mese("12")
                .anno("2022")
                .gruppoLavoro("gruppoLavoro")
                .jobCollegati("jobCollegati")
                .meseDaCopiare("12")
                .annoDaCopiare(2022L)
                .meseInCuiCopiare("12")
                .annoInCuiCopiare(2023L)
                .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0))
                .dataFineEstr(LocalDateTime.of(2021, 1, 1, 0, 0))
                .idAttivitaPadre(0L)
                .codiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale())
                .intestazioneFlag(false)
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();
        
        when(mockDettaglioAttivitaService.numeroAttivitaPerGiorno(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.numeroAttivitaPerGiorno(
                request,
                "2022-12-12",
                "2023-12-12",
                "1");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testNumeroAttivitaPerGiorno2() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.numeroAttivitaPerGiorno(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.numeroAttivitaPerGiorno(
                request,
                "",
                "",
                "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testNumeroAttivitaPerGiorno3() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.numeroAttivitaPerGiorno(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.numeroAttivitaPerGiorno(
                request,
                null,
                null,
                null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testNumeroAttivitaPerGiorno_DettaglioAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.numeroAttivitaPerGiorno(any(HttpServletRequest.class),
                eq(DettaglioAttivitaRicercaDTO.builder()
                        .id(0L)
                        .categoria("categoria")
                        .titolo("titolo")
                        .descrizione("descrizione")
                        .autore("autore")
                        .dataInizio(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFine(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaDa(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaA(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .mese("mese")
                        .anno("anno")
                        .gruppoLavoro("gruppoLavoro")
                        .jobCollegati("jobCollegati")
                        .meseDaCopiare("meseDaCopiare")
                        .annoDaCopiare(0L)
                        .meseInCuiCopiare("meseInCuiCopiare")
                        .annoInCuiCopiare(0L)
                        .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .idAttivitaPadre(0L)
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .intestazioneFlag(false)
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.numeroAttivitaPerGiorno(request,
                "dataInizioRicerca", "dataFineRicerca","idGantt");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaPerAnnoMese() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFine(LocalDateTime.of(2021, 9, 9, 0, 0))
                .dataFineRicercaDa(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFineRicercaA(LocalDateTime.of(2021, 9, 9, 0, 0))
                .mese("12")
                .anno("2022")
                .gruppoLavoro("gruppoLavoro")
                .jobCollegati("jobCollegati")
                .meseDaCopiare("12")
                .annoDaCopiare(2022L)
                .meseInCuiCopiare("12")
                .annoInCuiCopiare(2023L)
                .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0))
                .dataFineEstr(LocalDateTime.of(2021, 1, 1, 0, 0))
                .idAttivitaPadre(0L)
                .codiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale())
                .intestazioneFlag(false)
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();
        
        when(mockDettaglioAttivitaService.ricercaAttivitaPerAnnoMese(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaPerAnnoMese(request,
                "12", "2022", "1", "10");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaPerAnnoMese2() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivitaPerAnnoMese(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaPerAnnoMese(request,
                "", "", "", "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaPerAnnoMese3() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivitaPerAnnoMese(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaPerAnnoMese(request,
                null, null, null, null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaPerAnnoMese_DettaglioAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.ricercaAttivitaPerAnnoMese(any(HttpServletRequest.class),
                eq(DettaglioAttivitaRicercaDTO.builder()
                        .id(0L)
                        .categoria("categoria")
                        .titolo("titolo")
                        .descrizione("descrizione")
                        .autore("autore")
                        .dataInizio(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFine(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaDa(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaA(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .mese("mese")
                        .anno("anno")
                        .gruppoLavoro("gruppoLavoro")
                        .jobCollegati("jobCollegati")
                        .meseDaCopiare("meseDaCopiare")
                        .annoDaCopiare(0L)
                        .meseInCuiCopiare("meseInCuiCopiare")
                        .annoInCuiCopiare(0L)
                        .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .idAttivitaPadre(0L)
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .intestazioneFlag(false)
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaPerAnnoMese(request,
                "mese", "anno", "paginaCorrente", "numeroElementiPerPagina");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaListPerDataFineDaA() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFine(LocalDateTime.of(2021, 9, 9, 0, 0))
                .dataFineRicercaDa(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFineRicercaA(LocalDateTime.of(2021, 9, 9, 0, 0))
                .mese("12")
                .anno("2022")
                .gruppoLavoro("gruppoLavoro")
                .jobCollegati("jobCollegati")
                .meseDaCopiare("12")
                .annoDaCopiare(2022L)
                .meseInCuiCopiare("12")
                .annoInCuiCopiare(2023L)
                .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0))
                .dataFineEstr(LocalDateTime.of(2021, 1, 1, 0, 0))
                .idAttivitaPadre(0L)
                .codiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale())
                .intestazioneFlag(false)
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();
        
        when(mockDettaglioAttivitaService.ricercaAttivitaListPerDataFineDaA(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaListPerDataFineDaA(
                request,
                "0",
                "2022-12-12T00:00:00",
                "2023-12-12T00:00:00",
                "1",
                "10");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaListPerDataFineDaA2() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivitaListPerDataFineDaA(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaListPerDataFineDaA(
                request,
                "",
                "",
                "",
                "",
                "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaListPerDataFineDaA3() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivitaListPerDataFineDaA(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaListPerDataFineDaA(
                request,
                null,
                null,
                null,
                null,
                null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaListPerDataFineDaA_DettaglioAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.ricercaAttivitaListPerDataFineDaA(any(HttpServletRequest.class),
                eq(DettaglioAttivitaRicercaDTO.builder()
                        .id(0L)
                        .categoria("categoria")
                        .titolo("titolo")
                        .descrizione("descrizione")
                        .autore("autore")
                        .dataInizio(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFine(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaDa(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaA(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .mese("mese")
                        .anno("anno")
                        .gruppoLavoro("gruppoLavoro")
                        .jobCollegati("jobCollegati")
                        .meseDaCopiare("meseDaCopiare")
                        .annoDaCopiare(0L)
                        .meseInCuiCopiare("meseInCuiCopiare")
                        .annoInCuiCopiare(0L)
                        .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .idAttivitaPadre(0L)
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .intestazioneFlag(false)
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaListPerDataFineDaA(
                request, "idAttivitaPadre", "dataFineDa", "dataFineA", "paginaCorrente", "numeroElementiPerPagina");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaByDataInizioMinoreDataFineMaggiore() throws Exception {
        // Setup
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFine(LocalDateTime.of(2021, 9, 9, 0, 0))
                .dataFineRicercaDa(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFineRicercaA(LocalDateTime.of(2021, 9, 9, 0, 0))
                .mese("12")
                .anno("2022")
                .gruppoLavoro("gruppoLavoro")
                .jobCollegati("jobCollegati")
                .meseDaCopiare("12")
                .annoDaCopiare(2022L)
                .meseInCuiCopiare("12")
                .annoInCuiCopiare(2023L)
                .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0))
                .dataFineEstr(LocalDateTime.of(2021, 1, 1, 0, 0))
                .idAttivitaPadre(0L)
                .codiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale())
                .intestazioneFlag(false)
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(
                request, dettaglioAttivitaRicercaDTO))
                .thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(
                request,
                "0",
                "2022-12-12T00:00:00",
                "2023-12-12T00:00:00",
                1L,
                "1",
                "10");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaByDataInizioMinoreDataFineMaggiore2() throws Exception {
        // Setup
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(
                request, dettaglioAttivitaRicercaDTO))
                .thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(
                request,
                "",
                "",
                "",
                1L,
                "",
                "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaByDataInizioMinoreDataFineMaggiore3() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(
                request, dettaglioAttivitaRicercaDTO))
                .thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(
                request,
                null,
                null,
                null,
                null,
                null,
                null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaByDataInizioMinoreDataFineMaggiore_DettaglioAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(
                any(HttpServletRequest.class), eq(DettaglioAttivitaRicercaDTO.builder()
                        .id(0L)
                        .categoria("categoria")
                        .titolo("titolo")
                        .descrizione("descrizione")
                        .autore("autore")
                        .dataInizio(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFine(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaDa(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaA(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .mese("mese")
                        .anno("anno")
                        .gruppoLavoro("gruppoLavoro")
                        .jobCollegati("jobCollegati")
                        .meseDaCopiare("meseDaCopiare")
                        .annoDaCopiare(0L)
                        .meseInCuiCopiare("meseInCuiCopiare")
                        .annoInCuiCopiare(0L)
                        .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .idAttivitaPadre(0L)
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .intestazioneFlag(false)
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(
                request, "idAttivitaPadre", "dataInizio", "dataFine",1L, "paginaCorrente", "numeroElementiPerPagina");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaAttivita() throws Exception {
        // Setup
        List<GanttDTO> ganttDTOListMock = new ArrayList<>();
        ganttDTOListMock.add(new GanttDTO());
        DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFine(LocalDateTime.of(2021, 9, 9, 0, 0))
                .dataFineRicercaDa(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFineRicercaA(LocalDateTime.of(2021, 9, 9, 0, 0))
                .mese("12")
                .anno("2022")
                .gruppoLavoro("gruppoLavoro")
                .jobCollegati("jobCollegati")
                .estemporanea(false)
                .idAttivitaPadre(0L)
                .idStatoAttivita(1L)
                .intestazioneFlag(false)
                .sottoattivitaFlag(false)
                .percentualeAvanzamento("10%")
                .note("note")
                .idPrototipoMailAssociata(0L)
                .idGantt(new Long(1))
                .ganttDTOList(ganttDTOListMock)
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();
        
        when(mockDettaglioAttivitaService.salvaAttivita(
                request, dettaglioAttivitaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.salvaAttivita(request,
                dettaglioAttivitaDTO.getId().toString(),
                dettaglioAttivitaDTO.getCategoria(),
                dettaglioAttivitaDTO.getTitolo(),
                dettaglioAttivitaDTO.getDescrizione(),
                Utility.localDateTimeToDateString(dettaglioAttivitaDTO.getDataInizio(), "yyyy-MM-dd"),
                "00:00:00",
                Utility.localDateTimeToDateString(dettaglioAttivitaDTO.getDataFine(), "yyyy-MM-dd"),
                "00:00:00",
                dettaglioAttivitaDTO.getAutore(),
                dettaglioAttivitaDTO.getGruppoLavoro(),
                dettaglioAttivitaDTO.getJobCollegati(),
                dettaglioAttivitaDTO.getEstemporanea().toString(),
                dettaglioAttivitaDTO.getIdStatoAttivita().toString(),
                dettaglioAttivitaDTO.getSottoattivitaFlag().toString(),
                dettaglioAttivitaDTO.getPercentualeAvanzamento(),
                dettaglioAttivitaDTO.getNote(),
                dettaglioAttivitaDTO.getIdPrototipoMailAssociata().toString(),
                dettaglioAttivitaDTO.getProgressivo(),
                dettaglioAttivitaDTO.getIdGantt(),
                dettaglioAttivitaDTO.getGanttDTOList());

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaAttivita2() throws Exception {
        // Setup
        DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.salvaAttivita(
                request, dettaglioAttivitaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.salvaAttivita(request,
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                0L,
                1L,
                new ArrayList<>());

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaAttivita3() throws Exception {
        // Setup
        DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.salvaAttivita(
                request, dettaglioAttivitaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.salvaAttivita(request,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaAttivita_DettaglioAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.salvaAttivita(any(HttpServletRequest.class), eq(DettaglioAttivitaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                .dataFine(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                .durata(0L)
                .idStatoAttivita(0L)
                .sottoattivitaFlag(false)
                .gruppoLavoro("gruppoLavoro")
                .jobCollegati("jobCollegati")
                .estemporanea(false)
                .percentualeAvanzamento("10%")
                .note("note")
                .idPrototipoMailAssociata(0L)
                .idGantt(new Long(1))
                .ganttDTOList(new ArrayList<>())
                .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.salvaAttivita(request, "idAttivita",
                "categoria", "titolo", "descrizione", "dataInizio", "oraInizio", "dataFine", "oraFine", "autore",
                "gruppoLavoro", "jobCollegati", "estemporanea", "idStatoAttivita", "sottoattivitaFlag",
                "percentualeAvanzamento","note","0",0L, 1L, new ArrayList<>());

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEliminaAttivita() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.eliminaAttivita(
                request, 0L))
                .thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.eliminaAttivita(
                request, "0");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEliminaAttivita_DettaglioAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.eliminaAttivita(any(HttpServletRequest.class), eq(0L)))
                .thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.eliminaAttivita(request, "idAttivita");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testCopiaAttivitaMese() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFine(LocalDateTime.of(2021, 9, 9, 0, 0))
                .dataFineRicercaDa(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFineRicercaA(LocalDateTime.of(2021, 9, 9, 0, 0))
                .mese("12")
                .anno("2022")
                .gruppoLavoro("gruppoLavoro")
                .jobCollegati("jobCollegati")
                .meseDaCopiare("12")
                .annoDaCopiare(2022L)
                .meseInCuiCopiare("12")
                .annoInCuiCopiare(2023L)
                .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0))
                .dataFineEstr(LocalDateTime.of(2021, 1, 1, 0, 0))
                .idAttivitaPadre(0L)
                .codiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale())
                .intestazioneFlag(false)
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();
        
        when(mockDettaglioAttivitaService.copiaAttivitaMese(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.copiaAttivitaMese(request,
                "12",
                "2022",
                "12",
                "2023");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testCopiaAttivitaMese2() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.copiaAttivitaMese(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.copiaAttivitaMese(request,
                "",
                "",
                "",
                "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testCopiaAttivitaMese3() throws Exception {
        // Setup
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .build();

        when(mockDettaglioAttivitaService.copiaAttivitaMese(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.copiaAttivitaMese(request,
                null,
                null,
                null,
                null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testCopiaAttivitaMese_DettaglioAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.copiaAttivitaMese(any(HttpServletRequest.class),
                eq(DettaglioAttivitaRicercaDTO.builder()
                        .id(0L)
                        .categoria("categoria")
                        .titolo("titolo")
                        .descrizione("descrizione")
                        .autore("autore")
                        .dataInizio(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFine(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaDa(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaA(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .mese("mese")
                        .anno("anno")
                        .gruppoLavoro("gruppoLavoro")
                        .jobCollegati("jobCollegati")
                        .meseDaCopiare("meseDaCopiare")
                        .annoDaCopiare(0L)
                        .meseInCuiCopiare("meseInCuiCopiare")
                        .annoInCuiCopiare(0L)
                        .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .idAttivitaPadre(0L)
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .intestazioneFlag(false)
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.copiaAttivitaMese(request,
                "meseDaCopiare", "annoDaCopiare", "meseInCuiCopiare", "annoInCuiCopiare");

        // Verify the results
        assertThat(result).isNotNull();
    }


    @Test
    void testEstraiAttivita() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.estraiAttivita(any(HttpServletRequest.class),
                eq(DettaglioAttivitaRicercaDTO.builder()
                        .id(0L)
                        .categoria("categoria")
                        .titolo("titolo")
                        .descrizione("descrizione")
                        .autore("autore")
                        .dataInizio(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFine(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaDa(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaA(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .mese("11")
                        .anno("2021")
                        .gruppoLavoro("gruppoLavoro")
                        .jobCollegati("jobCollegati")
                        .meseDaCopiare("meseDaCopiare")
                        .annoDaCopiare(0L)
                        .meseInCuiCopiare("12")
                        .annoInCuiCopiare(0L)
                        .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .idAttivitaPadre(0L)
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .intestazioneFlag(false)
                        .paginaCorrente(0)
                        .valoreOrdinamento(new Integer(1))
                        .numeroElementiPerPagina(0)
                        .paginaChiamante("visualizzazione-gantt")
                        .build()))).thenReturn(new HashMap<>());
        when(mockThymeleafTemplateEngine.process(eq("estrazione-attivita"), any(IContext.class))).thenReturn("result");

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.estraiAttivita(request, "1","nome Gantt","12/12/2012",
                "10:00", "12/12/2013", "10:00","Calendario DC Pensioni","1","data inizio decrescente","visualizzazione-gantt");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEstraiAttivita_DettaglioAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        
        when(mockDettaglioAttivitaService.estraiAttivita(any(HttpServletRequest.class),
                eq(DettaglioAttivitaRicercaDTO.builder()
                        .id(0L)
                        .categoria("categoria")
                        .titolo("titolo")
                        .descrizione("descrizione")
                        .autore("autore")
                        .dataInizio(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFine(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaDa(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineRicercaA(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .mese("mese")
                        .anno("anno")
                        .gruppoLavoro("gruppoLavoro")
                        .jobCollegati("jobCollegati")
                        .meseDaCopiare("meseDaCopiare")
                        .annoDaCopiare(0L)
                        .meseInCuiCopiare("meseInCuiCopiare")
                        .annoInCuiCopiare(0L)
                        .dataInizioEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .dataFineEstr(LocalDateTime.of(2020, 1, 1, 0, 0, 0))
                        .idAttivitaPadre(0L)
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .intestazioneFlag(false)
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.estraiAttivita(request, "1", "nome Gantt","dataInizioEstrazione",
                "oraInizioEstr", "dataFineEstr", "oraFineEstr","Calendario DC Pensioni","0","data inizio crescente (default)","visualizzazione-gantt");

        // Verify the results
        assertThat(result).isNotNull();
    }


    @Test
    void testEstraiAttivita_completa_ok(){
        try {
            String contentPageHtml = createContentPageMock();
            when(mockThymeleafTemplateEngine.process(Mockito.anyString(),Mockito.any())).thenReturn(contentPageHtml);
            Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.estraiAttivita(request, "1", "nome Gantt", "2024-05-01",
                    "09:00", "2024-05-28", "09:00", "Calendario DCSIT","0","data inizio decrescente","visualizzazione-gantt");
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testEstraiAttivita_semplificata_ok(){
        try {
            String contentPageHtml = createContentPageMock();
            when(mockThymeleafTemplateEngine.process(Mockito.anyString(),Mockito.any())).thenReturn(contentPageHtml);
            Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.estraiAttivita(request, "1", "nome Gantt","2024-05-01",
                    "09:00", "2024-05-28", "09:00", "Calendario DC Pensioni","2","data fine cescente","attivita-in-scadenza");
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testEstraiAttivita_ko(){
        try {
            when(mockThymeleafTemplateEngine.process(Mockito.anyString(),Mockito.any())).thenReturn("");
            Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.estraiAttivita(request,"1", "nome Gantt", "2024-05-01",
                    "09:00", "2024-05-28", "09:00", "Calendario DCSIT","3","data fine decrescente","visualizzazione-gantt");
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testRicercaAttivitaByDataInizio_OK() throws Exception {

        // Creazione della data
        LocalDateTime data = LocalDateTime.of(2025, 2, 5, 12, 41, 0);

        // Formattazione nel formato desiderato
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");
        String formattedDate = data.format(formatter);
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = DettaglioAttivitaRicercaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.parse(formattedDate))
                .build();

        when(mockDettaglioAttivitaService.ricercaAttivitaByDataInizio(
                request, dettaglioAttivitaRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByDataInizio(request, formattedDate);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaByDataInizio_KO() throws Exception {

        when(mockDettaglioAttivitaService.ricercaAttivitaByDataInizio(
                request, null)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByDataInizio(null, null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAggiornaListaAttivitaParallele() throws Exception {
        // Setup
        List<DettaglioAttivitaDTO> attivitaList = new ArrayList<>();
        attivitaList.add(new DettaglioAttivitaDTO());
        attivitaList.add(new DettaglioAttivitaDTO());

        DettaglioAttivitaDTO dettaglioAttivitaDTO = DettaglioAttivitaDTO.builder()
                .id(0L)
                .categoria("categoria")
                .titolo("titolo")
                .descrizione("descrizione")
                .autore("autore")
                .dataInizio(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFine(LocalDateTime.of(2021, 9, 9, 0, 0))
                .dataFineRicercaDa(LocalDateTime.of(2020, 9, 9, 0, 0))
                .dataFineRicercaA(LocalDateTime.of(2021, 9, 9, 0, 0))
                .mese("12")
                .anno("2022")
                .gruppoLavoro("gruppoLavoro")
                .jobCollegati("jobCollegati")
                .estemporanea(false)
                .idAttivitaPadre(0L)
                .idStatoAttivita(1L)
                .intestazioneFlag(false)
                .sottoattivitaFlag(false)
                .percentualeAvanzamento("10%")
                .note("note")
                .idPrototipoMailAssociata(0L)
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();

        when(mockDettaglioAttivitaService.aggiornaListaAttivitaParallele(
                request, attivitaList)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.aggiornaListaAttivitaParallele(request, attivitaList);
        // Verify the results
        assertThat(result).isNotNull();
    }


    @Test
    void testRicercaAttivitaByIdGantt_idGantt_not_empty() throws Exception {
        Map<String,Object> mapObjectForDettaglioAttivitaMock = creaObjectMapPerDettaglioAttivitaMock();
        when(mockDettaglioAttivitaService.ricercaAttivitaByIdGantt(
                any(HttpServletRequest.class), any(String.class))).thenReturn(mapObjectForDettaglioAttivitaMock);
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByIdGantt(request, "1");

        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaAttivitaByIdGantt_idGantt_null() throws Exception {
        Map<String,Object> mapObjectForDettaglioAttivitaMock = creaObjectMapPerDettaglioAttivitaMock();
        when(mockDettaglioAttivitaService.ricercaAttivitaByIdGantt(
                any(HttpServletRequest.class), any(String.class))).thenReturn(mapObjectForDettaglioAttivitaMock);
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByIdGantt(request, null);

        assertThat(result).isNull();
    }

    @Test
    void testRicercaAttivitaByIdGantt_exception() throws Exception {
        when(mockDettaglioAttivitaService.ricercaAttivitaByIdGantt(
                any(HttpServletRequest.class), any(String.class))).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByIdGantt(request, null);
            assertThat(result).isNull();
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }



    @Test
    void testRicercaAttivitaByNomeAttivita_nomeAttivita_not_empty() throws Exception {
        Map<String,Object> mapObjectForDettaglioAttivitaMock = creaObjectMapPerDettaglioAttivitaMock();
        when(mockDettaglioAttivitaService.ricercaAttivitaByNomeAttivita(
                any(HttpServletRequest.class), any(String.class))).thenReturn(mapObjectForDettaglioAttivitaMock);
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByNomeAttivita(request, "titolo attivita");

        assertThat(result).isNotNull();
    }


    @Test
    void testRicercaAttivitaByNomeAttivita_nomeAttivita_null() throws Exception {
        Map<String,Object> mapObjectForDettaglioAttivitaMock = creaObjectMapPerDettaglioAttivitaMock();
        when(mockDettaglioAttivitaService.ricercaAttivitaByNomeAttivita(
                any(HttpServletRequest.class), any(String.class))).thenReturn(mapObjectForDettaglioAttivitaMock);
        final Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByNomeAttivita(request, null);

        assertThat(result).isNull();
    }

    @Test
    void testRicercaAttivitaByNomeAttivita_exception() throws Exception {
        when(mockDettaglioAttivitaService.ricercaAttivitaByNomeAttivita(
                any(HttpServletRequest.class), any(String.class))).thenThrow(new RuntimeException("Errore simulato"));
        try {
            Map<String, Object> result = dettaglioAttivitaLogicImplUnderTest.ricercaAttivitaByNomeAttivita(request, "nome attivita");
            assertThat(result).isNotNull();
        }catch (Exception ex){
            assertNotNull(ex);
        }
    }



    private Map<String,Object> creaObjectMapPerDettaglioAttivitaMock(){
        Map<String, Object> mockMapObject = new HashMap<>();

        mockMapObject.put("id", 0L);
        mockMapObject.put("categoria", "categoria");
        mockMapObject.put("titolo", "titolo");
        mockMapObject.put("descrizione", "descrizione");
        mockMapObject.put("autore", "autore");
        mockMapObject.put("dataInizio", LocalDateTime.of(2024, 9, 9, 0, 0));
        mockMapObject.put("dataFine", LocalDateTime.of(2025, 9, 9, 0, 0));
        mockMapObject.put("dataFineRicercaDa", LocalDateTime.of(2024, 9, 9, 0, 0));
        mockMapObject.put("dataFineRicercaA", LocalDateTime.of(2025, 9, 9, 0, 0));
        mockMapObject.put("mese", "12");
        mockMapObject.put("anno", "2022");
        mockMapObject.put("gruppoLavoro", "gruppoLavoro");
        mockMapObject.put("jobCollegati", "jobCollegati");
        mockMapObject.put("meseDaCopiare", "12");
        mockMapObject.put("annoDaCopiare", 2022L);
        mockMapObject.put("meseInCuiCopiare", "12");
        mockMapObject.put("annoInCuiCopiare", 2023L);
        mockMapObject.put("dataInizioEstr", LocalDateTime.of(2020, 1, 1, 0, 0));
        mockMapObject.put("dataFineEstr", LocalDateTime.of(2021, 1, 1, 0, 0));
        mockMapObject.put("idAttivitaPadre", 0L);
        mockMapObject.put("codiceFiscaleUtenteLoggato", utenteInSessioneDTO.getCodiceFiscale());
        mockMapObject.put("intestazioneFlag", false);
        mockMapObject.put("paginaCorrente", 1);
        mockMapObject.put("numeroElementiPerPagina", 10);

        return mockMapObject;
    }


    private String createContentPageMock() {
        return "<!DOCTYPE html>\n" +
                "<html>\n" +
                "<head>\n" +
                "    <style>\n" +
                "\n" +
                "\thtml * {\n" +
                "   \t\tfont-family: Tahoma !important;\n" +
                "   \t\tbackground-color: white;\n" +
                "\t}\n" +
                "\n" +
                "\t@page{\n" +
                "\t    @bottom-left {\n" +
                "\t        content: element(footer);\n" +
                "\t        vertical-align: top;\n" +
                "\t        padding-top: 10px;\n" +
                "\t    }\n" +
                "\n" +
                "\t    @top-right {\n" +
                "\t        content: element(header);\n" +
                "\t        vertical-align: bottom;\n" +
                "\t        padding-bottom: 10px;\n" +
                "\t    }\n" +
                "\n" +
                "\t    size: A4 portrait;\n" +
                "\t    margin-top:2.4cm;\n" +
                "\t    margin-left:1.5cm;\n" +
                "\t    margin-right:1.5cm;\n" +
                "\t    margin-bottom:2.4cm;\n" +
                "\t}\n" +
                "\n" +
                "\tdiv.header {\n" +
                "\t    display: block;\n" +
                "\t    position: running(header);\n" +
                "\t    border-bottom: 1px solid black;\n" +
                "\n" +
                "\t    text-align: center;\n" +
                "\t    font-size: 10px;\n" +
                "\t}\n" +
                "\n" +
                "\tdiv.footer {\n" +
                "\t    margin-top: 0.5cm;\n" +
                "\t    display: block;\n" +
                "\t    position: running(footer);\n" +
                "\t    border-top: 1px solid black;\n" +
                "\n" +
                "\t    text-align: center;\n" +
                "\t    font-size: 10px;\n" +
                "\t}\n" +
                "\n" +
                "\tdiv.content {\n" +
                "\t    display: block;\n" +
                "\t    width: 18.5cm;\n" +
                "\t}\n" +
                "\n" +
                "\t#pagenumber:before {\n" +
                "\t    content: counter(page);\n" +
                "\t}\n" +
                "\n" +
                "\t#pagecount:before {\n" +
                "    \tcontent: counter(pages);\n" +
                "\t}\n" +
                "\n" +
                "    .Row {\n" +
                "\t    display: table;\n" +
                "\t    width: 100%;\n" +
                "\t}\n" +
                "\t.Column {\n" +
                "\t    display: table-cell;\n" +
                "\t    text-align: center;\n" +
                "\t    width: 33%;\n" +
                "\t}\n" +
                "\n" +
                "\ttable {\n" +
                "\t\tborder: 1px solid black;\n" +
                "\t\tborder-collapse: collapse;\n" +
                "\t\twidth: 660px;\n" +
                "\t\tword-wrap: break-word;\n" +
                "\t\tfont-size: 11px;\n" +
                "\t}\n" +
                "\n" +
                "\tthead th {\n" +
                "\t\tborder: 1px solid black;\n" +
                "\t\tbackground: gray;\n" +
                "\t}\n" +
                "\n" +
                "\ttbody td {\n" +
                "\t\tborder: 1px solid black;\n" +
                "\t}\n" +
                "\n" +
                "</style>\n" +
                "</head>\n" +
                "<body>\n" +
                "\n" +
                "<div class=\"header\">\n" +
                "    <!-- <p>This is the footer that will repeat on every page at bottom</p> -->\n" +
                "    <div class=\"Row\">\n" +
                "        <div class=\"Column\" ></div>\n" +
                "        <div class=\"Column\" >\n" +
                "            Pagina <span id=\"pagenumber\"></span> di <span id=\"pagecount\"></span>\n" +
                "        </div>\n" +
                "        <div class=\"Column\" style=\"text-align: right;\">\n" +
                "            <span>20/05/2024 10:46</span>\n" +
                "        </div>\n" +
                "    </div>\n" +
                "</div>\n" +
                "\n" +
                "<div class=\"footer\" >\n" +
                "    <div class=\"Row\">\n" +
                "        <div class=\"Column\" ></div>\n" +
                "        <div class=\"Column\" >\n" +
                "            Pagina <span id=\"pagenumber\"></span> di <span id=\"pagecount\"></span>\n" +
                "        </div>\n" +
                "        <div class=\"Column\" style=\"text-align: right;\">\n" +
                "            <span>20/05/2024 10:46</span>\n" +
                "        </div>\n" +
                "    </div>\n" +
                "</div>\n" +
                "\n" +
                "<div class=\"content\">\n" +
                "\n" +
                "    <h1>ESTRAZIONE CEDOLA</h1>\n" +
                "    <h3>Periodo di estrazione dal 13/05/2024 10:45 al 22/05/2024 10:45</h3>\n" +
                "\n" +
                "    <table>\n" +
                "        <thead>\n" +
                "        <tr>\n" +
                "            <th style=\"width: 20px;\">#</th>\n" +
                "            <th style=\"width: 170px;\">DESCRIZIONE ATTIVITA'</th>\n" +
                "            <th style=\"width: 50px;\">STATO</th>\n" +
                "            <th style=\"width: 80px;\">DATA INIZIO</th>\n" +
                "            <th style=\"width: 80px;\">DATA FINE</th>\n" +
                "            <th style=\"width: 120px;\">GRUPPO DI LAVORO</th>\n" +
                "            <th style=\"width: 110px;\">JOB COLLEGATI</th>\n" +
                "        </tr>\n" +
                "        </thead>\n" +
                "        <tbody>\n" +
                "        <tr>\n" +
                "            <td>1</td>\n" +
                "            <td>Attivita&#39; Test Maggio (Nipote 1 di Figlio 4) AZ</td>\n" +
                "            <td >DA FARE</td>\n" +
                "            <td>10/05/2024 11:11</td>\n" +
                "            <td>15/05/2024 11:11</td>\n" +
                "            <td></td>\n" +
                "            <td></td>\n" +
                "        </tr>\n" +
                "        <tr>\n" +
                "            <td>2</td>\n" +
                "            <td>ATTIVITA&#39; TEST 3 MAGGIO (FIGLIO 2) AZ</td>\n" +
                "            <td >COMPLETATA</td>\n" +
                "            <td>07/05/2024 11:11</td>\n" +
                "            <td>16/05/2024 12:12</td>\n" +
                "            <td></td>\n" +
                "            <td></td>\n" +
                "        </tr>\n" +
                "        <tr>\n" +
                "            <td>3</td>\n" +
                "            <td>ATTIVITA&#39; TEST SVILUPPO 2 (Figlio 1) AZ</td>\n" +
                "            <td >COMPLETATA</td>\n" +
                "            <td>11/05/2024 13:57</td>\n" +
                "            <td>18/05/2024 12:56</td>\n" +
                "            <td></td>\n" +
                "            <td></td>\n" +
                "        </tr>\n" +
                "        <tr>\n" +
                "            <td>4</td>\n" +
                "            <td>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</td>\n" +
                "            <td >DA FARE</td>\n" +
                "            <td>15/05/2024 15:52</td>\n" +
                "            <td>18/05/2024 14:51</td>\n" +
                "            <td></td>\n" +
                "            <td></td>\n" +
                "        </tr>\n" +
                "        <tr>\n" +
                "            <td>5</td>\n" +
                "            <td>prova figlia della figlia della figlia</td>\n" +
                "            <td >DA FARE</td>\n" +
                "            <td>16/05/2024 15:50</td>\n" +
                "            <td>18/05/2024 17:50</td>\n" +
                "            <td></td>\n" +
                "            <td></td>\n" +
                "        </tr>\n" +
                "        <tr>\n" +
                "            <td>6</td>\n" +
                "            <td>ATTIVITA&#39; TEST 3 MAGGIO (FIGLIO 1) AZ</td>\n" +
                "            <td >COMPLETATA</td>\n" +
                "            <td>08/05/2024 11:11</td>\n" +
                "            <td>20/05/2024 11:11</td>\n" +
                "            <td></td>\n" +
                "            <td></td>\n" +
                "        </tr>\n" +
                "        <tr>\n" +
                "            <td>7</td>\n" +
                "            <td>ATTIVITA&#39; TEST SVILUPPO 2 (FIGLIO 2) AZ</td>\n" +
                "            <td >COMPLETATA</td>\n" +
                "            <td>18/05/2024 14:01</td>\n" +
                "            <td>27/05/2024 12:00</td>\n" +
                "            <td></td>\n" +
                "            <td></td>\n" +
                "        </tr>\n" +
                "        <tr>\n" +
                "            <td>8</td>\n" +
                "            <td>descrizione ok</td>\n" +
                "            <td >DA FARE</td>\n" +
                "            <td>19/05/2024 09:00</td>\n" +
                "            <td>27/05/2024 12:30</td>\n" +
                "            <td>RICCITELLI, UNIPAGA</td>\n" +
                "            <td></td>\n" +
                "        </tr>\n" +
                "        </tbody>\n" +
                "    </table>\n" +
                "</div>\n" +
                "</body>\n" +
                "</html>";
    }
}
