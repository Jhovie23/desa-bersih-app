/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2D6A4F", // Now Nature Green
          hover: "#1B4332",
          light: "#40916C",
          50: "#D8F3DC", // Added light shade for backgrounds
        },
        eco: {
          DEFAULT: "#2D6A4F", // Kept for backward compatibility
          hover: "#1B4332",
          light: "#40916C",
          50: "#D8F3DC",
        },
        background: "#FFFFFF",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Accessibility focus: Minimum 20px for body text
        xs: ['16px', '24px'],
        sm: ['18px', '26px'],
        base: ['20px', '30px'],
        lg: ['24px', '32px'],
        xl: ['28px', '36px'],
        '2xl': ['32px', '40px'],
        '3xl': ['40px', '48px'],
        '4xl': ['48px', '56px'],
      },
      boxShadow: {
        'card': '0 4px 20px rgba(45, 106, 79, 0.08)', // Green-tinted shadow
      }
    },
  },
  plugins: [],
}
