package it.inps.activitypaypensfe.general.jwt;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.utility.Utility;
import org.junit.jupiter.api.*;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockFilterChain;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.test.context.TestPropertySource;

import javax.servlet.ServletException;

import java.io.IOException;
import java.util.ArrayList;

import static org.mockito.Mockito.when;
import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class JwtRequestFilterTest {

    @Mock
    private JwtUserDetailsService mockJwtUserDetailsService;
    @Mock
    private JwtTokenUtil mockJwtTokenUtil;

    @InjectMocks
    private JwtRequestFilter jwtRequestFilterUnderTest;

    MockHttpServletRequest request = new MockHttpServletRequest();

    MockHttpServletResponse response = new MockHttpServletResponse();

    MockFilterChain chain1 = new MockFilterChain();

    UtenteInSessioneDTO utenteInSessioneDTO;

    MockFilterChain chain2 = new MockFilterChain();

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
    void testDoFilterInternal1() throws ServletException, IOException {
        // Setup
        String token = Utility.creaToken("RSSMRI100RIOM");
        request.addHeader("Authorization", "Bearer " + token);
        response.addHeader("Authorization", "Bearer " + token);

        when(mockJwtTokenUtil.getUsernameFromToken(token)).thenReturn("RSSMRI100RIOM");
        when(mockJwtUserDetailsService.loadUserByUsername("RSSMRI100RIOM")).thenThrow(UsernameNotFoundException.class);

        // Run the test
        jwtRequestFilterUnderTest.doFilterInternal(request, response, chain1);

        assertThat(response.getStatus()).isNotZero();
    }

    @Test
    void testDoFilterInternal2() throws ServletException, IOException {
        // Setup
        request = new MockHttpServletRequest();
        response = new MockHttpServletResponse();

        // Run the test
        jwtRequestFilterUnderTest.doFilterInternal(request, response, chain2);

        assertThat(response.getStatus()).isNotZero();
    }

}
