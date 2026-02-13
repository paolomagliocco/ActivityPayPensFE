<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>

<div class="form-row mb-4">
    <div class="col-md-8">
        <div class="form-group">

            <label for="idSelectGanttPerTimeline"
                   class="font-weight-bold active d-block"
                   style="font-size: 1.15rem; margin-bottom: .5rem;">
                Gantt selezionato per visualizzare le Attivita su Time Line
            </label>

            <small class="form-text text-secondary mb-2">
                Puoi selezionare solo Gantt in stato approvato
            </small>

            <div class="select-wrapper" style="padding-top: 6px;">
                <select id="idSelectGanttPerTimeline"
                        class="form-control-plaintext btn"
                        aria-label="Seleziona Gantt">
                    <option value=""> Gantt Generale Predefinito </option>
                </select>
            </div>

        </div>
    </div>
</div>
