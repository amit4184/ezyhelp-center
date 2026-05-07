// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Ezycreate Help Center',
  tagline: 'Tools and Docs to Power Your Integration',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://help.ezycreate.com',
  baseUrl: '/',

  organizationName: 'ezycreate',
  projectName: 'resources',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ja'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
      ja: {
        label: '日本語',
        htmlLang: 'ja',
        path: 'ja',
      },
    },
  },

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'ec-designer',
        path: 'docs/ec-designer',
        routeBasePath: 'ec-designer',
        sidebarPath: require.resolve('./sidebars-ec-designer.js'),
      },
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en', 'ja'],
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: ['ec-designer'],
        docsDir: ['docs/ec-designer'],
        docsPluginIdForPreferredVersion: 'ec-designer',
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      logo: {
        alt: 'Ezycreate',
        src: 'img/ezycreatelogo.png',
      },
      items: [
        {
          label: 'Guides',
          to: '/ec-designer/get-started/overview/',
          position: 'left',
        },
        {
          label: 'Support',
          href: 'mailto:support@ezycreate.com',
          position: 'right',
        },
        {
          label: 'Main Site',
          href: 'https://www.ezycreate.com/',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [],
      copyright: `Copyright © ${new Date().getFullYear()} ezycreate.com`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
