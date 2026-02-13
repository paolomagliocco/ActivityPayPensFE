package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.logic.TipoProfiloLogic;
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

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TipoProfiloControllerTest {

    @MockBean
    private TipoProfiloLogic mockTipoProfiloLogic;

    @Autowired
    WebApplicationContext webApplicationContext;
    MockMvc mockMvc;

    @BeforeAll
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }

    @Test
    void testRicercaTipoProfilo() throws Exception {
        // Setup
        when(mockTipoProfiloLogic.ricercaTipoProfilo(any(HttpServletRequest.class), eq("idTipoProfilo"),
                eq("descrizione"), eq("amLibCodice"), eq("dataInserimento"), eq("paginaCorrente"),
                eq("numeroElementiPerPagina"))).thenReturn(new HashMap<>());

        // Run the test
        final MockHttpServletResponse response = mockMvc.perform(post("/tipoProfilo/ricercaTipoProfilo")
                        .param("idTipoProfilo", "idTipoProfilo")
                        .param("descrizione", "descrizione")
                        .param("amLibCodice", "amLibCodice")
                        .param("dataInserimento", "dataInserimento")
                        .param("paginaCorrente", "paginaCorrente")
                        .param("numeroElementiPerPagina", "numeroElementiPerPagina")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verify the results
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).isNotEqualTo("expectedResponse");
    }

}
