[![Field Notes · Accessible form recovery · 2 errors → 1 → 0](docs/cover.svg)](https://ethanchen7vm.github.io/accessible-form-recovery/)

# Recover from two registration errors in one pass

**Field Notes**　 /　 Web accessibility　 /　 10 of 12　 ·　 HTML forms · Playwright · axe-core

**[Open demo](https://ethanchen7vm.github.io/accessible-form-recovery/)** · [Reproduce the issue](https://ethanchen7vm.github.io/accessible-form-recovery/?baseline=1) · [Visual walkthrough](https://ethanchen7vm.github.io/ethanchen7vm/accessible-form-recovery/) · [شرح بالعربية](https://ethanchen7vm.github.io/ethanchen7vm/ar/accessible-form-recovery/) · [Run tests](#verification)

A generic failure message leaves a participant searching for what went wrong. The sample registration begins with a valid name and two fields that need attention. Each correction should reduce the remaining work.

The comparison opens a deliberately reconstructed fault. The regular demo starts in the repaired state. The automated checks cover specific states. Manual assistive technology review is still pending.

![First submit · 2 errors → Add email · 1 error → Set places to 3 · Ready](docs/sequence.svg)

## Try it

1. Submit the initial form with `Sam Lee` unchanged. Focus should move to a summary with two links.
2. Use Tab and Enter on the first link. Enter `sam@example.org` in the email field. Its error should disappear and the summary should retain one link.
3. Follow the remaining link and enter `3` places. Submit again and verify that the original name and corrected email are preserved.

<table>
<tr>
<td width="50%" valign="top"><a href="evidence/before.png"><img src="evidence/before.png" width="100%" alt="The comparison gives one generic error without identifying the fields."></a><br><b>Generic message</b><br>The comparison gives one generic error without identifying the fields.</td>
<td width="50%" valign="top"><a href="evidence/after.png"><img src="evidence/after.png" width="100%" alt="The summary receives focus. Two actionable links name the fields and describe the corrections."></a><br><b>Linked summary</b><br>The summary receives focus. Two actionable links name the fields and describe the corrections.</td>
</tr>
</table>

[Compare these states in the interactive viewer](https://ethanchen7vm.github.io/ethanchen7vm/accessible-form-recovery/#frame-before) · [View all 7 screenshots](#screens)

## How it works

[web/app.js](web/app.js) builds a single ordered set of invalid fields. Both the summary and inline messages derive from that set. Each link targets the matching input and moves focus. The places hint remains connected when the error text is added.

After the first submission, corrections remove stale `aria-invalid` and error references. The handler updates the summary without replacing the form. [test.mjs](test.mjs) checks the target of each link, the accessible description and the values still available after success.

### The key decision

An invalid field can need a hint and an error at the same time. Build its description from both IDs, and regenerate the error links from the remaining invalid controls after each edit.

```js
const help = id === 'places' ? ['hint'] : []
if (message) {
  el.setAttribute('aria-invalid', 'true')
  help.push(msg.id)
  const link = document.createElement('a')
  link.href = '#' + id
  link.textContent = el.labels[0].textContent + ' — ' + message
  link.onclick = (e) => {
    e.preventDefault()
    el.focus()
  }
```

[Read this block in web/app.js](web/app.js#L33-L43) · [Follow the test](test.mjs)

## What can go wrong

| Condition | Reproduce | Expected result |
| --- | --- | --- |
| Initial submit | Leave the sample name and submit | The summary has two links and receives focus. |
| Keyboard recovery | Use the email link and correct the address | Focus reaches the field. Only the places error remains. |
| Persistent description | Correct places to 3 | The field keeps its hint. The preview retains Sam Lee and the email. |

## Screens

The sample name is valid. Submit once to reveal the two corrections. Open any image at full size, or [follow the sequence with captions](https://ethanchen7vm.github.io/ethanchen7vm/accessible-form-recovery/#viewer).

[![Field Notes at desktop and mobile widths](docs/preview.png)](https://ethanchen7vm.github.io/ethanchen7vm/accessible-form-recovery/#viewer)

[Original desktop view](evidence/overview.png)　 ·　 [Original mobile view](evidence/mobile.png)　 ·　 After Reset the default example can be tried again on a phone.

<table>
<tr>
<td width="33%" valign="top"><a href="evidence/focus.png"><img src="evidence/focus.png" width="100%" alt="Following the first link moves focus directly to the email input and connects its inline error."></a><br><b>Jump to email</b><br>Following the first link moves focus directly to the email input and connects its inline error.</td>
<td width="33%" valign="top"><a href="evidence/oneleft.png"><img src="evidence/oneleft.png" width="100%" alt="The valid email stays in place. The remaining link targets the number of places."></a><br><b>One remaining</b><br>The valid email stays in place. The remaining link targets the number of places.</td>
<td width="33%" valign="top"><a href="evidence/success.png"><img src="evidence/success.png" width="100%" alt="The local confirmation names Sam Lee and three places. The entered values are still visible."></a><br><b>Preview ready</b><br>The local confirmation names Sam Lee and three places. The entered values are still visible.</td>
</tr>
</table>

## Verification

Use Node.js 24 with npm. The [lockfile](package-lock.json) pins the dependency tree. Tests look for Chrome or Chromium, including an executable specified by `CHROME_PATH`. If needed, run `npx playwright-core install chromium` after installing dependencies.

```sh
git clone https://github.com/ethanchen7vm/accessible-form-recovery.git
cd accessible-form-recovery
npm ci
npm run build
npm test
npm start
```

Open [the local demo](http://127.0.0.1:7110/). Stop the server with Ctrl+C. Tests run their own temporary server.

The [browser test](test.mjs) recorded **12 named checks** in [the local run](evidence/checks.json) with Chromium 159.0.8154.113 and Node.js v24.22.3 on Windows. The page-width check covers 320, 360, 390, 430, 768, 1024 and 1440 CSS pixels. The log gives the exact states covered.

- `npm run capture` refreshes the local browser evidence after a build and copies the listed images to the static output.
- `node test.mjs --online` exercises the hosted demo in a fresh browser context.

### Where manual review begins

The test runs axe-core 4.14.1 with the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` and `wcag22aa` tags in the repaired states named in the log. The intentionally broken comparison is excluded from clean-state scans.

**Manual check to perform**　Listen for the error count, follow both summary links and confirm the field label, hint and active error are understandable without duplicate announcements. Record the operating system, browser, assistive technology and their versions. NVDA and VoiceOver results are pending. These checks cannot establish conformance on their own.

[Design reference · WCAG 2.2 · Error identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) · [W3C guidance on evaluation tools](https://www.w3.org/WAI/test-evaluate/tools/selecting/)

## Scope

The example accepts one to four places and uses browser email syntax checks. It does not reserve seats or send registration details. Real server errors and localization need additional mappings.

This is an independent VerisMetric example with synthetic data. Please use sample inputs.

---

**Keep exploring**　[Relay · Retry an upload without moving focus](https://ethanchen7vm.github.io/ethanchen7vm/accessible-upload-status/)　 ·　 [Invoice Desk · Find the fifth invoice in either language](https://ethanchen7vm.github.io/ethanchen7vm/rtl-invoice-desk/)

[All 12 case studies](https://ethanchen7vm.github.io/ethanchen7vm/)　 ·　 [Ethan on GitHub](https://github.com/ethanchen7vm)　 ·　 [Contact VerisMetric](mailto:ethan@verismetric.com)
