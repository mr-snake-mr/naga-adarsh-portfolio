import { renderToString } from 'react-dom/server';
import App from './App';

// Server entry, used only by scripts/prerender.mjs at build time. It renders the
// same <App/> to a string so dist/index.html ships the page's real content
// instead of an empty #root — crawlers that do not execute JavaScript (and any
// client with JS still loading) get the full page.
//
// It takes the mode so both routes can be baked from this one entry: '/' gets the
// recruiter page, '/business' gets the sales page, each with its own content in
// the HTML rather than an empty shell.
export function render(mode = 'recruiter') {
  return renderToString(<App initialMode={mode} />);
}
