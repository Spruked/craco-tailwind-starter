// craco.config.js

/** 
 * CRACO lets us override CRA configs without ejecting.
 * Here, we add Tailwind support via PostCSS.
 */
module.exports = {
  style: {
    postcss: {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer'),
      ],
    },
  },
};
