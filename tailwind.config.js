/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a",
        "on-primary": "#ffffff",
        "primary-fixed": "#e3e3fc",
        secondary: "#006686",
        "on-secondary": "#ffffff",
        "secondary-container": "#c6e8ff",
        "on-secondary-container": "#001f2a",
        surface: "#f7f9fb",
        "surface-container": "#f0f0f0",
        "surface-container-low": "#f0f2f5",
        "surface-container-lowest": "#f7f9fb",
        "surface-container-high": "#e5e7eb",
        "on-surface": "#1a1c1e",
        "on-surface-variant": "#44474f",
        outline: "#74777f",
        "outline-variant": "#c6c6cd",
        error: "#ba1a1a",
        "on-error": "#ffffff",
      },
      spacing: {
        gutter: "24px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
      },
    },
  },
  plugins: [],
};
