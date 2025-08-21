const header = document.getElementById("header");
const hero = document.getElementById("hero");
const links = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  if (window.scrollY > hero.offsetHeight - 100) {
    header.style.top = "0";
  } else {
    header.style.top = "-100px";
  }

  document.querySelectorAll("section").forEach(section => {
    let top = window.scrollY;
    let offset = section.offsetTop - 150;
    let height = section.offsetHeight;
    let id = section.getAttribute("id");

    if (top >= offset && top < offset + height) {
      links.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + id) {
          link.classList.add("active");
        }
      });
    }
  });
});

links.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
