const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '..', 'build');
const indexPath = path.join(buildDir, 'index.html');
const fallbackPath = path.join(buildDir, '404.html');

if (!fs.existsSync(indexPath)) {
  console.error('build/index.html is missing. Run the production build first.');
  process.exit(1);
}

// 404.html sirve las rutas desconocidas; las conocidas tienen su propio index.html para responder 200.
fs.copyFileSync(indexPath, fallbackPath);

async function copyIndexToStaticRoutes() {
  const { listStaticRoutes } = await import('../src/routing/listStaticRoutes.js');
  for (const route of listStaticRoutes()) {
    const routeDir = path.join(buildDir, route);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.copyFileSync(indexPath, path.join(routeDir, 'index.html'));
  }
}

copyIndexToStaticRoutes().catch((error) => {
  console.error('Could not copy index.html to the static routes.', error);
  process.exit(1);
});
