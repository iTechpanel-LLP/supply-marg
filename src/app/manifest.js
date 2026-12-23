import { HOME_DESCRIPTION, HOME_TITLE } from '@/lib/site'

export default function manifest() {
  return {
    name: HOME_TITLE,
    short_name: 'Supply Marg',
    description: HOME_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#04295a',
    icons: [{ src: '/icon.png', sizes: '192x192', type: 'image/png' }],
  }
}
