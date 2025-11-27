/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./app/components/**/*.{js,vue,ts}",
        "./app/layouts/**/*.vue",
        "./app/pages/**/*.vue",
        "./app/plugins/**/*.{js,ts}",
        "./app/app.vue",
        "./app/error.vue",
    ],
    theme: {
        extend: {
            colors: {
                'neo-bg': '#FFDEE9',
                'neo-primary': '#FF6B6B',
                'neo-secondary': '#4ECDC4',
                'neo-accent': '#FFE66D',
                'neo-dark': '#2D3436',
                'neo-white': '#FFFFFF',
            },
            boxShadow: {
                'neo': '4px 4px 0px 0px #2D3436',
                'neo-sm': '2px 2px 0px 0px #2D3436',
                'neo-lg': '8px 8px 0px 0px #2D3436',
            },
            borderRadius: {
                'neo': '0px', // Sharp corners often used in NeoBrutalism, or slightly rounded
            },
            borderWidth: {
                '3': '3px',
            }
        },
    },
    plugins: [],
}
