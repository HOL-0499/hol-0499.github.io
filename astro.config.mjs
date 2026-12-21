import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://hol-0499.github.io',
  integrations: [
    starlight({
      title: 'HOL-0499 Docs',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/hol-0499' }],
      editLink: { baseUrl: 'https://github.com/hol-0499/hol-0499.github.io/edit/main/' },
      lastUpdated: true,
      sidebar: [
        { label: 'Getting Started', autogenerate: { directory: 'getting-started' } },
        { label: 'Guides', autogenerate: { directory: 'guides' } },
        { label: 'Reference', autogenerate: { directory: 'reference' } },
        { label: 'Troubleshooting', autogenerate: { directory: 'troubleshooting' } },
      ],
    }),
  ],
});
