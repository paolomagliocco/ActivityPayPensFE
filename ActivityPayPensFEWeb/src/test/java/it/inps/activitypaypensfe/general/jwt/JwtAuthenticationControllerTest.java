package it.inps.activitypaypensfe.general.jwt;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectWriter;
import com.fasterxml.jackson.databind.SerializationFeature;
import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import org.junit.jupiter.api.*;
import org.mockito.Mock;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class JwtAuthenticationControllerTest {

    @Autowired
    WebApplicationContext webApplicationContext;
    MockMvc mockMvc;

    @Mock
    private JwtTokenUtil mockJwtTokenUtil;
    @Mock
    private UserDetailsService mockJwtInMemoryUserDetailsService;
    @Mock
    private AuthenticationManager authenticationManager;

    @BeforeAll
    void setUp() {

        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }

    @Test
    void testGenerateAuthenticationToken() throws Exception {
        // Setup
        when(mockJwtInMemoryUserDetailsService.loadUserByUsername("techgeeknext")).thenReturn(null);
        when(mockJwtTokenUtil.generateToken(any(UserDetails.class))).thenReturn("jwttoken");

        JwtRequest anObject = new JwtRequest();
        anObject.setUsername("techgeeknext");
        anObject.setPassword("password");
        //... more
        ObjectMapper mapper = new ObjectMapper();
        mapper.configure(SerializationFeature.WRAP_ROOT_VALUE, false);
        ObjectWriter ow = mapper.writer().withDefaultPrettyPrinter();
        String requestJson=ow.writeValueAsString(anObject );

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/authenticate")
                        .content(requestJson).contentType(MediaType.APPLICATION_JSON)
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
    }

    @Test
    void testGenerateAuthenticationToken_UserDetailsServiceThrowsUsernameNotFoundException() throws Exception {
        // Setup
        when(mockJwtInMemoryUserDetailsService.loadUserByUsername("username"))
                .thenThrow(UsernameNotFoundException.class);

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/authenticate")
                        .content("content").contentType(MediaType.APPLICATION_JSON)
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.BAD_REQUEST.value());
    }

    @Test
    void testGenerateAuthenticationToken_AuthenticationManagerThrowsDisabledException() throws Exception {
        // Setup
        JwtRequest anObject = new JwtRequest();
        anObject.setUsername("techgeeknext");
        anObject.setPassword("pazzworld");
        //... more
        ObjectMapper mapper = new ObjectMapper();
        mapper.configure(SerializationFeature.WRAP_ROOT_VALUE, false);
        ObjectWriter ow = mapper.writer().withDefaultPrettyPrinter();
        String requestJson=ow.writeValueAsString(anObject );

        when(authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken("techgeeknext", "pazzworld")))
                .thenThrow(DisabledException.class);


        assertThatThrownBy(
                () -> mockMvc.perform(post("/authenticate")
                                .content(requestJson).contentType(MediaType.APPLICATION_JSON)
                                .accept(MediaType.APPLICATION_JSON))
                        .andReturn().getResponse())
                .isInstanceOf(org.springframework.web.util.NestedServletException.class);
    }

    @Test
    void testGenerateAuthenticationToken_AuthenticationManagerThrowsBadCredentialsException() throws Exception {
        // Setup
        JwtRequest anObject = new JwtRequest();
        anObject.setUsername("techgeeknext");
        anObject.setPassword("pazzworld");
        //... more
        ObjectMapper mapper = new ObjectMapper();
        mapper.configure(SerializationFeature.WRAP_ROOT_VALUE, false);
        ObjectWriter ow = mapper.writer().withDefaultPrettyPrinter();
        String requestJson=ow.writeValueAsString(anObject );

        when(authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken("techgeeknext", "pazzworld"))).thenThrow(BadCredentialsException.class);

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/authenticate")
                        .content("content").contentType(MediaType.APPLICATION_JSON)
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.BAD_REQUEST.value());
    }
}
