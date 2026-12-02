$( document ).ready(function() {
  // console.log("ready");

  var hostorigin = window.location.origin;

  $("#thankyou").attr("value", hostorigin+"/thank-you.html");



//change language
  var lang;

  // console.log("no 333");
  if(sessionStorage.getItem("lang") == null){
    // console.log("no language");
    sessionStorage.setItem("lang", "english");
    $("body").addClass("lang-english");
  }else{
    // console.log("has language");
    lang = sessionStorage.getItem("lang");
    $("body").addClass("lang-"+lang);
    changeLang(lang);
  }

  $( ".lang-menu .dropdown-item").click(function(e) {
    e.preventDefault();
    lang = $(this).attr('id');
    sessionStorage.setItem("lang", lang);
    changeLang(lang);
    
  });


  $("#btnScrollToTop").click(function(event) {
    event.preventDefault();
    $('html,body').animate({ scrollTop: 0 }, 500);
  });

  $("#btnOpenChat,.btn-chat-close").click(function(event) {
    event.preventDefault();
    $('.chatbox').toggleClass("chat-open");
  });

  $(".toggle-nav-mobile").click(function(event) {
    event.preventDefault();
    $('.nav-container').toggleClass("show-nav-m");
  });

  $("#btnContact,.header-contact").click(function(event) {
    event.preventDefault();
    $('.contact-us').toggleClass("show");
  });

  $(".btn-contact-close").click(function(event) {
    event.preventDefault();
    $('.contact-us').removeClass("show");
  });

  $( ".btn-play" ).mouseenter(function() {
    var button = $(this);
    $(button).removeClass("btn-anim");
    setTimeout(function() {$(button).addClass("btn-anim");}, 100);
  })



  







});

$(window).scroll(function (event) {
  var scroll = $(window).scrollTop();
  var windowHeight =$(window).innerHeight();
  if( scroll != 0){
    $('header').addClass('scrolled');
  }
  else{
    $('header').removeClass('scrolled');
  }

  if(scroll >= windowHeight){
    $('.floating-btn-container').addClass('show-btn');
  }
  else{
    $('.floating-btn-container').removeClass('show-btn');
  }
});


$(window).on("load", function() {
  $("#preloader").fadeOut(300);
  // preloadBG();
});


// function preloadBG() {
//   $('<img id="backgroundImageLoaded"/>').attr('src','assets/img/main-bg-hd.png').appendTo('body').css('display','none');
//   $("#backgroundImageLoaded").on("load", function() {
//     // setTimeout(function(){ 
//       $("body").addClass("isLoaded");
//       $('#backgroundImageLoaded').remove();

//     //  }, 2000);

//   });
// };

//change language
function changeLang(lang){
  // console.log("test");

  $("body").removeClass (function (index, className) {
   return (className.match (/(^|\s)lang-\S+/g) || []).join(' ');
  });
  // $("body").removeClass();
  $("body").addClass("lang-"+lang);
  
  $("#langImage").attr("src","assets/img/img_flag-"+lang+".png");
    $.getJSON("./assets/translation/translation.json", (response) =>{
      var translationJson = response;
      $( ".lang" ).each(function( index ) {
        // console.log( index + ": " , $( this ).attr("id"));
        var translate = translationJson.find(obj => obj.id == $( this ).attr("id"));
        if (translate) {
          $( this ).html(translate[lang])
        }
        
      });

      $( ".lang-form" ).each(function( index ) {
        var translate = translationJson.find(obj => obj.id == $( this ).attr("id"));
        if (translate) {
          $(this).attr("placeholder", translate[lang]);
        }
      });

      $( ".promo-img" ).each(function( index ) {
        var promoNum = index + 1;
        $(this).attr("src","assets/img/promotions_"+lang+"_img"+promoNum+".png");
      });
    });
}

