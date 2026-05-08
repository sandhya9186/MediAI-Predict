/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                primary: {
                    light: '#2563EB',
                    DEFAULT: '#1E40AF',
                },
                secondary: {
                    DEFAULT: '#06B6D4',
                },
                background: '#EEF6FF',
                bodyText: '#475569',
            },
            boxShadow: {
                'glass': '0px 10px 30px rgba(0,0,0,0.08)',
            },
            borderRadius: {
                'xl': '16px',
                '2xl': '24px',
            }
        },
    },
    plugins: [],
}
