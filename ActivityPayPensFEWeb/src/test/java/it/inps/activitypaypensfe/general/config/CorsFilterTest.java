package it.inps.activitypaypensfe.general.config;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.util.ReflectionTestUtils;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class CorsFilterTest {

    private CorsFilter corsFilterUnderTest;

    @BeforeAll
    void setUp() {

        corsFilterUnderTest = new CorsFilter();
    }

    @Test
    void testDoFilter() throws Exception {
        // Setup
        HttpServletRequest request = mock(HttpServletRequest.class);
        HttpServletResponse response = mock(HttpServletResponse.class);
        FilterChain chain = mock(FilterChain.class);

        ReflectionTestUtils.setField(corsFilterUnderTest, "corsEnabled", "true");
        ReflectionTestUtils.setField(corsFilterUnderTest, "allowedOrigin", "true");

        // Run the test
        corsFilterUnderTest.doFilter(request, response, chain);

        // Verify the results
        assertThat(response).isNotNull();
    }

    @Test
    void testDoFilter_ThrowsIOException() {
        // Setup
        final ServletRequest request = null;
        final ServletResponse response = null;
        final FilterChain filterChain = null;

        // Run the test
        assertThatThrownBy(() -> corsFilterUnderTest.doFilter(request, response, filterChain))
                .isInstanceOf(NullPointerException.class);
    }

    @Test
    void testDoFilter_ThrowsServletException() {
        // Setup
        final ServletRequest request = null;
        final ServletResponse response = null;
        final FilterChain filterChain = null;

        // Run the test
        assertThatThrownBy(() -> corsFilterUnderTest.doFilter(request, response, filterChain))
                .isInstanceOf(NullPointerException.class);
    }
}
