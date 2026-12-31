import { makeServer } from '../server.mjs';

const server = makeServer({
  ...process.env,
  NODE_ENV: 'production'
});

export default server.listeners('request')[0];