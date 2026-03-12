// Animate skill bars on page load
window.addEventListener("load", () => {
    const bars = document.querySelectorAll(".progress div");
    bars.forEach(bar => {
        bar.style.width = bar.getAttribute("data-width");
    });
});

// Contact form message
function sendMessage() {
    document.getElementById("successMsg").innerText =
        "Thank you! Your message has been sent successfully.";
}
