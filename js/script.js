// ===============================
// CoderTech IT Solutions JS
// ===============================
console.log("CoderTech Website Loaded Successfully");

// ---------- NAVBAR ACTIVE LINK ON SCROLL ----------
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// ---------- SCROLL REVEAL ANIMATION ----------
const revealElements = document.querySelectorAll(".section, .card");

const revealOnScroll = () => {
  revealElements.forEach(el => {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;

    if (revealTop < windowHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    } else {
      el.style.opacity = "0";
      el.style.transform = "translateY(40px)";
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ---------- BUTTON RIPPLE EFFECT ----------
document.querySelectorAll(".cta-btn").forEach(button => {
  button.addEventListener("click", function (e) {
    let ripple = document.createElement("span");
    ripple.classList.add("ripple");
    this.appendChild(ripple);

    const x = e.clientX - e.target.offsetLeft;
    const y = e.clientY - e.target.offsetTop;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// ---------- SMOOTH PAGE TRANSITION ----------
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", e => {
    if (link.getAttribute("href").includes(".html")) {
      e.preventDefault();
      document.body.style.opacity = "0";
      setTimeout(() => {
        window.location = link.href;
      }, 300);
    }
  });
});

function sendWhatsApp(e){
  e.preventDefault(); // very important

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let mobile = document.getElementById("mobile").value.trim();
  let message = document.getElementById("message").value.trim();

  let text =
    "New Contact Enquiry:%0A%0A" +
    "Name: " + name + "%0A" +
    "Email: " + email + "%0A" +
    "Mobile: " + mobile + "%0A" +
    "Message: " + message;

  let phone = "917822915610"; // +91 without +

  let url = "https://wa.me/" + phone + "?text=" + text;

  window.open(url, "_blank");
}