document.addEventListener('DOMContentLoaded', function () {
  // checks filename for current page
  var path = window.location.pathname;
  var page = path.split("/").pop();

  // by default path for homepage
  if (page === "") {
    page = "index.html";
  }

  // to able to navigate on navbar
  var navLinks = document.querySelectorAll(".nav-list a");

  // highlight the current page
  for (var i = 0; i < navLinks.length; i++) {
    var link = navLinks[i];
    var href = link.getAttribute("href");

    // if link's href matches current page's filename
    if (href === page) {
      link.classList.add("active");
    }
  }
});
