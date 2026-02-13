package it.inps.activitypaypensfe.general.logic;

import it.inps.AMLib.AMLib;
import it.inps.AMLib.AMUser;
import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.AutenticazioneService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.Arrays;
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
class AutenticazioneLogicImplTest {

    @Mock
    private AMLib mockAmLib;
    @Mock
    private AutenticazioneService mockAutenticazioneService;
    @Mock
    private HomeLogic mockHomeLogic;

    @InjectMocks
    private AutenticazioneLogicImpl autenticazioneLogicImplUnderTest;

    @Test
    void testAutenticazione() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();

        UtenteInSessioneDTO utenteInSessioneDTO = new UtenteInSessioneDTO();

        utenteInSessioneDTO.setNome("Mario");
        utenteInSessioneDTO.setCognome("Rossi");
        utenteInSessioneDTO.setIsAmministratore(Boolean.TRUE);
        utenteInSessioneDTO.setCodiceFiscale("RSSMRI100RIOM");
        utenteInSessioneDTO.setIdTipoUtente(1L);
        utenteInSessioneDTO.setRuoli(new ArrayList<>());

        // Configure AMLib.getAMUser(...).
        final AMUser amUser = new AMUser();
        amUser.setmatricola("matricola");
        amUser.setnome("nome");
        amUser.setcognome("cognome");
        amUser.setnominativo("nominativo");
        amUser.setaccountRete("accountRete");
        amUser.setcodiceFiscale("codiceFiscale");
        amUser.setcodiceSede4("codiceSede4");
        amUser.setcodiceSedeVega("codiceSedeVega");
        amUser.setemail("email");
        amUser.setqualificaVega("qualificaVega");
        amUser.setprofiloVega("profiloVega");
        amUser.setruoli(new ArrayList<>(Arrays.asList("value")));
        when(mockAmLib.getAMUser(any(HttpServletRequest.class))).thenReturn(amUser);

        Map<String, Object> responseMap = new HashMap<>();
        responseMap.put("utenteInSessione", utenteInSessioneDTO);
        when(mockAutenticazioneService.autenticazione(request, utenteInSessioneDTO))
                .thenReturn(responseMap);

        // Configure HomeLogic.home(...).
        final ModelAndView modelAndView = new ModelAndView("viewName", new HashMap<>(), HttpStatus.OK);
        when(mockHomeLogic.home(any(HttpServletRequest.class))).thenReturn(modelAndView);

        // Run the test
        final ModelAndView result = autenticazioneLogicImplUnderTest.autenticazione(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAutenticazione_AutenticazioneServiceReturnsNull() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();

        // Configure AMLib.getAMUser(...).
        final AMUser amUser = new AMUser();
        amUser.setmatricola("matricola");
        amUser.setnome("nome");
        amUser.setcognome("cognome");
        amUser.setnominativo("nominativo");
        amUser.setaccountRete("accountRete");
        amUser.setcodiceFiscale("codiceFiscale");
        amUser.setcodiceSede4("codiceSede4");
        amUser.setcodiceSedeVega("codiceSedeVega");
        amUser.setemail("email");
        amUser.setqualificaVega("qualificaVega");
        amUser.setprofiloVega("profiloVega");
        amUser.setruoli(new ArrayList<>(Arrays.asList("value")));
        when(mockAmLib.getAMUser(any(HttpServletRequest.class))).thenReturn(amUser);

        when(mockAutenticazioneService.autenticazione(any(HttpServletRequest.class), eq(UtenteInSessioneDTO.builder()
                .matricola("matricola")
                .nome("nome")
                .cognome("cognome")
                .nominativo("nominativo")
                .accountRete("accountRete")
                .codiceFiscale("codiceFiscale")
                .codiceSede4("codiceSede4")
                .codiceSedeVega("codiceSedeVega")
                .email("email")
                .profiloVega("profiloVega")
                .qualificaVega("qualificaVega")
                .ruoli(Arrays.asList("value"))
                .build()))).thenReturn(null);

        // Run the test
        final ModelAndView result = autenticazioneLogicImplUnderTest.autenticazione(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAutenticazione_AutenticazioneServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();

        // Configure AMLib.getAMUser(...).
        final AMUser amUser = new AMUser();
        amUser.setmatricola("matricola");
        amUser.setnome("nome");
        amUser.setcognome("cognome");
        amUser.setnominativo("nominativo");
        amUser.setaccountRete("accountRete");
        amUser.setcodiceFiscale("codiceFiscale");
        amUser.setcodiceSede4("codiceSede4");
        amUser.setcodiceSedeVega("codiceSedeVega");
        amUser.setemail("email");
        amUser.setqualificaVega("qualificaVega");
        amUser.setprofiloVega("profiloVega");
        amUser.setruoli(new ArrayList<>(Arrays.asList("value")));
        when(mockAmLib.getAMUser(any(HttpServletRequest.class))).thenReturn(amUser);

        when(mockAutenticazioneService.autenticazione(any(HttpServletRequest.class), eq(UtenteInSessioneDTO.builder()
                .matricola("matricola")
                .nome("nome")
                .cognome("cognome")
                .nominativo("nominativo")
                .accountRete("accountRete")
                .codiceFiscale("codiceFiscale")
                .codiceSede4("codiceSede4")
                .codiceSedeVega("codiceSedeVega")
                .email("email")
                .profiloVega("profiloVega")
                .qualificaVega("qualificaVega")
                .ruoli(Arrays.asList("value"))
                .build()))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final ModelAndView result = autenticazioneLogicImplUnderTest.autenticazione(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testAutenticazione_HomeLogicThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();

        // Configure AMLib.getAMUser(...).
        final AMUser amUser = new AMUser();
        amUser.setmatricola("matricola");
        amUser.setnome("nome");
        amUser.setcognome("cognome");
        amUser.setnominativo("nominativo");
        amUser.setaccountRete("accountRete");
        amUser.setcodiceFiscale("codiceFiscale");
        amUser.setcodiceSede4("codiceSede4");
        amUser.setcodiceSedeVega("codiceSedeVega");
        amUser.setemail("email");
        amUser.setqualificaVega("qualificaVega");
        amUser.setprofiloVega("profiloVega");
        amUser.setruoli(new ArrayList<>(Arrays.asList("value")));
        when(mockAmLib.getAMUser(any(HttpServletRequest.class))).thenReturn(amUser);

        when(mockAutenticazioneService.autenticazione(any(HttpServletRequest.class), eq(UtenteInSessioneDTO.builder()
                .matricola("matricola")
                .nome("nome")
                .cognome("cognome")
                .nominativo("nominativo")
                .accountRete("accountRete")
                .codiceFiscale("codiceFiscale")
                .codiceSede4("codiceSede4")
                .codiceSedeVega("codiceSedeVega")
                .email("email")
                .profiloVega("profiloVega")
                .qualificaVega("qualificaVega")
                .ruoli(Arrays.asList("value"))
                .build()))).thenReturn(new HashMap<>());
        when(mockHomeLogic.home(any(HttpServletRequest.class))).thenThrow(ActivityPayPensFEException.class);

        // Run the test
        final ModelAndView result = autenticazioneLogicImplUnderTest.autenticazione(request);

        // Verify the results
        assertThat(result).isNotNull();
    }
}
