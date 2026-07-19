import type { ThemeDefinition } from '@clicker-game/engine';

export const theme: ThemeDefinition = {
  tokens: {
    colors: {
      bg: '#151a21',
      fg: '#e8e4da',
      accent: '#e0a458',
      muted: '#8a97a5',
      success: '#88c9a1',
      danger: '#c25b4e',
      surface: '#1d242e',
      border: '#2c3642',
    },
    fonts: {
      body: '"Libre Baskerville", Georgia, "Times New Roman", serif',
      display: '"Playfair Display", "Didot", Georgia, serif',
      mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    },
    radius: { sm: '3px', md: '6px', lg: '12px' },
    spacing: { xs: '4px', sm: '8px', md: '12px', lg: '20px', xl: '32px' },
  },
};
