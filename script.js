const closeModalBtn = document.querySelector(".closeModalBtn");
const openModalBtn = document.querySelector(".openModalBtn");
const modal = document.querySelector(".modal");
const modalBody = document.querySelector(".modalBody");
const cancelBtn = document.querySelector(".cancelBtn");
const form = document.querySelector(".registerForm");
const submitbtn = document.querySelector(".submitBtn");

const toggleModalWindow = () => {
  modal.classList.toggle("modalHidden");
};

openModalBtn.addEventListener("click", toggleModalWindow);
modal.addEventListener("click", toggleModalWindow);
modalBody.addEventListener("click", (e) => e.stopPropagation());

// close via esc

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.classList.contains("modalHidden")) {
    toggleModalWindow();
  }
});

// close via btn(close icon)
closeModalBtn.addEventListener("click", toggleModalWindow);

// close via cancelBtn
cancelBtn.addEventListener("click", () => {
  toggleModalWindow();
});
