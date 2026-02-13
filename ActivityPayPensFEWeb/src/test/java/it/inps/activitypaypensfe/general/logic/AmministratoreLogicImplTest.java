package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.EmailSearchCriteriaDTO;
import it.inps.activitypaypensfe.general.model.EmailTracciamentoDTO;
import it.inps.activitypaypensfe.general.model.PaginatedResponse;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.AmministratoreService;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.HashMap;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations = "classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class AmministratoreLogicImplTest {

    @Autowired
    private AmministratoreLogicImpl amministratoreLogicImpl;

    @MockBean
    private AmministratoreService amministratoreService;

    @Mock
    private AmministratoreService mockAmministratoreService;

    @InjectMocks
    private AmministratoreLogicImpl amministratoreLogicImplUnderTest;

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
    void testGestioneMail() throws Exception {
        // Setup
        when(mockAmministratoreService.gestioneMail(request)).thenReturn(new HashMap<>());

        // Run the test
        final ModelAndView result = amministratoreLogicImplUnderTest.gestioneMail(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testGestioneMail_AmministratoreServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        ReflectionTestUtils.setField(amministratoreLogicImplUnderTest, "amministratoreService", null);

        // Run the test and Verify the results
        assertThat(amministratoreLogicImplUnderTest.gestioneMail(request)
                .getViewName()).isEqualTo("pagina-errore");
    }

    @Test
    void testGestioneDestinatari() throws Exception {
        // Setup
        when(mockAmministratoreService.gestioneMail(any(HttpServletRequest.class))).thenReturn(new HashMap<>());

        // Run the test
        final ModelAndView result = amministratoreLogicImplUnderTest.gestioneDestinatari(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testGestioneDestinatari_AmministratoreServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        ReflectionTestUtils.setField(amministratoreLogicImplUnderTest, "amministratoreService", null);

        // Run the test and Verify the results
        assertThat(amministratoreLogicImplUnderTest.gestioneDestinatari(request)
                .getViewName()).isEqualTo("pagina-errore");
    }

    @Test
    void testGestioneGanttMultipli() throws Exception {
        // Setup
        when(mockAmministratoreService.gestioneMail(any(HttpServletRequest.class))).thenReturn(new HashMap<>());

        // Run the test
        final ModelAndView result = amministratoreLogicImplUnderTest.gestioneGanttMultipli(request);

        // Verify the results
        assertThat(result).isNotNull();
    }


    @Test
    void testGestioneGanttMultipli_AmministratoreServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        ReflectionTestUtils.setField(amministratoreLogicImplUnderTest, "amministratoreService", null);

        // Run the test and Verify the results
        assertThat(amministratoreLogicImplUnderTest.gestioneGanttMultipli(request)
                .getViewName()).isEqualTo("pagina-errore");
    }

    @Test
    void testGestioneAnagraficaGruppi() throws Exception {
        // Setup
        when(mockAmministratoreService.gestioneMail(any(HttpServletRequest.class))).thenReturn(new HashMap<>());

        // Run the test
        final ModelAndView result = amministratoreLogicImplUnderTest.gestioneAnagraficaGruppi(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    /**
     * Method under test: {@link AmministratoreLogicImpl#ricercaStoricoEmailPaginated(HttpServletRequest, EmailSearchCriteriaDTO)}
     */
    @Test
    void testRicercaStoricoEmailPaginated() throws ActivityPayPensFEException {
        PaginatedResponse<EmailTracciamentoDTO> paginatedResponse = new PaginatedResponse<>();
        when(amministratoreService.gestioneStoricoEmailPaginated((HttpServletRequest) org.mockito.Mockito.any(),
                (EmailSearchCriteriaDTO) org.mockito.Mockito.any())).thenReturn(paginatedResponse);
        MockHttpServletRequest request = new MockHttpServletRequest();
        assertSame(paginatedResponse,
                amministratoreLogicImpl.ricercaStoricoEmailPaginated(request, new EmailSearchCriteriaDTO()));
        verify(amministratoreService).gestioneStoricoEmailPaginated((HttpServletRequest) org.mockito.Mockito.any(),
                (EmailSearchCriteriaDTO) org.mockito.Mockito.any());
    }

    /**
     * Method under test: {@link AmministratoreLogicImpl#ricercaStoricoEmailPaginated(HttpServletRequest, EmailSearchCriteriaDTO)}
     */
    @Test
    void testRicercaStoricoEmailPaginated2() throws ActivityPayPensFEException {
        when(amministratoreService.gestioneStoricoEmailPaginated((HttpServletRequest) org.mockito.Mockito.any(),
                (EmailSearchCriteriaDTO) org.mockito.Mockito.any()))
                .thenThrow(new ActivityPayPensFEException("An error occurred"));
        MockHttpServletRequest request = new MockHttpServletRequest();
        assertThrows(ActivityPayPensFEException.class,
                () -> amministratoreLogicImpl.ricercaStoricoEmailPaginated(request, new EmailSearchCriteriaDTO()));
        verify(amministratoreService).gestioneStoricoEmailPaginated((HttpServletRequest) org.mockito.Mockito.any(),
                (EmailSearchCriteriaDTO) org.mockito.Mockito.any());
    }
}
