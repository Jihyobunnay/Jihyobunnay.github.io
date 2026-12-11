
fetch("../news/news.json")
    .then(response => response.json())
    .then(news => {

        const container = document.getElementById("news-container");

        news.forEach(article => {

            const card = document.createElement("article");
            card.classList.add("news-card");

            card.innerHTML = `
                <img src="${article.image}" alt="${article.title}">

                <div class="news-content">
                    <p class="news-date">${article.date}</p>

                    <h3>${article.title}</h3>

                    <p>${article.description}</p>

                    <a href="${article.link}">Read more →</a>
                </div>
            `;

            container.appendChild(card);

        });

    })
    .catch(error => {
        console.error("Error loading news:", error);
    });
