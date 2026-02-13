package it.inps.activitypaypensfe.general.controller;

import static org.mockito.Mockito.any;
import static org.mockito.Mockito.when;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.logic.LogStatoAttivitaLogic;

import java.util.ArrayList;
import javax.servlet.http.HttpServletRequest;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class LogStatoAttivitaControllerTest {
    @Autowired
    private LogStatoAttivitaController logStatoAttivitaController;

    @MockBean
    private LogStatoAttivitaLogic logStatoAttivitaLogic;

    /**
     * Method under test: {@link LogStatoAttivitaController#getLogsByAttivita(HttpServletRequest, Long)}
     */
    @Test
    void testGetLogsByAttivita() throws Exception {
        when(logStatoAttivitaLogic.getLogsByAttivita((HttpServletRequest) any(), (Long) any()))
                .thenReturn(new ArrayList<>());
        MockHttpServletRequestBuilder requestBuilder = MockMvcRequestBuilders.get("/audit/attivita/{idAttivita}/logs", 1L);
        MockMvcBuilders.standaloneSetup(logStatoAttivitaController)
                .build()
                .perform(requestBuilder)
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().contentType("application/json"))
                .andExpect(MockMvcResultMatchers.content().string("[]"));
    }
}

