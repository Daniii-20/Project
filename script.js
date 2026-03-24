const formBtn = document.querySelector(".contact-form button");
const formMessage = document.getElementById("formMessage");

const nameInput = document.querySelector(".contact-form input[type='text']");
const emailInput = document.querySelector(".contact-form input[type='email']");
const messageInput = document.querySelector(".contact-form textarea");

if (formBtn) {
  formBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (
      nameInput.value.trim() === "" ||
      emailInput.value.trim() === "" ||
      messageInput.value.trim() === ""
    ) {
      formMessage.innerText = "Please fill in all fields!";
      formMessage.style.color = "red";
      return;
    }

    formMessage.innerText = "Thank you for contacting me!";
    formMessage.style.color = "green";

    nameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";
  });
}

const loginBtn = document.getElementById("loginButton");
const loginMsg = document.getElementById("loginMessage");
const signinToggle = document.getElementById("signin-toggle");
const signinBtnLabel = document.getElementById("signinBtnLabel");

let isLoggedIn = false;

function updateSignInButton() {
  if (isLoggedIn) {
    signinBtnLabel.innerText = "Sign out";
    signinBtnLabel.classList.add("signout-active");
  } else {
    signinBtnLabel.innerText = "Sign in";
    signinBtnLabel.classList.remove("signout-active");
  }
}

if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    if (username === "daniel" && password === "1234") {
      isLoggedIn = true;
      updateSignInButton();
      loginMsg.innerText = "Welcome!";
      loginMsg.style.color = "green";

      document.getElementById("loginUsername").value = "";
      document.getElementById("loginPassword").value = "";

      setTimeout(() => {
        signinToggle.checked = false;
        loginMsg.innerText = "";
      }, 1000);
    } else {
      loginMsg.innerText = "Wrong credentials!";
      loginMsg.style.color = "red";
    }
  });
}

if (signinBtnLabel) {
  signinBtnLabel.addEventListener("click", (e) => {
    if (isLoggedIn) {
      e.preventDefault();
      isLoggedIn = false;
      updateSignInButton();
      signinToggle.checked = false;
      loginMsg.innerText = "";
    }
  });
}

const track = document.getElementById("projectTrack");
const prevBtn = document.getElementById("prevProject");
const nextBtn = document.getElementById("nextProject");

let currentIndex = 0;
let totalSlides = 0;
let autoSlideInterval = null;

function updateSlider() {
  if (!track) return;
  const slideWidth = track.parentElement.clientWidth;
  track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}

function nextSlide() {
  if (currentIndex < totalSlides - 1) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  updateSlider();
}

function prevSlide() {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = totalSlides - 1;
  }
  updateSlider();
}

function resetAutoSlide() {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval);
  }
  autoSlideInterval = setInterval(() => {
    nextSlide();
  }, 5000);
}

function handleResize() {
  updateSlider();
}

function initSlider() {
  if (!track || !prevBtn || !nextBtn) return;

  const slides = document.querySelectorAll(".project-slide");
  totalSlides = slides.length;

  if (totalSlides === 0) return;

  currentIndex = 0;
  updateSlider();

  prevBtn.addEventListener("click", () => {
    prevSlide();
    resetAutoSlide();
  });

  nextBtn.addEventListener("click", () => {
    nextSlide();
    resetAutoSlide();
  });

  window.addEventListener("resize", handleResize);
  resetAutoSlide();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSlider);
} else {
  initSlider();
}

window.addEventListener("beforeunload", () => {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval);
  }
});

const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const menuLinks = document.querySelectorAll(".menu-link");

menuLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const targetId = link.getAttribute("data-section");
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      const headerHeight = 70;
      const targetPosition =
        targetSection.getBoundingClientRect().top +
        window.pageYOffset -
        headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });

      const menuToggle = document.getElementById("menu-toggle");
      if (menuToggle) {
        menuToggle.checked = false;
      }
    }
  });
});
