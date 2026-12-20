import site from '../worker/index.js';
import sections from '../dist/cloudflare/briefs.mjs';

// Read-only adapter for the current renderer; no D1 or provider credentials.
const archive = Object.freeze({
  prepare(statement) {
    if (statement !== 'SELECT * FROM briefs WHERE section=? ORDER BY day DESC LIMIT 800') {
      throw new Error('Unsupported archive query');
    }
    return {bind(section) {
      return {all: async () => ({
        results: Object.hasOwn(sections, section) ? sections[section] : []
      })};
    }};
  }
});

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/mcp' || url.pathname === '/mcp/') {
      return new Response('Not found', {status:404});
    }
    return site.fetch(request, {DB:archive});
  }
};
