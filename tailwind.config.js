/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        text: 'var(--color-text)',
        muted: 'var(--color-muted)',
        accent: 'var(--color-accent)',
        'accent-strong': 'var(--color-accent-strong)',
        'accent-soft': 'var(--color-accent-soft)',
        danger: 'var(--color-danger)',
        'danger-soft': 'var(--color-danger-soft)',
        line: 'var(--color-line)',
        field: 'var(--color-field)',
      },
      borderColor: {
        DEFAULT: 'var(--color-line)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        control: 'var(--radius-control)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        header: 'var(--shadow-header)',
        menu: 'var(--shadow-menu)',
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        serif: 'var(--font-serif)',
      },
      maxWidth: {
        page: 'var(--size-page)',
        reading: 'var(--size-reading)',
      },
      spacing: {
        gutter: 'var(--space-gutter)',
        'gutter-wide': 'var(--space-gutter-wide)',
        section: 'var(--space-section)',
      },
    },
  },
  plugins: [],
}
