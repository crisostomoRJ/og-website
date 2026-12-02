$( document ).ready(function() {
  // console.log("ready");

  $(".article-slick").slick({
    centerMode: true,
    slidesToShow: 3,
    variableWidth: true,
    autoplay: true,
    autoplaySpeed: 3000,
    dots: true,
    pauseOnHover: false
  });

  $(".nav ul a:not(.inner-nav)").click(function(event) {
    event.preventDefault();
    var secNum = parseInt(this.id.replace('nav','')) + 1;
    // console.log(secNum);
    $([document.documentElement, document.body]).animate({
      // scrollTop: $("#section"+ secNum).offset().top - 110
      scrollTop: $("#section"+ secNum).offset().top
    }, 500);
    $(".nav-container").removeClass("show-nav-m");
  });


});

$(window).scroll(function (event) {
  var windscroll = $(window).scrollTop();
      $('body section').each(function(i) {
        // if ($(this).position().top <= windscroll + 111) {
        if ($(this).position().top <= windscroll + 1) {
            $('.nav ul a.active').removeClass('active');
          $('.nav ul #nav'+i).addClass('active');
      }
      });
});


$(window).on("load", function() {
  if(location.hash != ""){
    // var hashVal = $(location.hash).offset().top - 110;
    var hashVal = $(location.hash).offset().top;
    location.hash = "";
    $(window).scrollTop(hashVal)
  }
  // $("#preloader").fadeOut(300);
  // preloadBG();
});







