const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    mainNav.classList.toggle("is-open", !isOpen);
  });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const service = formData.get("service") || "Beauty appointment";
    const date = formData.get("date") || "Not specified";
    const message = formData.get("message");
    const subject = encodeURIComponent(`${service} inquiry from ${name}`);
    const body = encodeURIComponent(
      `Hi Bella Beauty Studio,\n\n${message}\n\nService: ${service}\nPreferred date: ${date}\n\nFrom: ${name}`
    );
    const feedback = document.querySelector("#form-feedback");
    feedback.textContent = "Your email app is opening with your note ready to send.";
    window.location.href = `mailto:hello@bellabeautystudio.com?subject=${subject}&body=${body}`;
  });
}
