<script lang="ts">
  import "../app.css";
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';

  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="custom-navbar sticky-top">
  <nav class="container d-flex justify-content-between align-items-center py-3">
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 42px;" class="me-2 logo-anim" />
        <span class="brand-text">AxelBase</span>
      </a>

      <div class="position-relative ms-3" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2"
          on:click={toggleDropdown}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="fw-bold">Buy me a Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown" transition:fly={{ y: 15, duration: 300 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> <span>One Coffee</span>
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> <span>Two Coffees</span>
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> <span>Three Coffees</span>
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>
            <a href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase" on:click={closeDropdown} class="custom-amount crypto">
              Buy via Crypto (BTC)
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="d-none d-lg-flex align-items-center gap-4 m-0 list-unstyled">
      <li><a class="nav-link-fancy" href="{base}/">Home</a></li>
      <li><a class="nav-link-fancy" href="{base}/#about">About</a></li>
      <li><a class="nav-link-fancy" href="{base}/#how-to-use">How to Use</a></li>
      <li><a class="nav-link-fancy" href="{base}/#faq">FAQ</a></li>
      <li><a class="nav-link-fancy" href="{base}/blog">Blog</a></li>
    </ul>
  </nav>
</header>

<main>
  <slot />
</main>

<footer class="custom-footer">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center">
    <p class="m-0">© {currentYear} AxelBase Crypto Address Type Detector</p>
    <div class="d-flex gap-4">
      <a href="{base}/privacy" class="footer-link">Privacy Policy</a>
      <a href="{base}/terms" class="footer-link">Terms & Conditions</a>
    </div>
  </div>
</footer>

<style>
  .custom-navbar {
    background: var(--glass-bg);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(146, 43, 62, 0.1);
    z-index: 1050;
  }

  .brand-text {
    font-weight: 700;
    font-size: 1.5rem;
    color: var(--brand-color);
  }

  .logo-anim:hover {
    transform: rotate(15deg) scale(1.1);
    transition: 0.3s ease;
  }

  .nav-link-fancy {
    color: #555;
    font-weight: 600;
    text-decoration: none;
    position: relative;
    transition: color 0.3s ease;
  }

  .nav-link-fancy:after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -4px;
    left: 0;
    background-color: var(--brand-color);
    transition: width 0.3s ease;
  }

  .nav-link-fancy:hover {
    color: var(--brand-color);
  }

  .nav-link-fancy:hover:after {
    width: 100%;
  }

  /* BMAC Styles */
  .bmac-button {
    background: var(--brand-color);
    color: white;
    border: none;
    padding: 8px 18px;
    border-radius: 50px;
    font-size: 0.9rem;
    box-shadow: 0 4px 15px rgba(146, 43, 62, 0.2);
    transition: all 0.3s ease;
  }

  .bmac-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(146, 43, 62, 0.3);
  }

  .bmac-dropdown {
    position: absolute;
    top: 50px;
    left: 0;
    width: 250px;
    background: white;
    border-radius: 20px;
    box-shadow: 0 15px 40px rgba(0,0,0,0.15);
    padding: 10px;
    z-index: 1000;
    overflow: hidden;
  }

  .bmac-dropdown a {
    display: flex;
    justify-content: space-between;
    padding: 12px 15px;
    color: #444;
    text-decoration: none;
    border-radius: 12px;
    transition: 0.2s;
    font-weight: 500;
  }

  .bmac-dropdown a:hover {
    background: var(--brand-light);
    color: var(--brand-color);
  }

  .amount {
    color: var(--brand-color);
    font-weight: 700;
  }

  .custom-amount {
    border-top: 1px solid #eee;
    margin-top: 5px;
    justify-content: center !important;
  }

  .crypto { color: #f7931a !important; }

  /* Footer */
  .custom-footer {
    position: relative;
    bottom: 0;
    width: 100%;
    background: white;
    padding: 20px 0;
    border-top: 1px solid #eee;
    z-index: 1000;
    font-size: 0.9rem;
    color: #777;
  }

  .footer-link {
    text-decoration: none;
    color: #777;
    transition: color 0.3s;
  }

  .footer-link:hover {
    color: var(--brand-color);
  }
</style>