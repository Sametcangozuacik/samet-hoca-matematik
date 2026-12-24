import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    rules: {
      // URL, pencere boyutu ve tarih yalnızca tarayıcıda bilindiği için
      // bu değerler sayfa yüklendikten sonra effect içinde okunuyor.
      "react-hooks/set-state-in-effect": "off",
    },
  },
  { ignores: [".next/**", "out/**", "build/**", "**/._*"] },
];

export default eslintConfig;
