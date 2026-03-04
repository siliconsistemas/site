/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(at 40% 20%, hsla(220, 70%, 40%, 0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(210, 70%, 30%, 0.3) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(200, 60%, 30%, 0.3) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
}
