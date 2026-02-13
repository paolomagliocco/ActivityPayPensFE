<!--add css bootstrap italia GULP-->
<link href="${pageContext.request.contextPath}/dist/css/bootstrap-italia.bundle.css" rel="stylesheet" >

<!--add jquery GULP-->
<script type="text/javascript" src="${pageContext.request.contextPath}/dist/js/jquery.bundle.js"></script>

<!--add Popper.js GULP-->
<script type="text/javascript" src="${pageContext.request.contextPath}/dist/js/popper.min.js"></script>

<!--add js bootstrap italia GULP-->
<script type="text/javascript" src="${pageContext.request.contextPath}/dist/js/bootstrap-italia.bundle.js"></script>

<!--add general style-->
<link href="${pageContext.request.contextPath}/css/styles.css" rel="stylesheet" >

<script type="text/javascript" src="${pageContext.request.contextPath}/js/utility.js"></script>
<script type="text/javascript" src="${pageContext.request.contextPath}/js/constants.js"></script>

<!--add spinner-->
<jsp:include page="spinner.jsp"></jsp:include>
<script type="text/javascript" src="${pageContext.request.contextPath}/js/spinner.js"></script>

<script>
<!-- serve per abilitare inputFormat calendar -->
$(document).ready(function () {
  $('.it-date-datepicker').datepicker({
    inputFormat: ['dd/MM/yyyy'],
    outputFormat: 'dd/MM/yyyy',
  })
})
</script>