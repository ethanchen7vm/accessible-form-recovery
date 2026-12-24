# Field Notes · Accessible form recovery

**Web accessibility　/　10**　 ·　 HTML forms · Playwright · axe-core

[Open interactive demo](https://ethanchen7vm.github.io/accessible-form-recovery/) · [Reproduce the issue](https://ethanchen7vm.github.io/accessible-form-recovery/?baseline=1) · [Verification](#verification)

## Recover from two registration errors in one pass

A generic failure message leaves a participant searching for what went wrong. The sample registration begins with a valid name and two fields that need attention. Each correction should reduce the remaining work.

The comparison link opts into a reconstructed fault. The normal entry opens the repaired view.

## Try it

1. Submit the initial form with `Sam Lee` unchanged. Focus should move to a summary with two links.
2. Use Tab and Enter on the first link. Enter `sam@example.org` in the email field. Its error should disappear and the summary should retain one link.
3. Follow the remaining link and enter `3` places. Submit again and verify that the original name and corrected email are preserved.

| An undirected error with no field links | A focused summary links to both invalid fields |
| --- | --- |
| ![An undirected error with no field links](evidence/before.png) | ![A focused summary links to both invalid fields](evidence/after.png) |

[Full preview](evidence/overview.png) · [Mobile capture](evidence/mobile.png)

## How it works

[web/app.js](web/app.js) builds a single ordered set of invalid fields. Both the summary and inline messages derive from that set. Each link targets the matching input and moves focus. The places hint remains connected when the error text is added.

After the first submission, corrections remove stale `aria-invalid` and error references. The handler updates the summary without replacing the form. [test.mjs](test.mjs) checks the target of each link, the accessible description and the values still available after success.

## Verification

Use Node.js 24 with npm. The tests use an installed Chrome or Chromium browser, or an executable selected by `CHROME_PATH`. With no suitable system browser, run `npx playwright-core install chromium` after installing dependencies. The lockfile pins the dependency tree.

```sh
git clone https://github.com/ethanchen7vm/accessible-form-recovery.git
cd accessible-form-recovery
npm ci
npm run build
npm test
npm start
```

Open [the local demo](http://127.0.0.1:7110/) after starting the server. Stop it with Ctrl+C. The test suite launches a separate temporary server automatically.

The [browser test](test.mjs) records **11 named checks** in [the local run](evidence/checks.json) with Chromium 159.0.8154.113 on Windows and Node.js v24.22.3. The page-width check covers 320, 360, 390, 430, 768, 1024 and 1440 CSS pixels. See the log for the exact states checked at each size.

- `node test.mjs --capture` refreshes the local browser evidence after a build.
- `node test.mjs --online` exercises the hosted demo in a fresh browser context.

### Accessibility checks

The Playwright script checks the repaired page with axe-core 4.14.1 in the states listed in the log. It runs rules tagged `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` or `wcag22aa`. It also exercises the interaction directly. The comparison view deliberately exhibits a failure and is excluded from clean-state scans.

**Manual review pending.** Listen for the error count, follow both summary links and confirm the field label, hint and active error are understandable without duplicate announcements. Record the operating system, browser, assistive technology and versions with the result. NVDA and VoiceOver have not been tested. Automated results cover the named states only and do not establish WCAG conformance.

[Design reference · WCAG 2.2 · Error identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) · [W3C guidance on evaluation tools](https://www.w3.org/WAI/test-evaluate/tools/selecting/)

## Scope

The example accepts one to four places and uses browser email syntax checks. It does not reserve seats or send registration details. Real server errors and localization need additional mappings.

An independent [VerisMetric](https://verismetric.com/) engineering example with synthetic data. [Browse all twelve projects](https://github.com/ethanchen7vm).
