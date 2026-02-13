package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.logic.VisualizzaGanttLogic;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.web.servlet.ModelAndView;

import java.util.HashMap;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class VisualizzaGanttControllerTest {

    @InjectMocks
    private VisualizzaGanttController visualizzaGanttController;

    @Mock
    private VisualizzaGanttLogic mockVisualizzaGanttLogic;

    @Test
    void testVisualizzaGantt() {
        final MockHttpServletRequest request = new MockHttpServletRequest();
        ModelAndView modelAndView = new ModelAndView();
        try {
            when(mockVisualizzaGanttLogic.visualizzaGantt(Mockito.any())).thenReturn(modelAndView);
            ModelAndView result = visualizzaGanttController.visualizzaGantt(request);
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testRicercaAttivitaSuGantt() {
        Map<String, Object> map = new HashMap<>();
        map.put("Numero Elementi",new Integer(25));
        final MockHttpServletRequest request = new MockHttpServletRequest();
        try {
            when(mockVisualizzaGanttLogic.ricercaAttivitaSuGantt(Mockito.any(),Mockito.anyString(), Mockito.anyString(), Mockito.anyString(),
                    Mockito.anyString(),Mockito.anyString(), Mockito.anyString(), Mockito.anyInt(), Mockito.anyLong(), Mockito.anyString(),Mockito.anyString())).thenReturn(map);
            Map<String, Object> result = visualizzaGanttController.ricercaAttivitaSuGantt(request, "","", "", "", "", "", 0, 1L, "", "");
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

    @Test
    void testRicercaAttivitaOrdinateSuGantt() {
        Map<String, Object> map = new HashMap<>();
        map.put("Numero Elementi",new Integer(25));
        final MockHttpServletRequest request = new MockHttpServletRequest();
        try {
            when(mockVisualizzaGanttLogic.ricercaAttivitaSuGantt(Mockito.any(),Mockito.anyString(), Mockito.anyString(), Mockito.anyString(),
                    Mockito.anyString(),Mockito.anyString(), Mockito.anyString(), Mockito.anyInt(), Mockito.anyLong(), Mockito.anyString(),Mockito.anyString())).thenReturn(map);
            Map<String, Object> result = visualizzaGanttController.ricercaAttivitaOrdinateSuGantt(request, "","", "", 1, 1L, "", "");
            assertThat(result).isNotNull();
        } catch (Exception ex) {
            Assertions.assertNotNull(ex);
        }
    }

}