
document.addEventListener("DOMContentLoaded", function () {

    const photo = document.getElementById("currentPhoto");
    const background = document.getElementById("photoBackground");
    const status = document.getElementById("status");

    const photos = [
        "./IMAGES/TIRUMALA TIRUPATI1.WEBP.png",
        "./IMAGES/TIRUMALA TIRUPATI2.WEBP.png",
        "./IMAGES/TIRUMALA TIRUPATI3.WEBP.png",
        "./IMAGES/TIRUMALA TIRUPATI4.WEBP.png",
        "./IMAGES/TIRUMALA TIRUPATI5.WEBP.png",
        "./IMAGES/TIRUMALA TIRUPATI6.WEBP.png"
    ];

    let currentIndex = 0;

    function playPhoto(index) {

        status.style.display = "block";
        status.textContent = "Loading photograph " + (index + 1);

        const image = new Image();

        image.onload = function () {

            // USE THE SAME ORIGINAL PHOTO IN BOTH LAYERS
            photo.src = image.src;
            background.style.backgroundImage =
                'url("' + image.src + '")';

            photo.classList.add("visible");

            status.style.display = "none";

            console.log("Playing Tirumala photograph", index + 1);

            setTimeout(function () {
                currentIndex = (index + 1) % photos.length;
                playPhoto(currentIndex);
            }, 5000);

        };

        image.onerror = function () {
            status.style.display = "block";
            status.textContent =
                "Photograph " + (index + 1) + " could not be loaded.";
            console.error("Cannot load:", photos[index]);
        };

        image.src = photos[index];
    }

    playPhoto(currentIndex);

});
