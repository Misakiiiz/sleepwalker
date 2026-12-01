
// ==============================
// CAPÍTULOS
// ==============================

const chapters = [
    {
        title: "Sleepwalker",
        date: "03.11.2026",
        file: "sleepwalker.html"
    },
    {
        title: "Enid POV",
        date: "03.11.2026",
        file: "enidPov.html"
    },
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
         {
        title: "Dia 6",
        date: "03.11.2026",
        file: "capitulo-06.html"
    },
    {
            title: "Dia 7",
            date: "07.11.2026",
            file: "capitulo-07.html"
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
// NOTA DA AUTORA
// ==============================

const authorNotes = {
    "capitulo-06.html": "Esse capítulo vai pra pessoa que nunca me deixou desistir de sleepwalker e fez outras pessoas gostarem dela também. anna, meu amor, muito obrigado por existir. essa história só existe por sua causa. te amo <3"
};

function createAuthorNote() {
    const readingDate = document.querySelector(".reading-date");

    if (
        document.body.dataset.page !== "chapter" ||
        !readingDate ||
        document.querySelector(".author-note")
    ) {
        return;
    }

    const chapterFile = window.location.pathname.split("/").pop();
    const noteText = authorNotes[chapterFile];

    if (!noteText) return;

    const note = document.createElement("aside");
    note.className = "author-note";
    note.innerHTML = `
        <span class="subtitle">NOTA DO AUTOR</span>
        <p></p>
    `;
    note.querySelector("p").textContent = noteText;

    readingDate.insertAdjacentElement("afterend", note);
}


// ==============================
// INICIALIZAÇÃO
// ==============================

renderChapters();
renderCharacters();
createChapterMenu();
createAuthorNote();


// ==============================
// SELETOR DE IDIOMA
// ==============================

const languageOptions = [
    { code: "pt", label: "PT" },
    { code: "en", label: "EN" },
    { code: "es", label: "ES" }
];

function getStoredLanguage() {
    return localStorage.getItem("sleepwalker-language") || "pt";
}

function setTranslateCookie(language) {
    const value = language === "pt"
        ? "/pt/pt"
        : `/pt/${language}`;

    document.cookie = `googtrans=${value}; path=/`;

    if (window.location.hostname) {
        document.cookie = `googtrans=${value}; domain=${window.location.hostname}; path=/`;
    }
}

function setPageLanguage(language, reload = true) {
    localStorage.setItem("sleepwalker-language", language);
    setTranslateCookie(language);

    if (reload) {
        window.location.reload();
    }
}

function createLanguageSwitcher() {
    const nav = document.querySelector("header nav");

    if (!nav || document.querySelector(".language-switcher")) {
        return;
    }

    const currentLanguage = getStoredLanguage();
    const switcher = document.createElement("div");

    switcher.className = "language-switcher";
    switcher.innerHTML = `
        <button
            class="language-button"
            id="languageButton"
            type="button"
            aria-label="Alterar idioma"
            aria-expanded="false"
        >
            <span class="language-globe">◉</span>
            <span class="language-current">${currentLanguage.toUpperCase()}</span>
        </button>
        <div class="language-menu" id="languageMenu">
            ${languageOptions.map(option => `
                <button
                    type="button"
                    class="${option.code === currentLanguage ? "active" : ""}"
                    data-language="${option.code}"
                >
                    <span>${option.label}</span>
                    <span>${option.code === "pt" ? "Português" : option.code === "en" ? "English" : "Español"}</span>
                </button>
            `).join("")}
        </div>
    `;

    nav.appendChild(switcher);

    const button = switcher.querySelector(".language-button");
    const menu = switcher.querySelector(".language-menu");

    button.addEventListener("click", event => {
        event.stopPropagation();
        const isOpen = menu.classList.toggle("open");
        button.setAttribute("aria-expanded", String(isOpen));
    });

    switcher.querySelectorAll("[data-language]").forEach(option => {
        option.addEventListener("click", () => {
            setPageLanguage(option.dataset.language);
        });
    });

    document.addEventListener("click", () => {
        menu.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            menu.classList.remove("open");
            button.setAttribute("aria-expanded", "false");
        }
    });
}

window.googleTranslateElementInit = function () {
    if (!window.google || !window.google.translate) return;

    new window.google.translate.TranslateElement({
        pageLanguage: "pt",
        includedLanguages: "pt,en,es",
        autoDisplay: false
    }, "google_translate_element");
};

createLanguageSwitcher();

const googleTranslateContainer = document.createElement("div");
googleTranslateContainer.id = "google_translate_element";
googleTranslateContainer.hidden = true;
document.body.appendChild(googleTranslateContainer);

function hideGoogleTranslateBanner() {
    document.querySelectorAll(
        ".goog-te-banner-frame, iframe.goog-te-banner-frame, #goog-gt-tt, .goog-te-balloon-frame"
    ).forEach(element => {
        element.style.setProperty("display", "none", "important");
        element.style.setProperty("visibility", "hidden", "important");
        element.style.setProperty("height", "0", "important");
    });

    document.body.style.top = "0px";
}

hideGoogleTranslateBanner();

if ("MutationObserver" in window) {
    const bannerObserver = new MutationObserver(hideGoogleTranslateBanner);
    bannerObserver.observe(document.documentElement, {
        childList: true,
        subtree: true
    });
}

if (!document.querySelector('script[src*="translate.google.com/translate_a/element.js"]')) {
    const translateScript = document.createElement("script");
    translateScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.head.appendChild(translateScript);
}
