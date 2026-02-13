package it.inps.activitypaypensfe.general.config;

import lombok.Getter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Getter
@Configuration
public class ActivityPayPensFEProperties {

    @Value("${microservizio.msOrchestratore.url}")
    private String microservizioMsOrchestratoreUrl;

    @Value("${conn.id}")
    private String connId;

    @Value("${conn.secret}")
    private String connSecret;

    // 👇 nuova property per la versione dell'applicativo
    @Value("${app.version}")
    private String appVersion;

}
