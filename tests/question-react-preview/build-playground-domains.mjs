import { execSync } from 'node:child_process';

const DOMAINS = ['mechanics', 'math', 'materials', 'fluids', 'electrical', 'cs'];

for (const domain of DOMAINS) {
  console.log(`Building playground domain bundle: ${domain}`);
  execSync('npx vite build --config vite.playground-domain.config.mjs', {
    stdio: 'inherit',
    env: {
      ...process.env,
      MORA_PLAYGROUND_DOMAIN: domain
    }
  });
}
