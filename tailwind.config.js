/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index-react.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#2563eb', // Blue 600
                    hover: '#1d4ed8', // Blue 700
                },
                slate: {
                    800: '#1e293b',
                    700: '#334155',
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
