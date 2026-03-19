<script>
  import { base } from '$app/paths';
  import { calculationsConfig, computePiCalculation } from '$lib/pi-calculations.js';
  import { fade, fly, scale } from 'svelte/transition';

  let selectedType = $state('');
  let accuracyMode = $state('precise');
  let customDecimalsInput = $state(50);
  let inputValues = $state({});
  let result = $state('');
  let errorMsg = $state('');
  let copied = $state(false);

  let selectedConfig = $derived(
    calculationsConfig.find(c => c.id === selectedType) || null
  );

  $effect(() => {
    if (selectedType && selectedConfig) {
      const newInputs = {};
      selectedConfig.inputs.forEach(inp => { newInputs[inp.key] = ''; });
      inputValues = newInputs;
      result = '';
      errorMsg = '';
    }
  });

  function handleCalculate() {
    if (!selectedType) return;
    const places = accuracyMode === 'precise' ? 16 : accuracyMode === 'very' ? 41 : Math.min(92, Math.max(1, parseInt(customDecimalsInput) || 16));
    const res = computePiCalculation(selectedType, inputValues, places);
    if (res.error) { errorMsg = res.error; result = ''; } 
    else { result = res.result; errorMsg = ''; copied = false; }
  }

  async function copyToClipboard() {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    copied = true;
    setTimeout(() => { copied = false; }, 2000);
  }

  function clearAll() {
    selectedType = ''; accuracyMode = 'precise'; inputValues = {}; result = ''; errorMsg = '';
  }
</script>

<svelte:head>
  <title>π Calculator – High-Precision Engineering Calculations</title>
  <meta name="description" content="Client-side π calculator offering 10 essential high-precision formulas (up to 92 decimals) for engineers: spherical caps, tori, frustums, capsules, annuli, sectors, ellipse circumference, and more. Zero data collection, fully offline capable." />
  <meta name="keywords" content="pi calculator, high precision pi, spherical cap volume, torus volume, conical frustum, capsule volume, annulus area, ramanujan ellipse, engineering calculator, decimal.js" />
  
  <meta property="og:title" content="π Calculator – High-Precision Engineering Calculations" />
  <meta property="og:description" content="Browser-based tool for precise π computations in mechanical engineering, aerospace, architecture, and design. Up to 92 decimal places, 100% client-side, no tracking." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" /> <!-- add a real 1200×630 image if you have one -->

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="π Calculator – High-Precision Engineering Calculations" />
  <meta name="twitter:description" content="High-accuracy π formulas for real-world engineering. 16–92 decimals. Fully private & offline." />
</svelte:head>

<div class="container py-5">
  <div class="row justify-content-center">
    <div class="col-xl-8 col-lg-10">
      
      <div class="text-center mb-5" in:fade={{ duration: 1000 }}>
        <h1 class="display-3 fw-bold mb-3" style="letter-spacing: -2px;">Pi Intelligence</h1>
        <p class="lead opacity-75">Professional real-world mathematical utility by AxelBase.</p>
      </div>

      <div class="glass glass-card p-4 p-md-5" in:fly={{ y: 30, duration: 800 }}>
        <div class="mb-5">
          <!-- svelte-ignore a11y_label_has_associated_control -->
          <label class="form-label small fw-bold text-uppercase opacity-50 mb-3">01. Select Formula</label>
          <select class="form-select form-select-lg" bind:value={selectedType}>
            <option value="" disabled>Choose a calculation...</option>
            {#each calculationsConfig as calc}
              <option value={calc.id}>{calc.name}</option>
            {/each}
          </select>
        </div>

        {#if selectedType}
          <div transition:fade>
            <div class="row g-4 mb-5">
              <div class="col-md-6">
                <!-- svelte-ignore a11y_label_has_associated_control -->
                <label class="form-label small fw-bold text-uppercase opacity-50 mb-3">02. Precision</label>
                <select class="form-select" bind:value={accuracyMode}>
                  <option value="precise">Standard (16 places)</option>
                  <option value="very">Scientific (41 places)</option>
                  <option value="custom">Custom</option>
                </select>
                {#if accuracyMode === 'custom'}
                  <input type="number" class="form-control mt-2" bind:value={customDecimalsInput} min="1" max="92">
                {/if}
              </div>

              <div class="col-md-6">
                <!-- svelte-ignore a11y_label_has_associated_control -->
                <label class="form-label small fw-bold text-uppercase opacity-50 mb-3">03. Dimensions</label>
                {#if selectedConfig}
                  {#each selectedConfig.inputs as inp}
                    <input type="number" class="form-control mb-2" bind:value={inputValues[inp.key]} placeholder={inp.label}>
                  {/each}
                {/if}
              </div>
            </div>

            <div class="d-flex gap-3">
              <button class="btn btn-outline-secondary px-5 py-3" onclick={clearAll}>Reset</button>
              <button class="btn btn-dark-custom flex-grow-1 py-3 fs-5" onclick={handleCalculate}>Calculate Result</button>
            </div>
          </div>
        {/if}

        {#if errorMsg}
          <div class="alert alert-danger mt-4 rounded-4" transition:scale>{errorMsg}</div>
        {/if}

        {#if result}
          <div class="mt-5 pt-5 border-top" transition:fly={{ y: 20 }}>
            <div class="result-display p-4 text-center rounded-5 glass mb-3">
               <div class="small text-uppercase opacity-50 mb-2">Final Output</div>
               <div class="fs-1 fw-bold text-break font-monospace">{result}</div>
            </div>
            <button class="btn w-100 py-3 {copied ? 'btn-success' : 'btn-dark'}" onclick={copyToClipboard}>
              {copied ? '✓ Result Copied' : 'Copy to Clipboard'}
            </button>
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>

<section id="about" class="container py-5 mt-5">
  <div class="glass-card glass p-5 text-center">
    <h2 class="fw-bold mb-4">About the π Calculator</h2>
    <p class="lead opacity-75 mx-auto mb-4" style="max-width: 800px;">
      The π Calculator is a lightweight, fully client-side web utility designed for engineers, architects, physicists, students, and professionals who need reliable, high-precision results for complex geometric calculations involving the constant π.
    </p>

    <p class="opacity-75 mx-auto mb-4" style="max-width: 800px; text-align: left;">
      Unlike basic calculators that truncate π early or rely on low-precision floating-point arithmetic, this tool uses the Decimal.js library to deliver π to your chosen accuracy: 16 decimals (Precise), 41 decimals (Very Precise), or up to 92 decimals (Custom). Every formula is implemented with extra guard digits during computation to minimize rounding errors, then rounded exactly to your selected precision on output.
    </p>

    <p class="opacity-75 mx-auto mb-4" style="max-width: 800px; text-align: left;">
      We deliberately selected ten calculations that strike a balance: they are among the <strong>most frequently used</strong> non-trivial formulas in real-world engineering and design, yet they require more than just basic circle area or circumference. These include spherical cap volume & surface area (tank heads, domes, pressure vessels), torus volume & surface (pipes, tires, toroidal tanks, rotating habitats), conical frustum volume (hoppers, nozzles, reducers), capsule volume (gas cylinders, submersible hulls, medicine capsules), annulus area (gaskets, annular ducts, bearings), circular sector area & arc length (gear teeth, fan blades, radar sweeps), and Ramanujan’s high-accuracy ellipse circumference approximation (oval ducts, elliptical beams, cam profiles).
    </p>

    <p class="opacity-75 mx-auto mb-4" style="max-width: 800px; text-align: left;">
      All processing happens <strong>exclusively in your browser</strong>. No data is sent to any server, no inputs are logged, and no analytics are collected. This makes the tool suitable for sensitive projects where data privacy is paramount. The application is built with SvelteKit, compiled to static files, and hosted on GitHub Pages — ensuring fast loading, zero server costs, and maximum reliability.
    </p>

    <p class="opacity-75 mx-auto mb-4" style="max-width: 800px; text-align: left;">
      Our goal is simple: provide professionals with a trustworthy, instant-access reference calculator that eliminates the doubt introduced by insufficient decimal places in everyday tools. Whether you're sizing a pressure vessel, estimating insulation for an oval duct, modeling artificial-gravity habitats, or verifying finite-element inputs, this utility delivers results you can confidently carry forward into design reviews, procurement, fabrication, and certification.
    </p>

    <p class="opacity-75 mx-auto" style="max-width: 800px; text-align: left;">
      <em>Precision matters — especially when tolerances are measured in microns and materials cost thousands per kilogram.</em>
    </p>
  </div>
</section>

<section id="how-to" class="container py-5">
  <h2 class="text-center fw-bold mb-5">How to Use the π Calculator</h2>
  <div class="row g-4">
    <div class="col-md-4">
      <div class="glass glass-card p-4 h-100">
        <h4 class="mb-3">1. Select a Calculation</h4>
        <p class="opacity-75">
          Start by choosing one of the ten available formulas from the top dropdown. The list includes the most commonly needed complex π calculations in mechanical engineering, aerospace, architecture, fluid systems, and manufacturing — spherical caps, tori, frustums, capsules, annuli, sectors/arcs, and ellipse circumference (Ramanujan approximation).
        </p>
        <p class="opacity-75">
          As soon as you select a formula, the input fields below automatically adapt to show exactly the parameters required (usually 2–3 numeric values such as radii, heights, angles, or semi-axes). All fields accept decimal or scientific notation.
        </p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="glass glass-card p-4 h-100">
        <h4 class="mb-3">2. Choose Your Precision Level</h4>
        <p class="opacity-75">
          Next, select the desired accuracy from the second dropdown (enabled only after choosing a calculation):
        </p>
        <ul class="opacity-75 ps-4">
          <li><strong>Precise</strong> — π to 16 decimal places (sufficient for most everyday engineering work)</li>
          <li><strong>Very Precise</strong> — π to 41 decimal places (ideal for high-tolerance manufacturing, certification, or large-scale structures)</li>
          <li><strong>Custom</strong> — enter any number between 1 and 92 decimal places</li>
        </ul>
        <p class="opacity-75 mt-3">
          The tool automatically generates π to slightly more digits internally to protect against intermediate rounding errors, then returns the final result rounded exactly to your chosen precision.
        </p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="glass glass-card p-4 h-100">
        <h4 class="mb-3">3. Enter Values & Calculate</h4>
        <p class="opacity-75">
          Fill in the required measurements (e.g., radius, height, angle in degrees). All inputs are validated for positive numeric values. Click <strong>Calculate</strong> to see the result displayed in large, monospaced font.
        </p>
        <p class="opacity-75">
          Use the <strong>Copy to Clipboard</strong> button to quickly transfer the full-precision result into spreadsheets, CAD notes, reports, or emails. The <strong>Clear All</strong> button resets everything when you're ready for the next calculation.
        </p>
        <p class="opacity-75 mt-3">
          No registration, no installation, no internet required after the page loads — everything runs locally in your browser for instant, private, and repeatable results.
        </p>
      </div>
    </div>
  </div>

  <div class="text-center mt-5 opacity-75">
    <p><em>Tip:</em> For best results in critical applications, cross-check with established reference software or hand calculations using the same precision level.</p>
  </div>
</section>

<section id="faq" class="container py-5 mb-5">
  <div class="glass glass-card p-5">
    <h2 class="fw-bold mb-5 text-center">Frequently Asked Questions</h2>

    <div class="accordion accordion-flush opacity-75" id="faqAccordion">

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
            How accurate are the results?
          </button>
        </h2>
        <div id="faq1" class="accordion-collapse collapse show">
          <div class="accordion-body">
            Results are computed using Decimal.js with configurable precision: 16 decimals (Precise), 41 decimals (Very Precise), or up to 92 decimals (Custom). Internal calculations use extra guard digits to reduce rounding errors before final rounding. This level of precision exceeds most engineering handbooks and is suitable for high-tolerance applications such as pressure vessel certification, aerospace components, or large-scale architectural elements.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
            Is my data private and secure?
          </button>
        </h2>
        <div id="faq2" class="accordion-collapse collapse">
          <div class="accordion-body">
            Yes — 100%. The calculator is fully client-side and static. No inputs, no results, and no usage metrics are ever sent to any server. There are no cookies, no analytics, no tracking pixels, and no backend. Your calculations remain exclusively on your device.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
            Can I use the results in professional work?
          </button>
        </h2>
        <div id="faq3" class="accordion-collapse collapse">
          <div class="accordion-body">
            Yes, but always verify independently. While the math is implemented correctly and uses high-precision arithmetic, the tool carries no formal certification. For safety-critical, regulated, or high-value projects (e.g., structural, aerospace, pressure systems), cross-check outputs against validated software, standards, or qualified engineers.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
            Why only these ten calculations?
          </button>
        </h2>
        <div id="faq4" class="accordion-collapse collapse">
          <div class="accordion-body">
            We focused on the most frequently requested complex π formulas in real engineering practice while avoiding trivial cases (e.g., basic circle area) and obscure academic ones. These ten appear regularly in tank design, piping, rotating machinery, nozzles, seals, gears, fans, ducts, and conceptual structures — exactly where high-precision π makes a meaningful difference.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
            Does it work offline?
          </button>
        </h2>
        <div id="faq5" class="accordion-collapse collapse">
          <div class="accordion-body">
            Yes — after the initial page load, the entire application (including Bootstrap CSS and Decimal.js) runs locally. You can use it offline or in low-connectivity environments without any loss of functionality.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq6">
            Can I request new formulas?
          </button>
        </h2>
        <div id="faq6" class="accordion-collapse collapse">
          <div class="accordion-body">
            Suggestions are welcome via the GitHub repository issues. We prioritize additions that are widely used in industry, require non-trivial π precision, and keep user input minimal (2–4 fields max).
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<style>
  .btn-dark-custom { background: var(--brand-green); color: white; border: none; }
  .result-display { color: var(--brand-accent); }
</style>