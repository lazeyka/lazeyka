//Как теперь пользоваться
//Для файлов в других репозиториях:** просто указывайте в `data.js` обычную ссылку с GitHub (например, `md: "https://github.com/lazeyka/amneziawg-go/blob/master/README.md"`).
//Для собственных инструкций в репозитории сайта (`lazeyka.github.io`):** создайте папку `docs/`, положите туда `amneziawg.md` и укажите в `data.js` строчку `md: "docs/amneziawg.md"`. Статья откроется по постоянной ссылке `https://lazeyka.com/?doc=docs/amneziawg.md`.



document.addEventListener("DOMContentLoaded", () => {
  const homeView = document.getElementById("homeView");
  const readerView = document.getElementById("readerView");

  const sidebarNav = document.getElementById("sidebarNav");
  const tocList = document.getElementById("tocList");
  const sectionsContainer = document.getElementById("sectionsContainer");
  const catLinks = document.getElementById("catLinks");
  const searchInput = document.getElementById("wikiSearch");

  const docTitle = document.getElementById("docTitle");
  const docSubtitle = document.getElementById("docSubtitle");
  const docToc = document.getElementById("docToc");
  const docTocList = document.getElementById("docTocList");
  const markdownContent = document.getElementById("markdownContent");
  const sourceTabLink = document.getElementById("sourceTabLink");
  const docGithubBottom = document.getElementById("docGithubBottom");

  const DEFAULT_REPO_URL = "https://github.com";

  // 1. Построение главной страницы из WIKI_DATA
  function renderHome() {
    if (!Array.isArray(WIKI_DATA)) return;

    WIKI_DATA.forEach((section, index) => {
      // Левая боковая панель
      const navLi = document.createElement("li");
      const navLink = document.createElement("a");
      navLink.href = `?#${section.id}`;
      navLink.textContent = section.navTitle || section.title;
      navLink.addEventListener("click", (e) => {
        if (!readerView.classList.contains("hidden")) {
          e.preventDefault();
          closeDocument(section.id);
        }
      });
      navLi.appendChild(navLink);
      sidebarNav.appendChild(navLi);

      // Блок «Содержание» главной страницы
      const tocLi = document.createElement("li");
      const tocLink = document.createElement("a");
      tocLink.href = `#${section.id}`;

      const tocNum = document.createElement("span");
      tocNum.className = "toc-number";
      tocNum.textContent = index + 1;

      tocLink.appendChild(tocNum);
      tocLink.appendChild(document.createTextNode(` ${section.title}`));
      tocLi.appendChild(tocLink);
      tocList.appendChild(tocLi);

      // Секция со статьями
      const sectionEl = document.createElement("section");
      sectionEl.className = "wiki-section";
      sectionEl.id = section.id;

      const h2 = document.createElement("h2");
      h2.textContent = section.title;
      sectionEl.appendChild(h2);

      const ul = document.createElement("ul");
      ul.className = "article-list";

      section.items.forEach(item => {
        const li = document.createElement("li");
        li.className = "searchable-item";

        const link = document.createElement("a");

        if (item.md) {
          // Ссылка открывается во встроенном просмотрщике
          link.href = `?doc=${encodeURIComponent(item.md)}`;
          link.addEventListener("click", (e) => {
            e.preventDefault();
            history.pushState({ doc: item.md }, "", `?doc=${encodeURIComponent(item.md)}`);
            openDocument(item.md, item.title);
          });
        } else {
          link.href = item.url;
          if (item.external) {
            link.className = "ext";
            link.target = "_blank";
            link.rel = "noopener";
          }
        }

        if (item.bold) {
          const b = document.createElement("b");
          b.textContent = item.title;
          link.appendChild(b);
        } else {
          link.textContent = item.title;
        }

        li.appendChild(link);

        if (item.tag) {
          const badge = document.createElement("span");
          badge.className = "tag-md";
          badge.textContent = item.tag;
          li.appendChild(badge);
        }

        if (item.description) {
          const meta = document.createElement("div");
          meta.className = "item-meta";
          meta.textContent = item.description;
          li.appendChild(meta);
        }

        ul.appendChild(li);
      });

      sectionEl.appendChild(ul);
      sectionsContainer.appendChild(sectionEl);

      // Категории внизу
      catLinks.appendChild(document.createTextNode(index > 0 ? " | " : " "));
      const catLink = document.createElement("a");
      catLink.href = `#${section.id}`;
      catLink.textContent = section.category || section.title;
      catLinks.appendChild(catLink);
    });
  }

  // 2. Преобразование ссылки GitHub в прямую ссылку на сырой Markdown (raw)
  function resolveMarkdownUrls(docParam) {
    let rawUrl = docParam;
    let githubUrl = docParam;

    const blobMatch = docParam.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
    if (blobMatch) {
      const [, user, repo, path] = blobMatch;
      rawUrl = `https://githubusercontent.com{user}/${repo}/${path}`;
      githubUrl = docParam;
    } else if (!/^https?:\/\//i.test(docParam)) {
      // Локальный файл внутри репозитория lazeyka.github.io
      const cleanPath = docParam.replace(/^\/+/, "");
      rawUrl = cleanPath;
      githubUrl = `${DEFAULT_REPO_URL}/blob/main/${cleanPath}`;
    }

    return { rawUrl, githubUrl };
  }

  // 3. Поиск названия статьи в data.js, если оно не передано явно
  function findTitleByDoc(docParam) {
    if (!Array.isArray(WIKI_DATA)) return null;
    for (const sec of WIKI_DATA) {
      for (const item of sec.items) {
        if (item.md === docParam) return item.title;
      }
    }
    return null;
  }

  // 4. Открытие и отрисовка .md-документа
  async function openDocument(docParam, fallbackTitle) {
    homeView.classList.add("hidden");
    readerView.classList.remove("hidden");
    window.scrollTo(0, 0);

    const { rawUrl, githubUrl } = resolveMarkdownUrls(docParam);
    const knownTitle = fallbackTitle || findTitleByDoc(docParam) || docParam;

    docTitle.textContent = knownTitle;
    docSubtitle.textContent = `Документ: ${docParam}`;
    sourceTabLink.href = githubUrl;
    docGithubBottom.href = githubUrl;
    docToc.classList.add("hidden");
    docTocList.innerHTML = "";
    markdownContent.innerHTML = "<p>Загрузка содержимого документа...</p>";

    try {
      const response = await fetch(rawUrl);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      let mdText = await response.text();

      // Если в самом начале Markdown есть заголовок первого уровня (# Заголовок),
      // выносим его в шапку страницы в стиле Википедии, чтобы не дублировать
      const h1Match = mdText.match(/^\s*#\s+(.+?)\s*\n/);
      if (h1Match) {
        docTitle.textContent = h1Match[1];
        mdText = mdText.replace(/^\s*#\s+(.+?)\s*\n/, "");
      }

      document.title = `${docTitle.textContent} — Lazeyka`;

      // Парсинг Markdown и безопасная очистка HTML
      const rawHtml = marked.parse(mdText, { gfm: true, breaks: false });
      markdownContent.innerHTML = DOMPurify.sanitize(rawHtml);

      // Построение оглавления (TOC) по заголовкам H2 и H3
      buildDocumentToc();

      // Добавление кнопок «Копировать» ко всем блокам кода
      enhanceCodeBlocks();

      // Ссылки внутри статьи открываются в новой вкладке, если ведут наружу
      markdownContent.querySelectorAll("a[href]").forEach(a => {
        const href = a.getAttribute("href");
        if (/^https?:\/\//i.test(href) && !href.startsWith("https://lazeyka.com")) {
          a.classList.add("ext");
          a.target = "_blank";
          a.rel = "noopener";
        }
      });

    } catch (err) {
      markdownContent.innerHTML = `
        <div class="ambox">
          <b>Не удалось загрузить файл:</b> <code>${docParam}</code> (${err.message}).<br>
          Проверьте, что репозиторий является публичным, или откройте оригинал напрямую:
          <a href="${githubUrl}" class="ext" target="_blank" rel="noopener">${githubUrl}</a>.
        </div>
      `;
    }
  }

  // 5. Генерация блока «Содержание» по заголовкам внутри открытой статьи
  function buildDocumentToc() {
    const headings = markdownContent.querySelectorAll("h2, h3");
    if (headings.length < 2) return;

    let h2Counter = 0;
    let h3Counter = 0;

    headings.forEach((heading, idx) => {
      const slug = `section-${idx + 1}`;
      heading.id = slug;

      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${slug}`;

      const numSpan = document.createElement("span");
      numSpan.className = "toc-number";

      if (heading.tagName === "H2") {
        h2Counter++;
        h3Counter = 0;
        numSpan.textContent = `${h2Counter}`;
      } else {
        h3Counter++;
        li.className = "toc-sub";
        numSpan.textContent = `${h2Counter}.${h3Counter}`;
      }

      a.appendChild(numSpan);
      a.appendChild(document.createTextNode(` ${heading.textContent}`));
      li.appendChild(a);
      docTocList.appendChild(li);
    });

    docToc.classList.remove("hidden");
  }

  // 6. Кнопка «Копировать» для всех блоков <pre><code>
  function enhanceCodeBlocks() {
    markdownContent.querySelectorAll("pre").forEach(pre => {
      const wrapper = document.createElement("div");
      wrapper.className = "code-block-wrapper";
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-code-btn";
      btn.textContent = "Копировать";

      btn.addEventListener("click", async () => {
        const codeText = pre.innerText;
        try {
          await navigator.clipboard.writeText(codeText);
          btn.textContent = "Скопировано";
          btn.classList.add("copied");
          setTimeout(() => {
            btn.textContent = "Копировать";
            btn.classList.remove("copied");
          }, 1800);
        } catch {
          btn.textContent = "Ошибка";
        }
      });

      wrapper.appendChild(btn);
    });
  }

  // 7. Возврат на главную страницу
  function closeDocument(targetHash) {
    readerView.classList.add("hidden");
    homeView.classList.remove("hidden");
    document.title = "Lazeyka — База знаний и документация";
    sourceTabLink.href = DEFAULT_REPO_URL;

    const newUrl = targetHash ? `${window.location.pathname}#${targetHash}` : window.location.pathname;
    history.pushState({}, "", newUrl);

    if (targetHash) {
      const el = document.getElementById(targetHash);
      if (el) el.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }

  // Обработчики кнопок возврата на главную
  ["backToHomeBtn", "backToHomeBottom", "logoHomeLink", "navHomeLink"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", (e) => {
        if (!readerView.classList.contains("hidden")) {
          e.preventDefault();
          closeDocument();
        }
      });
    }
  });

  // Поддержка кнопок «Назад» / «Вперёд» в браузере
  window.addEventListener("popstate", () => {
    const params = new URLSearchParams(window.location.search);
    const doc = params.get("doc");
    if (doc) {
      openDocument(doc);
    } else {
      readerView.classList.add("hidden");
      homeView.classList.remove("hidden");
      document.title = "Lazeyka — База знаний и документация";
      sourceTabLink.href = DEFAULT_REPO_URL;
    }
  });

  // 8. Живой поиск (работает на главной, а при вводе из режима чтения возвращает к результатам)
  searchInput.addEventListener("input", function () {
    const query = this.value.trim().toLowerCase();

    if (!readerView.classList.contains("hidden") && query !== "") {
      closeDocument();
    }

    const allItems = document.querySelectorAll(".searchable-item");
    const allSections = document.querySelectorAll(".wiki-section");

    allItems.forEach(item => {
      const text = item.textContent.toLowerCase();
      item.classList.toggle("hidden-by-search", query !== "" && !text.includes(query));
    });

    allSections.forEach(sec => {
      const visible = sec.querySelectorAll(".searchable-item:not(.hidden-by-search)");
      sec.classList.toggle("hidden-by-search", visible.length === 0);
    });
  });

  // Инициализация при загрузке
  renderHome();

  const initialDoc = new URLSearchParams(window.location.search).get("doc");
  if (initialDoc) {
    openDocument(initialDoc);
  }
});

