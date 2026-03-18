import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#111010",
                foreground: "#fafafa",
                primary: {
                    DEFAULT: "#2563EB", // Electric Blue
                    foreground: "#ffffff",
                },
                accent: {
                    blue: "#2563EB",
                    steel: "#374151",
                },
                border: "rgba(255,255,255,0.1)",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                display: ["Roboto Mono", "monospace"],
            },
        },
    },
    plugins: [],
}

export default config