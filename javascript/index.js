// STANDARDIZED HOVER-BOX CODE
// const box = document.getElementById('h-b--content');

// function showcontent() {
//     box.classList.add('visible');
// }

// function hidecontent() {
//     box.classList.remove('visible');
// }

// REUSABLE HOVER-BOX CODE STANDARIZED
document.addEventListener("DOMContentLoaded", function () {
  const hoverboxes = document.querySelectorAll(".hover-box");

  hoverboxes.forEach((box) => {
    const trigger = box.querySelector(".h-b--trigger");
    const content = box.querySelector(".h-b--content");

    trigger.addEventListener("mouseenter", () => {
      content.classList.add("visible");
    });

    trigger.addEventListener("mouseleave", () => {
      content.classList.remove("visible");
    });

    content.addEventListener("mouseenter", () => {
      content.classList.add("visible");
    });

    content.addEventListener("mouseleave", () => {
      content.classList.remove("visible");
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const hoverboxes = document.querySelectorAll(".p-c--box");

  hoverboxes.forEach((box) => {
    const trigger = box.querySelector(".nav-link");
    const content = box.querySelector(".p-c--content");

    trigger.addEventListener("mouseenter", () => {
      content.classList.add("visible");
    });

    trigger.addEventListener("mouseleave", () => {
      content.classList.remove("visible");
    });

    content.addEventListener("mouseenter", () => {
      content.classList.add("visible");
    });

    content.addEventListener("mouseleave", () => {
      content.classList.remove("visible");
    });
  });
});

// append to javascript/index.js

(function () {
  function updateHeaderHeightVar() {
    const header = document.querySelector("header");
    if (!header) return;
    const h = Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--header-height", `${h}px`);
  }
  window.addEventListener("load", updateHeaderHeightVar);
  let _rh;
  window.addEventListener("resize", () => {
    clearTimeout(_rh);
    _rh = setTimeout(updateHeaderHeightVar, 120);
  });
})();

// Make hover-box reusable
// document.addEventListener("DOMContentLoaded", function () {
//   const hoverBoxes = document.querySelectorAll(".hover-box");

//   hoverBoxes.forEach(box => {
//     const trigger = box.querySelector(".h-b--trigger");
//     const content = box.querySelector(".h-b--content");

//     trigger.addEventListener("mouseenter", () => {
//       content.classList.add("visible");
//     });

//     trigger.addEventListener("mouseleave", () => {
//       content.classList.remove("visible");
//     });

//     content.addEventListener("mouseenter", () => {
//       content.classList.add("visible");
//     });

//     content.addEventListener("mouseleave", () => {
//       content.classList.remove("visible");
//     });

//   });
// });
