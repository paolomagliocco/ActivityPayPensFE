package it.inps.activitypaypensfe.general.jwt;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import org.junit.jupiter.api.*;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.test.context.TestPropertySource;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class JwtUserDetailsServiceTest {

    private JwtUserDetailsService jwtUserDetailsServiceUnderTest;

    @BeforeEach
    void setUp() {
        jwtUserDetailsServiceUnderTest = new JwtUserDetailsService();
    }

    @Test
    void testLoadUserByUsername() {
        // Setup
        // Run the test
        final UserDetails result = jwtUserDetailsServiceUnderTest.loadUserByUsername("techgeeknext");

        // Verify the results
        assertThat(result).isNotNull();
    }

    @Test
    void testLoadUserByUsername_ThrowsUsernameNotFoundException() {
        // Setup
        // Run the test
        assertThatThrownBy(() -> jwtUserDetailsServiceUnderTest.loadUserByUsername("username"))
                .isInstanceOf(UsernameNotFoundException.class);
    }
}
