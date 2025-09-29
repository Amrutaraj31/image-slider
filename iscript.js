// Image array (replace with your own images inside images/ folder)
const images = [
  "img1.png",
  "img2.png",
  "img3.png",
  "img4.png",
  "img5.png"
];

let index = 0;
const slider = document.getElementById("slider");

function showImage(i) {
  slider.src = images[i];
}

window.onload = function() {
  showImage(index);
};

function nextImage() {
  index = (index + 1) % images.length; // loop back to start
  showImage(index);
}

function prevImage() {
  index = (index - 1 + images.length) % images.length; // loop back to end
  showImage(index);
}

setInterval(nextImage, 3000); // Auto slideshow