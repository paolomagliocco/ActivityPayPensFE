package it.inps.activitypaypensfe.general.exceptions;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ActivityPayPensFEExceptionTest {

    private ActivityPayPensFEException activityPayPensFEExceptionUnderTest;

    @BeforeEach
    void setUp() {
        activityPayPensFEExceptionUnderTest = new ActivityPayPensFEException("message", new Exception("message"));
    }

    @Test
    void test() {
        activityPayPensFEExceptionUnderTest = new ActivityPayPensFEException();
        assertThat(activityPayPensFEExceptionUnderTest).isNotNull();

        activityPayPensFEExceptionUnderTest = new ActivityPayPensFEException("message");
        assertThat(activityPayPensFEExceptionUnderTest).isNotNull();

        activityPayPensFEExceptionUnderTest = new ActivityPayPensFEException(new Exception("exception"));
        assertThat(activityPayPensFEExceptionUnderTest).isNotNull();

        activityPayPensFEExceptionUnderTest = new ActivityPayPensFEException("message", new Exception("exception"));
        assertThat(activityPayPensFEExceptionUnderTest).isNotNull();
    }
}
