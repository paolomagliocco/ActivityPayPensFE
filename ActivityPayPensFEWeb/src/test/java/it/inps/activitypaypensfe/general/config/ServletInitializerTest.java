package it.inps.activitypaypensfe.general.config;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import org.junit.jupiter.api.*;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ServletInitializerTest {

    private ServletInitializer servletInitializerUnderTest;

    @BeforeEach
    void setUp() {
        servletInitializerUnderTest = new ServletInitializer();
    }

    @Test
    void testConfigure() {
        // Setup
        final SpringApplicationBuilder application = new SpringApplicationBuilder(String.class);

        // Run the test
        final SpringApplicationBuilder result = servletInitializerUnderTest.configure(application);

        // Verify the results
        assertThat(result).isNotNull();
    }

}
