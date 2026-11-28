const GH = "https://github.com" + "/lazeyka";
const SITE = "https://lazeyka.com";

const WIKI_DATA = [
  {
    id: "networking",
    navTitle: "Сети и VPN",
    title: "Сети, Linux и VPN",
    category: "Сети и VPN",
    items: [
      {
        title: "Установка и управление AmneziaWG 3.1 в Docker на Ubuntu",
        md: `${GH}/amneziawg-go/blob/master/README.md`,
        tag: "wiki .md",
        bold: true,
        description: "Пошаговое руководство по развёртыванию сервера AmneziaWG 3.1 по SSH из собственных форков, скрипты управления клиентами, защита от утечек IPv6, бэкап и перенос на другой VPS."
      },
      {
        title: "Shadowsocks-Cloak-Installer",
        md: `${GH}/Shadowsocks-Cloak-Installer/blob/master/README.md`,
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
        url: `https://github.com/lazeyka/hoverboard/blob/main/README.md`,
        tag: "subpage",
        external: false,
        description: "Материалы по прошивке и настройке контроллеров гироскутеров."
      },
      {
        title: "hoverboard-firmware-hack-FOC",
        md: `${GH}/hoverboard-firmware-hack-FOC/blob/master/README.md`,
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
        url: `https://enrules.com/`,
        tag: "site",
        external: true,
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
        url: `${GH}/amneziawg-go`,
        tag: "GitHub",
        external: true,
        description: "Форк основного движка протокола AmneziaWG на Go."
      },
      {
        title: "lazeyka/amneziawg-tools",
        url: `${GH}/amneziawg-tools`,
        tag: "GitHub",
        external: true,
        description: "Форк консольных утилит awg и awg-quick."
      },
      {
        title: "lazeyka/aircrack-ng",
        url: `${GH}/aircrack-ng`,
        tag: "GitHub",
        external: true,
        description: "Набор утилит для аудита безопасности беспроводных сетей Wi-Fi."
      }
    ]
  }
];
