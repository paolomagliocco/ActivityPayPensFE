package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.logic.ReferenteLogic;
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
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ReferenteControllerTest {

    @MockBean
    private ReferenteLogic mockReferenteLogic;

    @Autowired
    WebApplicationContext webApplicationContext;
    MockMvc mockMvc;

    @BeforeAll
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }

    @Test
    void testRicercaReferenti() throws Exception {
        // Mock della logica
        Map<String, Object> mockResponse = new HashMap<>();
        mockResponse.put("referenti", "lista");

        when(mockReferenteLogic.ricercaReferenti(
                any(HttpServletRequest.class),
                eq("Mario"), eq("Rossi"), eq("mario.rossi@mail.it"), eq("IT"),
                eq("1"), eq("10")
        )).thenReturn(mockResponse);

        // Esecuzione del test
        MockHttpServletResponse response = mockMvc.perform(post("/referente/ricercaReferenti")
                        .param("nomeReferente", "Mario")
                        .param("cognomeReferente", "Rossi")
                        .param("emailReferente", "mario.rossi@mail.it")
                        .param("areaReferente", "IT")
                        .param("paginaCorrente", "1")
                        .param("numeroElementiPerPagina", "10")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verifica
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).contains("referenti");
    }

}
