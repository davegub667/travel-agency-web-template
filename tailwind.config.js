/** @type {import('tailwindcss').Config} */
module.exports = {
  "darkMode": "class",
  "content": [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  "theme": {
    "extend": {
      "colors": {
        "primary": "#2C5F2D",
        "secondary": "#97BC62",
        "cta": "#EA580C",
        "background": "#FAFAF9",
        "surface": "#FFFFFF",
        "text": "#1C1917",
        "muted": "#57534E",
        "border": "#E7E5E4"
      },
      "fontFamily": {
        "bebas-neue": [
          "Bebas Neue",
          "sans-serif"
        ],
        "heading": [
          "Bebas Neue",
          "sans-serif"
        ],
        "body": [
          "Source Sans 3",
          "sans-serif"
        ]
      }
    }
  },
  "plugins": []
};
