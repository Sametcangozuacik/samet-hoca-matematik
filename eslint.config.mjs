import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    rules: {
      // The URL, window size and date are only known in the browser,
      // so these values are read inside an effect after the page loads.
      "react-hooks/set-state-in-effect": "off",
    },
  },
  { ignores: [".next/**", "out/**", "build/**", "**/._*"] },
];

export default eslintConfig;
