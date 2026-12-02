$( document ).ready(function() {
  console.log("ready");





  $( "#langEn").click(function(e) {
    e.preventDefault();
    $("body").addClass("en-body").removeClass("cn-body");
  });

  $( "#langCh").click(function(e) {
    e.preventDefault();
    $("body").addClass("cn-body").removeClass("en-body");
  });












});
