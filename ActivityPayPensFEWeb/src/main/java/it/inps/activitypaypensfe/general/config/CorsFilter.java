package it.inps.activitypaypensfe.general.config;

import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import javax.servlet.*;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@Slf4j
@Component
@Order(1)
public class CorsFilter implements Filter {

    /**
     * The cors enabled.
     */
    @Value("${enableCors}")
    private String corsEnabled;

    /**
     * The allowed origin.
     */
    @Value("${allowedOrigins}")
    private String allowedOrigin;

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain filterChain) throws IOException, ServletException {
        // Abilita/disabilita la gestione del Cross-origin resource sharing
        boolean enabled = Boolean.parseBoolean(corsEnabled);
        log.info("CORS FILTER ---> START");
        log.info("CORS FILTER ---> enabled: " + enabled);
        if (enabled) {
            log.info("CORS FILTER ---> add Access-Control-Allow-Origin: " + allowedOrigin);
            HttpServletResponse httpResponse = (HttpServletResponse) response;

            httpResponse.setHeader("X-IBM-Client-Id", Utility.getConnId());
            httpResponse.setHeader("X-IBM-Client-Secret", Utility.getConnSecret());
            httpResponse.setHeader("Authorization", "Bearer " + Utility.creaToken(null));

            httpResponse.setHeader("Access-Control-Allow-Origin", allowedOrigin);
            httpResponse.setHeader("Vary", "Origin");

            // Access-Control-Max-Age
            httpResponse.setHeader("Access-Control-Max-Age", "3600");

            // Access-Control-Allow-Credentials
            httpResponse.setHeader("Access-Control-Allow-Credentials", "true");

            // Access-Control-Allow-Methods
            httpResponse.setHeader("Access-Control-Allow-Methods", "POST, PUT, GET, OPTIONS, DELETE");

            // Access-Control-Allow-Headers
            httpResponse.setHeader("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, X-XSRF-TOKEN");

        }

        filterChain.doFilter(request, response);
        log.info("CORS FILTER ---> END");
    }


    @Override
    public void destroy() {
        // vuoto
    }

    @Override
    public void init(FilterConfig filterConfig) throws ServletException {
        // vuoto
    }
}
