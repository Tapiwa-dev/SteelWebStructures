const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const cookieBanner = document.querySelector(".cookie-banner");
const cookieButtons = document.querySelectorAll(".cookie-banner button");
const readMoreToggle = document.querySelector(".read-more-toggle");
const moreCopy = document.querySelector("#more-copy");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (readMoreToggle && moreCopy) {
  readMoreToggle.addEventListener("click", () => {
    const isCollapsed = moreCopy.classList.toggle("is-collapsed");
    readMoreToggle.setAttribute("aria-expanded", String(!isCollapsed));
  });
}

if (cookieBanner) {
  const storageKey = "sws-cookie-choice";
  const getSavedCookieChoice = () => {
    try {
      return localStorage.getItem(storageKey);
    } catch (error) {
      return null;
    }
  };

  const saveCookieChoice = (choice) => {
    try {
      localStorage.setItem(storageKey, choice);
    } catch (error) {
      // Some browsers block storage in strict privacy modes; the banner can still close.
    }
  };

  const savedCookieChoice = getSavedCookieChoice();

  if (savedCookieChoice) {
    cookieBanner.classList.add("is-hidden");
  }

  cookieButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const choice = button.classList.contains("cookie-accept") ? "accepted" : "rejected";
      saveCookieChoice(choice);
      cookieBanner.classList.add("is-hidden");
    });
  });
}
