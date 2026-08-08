document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll('nav a[href^="#"]').forEach(function(link) {
    link.addEventListener("click", function(event) {
      event.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
