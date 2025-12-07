// @codekit-prepend "/vendor/hammer-2.0.8.js";

$(document).ready(function() {

  // =========================
  // Full-page scroll handler
  // =========================
  var canScroll = true,
      scrollController = null;

  $(document).on('mousewheel DOMMouseScroll', function(e) {

    if (!$('.outer-nav').hasClass('is-vis')) {

      e.preventDefault();

      var delta = (e.originalEvent.wheelDelta) ? -e.originalEvent.wheelDelta : e.originalEvent.detail * 20;

      if (delta > 50 && canScroll) {
        canScroll = false;
        clearTimeout(scrollController);
        scrollController = setTimeout(function() { canScroll = true; }, 800);
        updateHelper(1);
      } else if (delta < -50 && canScroll) {
        canScroll = false;
        clearTimeout(scrollController);
        scrollController = setTimeout(function() { canScroll = true; }, 800);
        updateHelper(-1);
      }
    }
  });

  // =========================
  // Navigation click handlers
  // =========================
  $('.side-nav li, .outer-nav li').click(function() {
    if (!$(this).hasClass('is-active')) {
      var $this = $(this),
          curActive = $this.parent().find('.is-active'),
          curPos = $this.parent().children().index(curActive),
          nextPos = $this.parent().children().index($this),
          lastItem = $this.parent().children().length - 1;

      updateNavs(nextPos);
      updateContent(curPos, nextPos, lastItem);
    }
  });

  $('.cta').click(function() {
    var curActive = $('.side-nav').find('.is-active'),
        curPos = $('.side-nav').children().index(curActive),
        lastItem = $('.side-nav').children().length - 1,
        nextPos = lastItem;

    updateNavs(lastItem);
    updateContent(curPos, nextPos, lastItem);
  });

  // =========================
  // Swipe support for touch devices
  // =========================
  var targetElement = document.getElementById('viewport'),
      mc = new Hammer(targetElement);

  mc.get('swipe').set({ direction: Hammer.DIRECTION_VERTICAL });
  mc.on('swipeup swipedown', function(e) {
    updateHelper(e);
  });

  // Keyboard arrow support
  $(document).keyup(function(e) {
    if (!$('.outer-nav').hasClass('is-vis')) {
      e.preventDefault();
      updateHelper(e);
    }
  });

  // =========================
  // Update helper: scroll, swipe, key
  // =========================
  function updateHelper(param) {
    var curActive = $('.side-nav').find('.is-active'),
        curPos = $('.side-nav').children().index(curActive),
        lastItem = $('.side-nav').children().length - 1,
        nextPos = 0;

    if (param.type === "swipeup" || param.keyCode === 40 || param > 0) {
      nextPos = (curPos !== lastItem) ? curPos + 1 : 0;
    } else if (param.type === "swipedown" || param.keyCode === 38 || param < 0) {
      nextPos = (curPos !== 0) ? curPos - 1 : lastItem;
    }

    updateNavs(nextPos);
    updateContent(curPos, nextPos, lastItem);
  }

  // =========================
  // Sync side and outer navs
  // =========================
  function updateNavs(nextPos) {
    $('.side-nav, .outer-nav').children().removeClass('is-active');
    $('.side-nav').children().eq(nextPos).addClass('is-active');
    $('.outer-nav').children().eq(nextPos).addClass('is-active');
  }

  // =========================
  // Update main content area
  // =========================
  function updateContent(curPos, nextPos, lastItem) {
    var $sections = $('.main-content').children();
    $sections.removeClass('section--is-active');
    $sections.eq(nextPos).addClass('section--is-active');
    $sections.find('.section').children().removeClass('section--next section--prev');

    if ((curPos === lastItem && nextPos === 0) || (curPos === 0 && nextPos === lastItem)) {
      $sections.find('.section').children().removeClass('section--next section--prev');
    } else if (curPos < nextPos) {
      $sections.eq(curPos).children().addClass('section--next');
    } else {
      $sections.eq(curPos).children().addClass('section--prev');
    }

    if (nextPos !== 0 && nextPos !== lastItem) {
      $('.header--cta').addClass('is-active');
    } else {
      $('.header--cta').removeClass('is-active');
    }
  }

  // =========================
  // Outer nav toggle
  // =========================
  function outerNav() {
    $('.header--nav-toggle').click(function() {
      $('.perspective').addClass('perspective--modalview');
      setTimeout(function() {
        $('.perspective').addClass('effect-rotate-left--animate');
      }, 25);
      $('.outer-nav, .outer-nav li, .outer-nav--return').addClass('is-vis');
    });

    $('.outer-nav--return, .outer-nav li').click(function() {
      $('.perspective').removeClass('effect-rotate-left--animate');
      setTimeout(function() {
        $('.perspective').removeClass('perspective--modalview');
      }, 400);
      $('.outer-nav, .outer-nav li, .outer-nav--return').removeClass('is-vis');
    });
  }

  // =========================
  // Work slider navigation
  // =========================
  function workSlider() {
    $('.slider--prev, .slider--next').click(function() {
      var $this = $(this),
          $slider = $('.slider'),
          $left = $slider.find('.slider--item-left'),
          $center = $slider.find('.slider--item-center'),
          $right = $slider.find('.slider--item-right'),
          $items = $slider.children(),
          totalWorks = $items.length;

      $slider.animate({ opacity: 0 }, 400);

      setTimeout(function() {
        if ($this.hasClass('slider--next')) {
          $left.removeClass('slider--item-left').next().addClass('slider--item-left');
          $center.removeClass('slider--item-center').next().addClass('slider--item-center');
          $right.removeClass('slider--item-right').next().addClass('slider--item-right');
        } else {
          $left.removeClass('slider--item-left').prev().addClass('slider--item-left');
          $center.removeClass('slider--item-center').prev().addClass('slider--item-center');
          $right.removeClass('slider--item-right').prev().addClass('slider--item-right');
        }
      }, 400);

      $slider.animate({ opacity: 1 }, 400);
    });
  }

  // =========================
  // Input label transition
  // =========================
  function transitionLabels() {
    $('.work-request--information input').focusout(function() {
      if ($(this).val() === "") {
        $(this).removeClass('has-value');
      } else {
        $(this).addClass('has-value');
      }
      window.scrollTo(0, 0); // fix mobile scroll
    });
  }

  // =========================
  // Work Grid Scroll Buttons
  // =========================
  var grid = $('.work-grid');
  var scrollAmount = 250;

  $('.grid-next').click(function() {
    grid.animate({ scrollLeft: grid.scrollLeft() + scrollAmount }, 400);
  });

  $('.grid-prev').click(function() {
    grid.animate({ scrollLeft: grid.scrollLeft() - scrollAmount }, 400);
  });

  // =========================
  // CUSTOM: anchor link (#work) support
  // =========================
  $('.go-work').click(function(e) {
    e.preventDefault();

    // 👇 CHANGE THIS to the correct index of your .work section
    var WORK_INDEX = 1;

    var curActive = $('.side-nav').find('.is-active'),
        curPos = $('.side-nav').children().index(curActive),
        lastItem = $('.side-nav').children().length - 1;

    updateNavs(WORK_INDEX);
    updateContent(curPos, WORK_INDEX, lastItem);
  });

  // =========================
  // Initialize
  // =========================
  outerNav();
  workSlider();
  transitionLabels();

});
