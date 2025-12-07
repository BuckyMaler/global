/* -------------------------------------------------------
   PAGE CONTROLLER — Full page slider
------------------------------------------------------- */

$(document).ready(function () {
  var animating = false;
  var curPage = 0;
  var totalPages = $(".side-nav").children().length;
  var scrollThreshold = 30;
  var scrollDebounce = false;

  /* -------------------------------------------------------
     Update left navigation highlight
  ------------------------------------------------------- */
  function updateNavs(newIndex) {
    var nav = $(".side-nav");
    nav.children().removeClass("is-active");
    nav.children().eq(newIndex).addClass("is-active");
  }

  /* -------------------------------------------------------
     Transition between sections
  ------------------------------------------------------- */
  function updateContent(prevPos, newPos, lastItem) {
    if (animating) return;
    animating = true;

    var sections = $(".main-content").children();

    sections.removeClass("section--is-active section--next section--prev");
    sections.eq(newPos).addClass("section--is-active");

    if (prevPos < newPos) {
      sections.eq(newPos).addClass("section--next");
    } else if (prevPos > newPos) {
      sections.eq(newPos).addClass("section--prev");
    }

    setTimeout(function () {
      animating = false;
    }, 900);
  }

  /* -------------------------------------------------------
     Mouse Wheel Navigation
  ------------------------------------------------------- */
  // $(document).on("mousewheel DOMMouseScroll", function (e) {
  //   e.preventDefault();
  //   if (scrollDebounce) return;
  //   scrollDebounce = true;
  //   setTimeout(() => (scrollDebounce = false), 100);

  //   var delta = e.originalEvent.wheelDelta || -e.originalEvent.detail;
  //   var direction = delta < 0 ? 1 : -1;

  //   var newPos = curPage + direction;

  //   if (newPos < 0 || newPos >= totalPages) return;

  //   updateNavs(newPos);
  //   updateContent(curPage, newPos, totalPages - 1);

  //   curPage = newPos;
  // });

  /* -------------------------------------------------------
     Keyboard Navigation
  ------------------------------------------------------- */
  $(document).keyup(function (e) {
    if (animating) return;

    var newPos = curPage;

    if (e.which === 38) newPos--; // Up
    if (e.which === 40) newPos++; // Down

    if (newPos < 0 || newPos >= totalPages) return;

    updateNavs(newPos);
    updateContent(curPage, newPos, totalPages - 1);

    curPage = newPos;
  });

  /* -------------------------------------------------------
     Click on Side Navigation
  ------------------------------------------------------- */
  $(".side-nav li").click(function () {
    if (animating) return;
    var newIndex = $(this).index();

    if (newIndex === curPage) return;

    updateNavs(newIndex);
    updateContent(curPage, newIndex, totalPages - 1);

    curPage = newIndex;
  });

  /* -------------------------------------------------------
     SPECIAL: Jump to WORK section (index = 1)
     For link <a class="go-work">
  ------------------------------------------------------- */
  $(".go-work").click(function (e) {
    e.preventDefault();

    var WORK_INDEX = 1;
    var prevIndex = curPage;

    updateNavs(WORK_INDEX);
    updateContent(prevIndex, WORK_INDEX, totalPages - 1);

    curPage = WORK_INDEX;
  });
  $(".cta").click(function (e) {
    e.preventDefault();

    var WORK_INDEX = 2;
    var prevIndex = curPage;

    updateNavs(WORK_INDEX);
    updateContent(prevIndex, WORK_INDEX, totalPages - 1);

    curPage = WORK_INDEX;
  });
});
