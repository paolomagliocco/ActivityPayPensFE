package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.service.TipoStatoAttivitaService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.test.context.TestPropertySource;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TipoStatoAttivitaLogicImplTest {

    @Mock
    private TipoStatoAttivitaService mockTipoStatoAttivitaService;

    @InjectMocks
    private TipoStatoAttivitaLogicImpl tipoStatoAttivitaLogicImplUnderTest;

    @Test
    void testFindAll() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        when(mockTipoStatoAttivitaService.findAll(any(HttpServletRequest.class))).thenReturn(new HashMap<>());

        // Run the test
        final Map<String, Object> result = tipoStatoAttivitaLogicImplUnderTest.findAll(request);

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testFindAll_TipoStatoAttivitaServiceThrowsActivityPayPensFEException() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        when(mockTipoStatoAttivitaService.findAll(any(HttpServletRequest.class)))
                .thenThrow(ActivityPayPensFEException.class);

        // Run the test
        assertThatThrownBy(() -> tipoStatoAttivitaLogicImplUnderTest.findAll(request))
                .isInstanceOf(ActivityPayPensFEException.class);
    }
}
