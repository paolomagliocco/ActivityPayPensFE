package it.inps.activitypaypensfe.general.jwt;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import org.junit.jupiter.api.*;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class JwtResponseTest {

    private JwtResponse jwtResponseUnderTest;

    @BeforeEach
    void setUp() {
        jwtResponseUnderTest = new JwtResponse("jwttoken");
    }

    @Test
    void testGetToken() {
        assertThat(jwtResponseUnderTest.getToken()).isEqualTo("jwttoken");
    }
}
