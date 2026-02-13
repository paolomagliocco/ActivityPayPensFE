package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DestinatarioMailDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.DestinatarioMaiService;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DestinatarioMailLogicImplTest {

    @Mock
    private DestinatarioMaiService mockDestinatarioMaiService;

    @InjectMocks
    private DestinatarioMailLogicImpl destinatarioMailLogicImplUnderTest;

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
    void testRicercaDestinatari() throws Exception {
        // Setup
        DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .id(0L)
                .alias("alias")
                .nominativo("nominativo")
                .indirizzoMail("aaa@bbb.ccc")
                .codiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale())
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();

        when(mockDestinatarioMaiService.ricercaDestinatari(
                request, destinatarioMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = destinatarioMailLogicImplUnderTest.ricercaDestinatari(request,
                destinatarioMailDTO.getId().toString(),
                destinatarioMailDTO.getAlias(),
                destinatarioMailDTO.getNominativo(),
                destinatarioMailDTO.getIndirizzoMail(),
                String.valueOf(destinatarioMailDTO.getPaginaCorrente()),
                String.valueOf(destinatarioMailDTO.getNumeroElementiPerPagina()));

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaDestinatari2() throws Exception {
        // Setup
        DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .build();

        when(mockDestinatarioMaiService.ricercaDestinatari(
                request, destinatarioMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = destinatarioMailLogicImplUnderTest.ricercaDestinatari(request,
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
    void testRicercaDestinatari3() throws Exception {
        // Setup
        DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .build();

        when(mockDestinatarioMaiService.ricercaDestinatari(
                request, destinatarioMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = destinatarioMailLogicImplUnderTest.ricercaDestinatari(request,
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
    void testRicercaDestinatari_DestinatarioMaiServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        when(mockDestinatarioMaiService.ricercaDestinatari(any(HttpServletRequest.class),
                eq(DestinatarioMailDTO.builder()
                        .id(0L)
                        .alias("alias")
                        .nominativo("nominativo")
                        .indirizzoMail("indirizzoMail")
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = destinatarioMailLogicImplUnderTest.ricercaDestinatari(request, "id", "alias",
                "nominativo", "indirizzoMail", "paginaCorrente", "numeroElementiPerPagina");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaDestinatarioMail() throws Exception {
        // Setup
        DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .id(0L)
                .alias("alias")
                .nominativo("nominativo")
                .indirizzoMail("aaa@bbb.ccc")
                .codiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale())
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();

        when(mockDestinatarioMaiService.salvaDestinatarioMail(
                request, destinatarioMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = destinatarioMailLogicImplUnderTest.salvaDestinatarioMail(request,
                destinatarioMailDTO.getId().toString(),
                destinatarioMailDTO.getAlias(),
                destinatarioMailDTO.getNominativo(),
                destinatarioMailDTO.getIndirizzoMail());

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaDestinatarioMail2() throws Exception {
        // Setup
        DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .build();

        when(mockDestinatarioMaiService.salvaDestinatarioMail(
                request, destinatarioMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = destinatarioMailLogicImplUnderTest.salvaDestinatarioMail(request,
                "",
                "",
                "",
                "");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaDestinatarioMail3() throws Exception {
        // Setup
        DestinatarioMailDTO destinatarioMailDTO = DestinatarioMailDTO.builder()
                .build();

        when(mockDestinatarioMaiService.salvaDestinatarioMail(
                request, destinatarioMailDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = destinatarioMailLogicImplUnderTest.salvaDestinatarioMail(request,
                null,
                null,
                null,
                null);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testSalvaDestinatarioMail_DestinatarioMaiServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        when(mockDestinatarioMaiService.salvaDestinatarioMail(any(HttpServletRequest.class),
                eq(DestinatarioMailDTO.builder()
                        .id(0L)
                        .alias("alias")
                        .nominativo("nominativo")
                        .indirizzoMail("indirizzoMail")
                        .codiceFiscaleUtenteLoggato("codiceFiscale")
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = destinatarioMailLogicImplUnderTest.salvaDestinatarioMail(request,
                "idDestinatario", "alias", "nominativo", "indirizzoMail");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEliminaDestinatarioMailById() throws Exception {
        // Setup
        when(mockDestinatarioMaiService.eliminaDestinatarioMailById(request, 0L)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = destinatarioMailLogicImplUnderTest.eliminaDestinatarioMailById(request,
                "0");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testEliminaDestinatarioMailById_DestinatarioMaiServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        when(mockDestinatarioMaiService.eliminaDestinatarioMailById(request, 0L)).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = destinatarioMailLogicImplUnderTest.eliminaDestinatarioMailById(request,
                "id");

        // Verify the results
        assertThat(result).isNotNull();
    }
}
