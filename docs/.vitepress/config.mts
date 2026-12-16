import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Nicholas Lynardakis",
  description: "Cybersecurity | Security Engineering | AI Security",
  appearance: 'force-dark',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about' },
      { text: 'Projects', link: '/projects/' },
      { text: 'Skills', link: '/skills' },
      { text: 'Certifications', link: '/certifications' },
      { text: 'Contact', link: '/contact' }
    ],

    sidebar: {
      '/projects/': [
        {
          text: 'Projects',
          items: [
            { text: 'Overview', link: '/projects/' },
            { text: 'Northstar: Blue Team ICS/OT Lab', link: '/projects/northstar-lab' },
            { text: 'Modular Cybersecurity Engineering Lab', link: '/projects/modular-cybersecurity-lab' },
            { text: 'AI Security and GRC Engineering', link: '/projects/ai-grc-engineering' }
          ]
         },
         {
          text: 'Additional projects',
          items: [
            { text: 'AI-Assisted Detection Engineering & Incident Response Lab', link: '/projects/ai-detection-engineering' },
            { text: 'Hybrid Network Security & Detection Lab', link: '/projects/hybrid-network-security-and-detection-lab' },
            { text: 'Guided Tutorial Labs', link: '/projects/additional-labs' }
          ]
         }
        ]
       },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Beginn-coder' }
    ],

    footer: {
      message: 'Built with VitePress and hosted on GitHub Pages.',
      copyright: 'Copyright © 2026 Nicholas Lynardakis'
    }
  }
})