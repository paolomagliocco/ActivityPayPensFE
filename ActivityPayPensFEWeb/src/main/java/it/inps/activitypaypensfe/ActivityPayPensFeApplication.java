package it.inps.activitypaypensfe;

import it.inps.AMLib.AMLib;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.web.servlet.error.ErrorMvcAutoConfiguration;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.web.client.RestTemplate;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.templateresolver.ClassLoaderTemplateResolver;

@SpringBootApplication(exclude = ErrorMvcAutoConfiguration.class)
@EnableAutoConfiguration
@ComponentScan(basePackages = "it.inps.activitypaypensfe.general")
@EnableAsync
public class ActivityPayPensFeApplication extends SpringBootServletInitializer { //in ambiente INPS va rimosso questo extends

	public static void main(String[] args) {
		SpringApplication.run(ActivityPayPensFeApplication.class, args);
	}

	@Bean
	public AMLib aMLib() {
		return new AMLib();
	}

	@Bean
	public TemplateEngine thymeleafTemplateEngine() {

		ClassLoaderTemplateResolver thymeleafTemplateResolver = new ClassLoaderTemplateResolver();

		thymeleafTemplateResolver.setPrefix("templates/");
		thymeleafTemplateResolver.setCacheable(false);
		thymeleafTemplateResolver.setSuffix(".html");
		thymeleafTemplateResolver.setTemplateMode("HTML5");
		thymeleafTemplateResolver.setCharacterEncoding("UTF-8");

		TemplateEngine templateEngine = new TemplateEngine();
		templateEngine.setTemplateResolver( thymeleafTemplateResolver );

		return templateEngine;
	}

	@Bean
	public RestTemplate restTemplate() {
		return new RestTemplate();
	}

    /* QUESTA ANNOTATION NON FUNZIONA IN AMBIENTE INPS, serve solo per il locale */
	@Override
	protected SpringApplicationBuilder configure(SpringApplicationBuilder builder){
		return builder.sources(ActivityPayPensFeApplication.class);
	}


}
