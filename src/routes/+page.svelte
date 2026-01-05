<script lang="ts">
  import { detectBatch } from '$lib/detector';
  import type { DetectionResult } from '$lib/detector';
  import { fly, fade } from 'svelte/transition';
  import { writable } from 'svelte/store';

  let batchInput = "";
  let strictMode = false;

  type AddressResult = {
    address: string;
    results: DetectionResult[];
  };

  const detectionResults = writable<AddressResult[]>([]);
  let timeout: number;

  function handleInput() {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      const addresses = batchInput
        .split("\n")
        .map((a) => a.trim())
        .filter((a) => a.length > 0);

      detectionResults.set(detectBatch(addresses, strictMode));
    }, 200);
  }

  $: batchInput, strictMode, handleInput();
</script>

<svelte:head>
  <title>Crypto Address Detector | Free Client-Side Blockchain Identifier</title>
  <meta name="description" content="Instantly detect cryptocurrency blockchains from addresses—Bitcoin, Ethereum, Solana, and more. 100% private, real-time batch detection with confidence levels." />
  <meta name="keywords" content="crypto address detector, blockchain identifier, bitcoin address check, ethereum validator, solana address format, bech32 base58 hex detection" />
  <meta name="robots" content="index, follow" />
  <meta property="og:title" content="Crypto Address Detector - Free Privacy-Focused Tool" />
  <meta property="og:description" content="Identify cryptocurrency networks from addresses instantly in your browser—no data sent, supports batch input and strict mode." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://jwt-viz.vercel.app/" />
  <meta property="og:image" content="https://jwt-viz.vercel.app/AxelLab-Logo1.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Crypto Address Detector" />
  <meta name="twitter:description" content="Free tool to detect blockchain from crypto addresses—fully client-side and private." />
</svelte:head>

<div class="container py-5">
  <div class="row justify-content-center text-center mb-5" in:fade>
    <div class="col-lg-8">
      <h1 class="display-4 fw-bold mb-3" style="color: var(--brand-color)">Crypto Address Detector</h1>
      <p class="lead text-muted">
        Instantly identify blockchain networks and address formats with clinical precision.
      </p>
    </div>
  </div>

  <div class="row justify-content-center">
    <div class="col-lg-8">
      <div class="card p-4 mb-5">
        <div class="d-flex justify-content-end mb-3">
          <div class="form-check form-switch">
            <input class="form-check-input" type="checkbox" bind:checked={strictMode} id="strictModeToggle" />
            <label class="form-check-label fw-medium" for="strictModeToggle">Strict Checksum</label>
          </div>
        </div>

        <textarea
          class="form-control mb-0"
          rows="5"
          placeholder="Paste your addresses here (one per line)..."
          bind:value={batchInput}
        ></textarea>
      </div>

      <div class="detection-results">
        {#each $detectionResults as item (item.address)}
          <div class="card mb-4 overflow-hidden" in:fly={{ y: 30, duration: 500 }}>
            <div class="card-header bg-white border-0 pt-4 px-4">
              <code class="p-2 rounded" style="background: var(--brand-light); color: var(--brand-color); word-break: break-all;">
                {item.address}
              </code>
            </div>
            <div class="card-body px-4 pb-4">
              {#if item.results.length === 0}
                <div class="text-danger fw-bold">No matching chain found.</div>
              {:else}
                {#each item.results as res}
                  <div class="d-flex justify-content-between align-items-center p-3 rounded-4 mb-2" style="background: #fafafa">
                    <div>
                      <div class="fw-bold fs-5">{res.name} <span class="text-muted small">({res.ticker})</span></div>
                      <div class="small text-secondary">{res.format}</div>
                    </div>
                    <span class="badge rounded-pill px-3 py-2" 
                      style="background: {res.confidence === 'Exact match' ? '#922B3E' : '#6c757d'}">
                      {res.confidence}
                    </span>
                  </div>
                {/each}
              {/if}
            </div>
          </div>
        {/each}
      </div>

      {#if !batchInput}
        <div class="text-center py-5 opacity-50" in:fade>
          <div class="display-1">📥</div>
          <p class="fs-4">Waiting for input...</p>
        </div>
      {/if}
    </div>
  </div>

  <hr class="my-5 opacity-10">

<section id="about" class="py-5 bg-light">
  <div class="container">
    <h2 class="fw-bold mb-4 text-center" style="color: var(--brand-color)">About Crypto Address Detector</h2>
    <div class="row justify-content-center">
      <div class="col-lg-10">
        <p class="lead text-center text-muted mb-5">A free, open-source, privacy-focused web utility for identifying cryptocurrency blockchains from address strings—entirely client-side with no data collection.</p>
        
        <p>The Crypto Address Detector is a lightweight, stateless single-page application built to help users quickly determine which blockchain a cryptocurrency address belongs to. By analyzing publicly known format rules—such as prefixes, lengths, character sets, and encoding schemes like Base58, Bech32, and hexadecimal—the tool provides instant detection without sending any data to servers. This design ensures complete user privacy, as all processing occurs directly in your browser.</p>
        
        <p>Cryptocurrency addresses are unique identifiers on their respective blockchains, often encoding network-specific information through strict formatting conventions. Bitcoin addresses, for example, may start with '1', '3', or 'bc1', while Ethereum and EVM-compatible chains always begin with '0x' followed by 40 hexadecimal characters. Solana uses Base58-encoded strings typically 43-44 characters long, and Cosmos ecosystem chains employ Bech32 with prefixes like 'cosmos1' or 'osmo1'. These distinctive patterns allow reliable identification across hundreds of networks.</p>
        
        <p>The tool supports batch input, enabling users to paste multiple addresses (one per line) for simultaneous analysis. Real-time debounced processing delivers results as you type, with fly-in animations for clear visual feedback. Detection returns all possible matches, ranked by confidence levels: Exact match (where strict checksum validation succeeds), Format match (structural compliance), and Ecosystem match (broader family identification, e.g., Cosmos SDK chains).</p>
        
        <p>Strict mode enhances reliability by applying available checksum checks, though client-side limitations mean full validation isn't feasible for all encodings without compromising the tool's lightweight nature. This balance prioritizes broad coverage—aiming for patterns from major and minor chains including Bitcoin, Litecoin, Dogecoin, Ethereum, Solana, Cardano, Ripple, Stellar, and many Cosmos variants—while maintaining sub-50ms performance on modern devices.</p>
        
        <p>Privacy is fundamental: no analytics, cookies, or external API calls beyond initial page load. The application is fully static, deployable on platforms like GitHub Pages, with no backend required. Open-source code encourages community contributions for expanding pattern coverage, currently supporting key networks with plans for extensive growth.</p>
        
        <p>Ideal for cryptocurrency users verifying recipient addresses, developers testing wallet integrations, explorers checking transaction details, or anyone curious about blockchain identifiers, the tool promotes safe practices by highlighting potential ambiguities and unknown formats gracefully.</p>
        
        <p>In a landscape with thousands of cryptocurrencies, many sharing similar encoding schemes, accurate format-based detection reduces risks of sending funds to incompatible networks. By empowering users with transparent, local analysis, the Crypto Address Detector aligns with decentralization principles—putting control and privacy back in your hands.</p>
        
        <p class="text-center mt-5"><em>Empowering secure, informed cryptocurrency interactions through fast, private address identification.</em></p>
      </div>
    </div>
  </div>
</section>
<section id="how-to-use" class="py-5">
  <div class="container">
    <h2 class="fw-bold mb-5 text-center" style="color: var(--brand-color)">How to Use Crypto Address Detector</h2>
    
    <div class="row g-5 align-items-center mb-5">
        <p class="lead">Using the Crypto Address Detector is straightforward and intuitive. Follow these steps for instant blockchain identification.</p>
        
        <ol class="list-group list-group-numbered">
          <li class="list-group-item"><strong>Copy the Address</strong>: Obtain the cryptocurrency address from your wallet, exchange, or transaction details. Ensure accuracy to avoid transcription errors.</li>
          <li class="list-group-item"><strong>Paste into the Input Field</strong>: Click the large textarea and paste one or more addresses (one per line for batch processing). The tool supports unlimited lines within reasonable browser limits.</li>
          <li class="list-group-item"><strong>Enable Strict Mode (Optional)</strong>: Toggle the switch for enhanced checksum validation where supported. This increases confidence for legacy formats but may not apply to all chains.</li>
          <li class="list-group-item"><strong>View Real-Time Results</strong>: Detection begins automatically with a 200ms debounce for smooth performance. Results appear as animated cards below the input.</li>
        </ol>
      </div>
    </div>
    
    <h4 class="mt-5">Interpreting Results</h4>
    <p>Each address displays in its own card with detected chains listed. Multiple matches appear when formats overlap, helping identify ambiguities. Confidence badges indicate reliability:</p>
    <ul>
      <li><strong>Exact Match (Green)</strong>: Highest confidence—passes format and available checksum checks in strict mode.</li>
      <li><strong>Format Match (Yellow)</strong>: Strong assurance—conforms perfectly to prefix, length, and character set rules.</li>
      <li><strong>Ecosystem Match (Blue)</strong>: Broader identification, useful for shared schemes like Cosmos chains.</li>
    </ul>
    
    <p>Unknown addresses show clear warnings. Always double-check results for critical transactions, as format matching cannot guarantee on-chain validity or funds existence.</p>
    
    <h4 class="mt-5">Best Practices</h4>
    <p>To maximize safety and accuracy:</p>
    <ul>
      <li>Verify addresses from trusted sources before sending funds.</li>
      <li>Use batch mode for checking recipient lists from exchanges or airdrops.</li>
      <li>Combine with blockchain explorers for transaction history confirmation.</li>
      <li>Avoid relying solely on detection for high-value transfers—cross-reference multiple tools.</li>
      <li>Copy addresses directly rather than typing manually to prevent errors.</li>
    </ul>
    
    <p>The tool excels at rapid format analysis across diverse networks, reducing risks from mismatched chains. For example, confusing a Bitcoin address with a Bitcoin Cash fork could result in lost funds—quick detection prevents such mistakes.</p>
    
    <p>Performance remains excellent even with dozens of addresses, thanks to optimized regular expressions and local execution. No data leaves your device, making it ideal for sensitive verifications.</p>
    
    <p class="text-center mt-5"><em>Simple, fast, and private—detect blockchain types in seconds with confidence.</em></p>
</section>
<section id="faq" class="py-5 bg-light">
  <div class="container">
    <h2 class="fw-bold mb-5 text-center" style="color: var(--brand-color)">Frequently Asked Questions</h2>
    
    <div class="accordion" id="faqAccordion">
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
            Is the Crypto Address Detector completely free?
          </button>
        </h2>
        <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Yes, the tool is 100% free and open-source. There are no premiums, subscriptions, or hidden fees. It's maintained as a community resource for safe cryptocurrency interactions.
          </div>
        </div>
      </div>
      
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
            Does it send my addresses to any server?
          </button>
        </h2>
        <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Absolutely not. All detection runs entirely in your browser—no data transmission occurs. This privacy-first design ensures your addresses remain private.
          </div>
        </div>
      </div>
      
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
            How accurate is the detection?
          </button>
        </h2>
        <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Highly accurate for format matching on supported chains. Confidence levels help assess reliability. However, it's not on-chain validation—always confirm critical transactions separately.
          </div>
        </div>
      </div>
      
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
            What does Strict Mode do?
          </button>
        </h2>
        <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Strict Mode enables additional checksum checks where feasible client-side, potentially upgrading matches to "Exact." It's useful for legacy formats but limited by bundle size constraints.
          </div>
        </div>
      </div>
      
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
            Why might an address show multiple matches?
          </button>
        </h2>
        <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Some chains share encoding schemes (e.g., Cosmos ecosystem). The tool transparently shows all possibilities to avoid false certainty.
          </div>
        </div>
      </div>
      
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq6">
            Can it detect all cryptocurrencies?
          </button>
        </h2>
        <div id="faq6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            It covers major networks and many others through extensible patterns. New or niche chains may appear unknown until added—contributions welcome via GitHub.
          </div>
        </div>
      </div>
      
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq7">
            Is this tool safe for sensitive addresses?
          </button>
        </h2>
        <div id="faq7" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Yes—pure client-side execution means no exposure. Use on trusted devices and networks for maximum security.
          </div>
        </div>
      </div>
      
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq8">
            How can I contribute or report issues?
          </button>
        </h2>
        <div id="faq8" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            The project is open-source on GitHub. Submit pull requests for new patterns or open issues for bugs/suggestions.
          </div>
        </div>
      </div>
    </div>
    
    <p class="text-center mt-5 text-muted">Still have questions? Check our blog posts for in-depth technical explanations.</p>
  </div>
</section>
</div>