/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        char: {
          DEFAULT: "#1B1410", // espresso-charcoal background
          light: "#2A1F19",
          deep: "#120D0A",
        },
       flour: {
     DEFAULT: "#F0EAE0",  // pure white — clearly readable
    dim: "#C8BCA8",     // thoda darker dim for secondary text
  },
        tomato: {
          DEFAULT: "#C1440E", // charred-tomato orange, primary accent
          dark: "#9C360A",
          light: "#E0683A",
        },
        basil: {
          DEFAULT: "#3F6B3D", // veg tag
          dark: "#2C4D2A",
        },
        marinara: {
          DEFAULT: "#7A1F1F", // non-veg tag / danger
          dark: "#591616",
        },
        mozzarella: {
          DEFAULT: "#E8B339", // price / highlight gold
          dark: "#C5961F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        crust: "radial-gradient(circle at 1px 1px, rgba(250,243,231,0.06) 1px, transparent 0)",
      },
      boxShadow: {
        ticket: "0 6px 0 rgba(0,0,0,0.25)",
        stamp: "0 0 0 3px rgba(250,243,231,0.15)",
      },
      borderRadius: {
        ticket: "0.5rem",
      },
    },
  },
  plugins: [],
};
