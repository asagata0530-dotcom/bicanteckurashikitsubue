$(function () {

  $(".toggle-btn").on("click", function () {
    $("header").toggleClass("open");
  });


  $("#mask").on("click", function () {
    $("header").removeClass("open");
  });

  let pagetop = $(".to-top");
  pagetop.hide();

  $(window).scroll(function () {
    if ($(this).scrollTop() > 700) {
      pagetop.fadeIn();

    } else {
      pagetop.fadeOut();
    }
  });

  pagetop.click(function () {
    $("body,html").animate({ scrollTop: 0 }, 500);

    return false;
  });
});

$(window).scroll(function () {
  $(".worries").each(function () {
    let scroll = $(window).scrollTop();
    let target = $(this).offset().top;
    let windowHeight = $(window).height();
    if (scroll > target - windowHeight + 400) {
      $(".worries").addClass("fadein");
    }
  });
});