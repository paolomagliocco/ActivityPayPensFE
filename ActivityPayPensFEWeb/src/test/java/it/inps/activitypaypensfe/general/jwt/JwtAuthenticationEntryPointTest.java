package it.inps.activitypaypensfe.general.jwt;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

import static org.assertj.core.api.Assertions.assertThat;

class JwtAuthenticationEntryPointTest {

    private JwtAuthenticationEntryPoint jwtAuthenticationEntryPointUnderTest;

    @BeforeEach
    void setUp() {
        jwtAuthenticationEntryPointUnderTest = new JwtAuthenticationEntryPoint();
    }

    @Test
    void testCommence() throws Exception {
        // Setup
        final MockHttpServletRequest request = new MockHttpServletRequest();
        final MockHttpServletResponse response = new MockHttpServletResponse();

        // Run the test
        jwtAuthenticationEntryPointUnderTest.commence(request, response, null);

        // Verify the results
        assertThat(response.getStatus()).isNotEqualTo(HttpStatus.OK.value());
    }

}
