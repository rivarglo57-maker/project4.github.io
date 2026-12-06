// GET HTML ELEMENTS

let featuredImage = document.getElementById("featuredImage");
let pauseBtn = document.getElementById("pauseBtn");

let lightbox = document.getElementById("lightbox");
let largeArt = document.getElementById("largeArt");
let closeBtn = document.getElementById("closeBtn");

// ADD YOUR IMAGE FILE NAMES HERE

let artworkImages = [
    "Bulla.jpeg",
    "Angy Redraw.png",
    "GG Designs.jpeg",
    "Obedience.jpeg"
];

// SLIDESHOW VARIABLES

let currentArt = 0;
let paused = false;

// CHANGE FEATURED IMAGE

function changeArtwork() {

    currentArt++;

    if (currentArt >= artworkImages.length) {
        currentArt = 0;
    }

    featuredImage.src = artworkImages[currentArt];

}

// AUTOMATIC SLIDESHOW

let slideshowTimer = setInterval(function() {

    if (paused === false) {
        changeArtwork();
    }

}, 3000);

// PAUSE AND PLAY

pauseBtn.addEventListener("click", function() {

    if (paused === false) {

        paused = true;
        pauseBtn.textContent = "Play Slideshow";

    } else {

        paused = false;
        pauseBtn.textContent = "Pause Slideshow";

    }

});

// CLICK GALLERY IMAGE TO ENLARGE

let artworks = document.querySelectorAll(".artwork img");

artworks.forEach(function(image) {

    image.addEventListener("click", function() {

        lightbox.style.display = "flex";

        largeArt.src = image.src;

    });

});

// CLICK FEATURED IMAGE TO ENLARGE

featuredImage.addEventListener("click", function() {

    lightbox.style.display = "flex";

    largeArt.src = featuredImage.src;

});

// CLOSE ENLARGED IMAGE

closeBtn.addEventListener("click", function() {

    lightbox.style.display = "none";

});

// CLICK OUTSIDE TO CLOSE

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }

});

// WELCOME MESSAGE

let messageBtn = document.getElementById("messageBtn");
let message = document.getElementById("message");

messageBtn.addEventListener("click", function() {

    message.textContent = "Thanks for visiting my portfolio!";

});
