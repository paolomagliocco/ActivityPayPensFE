package it.inps.activitypaypensfe.general.controller;


import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.logic.ApplicazioneLogic;

import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.junit.jupiter.api.TestMethodOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;

import org.springframework.test.context.TestPropertySource;

import javax.servlet.http.HttpServletRequest;
import java.util.*;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ApplicazioneControllerTest {

    @InjectMocks
    private ApplicazioneController applicazioneController;

    @Mock
    private ApplicazioneLogic mockApplicazioneLogic;

   @Mock
    private HttpServletRequest httpServletRequest;

    @Test
    void testRicercaApplicazioniPerNome() throws Exception {
        Map<String, Object> responseEntityMocked = creaDatiRestituitiMockati();
        when(mockApplicazioneLogic.ricercaApplicazionePerNome(any(HttpServletRequest.class),any())).thenReturn(responseEntityMocked);
        Map<String, Object> result = applicazioneController.ricercaApplicazionePerNome(httpServletRequest,"");
        assertNotNull(result);
        assertEquals(2, result.get("applicazioniTotali"));
    }

    private Map<String, Object> creaDatiRestituitiMockati() {
        Map<String, Object> mockResponseMap = new HashMap<>();

        // Primo elemento della lista "applicazioneList"
        Map<String, Object> app1 = new LinkedHashMap<>();
        app1.put("id", null);
        app1.put("nomeApplicazione", "ARCOWEB-1");
        app1.put("descrizioneApplicazione", "Applicazione che consente l'accesso alle anagrafi comunali");
        app1.put("codiceCatalogoEsteso", "T1_AN_IAE_00004");
        app1.put("codiceMacroArea", "T1");
        app1.put("nomeMacroArea", "Funzioni Trasversali di Integrazione");
        app1.put("codiceAreaFunzionale", "AN");
        app1.put("nomeAreaFunzionale", "Anagrafica");
        app1.put("codiceAreaApplicativa", "IAE");
        app1.put("nomeAreaApplicativa", "Integrazione ARCA con sistemi esterni");
        app1.put("dataInserimento", null);

        // Secondo elemento della lista (puoi modificarlo come necessario)
        Map<String, Object> app2 = new LinkedHashMap<>();
        app2.put("id", null);
        app2.put("nomeApplicazione", "ARCOWEB-2");
        app2.put("descrizioneApplicazione", "Descrizione seconda applicazione");
        app2.put("codiceCatalogoEsteso", "T2_AN_BBB_00002");
        app2.put("codiceMacroArea", "T2");
        app2.put("nomeMacroArea", "Macro Area Seconda");
        app2.put("codiceAreaFunzionale", "BF");
        app2.put("nomeAreaFunzionale", "Bilancio e Finanze");
        app2.put("codiceAreaApplicativa", "BIL");
        app2.put("nomeAreaApplicativa", "Bilancio");
        app2.put("dataInserimento", null);

        // Lista applicazioni
        List<Map<String, Object>> applicazioneList = new ArrayList<>();
        applicazioneList.add(app1);
        applicazioneList.add(app2);

        mockResponseMap.put("result", true);
        mockResponseMap.put("applicazioneList", applicazioneList);
        mockResponseMap.put("applicazioniTotali", 2);

        return mockResponseMap;
    }

}