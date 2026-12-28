// Vive en cofoundy.github.io/portfolio-sebastian-palomares-v2/. Cuando su dominio funcione: ''
const basePath = '/portfolio-sebastian-palomares-v2';

module.exports = {
    output: 'export',
    basePath,
    assetPrefix: basePath || undefined,
    images: { unoptimized: true },
    swcMinify: true,
    env: {
      BASE_PATH: basePath,
    },
    async redirects() {
        return [
          {
            source: '/blog',
            destination: '/',
            permanent: true,
          },
        ]
      },
};
