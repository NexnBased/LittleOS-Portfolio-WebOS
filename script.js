let selectedIcon = null;
let biggestIndex = 1;
let topBar = document.querySelector("#top");

function openWindow(element) {
  element.style.display = "flex";
  biggestIndex++;
  element.style.zIndex = biggestIndex;
  topBar.style.zIndex = biggestIndex + 1;
}

function handleWindowTap(element) {
  biggestIndex++;
  element.style.zIndex = biggestIndex;
  topBar.style.zIndex = biggestIndex + 1;
}

function initializeWindow(windowId) {
  const window = document.getElementById(windowId);
  const closeButton = document.getElementById(windowId + "close");

  if (window) {
    dragElement(window);
    window.addEventListener("mousedown", function () {
      handleWindowTap(window);
    });
  }

  if (closeButton) {
    closeButton.addEventListener("click", function () {
      window.style.display = "none";
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const welcomeScreen = document.getElementById("welcome");
  const infoScreen = document.getElementById("info");
  const infoIcon = document.getElementById("infoIcon");
  const aboutMeIcon = document.getElementById("aboutMeIcon");

  // Initialize windows
  initializeWindow("welcome");
  initializeWindow("info");

  // About Me icon - opens welcome window
  if (aboutMeIcon) {
    aboutMeIcon.addEventListener("click", function (e) {
      e.stopPropagation();
      selectIcon(aboutMeIcon);
      openWindow(welcomeScreen);
    });
  }

  // Info icon - opens info window
  if (infoIcon) {
    infoIcon.addEventListener("click", function (e) {
      e.stopPropagation();
      selectIcon(infoIcon);
      openWindow(infoScreen);
    });
  }

  document.querySelectorAll(".desktop-icon").forEach(function (icon) {
    icon.addEventListener("click", function (e) {
      e.stopPropagation();
    });
  });

  // Clicking empty desktop space deselects the current icon.
  document.addEventListener("click", function () {
    if (selectedIcon) {
      selectedIcon.classList.remove("selected");
      selectedIcon = null;
    }
  });

  // Info auto-save functionality
  const infoContent = document.getElementById("infoContent");

  // Load saved content from localStorage
  const savedInfo = localStorage.getItem("infoContent");
  if (savedInfo) {
    infoContent.innerHTML = savedInfo;
  }

  // Auto-save on input
  infoContent.addEventListener("blur", function () {
    localStorage.setItem("infoContent", infoContent.innerHTML);
  });

  infoContent.addEventListener("keyup", function () {
    localStorage.setItem("infoContent", infoContent.innerHTML);
  });
});

function selectIcon(element) {
  if (selectedIcon) {
    selectedIcon.classList.remove("selected");
  }
  element.classList.add("selected");
  selectedIcon = element;
}

function dragElement(element) {
  let initialX = 0;
  let initialY = 0;
  let currentX = 0;
  let currentY = 0;

  const header = document.getElementById(element.id + "header");
  const dragTarget = header || element;
  dragTarget.onmousedown = startDragging;

  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    initialX = e.clientX;
    initialY = e.clientY;
    document.onmouseup = stopDragging;
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;

    element.style.top = element.offsetTop - currentY + "px";
    element.style.left = element.offsetLeft - currentX + "px";
  }

  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}
