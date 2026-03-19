<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | π Calculator</title>
  <meta name="description" content="Our privacy policy for the π Calculator – a fully client-side tool with zero data collection." />
  <meta property="og:title" content="Privacy Policy | π Calculator" />
  <meta property="og:description" content="Our privacy policy for the π Calculator – a fully client-side tool with zero data collection." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container py-5">
  <div class="row justify-content-center">
    <div class="col-lg-9">
      <article class="prose">
        <h1>Privacy Policy</h1>

        <p class="post-meta">Effective Date: March 19, 2026</p>

        <h2>1. Introduction</h2>
        <p>Welcome to the <strong>π Calculator</strong>, a lightweight, browser-based web utility for performing high-precision calculations involving the mathematical constant π. This tool is developed and hosted as a static site (we, us, our). We are deeply committed to user privacy and operate under a strict <strong>zero-data-collection</strong> model. Because the application runs <strong>entirely in your browser</strong>, we do not — and cannot — collect, store, transmit, or process any personal information from you.</p>

        <h2>2. Information We Do Not Collect</h2>
        <p>Due to the fully client-side nature of the π Calculator, the following types of data are never collected:</p>
        <ul>
          <li><strong>Personal Identifiable Information (PII)</strong>: Names, email addresses, IP addresses, device identifiers, or any other identifying data.</li>
          <li><strong>Input Data</strong>: All numbers, calculation selections, and precision choices you enter remain exclusively in your browser’s memory and are never sent anywhere.</li>
          <li><strong>Usage or Analytics Data</strong>: We do not track page views, session duration, calculation frequency, browser type, operating system, geographic location, or any other behavioral metrics.</li>
          <li><strong>Cookies or Local Identifiers</strong>: No cookies, localStorage items, or session tokens are set by this application.</li>
        </ul>
        <p>Your inputs and results exist only temporarily in your device’s RAM and are lost when you close or refresh the page (unless you manually copy them).</p>

        <h2>3. How the Tool Operates</h2>
        <p>All computations — including high-precision π generation via Decimal.js and execution of the ten selected formulas — occur locally using JavaScript. No requests are made to external servers (except static asset CDNs for Bootstrap CSS, which do not track users). Features such as copy-to-clipboard use the browser’s native Clipboard API. There is no backend, no database, and no logging infrastructure.</p>

        <h2>4. Third-Party Services & CDNs</h2>
        <p>The site loads Bootstrap CSS from a public CDN (jsDelivr) and Decimal.js as a local dependency during build. These resources are static files with no tracking scripts or user-identifying behavior. We do not embed analytics, ads, social plugins, or any other third-party services that could collect data.</p>

        <h2>5. Data Security Considerations</h2>
        <p>Since we collect nothing, there is no risk of data breach from our side. However, we recommend that you:</p>
        <ul>
          <li>Use a modern, up-to-date browser with strong security settings.</li>
          <li>Avoid pasting or sharing calculation results containing sensitive information.</li>
          <li>Be aware that screenshots or manual copies of results leave your device under your control.</li>
        </ul>

        <h2>6. Children’s Privacy</h2>
        <p>The π Calculator is not directed to children under 13 years of age and does not knowingly collect data from anyone under 13. If you are a parent and have concerns, please contact us using the details below.</p>

        <h2>7. Changes to This Policy</h2>
        <p>We may revise this Privacy Policy occasionally to reflect site updates. The effective date will be updated accordingly. Continued use of the tool after changes constitutes acceptance of the revised policy.</p>

        <h2>8. Contact</h2>
        <p>For any questions about this Privacy Policy, please reach out via the GitHub repository issues page linked in the footer or About section.</p>

        <p class="italic-note">Thank you for trusting a truly <strong>privacy-respecting</strong> calculation tool.</p>
      </article>
    </div>
  </div>
</div>

<style>
  .prose {
    line-height: 1.8;
    max-width: 900px;
    margin: 0 auto;
  }
  .prose h1 {
    font-size: 2.8rem;
    margin-bottom: 1rem;
    color: #0d6efd;
  }
  .prose h2 {
    margin-top: 2.5rem;
    font-size: 1.8rem;
    border-bottom: 1px solid #dee2e6;
    padding-bottom: 0.5rem;
    color: #0d6efd;
  }
  .prose p {
    margin-bottom: 1.25rem;
  }
  .prose ul {
    padding-left: 1.5rem;
    margin-bottom: 1.5rem;
  }
  .prose ul li {
    margin-bottom: 0.75rem;
  }
  .prose .post-meta {
    color: #6c757d;
    font-size: 0.95rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid #dee2e6;
    padding-bottom: 1rem;
  }
  .prose .italic-note {
    font-style: italic;
    color: #6c757d;
    text-align: center;
    margin-top: 3rem;
    font-size: 1.1rem;
  }
</style>