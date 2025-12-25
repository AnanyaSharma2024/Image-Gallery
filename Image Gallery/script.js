// Select the gallery container which will scroll horizontally
let scrollContainer = document.querySelector(".gallery");

// Select the back button (scrolls gallery to the left)
let backBtn = document.getElementById("backBtn");

// Select the next button (scrolls gallery to the right)
let nextBtn = document.getElementById("nextBtn");

// Add wheel event to allow horizontal scrolling using mouse wheel
scrollContainer.addEventListener("wheel", (e) => {

    // Move the gallery horizontally using vertical wheel scroll
    scrollContainer.scrollLeft += e.deltaY;

    // Set scrolling behavior to instant (no smooth animation)
    scrollContainer.style.scrollBehavior = "smooth";
});

// When next button is clicked
nextBtn.addEventListener("click", () => {

    // Enable smooth scrolling
    scrollContainer.style.scrollBehavior = "smooth";

    // Scroll gallery 900px to the right
    scrollContainer.scrollLeft += 200;
});

// When back button is clicked
backBtn.addEventListener("click", () => {

    // Enable smooth scrolling
    scrollContainer.style.scrollBehavior = "smooth";

    // Scroll gallery 900px to the left
    scrollContainer.scrollLeft -= 200;
});
