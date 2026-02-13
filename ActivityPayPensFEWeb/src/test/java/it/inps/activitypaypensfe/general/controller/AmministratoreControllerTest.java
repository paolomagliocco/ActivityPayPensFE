package it.inps.activitypaypensfe.general.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.logic.AmministratoreLogic;
import it.inps.activitypaypensfe.general.model.PaginatedResponse;

import java.util.Map;

import org.junit.jupiter.api.*;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations = "classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class AmministratoreControllerTest {

    @Autowired
    private AmministratoreController amministratoreController;

    @Mock
    ObjectMapper objectMapperMocked;

    @MockBean
    private AmministratoreLogic mockAmministratoreLogic;

    @Autowired
    WebApplicationContext webApplicationContext;
    MockMvc mockMvc;

    @BeforeAll
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }


    @Test
    void testGestioneMail() throws Exception {
        // Setup
        // Configure AmministratoreLogic.gestioneMail(...).
        final ModelAndView modelAndView = new ModelAndView("viewName", new HashMap<>(), HttpStatus.OK);
        when(mockAmministratoreLogic.gestioneMail(any(HttpServletRequest.class))).thenReturn(modelAndView);

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(get("/amministratore/gestioneMail.html")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testGestioneDestinatari() throws Exception {
        // Setup
        // Configure AmministratoreLogic.gestioneDestinatari(...).
        final ModelAndView modelAndView = new ModelAndView("viewName", new HashMap<>(), HttpStatus.OK);
        when(mockAmministratoreLogic.gestioneDestinatari(any(HttpServletRequest.class))).thenReturn(modelAndView);

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(get("/amministratore/gestioneDestinatari.html")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    /**
     * Method under test: {@link AmministratoreController#ricercaStoricoEmailPaginated(HttpServletRequest, Map, int, int)}
     */
    @Test
    void testRicercaStoricoEmailPaginated() throws Exception {
        when(mockAmministratoreLogic.ricercaStoricoEmailPaginated(org.mockito.Mockito.any(),
                org.mockito.Mockito.any())).thenReturn(new PaginatedResponse<>());
        MockHttpServletRequestBuilder getResult = MockMvcRequestBuilders
                .get("/amministratore/api/gestioneStoricoEmailPaginated");
        MockHttpServletRequestBuilder paramResult = getResult.param("page", String.valueOf(1));
        MockHttpServletRequestBuilder requestBuilder = paramResult.param("size", String.valueOf(1));
        MockMvcBuilders.standaloneSetup(amministratoreController)
                .build()
                .perform(requestBuilder)
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType("application/json"))
                .andExpect(MockMvcResultMatchers.content()
                        .string(
                                "{\"content\":null,\"page\":0,\"size\":0,\"totalElements\":0,\"totalPages\":0,\"last\":false,\"first\":false,"
                                        + "\"numberOfElements\":0}"));
    }

    /**
     * Method under test: {@link AmministratoreController#parseDateTime(String)}
     */
    @Test
    void testParseDateTime() {
        assertNull(amministratoreController.parseDateTime("2020-03-01"));
        assertNull(amministratoreController.parseDateTime(""));
    }

    /**
     * Method under test: {@link AmministratoreController#visualizzaPaginaGestioneStoricoEmail()}
     */
    @Test
    void testVisualizzaPaginaGestioneStoricoEmail() throws Exception {
        MockHttpServletRequestBuilder requestBuilder = MockMvcRequestBuilders
                .get("/amministratore/gestioneStoricoEmail.html");
        MockMvcBuilders.standaloneSetup(amministratoreController)
                .build()
                .perform(requestBuilder)
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.model().size(0))
                .andExpect(MockMvcResultMatchers.view().name("/amministratore/gestione-storico-email/gestione-storico-email"))
                .andExpect(
                        MockMvcResultMatchers.forwardedUrl("/amministratore/gestione-storico-email/gestione-storico-email"));
    }

    /**
     * Method under test: {@link AmministratoreController#visualizzaPaginaGestioneStoricoEmail()}
     */
    @Test
    void testVisualizzaPaginaGestioneStoricoEmail2() throws Exception {
        MockHttpServletRequestBuilder requestBuilder = MockMvcRequestBuilders
                .get("/amministratore/gestioneStoricoEmail.html", "Uri Vars");
        MockMvcBuilders.standaloneSetup(amministratoreController)
                .build()
                .perform(requestBuilder)
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.model().size(0))
                .andExpect(MockMvcResultMatchers.view().name("/amministratore/gestione-storico-email/gestione-storico-email"))
                .andExpect(
                        MockMvcResultMatchers.forwardedUrl("/amministratore/gestione-storico-email/gestione-storico-email"));
    }

    @Test
    void testGestioneGanttMultipli() throws Exception {
        // Setup
        final ModelAndView modelAndView = new ModelAndView("viewName", new HashMap<>(), HttpStatus.OK);
        when(mockAmministratoreLogic.gestioneGanttMultipli(any(HttpServletRequest.class))).thenReturn(modelAndView);

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(get("/amministratore/gestioneGanttMultipli.html")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testGestioneAnagraficaGruppi() throws Exception {
        // Setup
        final ModelAndView modelAndView = new ModelAndView("viewName", new HashMap<>(), HttpStatus.OK);
        when(mockAmministratoreLogic.gestioneAnagraficaGruppi(any(HttpServletRequest.class))).thenReturn(modelAndView);

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(get("/amministratore/gestioneAnagraficaGruppi.html")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }


}
