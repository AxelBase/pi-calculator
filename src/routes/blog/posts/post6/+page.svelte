<script>
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Sector & Arc Formulas in Gears, Fans, and Radar Sweeps | π Calculator Blog</title>
  <meta name="description" content="How circular sector area and arc length formulas drive gear tooth design, fan blade sectors, and radar sweep calculations." />
  <meta property="og:title" content="Sector & Arc Formulas in Gears, Fans, and Radar Sweeps | π Calculator Blog" />
  <meta property="og:description" content="How circular sector area and arc length formulas drive gear tooth design, fan blade sectors, and radar sweep calculations." />
  <meta property="og:url" content="{base}/blog/posts/post6" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Sector & Arc Formulas in Gears, Fans, and Radar Sweeps</p>
  </div>

  <article class="prose">
    <h1>Sector & Arc Formulas in Gears, Fans, and Radar Sweeps</h1>
    
    <p class="post-meta">Published: March 19, 2026</p>
    
    <p>A circular sector is a pie-shaped portion of a circle defined by a central angle. Sector area is theta over three hundred sixty times pi times radius squared in degrees, or half radius squared times theta in radians. Arc length is theta over three hundred sixty times two pi times radius, or simply radius times theta in radians. These formulas underpin designs involving angular divisions and curved paths.</p>
    
    <h2>Gear and Sprocket Design</h2>
    <p>Gear tooth profiles often approximate involute curves over small angular sectors. Precise sector area helps calculate material removed during hobbing or shaping, affecting weight, balance, and strength. In large industrial gears for wind turbines or mining equipment, accurate arc length ensures proper pitch circle diameter and tooth spacing, preventing misalignment or excessive wear.</p>
    
    <h2>Fan and Impeller Blades</h2>
    <p>Axial and centrifugal fans divide the impeller into multiple sectors. Sector area determines airflow passage and blade loading, while arc length influences tip speed and noise characteristics. High-precision pi is critical when optimizing blade count and angle for efficiency in HVAC systems, aircraft engines, or wind tunnel models.</p>
    
    <h2>Radar and Antenna Applications</h2>
    <p>Rotating radar antennas sweep circular sectors to map surroundings. Arc length calculations define sweep range at given distances, while sector area relates to illuminated volume or power density. In phased-array systems, precise angular divisions ensure beam steering accuracy. Similar principles apply to searchlights, laser scanners, and acoustic arrays where coverage overlap must be minimized.</p>
    
    <p>At high radii or fine angular resolutions, truncated pi causes cumulative errors in length or area, impacting calibration, range accuracy, or structural fatigue predictions. Forty-one decimal places maintain consistency across simulation, manufacturing, and field testing.</p>
    
    <h2>FAQ</h2>
    <details>
      <summary>Degrees or radians – which is better?</summary>
      <p>Radians simplify formulas and reduce conversion errors, especially in programming or analytical derivations.</p>
    </details>
    <details>
      <summary>Do these formulas assume perfect circles?</summary>
      <p>Yes — deviations from circularity require sector approximations or numerical integration.</p>
    </details>
    <details>
      <summary>Are sectors used in architecture?</summary>
      <p>Yes — curved facades, rotundas, and fan-vaulted ceilings often calculate material or lighting based on sector geometry.</p>
    </details>
    
    <p class="italic-note">Final post covers ellipse approximations for non-circular ducts and profiles.</p>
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

  .prose h1, .prose h2{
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

  .prose details {
    background: var(--secondary-bg);
    border: 1px solid var(--border-color);
    border-radius: 6px;
    padding: 1rem;
    margin-bottom: 1rem;
    transition: background-color 0.2s ease;
  }

  .prose details[open] {
    background-color: var(--card-bg);
  }

  .prose summary {
    cursor: pointer;
    font-weight: 600;
    color: var(--accent-secondary);
    list-style: none;
  }

  .prose summary::-webkit-details-marker {
    display: none;
  }

  .prose summary::before {
    content: '+';
    margin-right: 0.75rem;
    color: var(--accent-primary);
    font-weight: bold;
    display: inline-block;
    transition: transform 0.2s ease;
  }

  .prose details[open] summary::before {
    transform: rotate(45deg);
  }

  .prose details p {
    margin-top: 1rem;
    padding-left: 1.5rem;
    border-left: 2px solid var(--accent-primary);
    color: var(--text-secondary);
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--text-secondary);
    text-align: center;
    margin-top: 3rem;
  }
</style>