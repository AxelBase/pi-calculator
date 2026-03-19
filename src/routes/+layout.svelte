<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';

  // --- Svelte 5 State ---
  let isDropdownOpen = $state(false);
  let isDarkMode = $state(false);

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.dataset.bsTheme = isDarkMode ? 'dark' : 'light';
  }

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  // --- Updated Click Outside Action for Svelte 5 ---
  function clickOutside(node: HTMLElement, handler: () => void) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node) && !event.defaultPrevented) {
        handler();
      }
    };

    document.addEventListener('click', handleClick, true);

    return {
      destroy() {
        document.removeEventListener('click', handleClick, true);
      }
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1050;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 35px;" class="logo-anim" />
        <span class="fw-bold fs-4 brand-name d-none d-sm-inline">AxelBase</span>
      </a>

      <div class="position-relative" use:clickOutside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 text-dark border-0 px-3 px-md-4 py-2 rounded-pill shadow-sm"
          onclick={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-md-inline fw-bold">Buy me a Coffee</span>
          <span class="d-md-none fw-bold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown glass mt-2" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" onclick={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" onclick={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" onclick={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" onclick={closeDropdown} class="custom-amount">
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9"
              onclick={closeDropdown}
              class="custom-amount crypto-link"
            >
              <i class="bi bi-currency-bitcoin me-1"></i> Buy via Crypto
            </a>
          </div>
        {/if}
      </div>

      <button class="btn-theme shadow-sm" onclick={toggleTheme} aria-label="Toggle Theme">
        <i class="bi {isDarkMode ? 'bi-sun-fill' : 'bi-moon-stars-fill'}"></i>
      </button>
    </div>

    <ul class="nav d-none d-lg-flex align-items-center gap-2 m-0">
      <li><a class="nav-link-custom" href="{base}/">Home</a></li>
      <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
      <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
      <li class="ms-2">
        <a class="btn btn-dark-custom px-4 rounded-pill" href="{base}/blog">Blog</a>
      </li>
    </ul>
  </nav>
</header>

<!-- svelte-ignore slot_element_deprecated -->
<main style="padding-top: 100px;">
  <slot />
</main>

<footer class="glass border-top py-4 mt-5">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center small text-muted">
    <span>© {new Date().getFullYear()} AxelBase Pi Calculator</span>
    <div class="d-flex gap-4 mt-3 mt-md-0">
      <a href="{base}/privacy" class="hover-brand text-decoration-none">Privacy</a>
      <a href="{base}/terms" class="hover-brand text-decoration-none">Terms</a>
    </div>
  </div>
</footer>

<style>
  .brand-name { color: var(--color-text-main); letter-spacing: -1px; }
  .logo-anim { transition: transform 0.4s ease; }
  .logo-anim:hover { transform: rotate(15deg) scale(1.1); }

  .nav-link-custom { 
    padding: 0.5rem 1rem; 
    color: var(--color-text-muted); 
    font-weight: 600; 
    text-decoration: none;
    transition: color 0.3s;
  }
  .nav-link-custom:hover { color: var(--brand-accent); }

  .bmac-button {
    background: #FFDD00;
    font-size: 0.9rem;
    transition: all 0.3s ease;
    white-space: nowrap;
  }
  .bmac-button:hover {
    background: #ffea00;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(255, 221, 0, 0.3) !important;
  }

  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    width: 240px;
    border-radius: 20px;
    overflow: hidden;
    z-index: 1100;
    padding: 8px;
    border: 1px solid var(--glass-border);
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 15px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 500;
    border-radius: 12px;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(62, 180, 137, 0.1);
    color: var(--brand-accent);
    padding-left: 22px;
  }

  .bmac-dropdown .amount {
    font-weight: 800;
    color: var(--brand-accent);
    font-size: 1rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 700;
    border-top: 1px solid rgba(0,0,0,0.05);
    margin-top: 5px;
    justify-content: center;
    font-size: 0.85rem;
  }

  .btn-theme { 
    background: var(--glass-bg); 
    color: var(--color-text-main); 
    border: 1px solid var(--glass-border); 
    width: 42px; height: 42px; 
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    transition: 0.3s;
  }
  .btn-theme:hover { transform: scale(1.1); }

  .btn-dark-custom { background: var(--brand-green); color: white; border: none; font-weight: 700; }
  .btn-dark-custom:hover { background: var(--brand-accent); }

  .hover-brand:hover { color: var(--brand-accent) !important; }
</style>