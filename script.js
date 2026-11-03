
// ==============================
// CAPÍTULOS
// ==============================

const chapters = [
    {
        title: "Dia 1",
        date: "03.11.2026",
        file: "capitulo-01.html"
    },
    {
        title: "Dia 2",
        date: "03.11.2026",
        file: "capitulo-02.html"
    },
    {
        title: "Dia 3",
        date: "03.11.2026",
        file: "capitulo-03.html"
    },
    {
        title: "Dia 4",
        date: "03.11.2026",
        file: "capitulo-04.html"
    },
     {
        title: "Dia 5",
        date: "03.11.2026",
        file: "capitulo-05.html"
    },
];


// ==============================
// PERSONAGENS
// ==============================

const characters = [
    {
        name: "Wednesday Addams • 19 Anos",
        description: "Uma das sobreviventes dos eventos da festa de halloween, têm viajado com enid a fim de achar uma resposta para a condição da mesma ",
        image: "images/wed.png"
    },
    {
        name: "Enid Sinclair • 18 Anos",
        description: "Sobrevivente dos eventos da festa — mas descoberta imune após ter sido mordida na mesma.",
        image: "images/enid.png"
    },
    {
        name: "Tyler Galpin • 22 Anos",
        description: "Aspirante a cientista, tenta estudar os infectados com as poucas informações que possui, sem sucesso. mantém um deles enjaulado nos fundos de sua casa para fins científicos.",
        image: "images/tyler.png"
    },
    {
        name: "Abby Anderson • 28 Anos",
        description: "Médica parasitologista e cientista. têm estudado os infectados e encontra wednesday e enid durante um ataque, prometendo ajudá-las.",
        image: "images/abby.png"
    },
];


// ==============================
// NAVEGAÇÃO
// ==============================

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==============================
// LISTA DE CAPÍTULOS
// ==============================

function renderChapters() {
    const list = document.getElementById("chapterList");

    if (!list) return;

    list.innerHTML = "";

    chapters.forEach((chapter, index) => {
        const item = document.createElement("a");

        item.className = "chapter-item";
        item.href = chapter.file;

        item.innerHTML = `
            <div>
                <p>CAPÍTULO ${String(index + 1).padStart(2, "0")}</p>
                <h3>${chapter.title}</h3>
                <p>${chapter.date}</p>
            </div>

            <span>LER ↗</span>
        `;

        list.appendChild(item);
    });

    if (chapters.length > 0) {
        const latestIndex = chapters.length - 1;
        const latest = chapters[latestIndex];

        const latestTitle = document.getElementById("latestTitle");
        const latestDate = document.getElementById("latestDate");
        const latestLink = document.querySelector(".latest a");

        if (latestTitle) {
            latestTitle.textContent =
                `Capítulo ${String(latestIndex + 1).padStart(2, "0")} — ${latest.title}`;
        }

        if (latestDate) {
            latestDate.textContent =
                `Publicado em ${latest.date}`;
        }

        if (latestLink) {
            latestLink.href = latest.file;
            latestLink.removeAttribute("onclick");
        }
    }
}


// ==============================
// MOSTRAR PERSONAGENS
// ==============================

function renderCharacters() {
    const list = document.getElementById("characterList");

    if (!list) return;

    list.innerHTML = "";

    characters.forEach(character => {
        const card = document.createElement("div");

        card.className = "character-card";

        card.innerHTML = `
            <img src="${character.image}" alt="${character.name}">

            <div>
                <h3>${character.name}</h3>
                <p>${character.description}</p>
            </div>
        `;

        list.appendChild(card);
    });
}


// ==============================
// MENU DOS CAPÍTULOS
// APENAS NAS PÁGINAS DE LEITURA
// ==============================

function createChapterMenu() {
    if (document.body.dataset.page !== "chapter") {
        return;
    }

    const currentFile = window.location.pathname.split("/").pop();

    const currentIndex = chapters.findIndex(
        chapter => chapter.file === currentFile
    );

    if (currentIndex === -1) return;

    const menu = document.createElement("div");

    menu.innerHTML = `
        <button
            class="chapter-menu-button"
            id="chapterMenuButton"
            aria-label="Abrir lista de capítulos"
            aria-expanded="false"
        >
            <span></span>
            <span></span>
            <span></span>
        </button>

        <div
            class="chapter-menu-overlay"
            id="chapterMenuOverlay"
        ></div>

        <aside class="chapter-dropdown" id="chapterDropdown">

            <div class="chapter-dropdown-header">
                <h2>CAPÍTULOS</h2>

                <button
                    class="chapter-dropdown-close"
                    id="chapterMenuClose"
                    aria-label="Fechar menu"
                >
                    ✕
                </button>
            </div>

            ${chapters.map((chapter, index) => `
                <a
                    href="${chapter.file}"
                    class="${index === currentIndex ? "current" : ""}"
                    ${index === currentIndex ? 'aria-current="page"' : ""}
                >
                    <span>${String(index + 1).padStart(2, "0")}</span>
                    ${chapter.title}
                </a>
            `).join("")}

        </aside>
    `;

    document.body.appendChild(menu);

    const button = document.getElementById("chapterMenuButton");
    const dropdown = document.getElementById("chapterDropdown");
    const overlay = document.getElementById("chapterMenuOverlay");
    const closeButton = document.getElementById("chapterMenuClose");

    function openMenu() {
        dropdown.classList.add("open");
        overlay.classList.add("open");
        button.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
        dropdown.classList.remove("open");
        overlay.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
    }

    button.addEventListener("click", () => {
        if (dropdown.classList.contains("open")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    closeButton.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });


    // ==============================
    // ANTERIOR E PRÓXIMO
    // ==============================

    const previousButton = document.getElementById("previousChapter");
    const nextButton = document.getElementById("nextChapter");

    if (previousButton) {
        previousButton.disabled = currentIndex === 0;

        previousButton.addEventListener("click", () => {
            if (currentIndex > 0) {
                window.location.href = chapters[currentIndex - 1].file;
            }
        });
    }

    if (nextButton) {
        nextButton.disabled = currentIndex === chapters.length - 1;

        nextButton.addEventListener("click", () => {
            if (currentIndex < chapters.length - 1) {
                window.location.href = chapters[currentIndex + 1].file;
            }
        });
    }
}


// ==============================
// INICIALIZAÇÃO
// ==============================

renderChapters();
renderCharacters();
createChapterMenu();
