import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '..');

const guides = [
  {
    file: 'billing-request-refund.md',
    route: '/account/request-refund',
    screenshot: 'billing-request-refund-workflow-map-2026-10-15',
    facts: ['Request refund', '14 days', '5 to 10 business days', '5 GB', '7 days', 'once', 'original payment method'],
  },
  {
    file: 'encryption-at-rest.md',
    route: '/account/encryption-at-rest',
    screenshot: 'encryption-at-rest-workflow-map-2026-10-15',
    facts: ['AES-256', 'TLS 1.2', 'TLS 1.3', 'SSH', 'Vault', 'client-side encryption'],
  },
  {
    file: 'report-security-issue.md',
    route: '/troubleshooting/report-security-issue',
    screenshot: 'report-security-issue-workflow-map-2026-10-15',
    facts: ['/bug-bounty', '14 days', 'security@dosya.dev', 'your own account', 'do not attach files', '/report-abuse'],
  },
  {
    file: 'family-plan.md',
    route: '/account/family-plan',
    screenshot: 'family-plan-workflow-map-2026-10-15',
    facts: ['Family plan', 'five included', 'Members', 'Usage', 'Leave family plan', '5 GB', 'files stay private', 'Purchase more family spots'],
  },
  {
    file: 'image-editor.md',
    route: '/files/edit-image',
    screenshot: 'image-editor-workflow-map-2026-10-15',
    facts: ['Edit', 'Image saved as new version.', 'Save failed', 'Editor unavailable', 'Versions'],
  },
  {
    file: 'web-command-search.md',
    route: '/files/search-with-command-k',
    screenshot: 'web-command-search-workflow-map-2026-10-15',
    facts: ['Search files, settings, integrations, help', 'Command-K', 'Ctrl-K', 'two characters', 'Files & folders', 'See all', 'Escape'],
  },
] as const;

describe('six missing help-center guides', () => {
  it.each(guides)('$file documents the verified product contract', ({ file, route, screenshot, facts }) => {
    const article = resolve(root, 'src/content/articles', file);
    expect(existsSync(article), `${file} should exist`).toBe(true);

    const markdown = readFileSync(article, 'utf8');
    expect(markdown).toContain(`"articleSlug": "${route.split('/').at(-1)}"`);
    for (const fact of facts) expect(markdown, `${file} should include ${fact}`).toContain(fact);

    expect(markdown).toContain(`/screenshots/${screenshot}.webp`);
    expect(markdown).toContain(`/screenshots/${screenshot}-dark.webp`);
    expect(existsSync(resolve(root, 'public/screenshots', `${screenshot}.webp`))).toBe(true);
    expect(existsSync(resolve(root, 'public/screenshots', `${screenshot}-dark.webp`))).toBe(true);
  });
});
