/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{html,ts}",
    ],
    theme: {
        extend: {
            colors: {
                // Warm palette (Ambers, Oranges, Reds)
                primary: {
                    50: '#fffbeb',
                    100: '#fef3c7',
                    200: '#fde68a',
                    300: '#fcd34d',
                    400: '#fbbf24',
                    500: '#f59e0b',
                    600: '#d97706',
                    700: '#b45309',
                    800: '#92400e',
                    900: '#78350f',
                },
                burger: {
                    bun: '#ed8936', // Orange-ish
                    meat: '#7f1d1d', // Dark Red
                    cheese: '#ecc94b', // Yellow
                    lettuce: '#48bb78', // Green
                    tomato: '#f56565', // Red
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
