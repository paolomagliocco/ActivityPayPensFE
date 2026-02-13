package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.logic.StoricoStatoGanttLogic;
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
class StoricoStatoGanttControllerTest {

    @MockBean
    private StoricoStatoGanttLogic mockStoricoStatoGanttLogic;

    @Autowired
    WebApplicationContext webApplicationContext;
    MockMvc mockMvc;

    @BeforeAll
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
    }

    @Test
    void testRicercaStoricoStatoGanttByIdGantt() throws Exception {
        // Setup: Mock della logica
        Map<String, Object> mockResponse = new HashMap<>();
        mockResponse.put("storico", "valori");

        when(mockStoricoStatoGanttLogic.ricercaStoricoStatoGanttByIdGantt(any(HttpServletRequest.class), eq("100")))
                .thenReturn(mockResponse);

        // Esecuzione
        MockHttpServletResponse response = mockMvc.perform(post("/storicoStatoGantt/ricercaStoricoStatoGanttByIdGantt")
                        .param("idGanttPerStorico", "100")
                        .accept(MediaType.APPLICATION_JSON))
                .andReturn().getResponse();

        // Verifica
        assertThat(response.getStatus()).isEqualTo(HttpStatus.OK.value());
        assertThat(response.getContentAsString()).contains("storico");
    }

}
