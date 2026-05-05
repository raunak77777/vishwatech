// FADE-IN ANIMATION

window.addEventListener("load", () => {
    const sections = document.querySelectorAll("section");

    sections.forEach((sec, index) => {
        setTimeout(() => {
            sec.classList.add("fade-in");
            sec.classList.add("show");
        }, index * 150);
    });
});


// BUTTON CLICK LOG (optional)


const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        console.log("WhatsApp button clicked");
    });
});

const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
function addReview() {
    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();
    const photo = document.getElementById("photo").files[0];

    if (name === "" || message === "") {
        alert("Name aur review likhna zaroori hai");
        return;
    }

    const reviewContainer = document.getElementById("reviewContainer");
    const customerGallery = document.getElementById("customerGallery");

    const card = document.createElement("div");
    card.classList.add("review-card");

    let imageHTML = "";

    if (photo) {
        const imageURL = URL.createObjectURL(photo);

        imageHTML = `<img src="${imageURL}" alt="customer photo">`;

        const galleryImg = document.createElement("img");
        galleryImg.src = imageURL;
        galleryImg.alt = "customer gallery photo";
        customerGallery.prepend(galleryImg);
    }

    card.innerHTML = `
        ${imageHTML}
        <div class="review-text">
            <p>"${message}"</p>
            <h4>- ${name}</h4>
        </div>
    `;

    reviewContainer.prepend(card);

    document.getElementById("name").value = "";
    document.getElementById("message").value = "";
    document.getElementById("photo").value = "";
}
 
function scrollCustomerGallery(direction) {
    const gallery = document.getElementById("customerGallery");

    if (!gallery) return;

    gallery.scrollBy({
        left: direction * 260,
        behavior: "smooth"
    });
}