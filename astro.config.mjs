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
        { label: 'Getting Started', items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
        { label: 'Troubleshooting', items: [{ autogenerate: { directory: 'troubleshooting' } }] },
        {
          label: 'HOL-0499 Lab',
          items: [
            'lab/overview',
            'lab/topology',
            'lab/tools',
            { label: 'Actual issues', items: [{ autogenerate: { directory: 'lab/issues' } }] },
            { label: 'Systems',       items: [{ autogenerate: { directory: 'lab/systems' } }] },
            { label: 'Releases',      items: [{ autogenerate: { directory: 'lab/releases' } }] },
            'lab/graphic-vs-manual',
            'lab/sources',
          ],
        },
      ],
    }),
  ],
});
