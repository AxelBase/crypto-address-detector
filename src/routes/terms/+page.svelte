<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Crypto Address Detector</title>
  <meta name="description" content="Terms of use for the Crypto Address Detector, a free client-side cryptocurrency address identification tool." />
  <meta property="og:title" content="Terms and Conditions | Crypto Address Detector" />
  <meta property="og:description" content="Terms of use for the Crypto Address Detector, a free client-side cryptocurrency address identification tool." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: January 05, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Crypto Address Detector</strong> (the "Tool"), you agree to these Terms and Conditions. This free, open-source web utility identifies potential cryptocurrency blockchains from address formats. If you disagree, please do not use the Tool.</p>

    <h2>2. Description of Service</h2>
    <p>The Tool provides client-side detection of cryptocurrency addresses using pattern matching (prefixes, lengths, encodings like Base58, Bech32, Hex). It supports batch input and confidence levels. <em>All processing occurs in your browser</em>—no data is transmitted.</p>

    <h2>3. No Warranties</h2>
    <p>The Tool is provided <strong>"as is"</strong> without warranties. We do not guarantee:</p>
    <ul>
      <li>Accuracy of detections (format-based only, not on-chain validation).</li>
      <li>Support for all cryptocurrencies or future formats.</li>
      <li>Uninterrupted availability.</li>
      <li>Suitability for financial decisions.</li>
    </ul>
    <p>Detection relies on public format rules and may produce false positives or miss new chains.</p>

    <h2>4. User Responsibilities</h2>
    <p>You agree to:</p>
    <ul>
      <li>Use the Tool lawfully.</li>
      <li>Not input malicious data or attempt to overload.</li>
      <li>Verify results independently for critical uses.</li>
    </ul>
    <p>You are responsible for addresses entered and any actions taken based on output.</p>

    <h2>5. Limitation of Liability</h2>
    <p>We shall not be liable for damages arising from use, including losses from incorrect detections or reliance on results. The Tool is informational only—not financial advice.</p>

    <h2>6. Intellectual Property</h2>
    <p>The Tool is open-source under a permissive license (view on GitHub). You may fork or modify, but attribute original work.</p>

    <h2>7. Prohibited Uses</h2>
    <p>Do not use the Tool for illegal activities, spam, or reverse-engineering to harm privacy.</p>

    <h2>8. Modifications</h2>
    <p>We may update the Tool or Terms without notice. Continued use implies acceptance.</p>

    <h2>9. Governing Law</h2>
    <p>These Terms are governed by laws of the jurisdiction where hosted, without regard to conflict principles.</p>

    <h2>10. Contact</h2>
    <p>For questions, open a GitHub issue.</p>

    <p class="italic-note">Thank you for using the <strong>Crypto Address Detector</strong> responsibly.</p>
  </article>
</div>

<style>
  /* Same styles as Privacy Policy */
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