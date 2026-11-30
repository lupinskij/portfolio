/** @type {import('next').NextConfig} */
module.exports = {
  sassOptions: {
    // Tachyons Sass still uses legacy imports internally.
    quietDeps: true,
  },
  compiler: {
    styledComponents: true,
  },
}
