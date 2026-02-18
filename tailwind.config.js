/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                agro: {
                    green: "#2E7D32", // Forest Green
                    light: "#E8F5E9", // Light Green
                    yellow: "#F9A825", // Harvest Gold
                    blue: "#0277BD", // Water Blue
                    dark: "#1B5E20", // Dark Green
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
