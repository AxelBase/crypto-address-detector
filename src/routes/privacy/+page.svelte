<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Crypto Address Detector</title>
  <meta name="description" content="The Crypto Address Detector is fully client-side with no data collection, ensuring complete user privacy." />
  <meta property="og:title" content="Privacy Policy | Crypto Address Detector" />
  <meta property="og:description" content="The Crypto Address Detector is fully client-side with no data collection, ensuring complete user privacy." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: January 05, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Crypto Address Detector</strong>, a free, open-source, client-side web tool designed to identify cryptocurrency blockchains from address strings. This Privacy Policy explains our data practices. We prioritize <em>absolute user privacy</em> through a fully browser-based design. <strong>No personal data is collected, stored, or transmitted</strong> when you use this tool. All detection happens locally on your device, aligning with cryptocurrency principles of decentralization and user control.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>The tool operates without any data gathering. Specifically, we do not collect:</p>
    <ul>
      <li><strong>Personal Information</strong>: No names, emails, IP addresses, or device details.</li>
      <li><strong>Address Data</strong>: Any cryptocurrency addresses you input are processed exclusively in your browser and never sent to servers.</li>
      <li><strong>Usage Analytics</strong>: No tracking of visits, sessions, or interactions.</li>
      <li><strong>Cookies or Trackers</strong>: The site uses no cookies, pixels, or third-party scripts for monitoring.</li>
    </ul>
    <p>This <strong>zero-collection policy</strong> ensures your activities remain private, with no logs or databases involved.</p>

    <h2>3. How the Tool Functions</h2>
    <p>All processing occurs client-side using JavaScript:</p>
    <ul>
      <li><strong>Local Pattern Matching</strong>: Addresses are analyzed against a bundled library of format rules (prefixes, lengths, character sets).</li>
      <li><strong>No Network Requests</strong>: Beyond initial page load, no data leaves your browser.</li>
      <li><strong>Temporary Memory Only</strong>: Input data exists only in browser memory and clears on refresh or close.</li>
    </ul>
    <p>Batch detection and strict mode also run locally, maintaining complete isolation.</p>

    <h2>4. Third-Party Involvement</h2>
    <p>We use minimal external resources (e.g., Bootstrap via CDN for styling), but these do not track users or access input data. No analytics, advertising, or external APIs are integrated.</p>

    <h2>5. Security Considerations</h2>
    <p>Since no data is collected, security risks are minimal. Users should:</p>
    <ul>
      <li>Use updated browsers for latest protections.</li>
      <li>Avoid public networks for sensitive addresses.</li>
      <li>Verify source code on GitHub for transparency.</li>
    </ul>

    <h2>6. Children's Privacy</h2>
    <p>The tool is general-purpose and not directed at children under 13. No data collection means compliance by design.</p>

    <h2>7. International Compliance</h2>
    <p>Our no-collection approach inherently complies with <strong>GDPR</strong>, <strong>CCPA</strong>, and similar regulations worldwide.</p>

    <h2>8. Policy Updates</h2>
    <p>Changes will be posted here with updated effective dates. Continued use constitutes acceptance.</p>

    <h2>9. Contact</h2>
    <p>For questions, open an issue on our GitHub repository.</p>

    <p class="italic-note">We are committed to <strong>uncompromising privacy</strong>—your addresses stay yours alone.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }
  .breadcrumbs a {
    color: var(--accent-secondary);
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
  }
  .breadcrumbs p {
    margin: 0;
  }

  .prose {
    line-height: 1.8;
  }

  .prose .post-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }

  .prose h1, .prose h2 {
    color: var(--accent-secondary);
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .prose h2 {
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--secondary-bg);
    padding-bottom: 0.5rem;
  }

  .prose p {
    color: var(--text-primary);
  }

  .prose ul {
    list-style-type: '→ ';
    padding-left: 1.5rem;
    color: var(--text-primary);
  }
  .prose ul li::marker {
    color: var(--accent-primary);
  }
  .prose ul li {
    padding-left: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--text-secondary);
    text-align: center;
    margin-top: 3rem;
  }
</style>