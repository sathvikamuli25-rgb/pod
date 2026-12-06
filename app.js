// =====================================================
// FANSIGN AI
// FAN-MADE PLACARD GENERATOR
// =====================================================


// -----------------------------------------------------
// ELEMENTS
// -----------------------------------------------------

const personInput = document.getElementById("personName");

const imageInput = document.getElementById("imageInput");

const chooseButton = document.getElementById("chooseButton");

const uploadArea = document.getElementById("uploadArea");

const imagePreview = document.getElementById("imagePreview");

const imageCount = document.getElementById("imageCount");

const generateButton = document.getElementById("generateButton");

const resultsSection = document.getElementById("resultsSection");

const designGrid = document.getElementById("designGrid");

const resetButton = document.getElementById("resetButton");

const downloadButton = document.getElementById("downloadButton");


// -----------------------------------------------------
// STATE
// -----------------------------------------------------

let selectedImages = [];

let selectedStyle = "stadium";

let selectedDesign = null;


// =====================================================
// PERSON SUGGESTIONS
// =====================================================

document
    .querySelectorAll(".person-suggestion")
    .forEach(button => {

        button.addEventListener("click", () => {

            personInput.value =
                button.dataset.person;

            personInput.focus();

        });

    });


// =====================================================
// IMAGE UPLOAD
// =====================================================

chooseButton.addEventListener("click", () => {

    imageInput.click();

});


imageInput.addEventListener("change", event => {

    const files =
        Array.from(event.target.files);

    addImages(files);

    imageInput.value = "";

});


// =====================================================
// DRAG & DROP
// =====================================================

uploadArea.addEventListener("dragover", event => {

    event.preventDefault();

    uploadArea.classList.add("dragover");

});


uploadArea.addEventListener("dragleave", () => {

    uploadArea.classList.remove("dragover");

});


uploadArea.addEventListener("drop", event => {

    event.preventDefault();

    uploadArea.classList.remove("dragover");

    const files =
        Array.from(event.dataTransfer.files)
            .filter(file =>
                file.type.startsWith("image/")
            );

    addImages(files);

});


// =====================================================
// ADD IMAGES
// =====================================================

function addImages(files) {

    files.forEach(file => {

        if (!file.type.startsWith("image/")) {
            return;
        }

        selectedImages.push(file);

    });

    renderImages();

}


// =====================================================
// PREVIEW UPLOADED IMAGES
// =====================================================

function renderImages() {

    imagePreview.innerHTML = "";

    selectedImages.forEach((file, index) => {

        const reader =
            new FileReader();

        reader.onload = event => {

            const item =
                document.createElement("div");

            item.className =
                "image-item";

            item.innerHTML = `

                <img
                    src="${event.target.result}"
                    alt="Uploaded fan photo"
                >

                <button
                    class="remove-image"
                    data-index="${index}"
                    title="Remove"
                >
                    <i class="fa-solid fa-xmark"></i>
                </button>

            `;

            imagePreview.appendChild(item);

        };

        reader.readAsDataURL(file);

    });

    updateImageCount();

}


// =====================================================
// IMAGE COUNT
// =====================================================

function updateImageCount() {

    const count =
        selectedImages.length;

    if (count === 0) {

        imageCount.textContent =
            "0 photos selected";

    }

    else if (count === 1) {

        imageCount.textContent =
            "1 photo selected";

    }

    else {

        imageCount.textContent =
            `${count} photos selected`;

    }

}


// =====================================================
// REMOVE IMAGE
// =====================================================

imagePreview.addEventListener("click", event => {

    const button =
        event.target.closest(".remove-image");

    if (!button) {
        return;
    }

    const index =
        Number(button.dataset.index);

    selectedImages.splice(index, 1);

    renderImages();

});


// =====================================================
// STYLE SELECTION
// =====================================================

document
    .querySelectorAll(".style-card")
    .forEach(card => {

        card.addEventListener("click", () => {

            document
                .querySelectorAll(".style-card")
                .forEach(item => {

                    item.classList.remove("active");

                });

            card.classList.add("active");

            selectedStyle =
                card.dataset.style;

        });

    });


// =====================================================
// GENERATE
// =====================================================

generateButton.addEventListener(
    "click",
    generateFanSigns
);


function generateFanSigns() {

    const person =
        personInput.value.trim();

    if (!person) {

        alert(
            "Please enter the person's name."
        );

        personInput.focus();

        return;

    }


    if (selectedImages.length === 0) {

        alert(
            "Please upload at least one photo."
        );

        return;

    }


    generateButton.disabled = true;

    generateButton.innerHTML = `

        <span>
            <i class="fa-solid fa-spinner fa-spin"></i>
            Creating your fan signs...
        </span>

    `;


    setTimeout(() => {

        const concepts =
            createFanConcepts(
                person,
                selectedStyle
            );

        renderDesigns(
            concepts,
            person
        );

        resultsSection.classList.remove(
            "hidden"
        );

        generateButton.disabled = false;

        generateButton.innerHTML = `

            <span>
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                Generate My Fan Signs
            </span>

        `;

        resultsSection.scrollIntoView({
            behavior: "smooth"
        });

    }, 1000);

}


// =====================================================
// PERSON CONTENT
// =====================================================

function getPersonProfile(person) {

    const name =
        person.toLowerCase();


    // -----------------------------------------------
    // DHONI
    // -----------------------------------------------

    if (
        name.includes("dhoni") ||
        name.includes("mahi")
    ) {

        return {

            name: "MS DHONI",

            designs: [

                {
                    title: "DEAR MAHI ❤️",

                    tagline:
                        "WE MISS YOU!!\nONE MORE ROAR FROM THE CROWD.",

                    hashtag:
                        "#DHONIFOREVER",

                    number: "7"
                },

                {
                    title: "PROUD TO BE\nAN MSDIAN",

                    tagline:
                        "YOU GAVE US MEMORIES.\nWE'LL GIVE YOU OUR ROAR.",

                    hashtag:
                        "#MSDIAN",

                    number: "7"
                },

                {
                    title: "THALA 7",

                    tagline:
                        "SOME LEGENDS DON'T NEED\nAN INTRODUCTION.",

                    hashtag:
                        "#THALA7",

                    number: "7"
                }

            ]

        };

    }


    // -----------------------------------------------
    // VIRAT
    // -----------------------------------------------

    if (
        name.includes("virat") ||
        name.includes("kohli")
    ) {

        return {

            name: "VIRAT KOHLI",

            designs: [

                {
                    title: "KING KOHLI 👑",

                    tagline:
                        "THE FIRE.\nTHE PASSION.\nTHE KING.",

                    hashtag:
                        "#KINGKOHLI",

                    number: "18"
                },

                {
                    title: "DEAR VIRAT ❤️",

                    tagline:
                        "YOU MADE US BELIEVE\nBEFORE WE KNEW HOW.",

                    hashtag:
                        "#VIRAT18",

                    number: "18"
                },

                {
                    title: "18 FOREVER",

                    tagline:
                        "ONE NUMBER.\nA MILLION MEMORIES.",

                    hashtag:
                        "#KING18",

                    number: "18"
                }

            ]

        };

    }


    // -----------------------------------------------
    // ARIJIT
    // -----------------------------------------------

    if (
        name.includes("arijit")
    ) {

        return {

            name: "ARIJIT SINGH",

            designs: [

                {
                    title: "DEAR ARIJIT ❤️",

                    tagline:
                        "YOU PUT OUR FEELINGS\nINTO WORDS.",

                    hashtag:
                        "#ARJITIAN",

                    number: ""
                },

                {
                    title: "YOUR VOICE.\nOUR FEELINGS.",

                    tagline:
                        "SOME SONGS ARE HEARD.\nYOURS ARE FELT.",

                    hashtag:
                        "#ARJITSINGH",

                    number: ""
                },

                {
                    title: "ONE VOICE.\nA MILLION HEARTS.",

                    tagline:
                        "KEEP SINGING.\nWE'LL KEEP LISTENING.",

                    hashtag:
                        "#ARJITIANFOREVER",

                    number: ""
                }

            ]

        };

    }


    // -----------------------------------------------
    // ALLU ARJUN
    // -----------------------------------------------

    if (
        name.includes("allu") ||
        name.includes("arjun")
    ) {

        return {

            name: "ALLU ARJUN",

            designs: [

                {
                    title: "ICON STAR 🔥",

                    tagline:
                        "STYLE.\nSWAG.\nPURE ICON ENERGY.",

                    hashtag:
                        "#ALLUARJUN",

                    number: ""
                },

                {
                    title: "DEAR BUNNY ❤️",

                    tagline:
                        "YOU DON'T JUST ENTER A ROOM.\nYOU OWN IT.",

                    hashtag:
                        "#ICONSTAR",

                    number: ""
                },

                {
                    title: "PUSHPA 🔥",

                    tagline:
                        "THE ATTITUDE.\nTHE STYLE.\nTHE ICON.",

                    hashtag:
                        "#PUSHPA",

                    number: ""
                }

            ]

        };

    }


    // -----------------------------------------------
    // GENERIC
    // -----------------------------------------------

    return {

        name: person.toUpperCase(),

        designs: [

            {
                title:
                    `DEAR ${person.toUpperCase()} ❤️`,

                tagline:
                    "WE CAME HERE\nJUST TO SEE YOU.",

                hashtag:
                    `#${makeHashtag(person)}`,

                number: ""
            },

            {
                title:
                    `WE ❤️ ${person.toUpperCase()}`,

                tagline:
                    "ONE PERSON.\nA THOUSAND MEMORIES.",

                hashtag:
                    "#FANFOREVER",

                number: ""
            },

            {
                title:
                    "OUR FAVOURITE\nPERSON",

                tagline:
                    "YOU GIVE US A REASON\nTO SHOW UP.",

                hashtag:
                    "#FOREVERAFAN",

                number: ""
            }

        ]

    };

}


// =====================================================
// HASHTAG
// =====================================================

function makeHashtag(name) {

    return name
        .replace(
            /[^a-zA-Z0-9]/g,
            ""
        )
        .toUpperCase();

}


// =====================================================
// GENERATE CONCEPTS
// =====================================================

function createFanConcepts(
    person,
    style
) {

    const profile =
        getPersonProfile(person);


    return profile.designs.map(
        (design, index) => {

            return {

                ...design,

                layout:
                    index,

                style:
                    style

            };

        }
    );

}


// =====================================================
// RENDER DESIGNS
// =====================================================

function renderDesigns(
    concepts,
    person
) {

    designGrid.innerHTML = "";


    concepts.forEach(
        (concept, index) => {

            const card =
                document.createElement("div");

            card.className =
                "design-card";

            card.dataset.index =
                index;


            card.innerHTML = `

                <div
                    class="design-card-inner"
                >

                    ${
                        concept.number
                            ? `
                            <div
                                class="placard-number"
                            >
                                ${concept.number}
                            </div>
                            `
                            : ""
                    }


                    <div
                        class="placard-small"
                    >
                        FAN SIGN •
                        ${person.toUpperCase()}
                    </div>


                    <div
                        class="placard-title"
                    >
                        ${formatText(
                            concept.title
                        )}
                    </div>


                    <div
                        class="placard-images"
                    >
                        ${createPhotoHTML()}
                    </div>


                    <div
                        class="placard-tagline"
                    >
                        ${formatText(
                            concept.tagline
                        )}
                    </div>


                    <div
                        class="placard-hashtag"
                    >
                        ${concept.hashtag}
                    </div>

                </div>


                <div
                    class="design-info"
                >

                    <p>
                        Fan placard ${index + 1}
                    </p>

                    <button
                        class="select-design"
                        data-index="${index}"
                    >
                        Select
                    </button>

                </div>

            `;


            designGrid.appendChild(card);

        }
    );

}


// =====================================================
// FORMAT MULTI-LINE TEXT
// =====================================================

function formatText(text) {

    return text.replace(
        /\n/g,
        "<br>"
    );

}


// =====================================================
// CREATE PHOTOS
// =====================================================

function createPhotoHTML() {

    const photos =
        selectedImages.slice(0, 3);


    return photos.map(file => {

        const url =
            URL.createObjectURL(file);

        return `

            <img
                src="${url}"
                alt="Fan photo"
            >

        `;

    }).join("");

}


// =====================================================
// SELECT DESIGN
// =====================================================

designGrid.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                ".select-design"
            );

        if (!button) {
            return;
        }


        const index =
            Number(
                button.dataset.index
            );


        document
            .querySelectorAll(".design-card")
            .forEach(card => {

                card.classList.remove(
                    "selected"
                );

            });


        const selectedCard =
            document.querySelector(
                `.design-card[data-index="${index}"]`
            );


        selectedCard.classList.add(
            "selected"
        );


        selectedDesign =
            index;


        document
            .querySelectorAll(".select-design")
            .forEach(btn => {

                btn.textContent =
                    "Select";

            });


        button.textContent =
            "✓ Selected";

    }
);


// =====================================================
// RESET
// =====================================================

resetButton.addEventListener(
    "click",
    () => {

        selectedImages = [];

        selectedDesign = null;

        personInput.value = "";

        imagePreview.innerHTML = "";

        updateImageCount();

        resultsSection.classList.add(
            "hidden"
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


// =====================================================
// DOWNLOAD
// =====================================================

downloadButton.addEventListener(
    "click",
    () => {

        if (selectedDesign === null) {

            alert(
                "Please select a fan placard first."
            );

            return;

        }


        alert(
            "PNG download will be added in the next step."
        );

    }
);