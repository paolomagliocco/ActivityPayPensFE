package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.model.XTipoProfiloRicercaDTO;
import it.inps.activitypaypensfe.general.service.TipoProfiloService;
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
class TipoProfiloLogicImplTest {

    @Mock
    private TipoProfiloService mockTipoProfiloService;

    @InjectMocks
    private TipoProfiloLogicImpl tipoProfiloLogicImplUnderTest;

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
    void testRicercaTipoProfilo() throws Exception {
        // Setup
        XTipoProfiloRicercaDTO tipoProfiloRicercaDTO = XTipoProfiloRicercaDTO.builder()
                .id(0L)
                .descrizione("descrizione")
                .amLibCodice("amLibCodice")
                .paginaCorrente(1)
                .numeroElementiPerPagina(10)
                .build();

        when(mockTipoProfiloService.ricercaTipoProfilo(
                request, tipoProfiloRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = tipoProfiloLogicImplUnderTest.ricercaTipoProfilo(request,
                tipoProfiloRicercaDTO.getId().toString(),
                tipoProfiloRicercaDTO.getDescrizione(),
                tipoProfiloRicercaDTO.getAmLibCodice(),
                "2022-12-12",
                "1",
                "10");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testRicercaTipoProfilo2() throws Exception {
        // Setup
        XTipoProfiloRicercaDTO tipoProfiloRicercaDTO = XTipoProfiloRicercaDTO.builder()
                .build();

        when(mockTipoProfiloService.ricercaTipoProfilo(
                request, tipoProfiloRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = tipoProfiloLogicImplUnderTest.ricercaTipoProfilo(request,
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
    void testRicercaTipoProfilo3() throws Exception {
        // Setup
        XTipoProfiloRicercaDTO tipoProfiloRicercaDTO = XTipoProfiloRicercaDTO.builder()
                .build();

        when(mockTipoProfiloService.ricercaTipoProfilo(
                request, tipoProfiloRicercaDTO)).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = tipoProfiloLogicImplUnderTest.ricercaTipoProfilo(request,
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
    void testRicercaTipoProfilo_TipoProfiloServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        when(mockTipoProfiloService.ricercaTipoProfilo(any(HttpServletRequest.class),
                eq(XTipoProfiloRicercaDTO.builder()
                        .id(0L)
                        .descrizione("descrizione")
                        .amLibCodice("amLibCodice")
                        .paginaCorrente(0)
                        .numeroElementiPerPagina(0)
                        .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final Map<String, Object> result = tipoProfiloLogicImplUnderTest.ricercaTipoProfilo(request, "idTipoProfilo",
                "descrizione", "amLibCodice", "dataInserimento", "paginaCorrente", "numeroElementiPerPagina");

        // Verify the results
        assertThat(result).isNotNull();
    }
}
