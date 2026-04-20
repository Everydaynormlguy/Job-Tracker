/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#080807",
        glass: "rgba(255,255,255,0.08)",
        line: "rgba(255,255,255,0.13)"
      },
      boxShadow: {
        glow: "0 22px 90px rgba(45, 212, 191, 0.16)"
      }
    }
  },
  plugins: []
};
