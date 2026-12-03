$(function () {
  var $preloader = $("#preloader"),
    $count = $("#preloaderCount"),
    $bar = $("#preloaderBar"),
    brand = "Agencity.",
    duration = 3400,
    raf;

  // Build brand letters
  $("#preloaderBrand").html(
    brand
      .split("")
      .map(function (char, i) {
        return (
          '<span class="preloader-letter">' +
          '<span class="preloader-letter-inner" style="--n:' +
          i +
          '">' +
          char +
          "</span>" +
          "</span>"
        );
      })
      .join(""),
  );

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function runPreloader() {
    var start = null;

    cancelAnimationFrame(raf);
    $preloader.removeClass("is-done");

    function tick(timestamp) {
      if (!start) start = timestamp;

      var progress = Math.min((timestamp - start) / duration, 1),
        value = easeInOutCubic(progress);

      $count.text(Math.round(value * 100));
      $bar.css("transform", "scaleX(" + value + ")");

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(function () {
          $preloader.addClass("is-done");
          $("body").removeClass("is-loading");
        }, 400);
      }
    }

    raf = requestAnimationFrame(tick);
  }

  runPreloader();
});
