// Join page: form timestamp + membership modals

document.querySelector("#timestamp").value = new Date().toISOString();

document.querySelectorAll("[data-modal]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById(link.dataset.modal).showModal();
  });
});

document.querySelectorAll(".level-modal").forEach((modal) => {
  modal.querySelector(".close-btn").addEventListener("click", () => modal.close());

  // clicking the dark backdrop also closes it
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
});
