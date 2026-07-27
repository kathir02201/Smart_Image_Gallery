// Image Data
const images = [
    {
        title: "Mountain",
        category: "nature",
        src: "images/mountain.jpg"
    },
    {
        title: "Forest",
        category: "nature",
        src: "images/forest.jpg"
    },
    {
        title: "City Night",
        category: "city",
        src: "images/city.jpg"
    },
    {
        title: "Fox",
        category: "animals",
        src: "images/fox.jpg"
    },
    {
        title: "Turtol",
        category: "animals",
        src: "images/turtol.jpg"
    },
    {
        title: "Pizza",
        category: "food",
        src: "images/pizza.jpg"
    }
];

// Select Gallery Container
const gallery = document.getElementById("gallery");

// Function to Display Images
function displayImages(imageArray) {

    gallery.innerHTML = "";

    imageArray.forEach(image => {

        const card = document.createElement("div");
        card.classList.add("card");

        // Creates custom data attribute
        card.dataset.category = image.category;

        // Template literal
        card.innerHTML = `
            <img src="${image.src}" alt="${image.title}" loading="lazy">

            <div class="card-content">
                <h3>${image.title}</h3>
                <p>${image.category}</p>
            </div>
        `;

        gallery.appendChild(card);

    });

}

// Display all images when page loads
displayImages(images);

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        if(category === "all"){

            displayImages(images);

        }else{

            const filteredImages = images.filter(image => {

                return image.category === category;

            });

            displayImages(filteredImages);

        }

    });

});

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {

    const searchText = searchInput.value.toLowerCase();

    const filteredImages = images.filter(image => {

        return image.title
            .toLowerCase()
            .includes(searchText);

    });

    displayImages(filteredImages);
});
