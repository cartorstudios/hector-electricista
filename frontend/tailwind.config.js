/** @type {import('tailwindcss').Config} */
module.exports = {
    blocklist: ["overline"],
    darkMode: ["class"],
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html"
    ],
    theme: {
        extend: {
            colors: {
                background: "#0B0C0E",
                foreground: "#F4F5F7",
                card: { DEFAULT: "#181B20", foreground: "#F4F5F7" },
                popover: { DEFAULT: "#131519", foreground: "#F4F5F7" },
                primary: { DEFAULT: "#FFD000", foreground: "#0B0C0E" },
                secondary: { DEFAULT: "#21252C", foreground: "#F4F5F7" },
                muted: { DEFAULT: "#21252C", foreground: "#9CA3AF" },
                accent: { DEFAULT: "#21252C", foreground: "#F4F5F7" },
                destructive: { DEFAULT: "#DC2626", foreground: "#F4F5F7" },
                border: "#272B33",
                input: "#272B33",
                ring: "#FFD000",
                chart: {
                    '1': '#FFD000',
                    '2': '#00E5FF',
                    '3': '#EF4444',
                    '4': '#22C55E',
                    '5': '#F97316'
                },
                ink: "#0B0C0E",
                surface: "#131519",
                cardh: "#21252C",
                volt: "#FFD000",
                volth: "#FFE033",
                cy: "#00E5FF",
                line: "#272B33",
                lineb: "#3E4452",
                t1: "#F4F5F7",
                t2: "#9CA3AF",
                t3: "#6B7280"
            },
            fontFamily: {
                display: ['"Barlow Condensed"', "sans-serif"],
                body: ['"Chivo"', "sans-serif"],
                mono: ['"JetBrains Mono"', "monospace"]
            },
            keyframes: {
                led: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.25" }
                },
                flicker: {
                    "0%, 100%": { opacity: "1" },
                    "8%": { opacity: "0.4" },
                    "12%": { opacity: "1" },
                    "55%": { opacity: "0.7" },
                    "58%": { opacity: "1" }
                }
            },
            animation: {
                led: "led 1.6s ease-in-out infinite",
                flicker: "flicker 5s linear infinite"
            }
        }
    },
    plugins: [require("tailwindcss-animate")],
};
