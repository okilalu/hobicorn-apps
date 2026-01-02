/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "custom-light-red-1": "#F8C0C0",
        "custom-light-yellow-1": "#F7F8C0",
        "custom-light-blue-1": "#C7DCFC",
        "custom-light-teal-1": "#C0F8F8",
        "custom-light-green-1": "#C0F8D0",
        "custom-light-green-2": "#51BC86",
      },
      fontFamily: {
        inter: ["Inter"],
        "inter-semibold": ["InterSemiBold"],
        "inter-bold": ["InterBold"],
      },
    },
  },
  plugins: [],
};
