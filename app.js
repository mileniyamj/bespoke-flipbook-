/* ---------------------------------
   BESPOKE FLIPBOOK
---------------------------------- */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------------------------
     SETTINGS
  ---------------------------------- */

  const PAGE_COUNT = 89;

  const PAGE_EXTENSION = "webp";

  const PAGE_FOLDER = "./pages";


  /* ---------------------------------
     CREATE PAGE LIST
  ---------------------------------- */

  const pages = Array.from(
    { length: PAGE_COUNT },
    (_, index) => {

      const number =
        String(index + 1).padStart(3, "0");

      return `${PAGE_FOLDER}/${number}.${PAGE_EXTENSION}`;
    }
  );


  /* ---------------------------------
     ELEMENTS
  ---------------------------------- */

  const viewer =
    document.getElementById("viewer");

  const bookElement =
    document.getElementById("book");

  const previousButton =
    document.getElementById("previous");

  const nextButton =
    document.getElementById("next");

  const fullscreenButton =
    document.getElementById("fullscreen");

  const currentPageElement =
    document.getElementById("current-page");

  const totalPagesElement =
    document.getElementById("total-pages");


  /* ---------------------------------
     CREATE FLIPBOOK
  ---------------------------------- */

  const pageFlip =
    new St.PageFlip(
      bookElement,
      {

        /*
        Each actual page is square.
        These are BASE dimensions.
        The library scales them responsively.
        */

        width: 1080,
        height: 1080,

        size: "stretch",

        minWidth: 280,
        maxWidth: 1080,

        minHeight: 280,
        maxHeight: 1080,

        /*
        Gives us:
        desktop = spread
        mobile = single page
        */

        usePortrait: true,

        /*
        First and last pages act
        like physical covers.
        */

        showCover: true,

        /*
        Slightly restrained animation
        rather than exaggerated flip.
        */

        flippingTime: 850,

        drawShadow: true,

        maxShadowOpacity: 0.28,

        /*
        Allows swipe gestures.
        */

        mobileScrollSupport: false,

        swipeDistance: 25,

        autoSize: true

      }
    );


  /* ---------------------------------
     LOAD PAGE IMAGES
  ---------------------------------- */

  pageFlip.loadFromImages(pages);


  /* ---------------------------------
     COUNTER
  ---------------------------------- */

  totalPagesElement.textContent =
    pageFlip.getPageCount();


  function updateCounter() {

    const currentIndex =
      pageFlip.getCurrentPageIndex();

    currentPageElement.textContent =
      currentIndex + 1;

  }


  pageFlip.on(
    "flip",
    () => {
      updateCounter();
    }
  );


  /* ---------------------------------
     PREVIOUS / NEXT
  ---------------------------------- */

  previousButton.addEventListener(
    "click",
    () => {
      pageFlip.flipPrev("top");
    }
  );


  nextButton.addEventListener(
    "click",
    () => {
      pageFlip.flipNext("top");
    }
  );


  /* ---------------------------------
     KEYBOARD NAVIGATION
  ---------------------------------- */

  document.addEventListener(
    "keydown",
    (event) => {

      if (
        event.key === "ArrowRight" ||
        event.key === "PageDown"
      ) {

        pageFlip.flipNext("top");

      }


      if (
        event.key === "ArrowLeft" ||
        event.key === "PageUp"
      ) {

        pageFlip.flipPrev("top");

      }


      if (event.key === "Escape") {

        showControls();

      }

    }
  );


  /* ---------------------------------
     FULLSCREEN
  ---------------------------------- */

  fullscreenButton.addEventListener(
    "click",
    async () => {

      try {

        if (!document.fullscreenElement) {

          await document.documentElement
            .requestFullscreen();

        }

        else {

          await document.exitFullscreen();

        }

      }

      catch (error) {

        console.log(
          "Fullscreen unavailable:",
          error
        );

      }

    }
  );


  /* ---------------------------------
     AUTO-HIDE INTERFACE
  ---------------------------------- */

  let controlTimer;


  function hideControls() {

    viewer.classList.add(
      "controls-hidden"
    );

  }


  function showControls() {

    viewer.classList.remove(
      "controls-hidden"
    );

    clearTimeout(controlTimer);

    controlTimer =
      setTimeout(
        hideControls,
        2200
      );

  }


  [
    "mousemove",
    "mousedown",
    "touchstart",
    "keydown"
  ].forEach((eventName) => {

    document.addEventListener(
      eventName,
      showControls,
      { passive: true }
    );

  });


  /* ---------------------------------
     RESIZE
  ---------------------------------- */

  window.addEventListener(
    "resize",
    () => {

      /*
      Gives the library time
      to receive the final viewport.
      */

      requestAnimationFrame(
        () => pageFlip.update()
      );

    }
  );


  /* ---------------------------------
     INITIAL STATE
  ---------------------------------- */

  updateCounter();

  showControls();

});
