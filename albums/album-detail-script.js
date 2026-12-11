
fetch("album.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Could not load album.json");
        }
        return response.json();
    })
    .then(albums => {

        // GET ALBUM ID FROM URL
        const params = new URLSearchParams(window.location.search);
        const albumId = params.get("id");

        // FIND ALBUM
        const album = albums.find(item => item.id === albumId);

        if (!album) {
            document.querySelector(".album-info").innerHTML =
                "<h1>Album not found</h1>";

            document.querySelector(".tracklist").style.display = "none";
            return;
        }

        // ALBUM INFORMATION
        document.getElementById("album-title").textContent = album.title;
        document.getElementById("album-date").textContent =
            "Release date: " + album.date;
        document.getElementById("album-type").textContent =
            "Type: " + album.type;
        document.getElementById("album-description").textContent =
            album.description;

        // ALBUM IMAGE
        const albumImage = document.getElementById("album-image");
        albumImage.src = album.image;
        albumImage.alt = album.title;

        // TRACKLIST
        const tracklist = document.getElementById("tracklist");
        tracklist.innerHTML = "";

        (album.tracks || []).forEach(track => {
            const li = document.createElement("li");
            li.textContent = track;
            tracklist.appendChild(li);
        });

        // ELEMENTS
        const versionGrid = document.getElementById("version-grid");
        const versionSection = document.querySelector(".album-versions");

        const selectedVersionInfo =
            document.getElementById("selected-version-info");

        const photocardGrid =
            document.getElementById("photocard-grid");

        const photocardSection =
            document.querySelector(".photocards-section");

        const inclusionGrid =
            document.getElementById("inclusion-grid");

        const inclusionSection =
            document.querySelector(".inclusions-section");


        // SHOW PHOTOCARDS
        function showPhotocards(photocards) {
            photocardGrid.innerHTML = "";

            if (!photocards || photocards.length === 0) {
                photocardSection.style.display = "none";
                return;
            }

            photocardSection.style.display = "";

            photocards.forEach(photocard => {
                const card = document.createElement("div");
                card.classList.add("photocard-card");

                const image = document.createElement("img");
                image.src = photocard.image;
                image.alt = photocard.member + " photocard";

                const name = document.createElement("p");
                name.textContent = photocard.member;

                card.appendChild(image);
                card.appendChild(name);

                photocardGrid.appendChild(card);
            });
        }


        // SHOW INCLUSIONS
        function showInclusions(inclusions) {
            inclusionGrid.innerHTML = "";

            if (!inclusions || inclusions.length === 0) {
                inclusionSection.style.display = "none";
                return;
            }

            inclusionSection.style.display = "";

            inclusions.forEach(inclusion => {
                const card = document.createElement("div");
                card.classList.add("inclusion-card");

                const name = document.createElement("p");
                name.textContent = inclusion;

                card.appendChild(name);
                inclusionGrid.appendChild(card);
            });
        }


        // SHOW SELECTED VERSION
        function showVersion(version) {

            // VERSION IMAGE AND NAME
            selectedVersionInfo.innerHTML = "";

            const image = document.createElement("img");
            image.src = version.image;
            image.alt = version.name;
            image.classList.add("selected-version-image");

            const title = document.createElement("h3");
            title.textContent = version.name;

            selectedVersionInfo.appendChild(image);
            selectedVersionInfo.appendChild(title);

            // ACTIVE BUTTON
            document.querySelectorAll(".version-button").forEach(button => {
                button.classList.toggle(
                    "active",
                    button.dataset.version === version.id
                );
            });

            // GET PHOTOCARDS FOR THIS VERSION
            const photocards = version.photocards !== undefined
                ? version.photocards
                : album.photocards;

            // GET INCLUSIONS FOR THIS VERSION
            const inclusions = version.inclusions !== undefined
                ? version.inclusions
                : album.inclusions;

            // UPDATE BOTH SECTIONS
            showPhotocards(photocards);
            showInclusions(inclusions);
        }


        // CREATE VERSION BUTTONS
        if (album.versions && album.versions.length > 0) {

            versionSection.style.display = "";
            versionGrid.innerHTML = "";
            versionGrid.classList.remove("many-versions");

            if (album.versions.length >= 5) {
                versionGrid.classList.add("many-versions");
            }

            album.versions.forEach((version, index) => {

                // GIVE VERSION AN ID IF IT DOES NOT HAVE ONE
                version.id = version.id || version.name;

                const button = document.createElement("button");
                button.classList.add("version-button");
                button.textContent = version.name;
                button.dataset.version = version.id;

                // CLICK EVENT
                button.addEventListener("click", function () {
                    showVersion(version);
                });

                versionGrid.appendChild(button);

                // SELECT FIRST VERSION
                if (index === 0) {
                    showVersion(version);
                }
            });

        } else {

            // ALBUM WITHOUT VERSIONS
            versionSection.style.display = "none";
            showPhotocards(album.photocards);
            showInclusions(album.inclusions);
        }

    })
    .catch(error => {
        console.error("Error loading album:", error);
    });
