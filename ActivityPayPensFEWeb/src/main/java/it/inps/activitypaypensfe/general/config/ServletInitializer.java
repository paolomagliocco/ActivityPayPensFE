package it.inps.activitypaypensfe.general.config;

import it.inps.activitypaypensfe.ActivityPayPensFeApplication;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;

import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;

@Slf4j
public class ServletInitializer extends SpringBootServletInitializer {

    private boolean LOCAL = false;

    private static final String CONFIG_ROOT_PATH = "java:global/ConfigRootPath";
    private static final String CONFIG_STATICO = "/ActivityPayPens/config.properties";
    private static final String CONFIG_LOCALE = "C:\\DEV\\APP\\LOCAL\\ActivityPayPensFE\\ActivityPayPensFEWeb\\src\\main\\resources\\application.properties";
    private static ServletContext servletContext;

    @Override
    protected SpringApplicationBuilder configure(SpringApplicationBuilder application) {
        try {
            if(LOCAL) {
                String configRootPath = (String) new InitialContext()
                        .lookup(ServletInitializer.servletContext.getInitParameter("CONFIG_ROOT_PATH"));
                log.debug("RootConfigPath " + configRootPath);
                String configPath = ServletInitializer.servletContext.getInitParameter("CONFIG_STATICO");
                log.debug("RelativeConfigPath " + configPath);
                String fullConfigPath = configRootPath + configPath;
                log.debug("FullConfigPath " + fullConfigPath);
                application.properties("spring.config.location=file:" + fullConfigPath);
            } else
                application.properties("spring.config.location=file:"
                        + ServletInitializer.servletContext.getInitParameter("CONFIG_LOCALE"));
        } catch (Exception e) {
            log.error(e.getMessage());
        }
        return application.sources(ActivityPayPensFeApplication.class);
    }

    @Override
    public void onStartup(ServletContext servletContext) throws ServletException {
        ServletInitializer.servletContext = servletContext;
        servletContext.setInitParameter("CONFIG_ROOT_PATH", ServletInitializer.CONFIG_ROOT_PATH);
        servletContext.setInitParameter("CONFIG_STATICO", ServletInitializer.CONFIG_STATICO);
        if (LOCAL)
            servletContext.setInitParameter("CONFIG_LOCALE", ServletInitializer.CONFIG_LOCALE);
        super.onStartup(servletContext);
    }
}