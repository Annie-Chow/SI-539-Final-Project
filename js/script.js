
var years = document.querySelectorAll("footer span");
var year = new Date().getFullYear();

for (var i = 0; i < years.length; i++) {
  years[i].textContent = year;
}

// AI assistance: I used AI to help implement the image dialog and its Fit image / View details toggle.
var zoomin = document.querySelector(".zoomin");
var popup = document.querySelector("dialog");

// AI assistance: I used AI to help check dialog support and keep the original image link as a fallback.
if (zoomin && popup && typeof popup.showModal === "function") {
  var scrollbox = popup.querySelector(".scroll");
  var fitbutton = popup.querySelector(".fit");
  var closebutton = popup.querySelector(".close");

  zoomin.addEventListener("click", function (event) {
    event.preventDefault();
    scrollbox.classList.remove("small");
    fitbutton.textContent = "Fit image";
    popup.showModal();
    document.body.classList.add("lock");
    scrollbox.scrollLeft = 0;
    scrollbox.scrollTop = 0;
  });

  // AI assistance: I used AI to help switch image size, update the label, and reset scrolling.
  fitbutton.addEventListener("click", function () {
    var small = scrollbox.classList.toggle("small");
    fitbutton.textContent = small ? "View details" : "Fit image";
    scrollbox.scrollLeft = 0;
    scrollbox.scrollTop = 0;
  });

  closebutton.addEventListener("click", function () {
    popup.close();
  });

  // AI assistance: I used AI to help restore page scrolling and keyboard focus when the dialog closes.
  popup.addEventListener("close", function () {
    document.body.classList.remove("lock");
    zoomin.focus();
  });
}
