const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");
tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const tabNumber = btn.getAttribute("data-tab");
        tabButtons.forEach((b) => b.classList.remove("active-tab"));
        tabContents.forEach((content) => content.classList.add("hidden"));
        document.getElementById(`tab-${tabNumber}`).classList.remove("hidden");
        btn.classList.add("active-tab");
    });
});