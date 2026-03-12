/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand-black': '#0d0d0d',
                'brand-dark': '#1a1a1a',
                'brand-cream': '#f5f0e8',
                'brand-blush': '#e8c4b8',
                'brand-gold': '#c9a96e',
                'brand-rose': '#d4847a',
            },
            fontFamily: {
                serif: ['Playfair Display', 'Georgia', 'serif'],
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            letterSpacing: {
                'widest-xl': '0.3em',
            }
        },
    },
    plugins: [],
}
