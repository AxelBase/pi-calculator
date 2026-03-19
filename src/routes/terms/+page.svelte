<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | π Calculator</title>
  <meta name="description" content="Terms of use for the π Calculator – a free, client-side, high-precision π computation tool." />
  <meta property="og:title" content="Terms and Conditions | π Calculator" />
  <meta property="og:description" content="Terms of use for the π Calculator – a free, client-side, high-precision π computation tool." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container py-5">
  <div class="row justify-content-center">
    <div class="col-lg-9">
      <article class="prose">
        <h1>Terms and Conditions</h1>

        <p class="post-meta">Effective Date: March 19, 2026</p>

        <h2>1. Acceptance of Terms</h2>
        <p>By accessing or using the <strong>π Calculator</strong> (the “Service”), you agree to be bound by these Terms and Conditions (“Terms”). If you do not agree, you must not use the Service. These Terms apply to all visitors, users, and others who access or use the tool.</p>

        <h2>2. Description of Service</h2>
        <p>The π Calculator is a free, open-source, static web application that performs high-precision calculations involving π (e.g., spherical cap volumes, torus areas, frustum capacities, etc.) entirely within the user’s browser using JavaScript and the Decimal.js library. No account creation, login, or data submission is required or possible.</p>

        <h2>3. License to Use</h2>
        <p>We grant you a limited, non-exclusive, non-transferable, revocable license to use the Service for personal, educational, or professional non-commercial purposes, subject to these Terms. You may not:</p>
        <ul>
          <li>Modify, reverse-engineer, decompile, or attempt to extract source code (except where source is already public on GitHub).</li>
          <li>Use the Service for any illegal purpose or in violation of any applicable law.</li>
          <li>Remove or obscure any copyright, trademark, or other proprietary notices.</li>
          <li>Distribute modified versions as your own without clear attribution to the original project.</li>
        </ul>

        <h2>4. Accuracy & Reliability Disclaimer</h2>
        <p>The Service provides mathematical computations using high-precision arithmetic, but <strong>results are provided “as is” without warranty of any kind</strong>. We do not guarantee accuracy, completeness, or fitness for any particular purpose — especially in safety-critical, life-dependent, or regulated applications (e.g., structural engineering, aerospace, medical devices). Always verify results with qualified professionals and established reference standards before use in design, manufacturing, or certification processes.</p>

        <h2>5. Limitation of Liability</h2>
        <p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of (or inability to use) the Service, even if advised of the possibility of such damages. This includes, but is not limited to, errors in calculations, loss of data, or decisions made based on output.</p>

        <h2>6. No Data Collection</h2>
        <p>As stated in our <a href="{base}/privacy">Privacy Policy</a>, we collect no personal data. You acknowledge that all input and output remain under your sole control on your device.</p>

        <h2>7. Intellectual Property</h2>
        <p>The design, layout, and original code (where not using third-party open-source libraries) are © 2026 the project maintainer. Third-party libraries (Bootstrap, Decimal.js) retain their own licenses. You may fork and contribute via the public GitHub repository under its license terms.</p>

        <h2>8. Changes to Terms</h2>
        <p>We may update these Terms at any time. The new version will be posted here with an updated effective date. Your continued use after changes constitutes acceptance.</p>

        <h2>9. Governing Law</h2>
        <p>These Terms are governed by the laws of the jurisdiction where the maintainer resides, without regard to conflict of law principles.</p>

        <h2>10. Contact</h2>
        <p>Questions about these Terms should be directed through the GitHub repository issues or contact channels listed in the footer/About page.</p>

        <p class="italic-note">Use responsibly — high precision does not replace professional engineering judgment.</p>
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
  .prose a {
    color: #0d6efd;
    text-decoration: underline;
  }
</style>