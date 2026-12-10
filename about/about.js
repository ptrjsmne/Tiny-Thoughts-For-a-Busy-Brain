document.documentElement.setAttribute("data-page", "about");

const aboutForm = document.querySelector("#about-form");
const formSuccess = document.querySelector("#form-success");

if (aboutForm) {
  aboutForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (formSuccess) {
      formSuccess.hidden = false;
    }
    aboutForm.reset();
  });
}
