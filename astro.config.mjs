import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
	site: 'https://example.com',
	integrations: [mdx(), sitemap()],
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'GolosText',
			cssVariable: '--font-golos',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/GolosText-Regular.woff2'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
          {
            src: ['./src/assets/fonts/GolosText-SemiBold.woff2'],
            weight: 500,
            style: 'normal',
            display: 'swap',
          },
					{
						src: ['./src/assets/fonts/GolosText-Bold.woff2'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
