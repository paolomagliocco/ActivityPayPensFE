package it.inps.activitypaypensfe.general.jwt;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import it.inps.activitypaypensfe.general.utility.Utility;
import org.junit.jupiter.api.*;
import org.mockito.InjectMocks;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.*;
import java.util.function.Function;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        classes = ActivityPayPensFeApplication.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@TestPropertySource(locations="classpath:application-test.properties")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class JwtTokenUtilTest {

    @InjectMocks
    private JwtTokenUtil jwtTokenUtilUnderTest;
    private UserDetails userDetailsTest;

    private String token;

    @BeforeAll
    void setUp() {
        userDetailsTest = new UserDetails() {
            @Override
            public Collection<? extends GrantedAuthority> getAuthorities() {
                return new ArrayList<>();
            }

            @Override
            public String getPassword() {
                return "password";
            }

            @Override
            public String getUsername() {
                return "username";
            }

            @Override
            public boolean isAccountNonExpired() {
                return false;
            }

            @Override
            public boolean isAccountNonLocked() {
                return false;
            }

            @Override
            public boolean isCredentialsNonExpired() {
                return false;
            }

            @Override
            public boolean isEnabled() {
                return false;
            }
        };

        ReflectionTestUtils.setField(jwtTokenUtilUnderTest, "jwtTokenValidity", "18000");
        ReflectionTestUtils.setField(jwtTokenUtilUnderTest, "secret", "techgeeknext");

        Map<String, Object> claims = new HashMap<>();
        //token = Jwts.builder().setClaims(claims).setSubject("subject").setIssuedAt(new Date(System.currentTimeMillis()))
        //        .setExpiration(new Date(System.currentTimeMillis() + Long.parseLong("18000") * 1000)).compact();
        token = Utility.creaToken("RSSMRI100RIOM");
    }

    @Test
    void testGetUsernameFromToken() {

        // Run the test and verify the results
        assertThat(jwtTokenUtilUnderTest.getUsernameFromToken(token))
                .isNull();
    }

    @Test
    void testGetIssuedAtDateFromToken() {

        // Run the test and verify the results
        assertThat(jwtTokenUtilUnderTest.getIssuedAtDateFromToken(token))
                .isNull();
    }

    @Test
    void testGetExpirationDateFromToken() {

        // Run the test and verify the results
        assertThat(jwtTokenUtilUnderTest.getExpirationDateFromToken(token))
                .isNull();
    }

    @Test
    void testGetClaimFromToken() {
        // Setup
        final Function<Claims, String> claimsResolver = val -> {
            return "value";
        };

        // Run the test and verify the results
        assertThatThrownBy(
                () -> jwtTokenUtilUnderTest.getClaimFromToken("token", claimsResolver))
                .isInstanceOf(MalformedJwtException.class);
    }

    @Test
    void testGenerateToken() {

        // Run the test
        final String result = jwtTokenUtilUnderTest.generateToken(userDetailsTest);

        // Verify the results
        assertThat(result).isNotEqualTo("result");
    }

    @Test
    void testCanTokenBeRefreshed() {

        String token = jwtTokenUtilUnderTest.generateToken(userDetailsTest);
        // Run the test and verify the results
        assertThat(jwtTokenUtilUnderTest.canTokenBeRefreshed(token)).isTrue();
    }

    @Test
    void testValidateToken() {

        // Run the test and verify the results
        String token = jwtTokenUtilUnderTest.generateToken(userDetailsTest);
        Boolean result =  jwtTokenUtilUnderTest.validateToken(token, userDetailsTest);
        assertThat(result).isTrue();
    }
}
