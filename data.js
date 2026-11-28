//Если у пункта указано md: "путь_или_ссылка_на_файл.md", статья откроется прямо внутри lazeyka.com в стиле Википедии (по ссылке вида https://lazeyka.com...).
//Если указано только url, ссылка откроется как обычная страница или внешний репозиторий на GitHub.


const WIKI_DATA = [
  {
    id: "networking",
    navTitle: "Сети и VPN",
    title: "Сети, Linux и VPN",
    category: "Сети и VPN",
    items: [
      {
        title: "Установка и управление AmneziaWG 3.1 в Docker на Ubuntu",
        // Укажите путь к вашему .md-файлу: либо локальный (например, "docs/amneziawg.md"),
        // либо полную ссылку на любой ваш файл на GitHub:
        md: "https://github.com",
        tag: "wiki .md",
        bold: true,
        description: "Пошаговое руководство по развёртыванию сервера AmneziaWG 3.1 по SSH из собственных форков, скрипты управления клиентами, защита от утечек IPv6, бэкап и перенос на другой VPS."
      },
      {
        title: "Shadowsocks-Cloak-Installer",
        md: "https://github.com",
        tag: "wiki .md",
        description: "Скрипт автоматической установки связки Shadowsocks и плагина маскировки Cloak на сервер."
      }
    ]
  },
  {
    id: "hardware",
    navTitle: "Железо и прошивки",
    title: "Железо и прошивки (Hoverboard)",
    category: "Микроконтроллеры и прошивки",
    items: [
      {
        title: "Hoverboard — заметки и документация",
        url: "https://lazeyka.com",
        tag: "subpage",
        external: false,
        description: "Материалы по прошивке и настройке контроллеров гироскутеров."
      },
      {
        title: "hoverboard-firmware-hack-FOC",
        md: "https://github.com",
        tag: "wiki .md",
        description: "Альтернативная прошивка с векторным управлением (Field Oriented Control) для плат гироскутеров."
      }
    ]
  },
  {
    id: "english",
    navTitle: "Английский язык",
    title: "Английский язык (English)",
    category: "Иностранные языки",
    items: [
      {
        title: "Enrules — правила английского языка",
        url: "https://lazeyka.com",
        tag: "subpage",
        external: false,
        description: "Конспект правил, грамматики и примеров по английскому языку (репозиторий lazeyka/enrules)."
      }
    ]
  },
  {
    id: "repositories",
    navTitle: "Форки и репозитории",
    title: "Форки и вспомогательные репозитории",
    category: "Репозитории GitHub",
    items: [
      {
        title: "lazeyka/amneziawg-go",
        url: "https://github.com",
        tag: "GitHub",
        external: true,
        description: "Форк основного движка протокола AmneziaWG на Go."
      },
      {
        title: "lazeyka/amneziawg-tools",
        url: "https://github.com",
        tag: "GitHub",
        external: true,
        description: "Форк консольных утилит awg и awg-quick."
      },
      {
        title: "lazeyka/aircrack-ng",
        url: "https://github.com",
        tag: "GitHub",
        external: true,
        description: "Набор утилит для аудита безопасности беспроводных сетей Wi-Fi."
      }
    ]
  }
];
