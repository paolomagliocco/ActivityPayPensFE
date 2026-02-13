package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.model.*;
import it.inps.activitypaypensfe.general.service.LegameAttivitaCollegataService;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;

import javax.servlet.http.HttpServletRequest;
import java.util.*;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
class LegameAttivitaCollegataLogicImplTest {

    @InjectMocks
    private LegameAttivitaCollegataLogicImpl legameAttivitaCollegataLogicImpl;

    @Mock
    private LegameAttivitaCollegataService legameAttivitaCollegataService;

    HttpServletRequest httpServletRequestMock = new MockHttpServletRequest();


    @Test
    void testSalvaLegamiAttivitaCollegate() throws Exception {
        Map<String,Object> mapLegameAttivitaCollegataDTOMock = creaMapLegameAttivitaCollegataDTOMock();
        when(legameAttivitaCollegataService.salvaLegamiAttivitaCollegate(any(HttpServletRequest.class), any(),any())).thenReturn(mapLegameAttivitaCollegataDTOMock);
        List<DettaglioAttivitaDTO> attivitaCollegateDTOList = new ArrayList<>();
        DettaglioAttivitaDTO dto = new DettaglioAttivitaDTO();
        attivitaCollegateDTOList.add(dto);
        Map<String, Object> result  = legameAttivitaCollegataLogicImpl.salvaLegamiAttivitaCollegate(httpServletRequestMock,"Gantt 1",attivitaCollegateDTOList);
        assertNotNull(result);
    }

    @Test
    void testRicercaLegamiAttivitaCollegateByIdAttivita() throws Exception {
        Map<String,Object> mapLegameAttivitaCollegataDTOMock = creaMapLegameAttivitaCollegataDTOMock();
        when(legameAttivitaCollegataService.ricercaLegamiAttivitaCollegateByIdAttivita(any(HttpServletRequest.class), any(Long.class))).thenReturn(mapLegameAttivitaCollegataDTOMock);
        Map<String, Object> result = legameAttivitaCollegataLogicImpl.ricercaLegamiAttivitaCollegateByIdAttivita(httpServletRequestMock, new Long(1));
        assertNotNull(result);
    }



    private Map<String, Object> creaMapLegameAttivitaCollegataDTOMock(){
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("result", true);

        Map<String, Object> legameMap = new LinkedHashMap<>();
        legameMap.put("idAttivitaOrigine", 21138);
        legameMap.put("attivitaCollegateDTOList", null);

        response.put("legameAttivitaCollegataSalvata", legameMap);
        return response;
    }



}
