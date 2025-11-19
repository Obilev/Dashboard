// Select the menu button and sidebar
const menuBtn = document.getElementById("menubtn");
const sidebar = document.querySelector(".sidebar");


// Toggle the sidebar when clicking the menu button
menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
});
