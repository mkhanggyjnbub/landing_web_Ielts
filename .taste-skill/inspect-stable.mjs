// Some Windows headless Chromium builds stall on viewport-only captures after wheel
// input. Capture the identical viewport rectangle explicitly, as used successfully
// by the targeted UI screenshots. All original probes, rules and checks are retained.
import { Page } from 'file:///C:/Users/prokh/.codex/skills/design-taste-frontend/scripts/lib/cdp.mjs';
import { writeFileSync } from 'node:fs';

const originalScreenshot = Page.prototype.screenshot;
Page.prototype.screenshot = async function(options = {}) {
  if (options.fullPage || options.clip) return originalScreenshot.call(this, options);
  const { path, format = 'jpeg', quality = 72 } = options;
  const position = await this.eval('({ x: scrollX, y: scrollY })');
  const params = {
    format,
    captureBeyondViewport: true,
    clip: { x: position.x, y: position.y, width: this.viewport.width, height: this.viewport.height, scale: 1 }
  };
  if (format !== 'png') params.quality = quality;
  const { data } = await this.send('Page.captureScreenshot', params, 45000);
  if (path) writeFileSync(path, Buffer.from(data, 'base64'));
  return data;
};

await import('file:///C:/Users/prokh/.codex/skills/design-taste-frontend/scripts/inspect.mjs');
