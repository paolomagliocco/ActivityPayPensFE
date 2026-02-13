package it.inps.activitypaypensfe.general.jwt;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Collections;
import java.util.Map;
import java.util.stream.Collectors;

@Component
public class JwtRequestFilter extends OncePerRequestFilter {

	@Autowired
	private JwtUserDetailsService jwtUserDetailsService;

	@Autowired
	private JwtTokenUtil jwtTokenUtil;

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
			throws ServletException, IOException {

		Map<String, String> headersA = Collections.list(request.getHeaderNames())
				.stream()
				.filter(h -> h.equals("Authorization") || h.equals("authorization"))
				.collect(Collectors.toMap(h -> h, request::getHeader));
		headersA.forEach((key, value) ->logger.warn("JWT Token WEB: "+value.substring(7)));

		Map<String, String> headersB = response.getHeaderNames()
				.stream()
				.filter(h -> h.equals("Authorization") || h.equals("authorization"))
				.collect(Collectors.toMap(h -> h, response::getHeader));
		headersB.forEach((key, value) -> logger.warn("JWT Token WEB: "+value.substring(7)));

		if(headersA.isEmpty()&&headersB.isEmpty()){logger.warn("JWT Token WEB: assente!");}

		chain.doFilter(request, response);
	}

}
