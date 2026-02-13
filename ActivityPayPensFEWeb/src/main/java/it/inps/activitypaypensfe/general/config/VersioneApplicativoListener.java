package it.inps.activitypaypensfe.general.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.ApplicationListener;
import org.springframework.stereotype.Component;

import javax.servlet.ServletContext;

@Component
@Slf4j
public class VersioneApplicativoListener implements ApplicationListener<ApplicationReadyEvent> {

    @Autowired
    private ActivityPayPensFEProperties appProperties;

    @Autowired
    private ServletContext servletContext;

    @Override
    public void onApplicationEvent(ApplicationReadyEvent event) {
        servletContext.setAttribute("appVersion", appProperties.getAppVersion());
        log.info("✅ Versione applicativo impostata: {}", appProperties.getAppVersion());
    }
}
