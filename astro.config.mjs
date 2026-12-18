// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.coodo.xyz',
  integrations: [
    starlight({
      title: 'StrawPoll',
      description: 'StrawPoll: polls for Discord, by Coodo.',
      logo: { src: './src/assets/coodo.png', alt: 'Coodo' },
      favicon: '/favicon.png',
      customCss: ['./src/styles/coodo.css'],
      components: { SocialIcons: './src/components/HeaderLinks.astro' },
      social: [
        { icon: 'discord', label: 'Support server', href: 'https://discord.coodo.xyz' },
        { icon: 'github', label: 'GitHub', href: 'https://github.com/Coodo-xyz' },
      ],
      sidebar: [
        { label: 'Get started', items: ['index', 'quickstart'] },
        {
          label: 'Polls',
          items: [
            'polls/create',
            'polls/manage',
            'polls/quickpoll',
            'polls/scheduled',
            'polls/recurrent',
            'polls/templates',
          ],
        },
        { label: 'Premium', items: ['premium'] },
        { label: 'Reference', items: ['commands'] },
        {
          label: 'Help',
          items: [
            'help/commands-not-showing',
            'help/missing-permissions',
            'help/language',
            'help/permissions',
          ],
        },
      ],
    }),
  ],
});
