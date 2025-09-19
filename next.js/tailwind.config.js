/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-poppins)'],
                heading: ['var(--font-space-grotesk)'],
            },
            animation: {
                fadeIn: 'fadeIn 1s ease-out forwards',
                slideIn: 'slideIn 1s ease-out forwards',
            },
        },
    },
    plugins: [],
}