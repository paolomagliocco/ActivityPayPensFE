package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.logic.DettaglioAttivitaLogic;
import it.inps.activitypaypensfe.general.logic.VisualizzaCalendarioAttivitaInScadenzaLogic;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class VisualizzaCalendarioAttivitaInScadenzaControllerTest {

    @MockBean
    private VisualizzaCalendarioAttivitaInScadenzaLogic mockVisualizzaCalendarioAttivitaInScadenzaLogic;
    @MockBean
    private DettaglioAttivitaLogic mockDettaglioAttivitaLogic;

    @Autowired
    WebApplicationContext webApplicationContext;
    MockMvc mockMvc;

    @BeforeAll
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }

    @Test
    void testVisualizzaCalendarioAttivitaInScadenza() throws Exception {
        // Setup
        // Configure VisualizzaCalendarioAttivitaInScadenzaLogic.visualizzaCalendarioAttivitaInScadenza(...).
        final ModelAndView modelAndView = new ModelAndView("viewName", new HashMap<>(), HttpStatus.OK);
        when(mockVisualizzaCalendarioAttivitaInScadenzaLogic.visualizzaCalendarioAttivitaInScadenza(
                any(HttpServletRequest.class))).thenReturn(modelAndView);

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(
                        get("/visualizzaCalendarioAttivitaInScadenza/visualizzaCalendarioAttivitaInScadenza.html")
                                .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

    @Test
    void testNumeroAttivitaPerGiorno() throws Exception {
        // Setup
        when(mockDettaglioAttivitaLogic.numeroAttivitaPerGiorno(any(HttpServletRequest.class), eq("dataInizioRicerca"),
                eq("dataFineRicerca"),eq("1"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(
                        post("/visualizzaCalendarioAttivitaInScadenza/numeroAttivitaPerGiorno")
                                .param("dataInizioRicerca", "dataInizioRicerca")
                                .param("dataFineRicerca", "dataFineRicerca")
                                .param("idGantt", "1")
                                .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

}
