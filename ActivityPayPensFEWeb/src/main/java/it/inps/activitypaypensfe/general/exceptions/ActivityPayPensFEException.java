package it.inps.activitypaypensfe.general.exceptions;

import java.io.Serializable;

public class ActivityPayPensFEException extends Exception implements Serializable {

    public ActivityPayPensFEException() { }

    public ActivityPayPensFEException(String message) {
        super(message);
    }

    public ActivityPayPensFEException(Throwable cause) {
        super(cause);
    }

    public ActivityPayPensFEException(String message, Throwable cause) {
        super(message, cause);
    }

}