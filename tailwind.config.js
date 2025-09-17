/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(210 40% 96.1%)",
        foreground: "hsl(215 28.3% 17.5%)",
        muted: "hsl(215 19.1% 43.1%)",
        accent: "hsl(136 62.7% 52.2%)",
        primary: "hsl(220 89.8% 46.5%)",
        surface: "hsl(0 0% 100%)",
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
        'xl': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 2px 4px hsla(0, 0%, 0%, 0.05)',
        'modal': '0 12px 36px hsla(0, 0%, 0%, 0.08)',
      },
    },
  },
  plugins: [],
}