<script>
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Capsule Shapes: From Medicine Capsules to Pressure Vessels & Submarines | π Calculator Blog</title>
  <meta name="description" content="Explore how capsule volume formulas support accurate design of cylindrical tanks with hemispherical ends in pharmaceuticals, gas storage, and submersibles." />
  <meta property="og:title" content="Capsule Shapes: From Medicine Capsules to Pressure Vessels & Submarines | π Calculator Blog" />
  <meta property="og:description" content="Explore how capsule volume formulas support accurate design of cylindrical tanks with hemispherical ends in pharmaceuticals, gas storage, and submersibles." />
  <meta property="og:url" content="{base}/blog/posts/post4" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Capsule Shapes: From Medicine Capsules to Pressure Vessels & Submarines</p>
  </div>

  <article class="prose">
    <h1>Capsule Shapes: From Medicine Capsules to Pressure Vessels & Submarines</h1>
    
    <p class="post-meta">Published: March 19, 2026</p>
    
    <p>The capsule shape combines a cylinder with two hemispherical caps, creating a geometry that minimizes surface area for a given volume while providing excellent pressure resistance. The volume formula is pi times radius squared times the quantity of four thirds radius plus cylinder height. This configuration appears across scales from tiny pharmaceutical capsules to massive industrial pressure vessels and submarine pressure hulls.</p>
    
    <h2>Pharmaceutical Applications</h2>
    <p>In medicine manufacturing, hard gelatin capsules use this shape for precise dosing of powders or pellets. Accurate volume calculation ensures consistent fill weight, critical for drug efficacy and regulatory compliance. Even small deviations in pi can affect batch-to-batch consistency when production runs reach millions of units daily.</p>
    
    <h2>Industrial Pressure Vessels</h2>
    <p>Gas cylinders, boilers, and compressed air receivers often feature capsule ends to distribute internal pressure evenly and reduce stress concentrations at the junctions. High-precision pi becomes vital when certifying vessels for high-pressure service or calculating safe working limits. For example, in hydrogen storage tanks for fuel cell vehicles, volume precision directly impacts range estimates and safety margins.</p>
    
    <h2>Marine and Subsea Use</h2>
    <p>Submarine pressure hulls and deep-sea instrument pods frequently employ capsule geometry for its strength-to-weight advantages. The hemispherical ends handle compressive forces from external water pressure better than flat or conical closures. Precise volume computation determines buoyancy, ballast requirements, and internal habitable space in crewed submersibles. In offshore oil and gas, similar shapes appear in underwater manifolds and control pods where reliability under extreme depth is non-negotiable.</p>
    
    <p>At large scales, using pi truncated to fewer decimals can introduce measurable errors in displacement or material thickness requirements. Forty-one decimal places provide engineers with confidence that calculated volumes align closely with physical prototypes and finite element validations.</p>
    
    <h2>FAQ</h2>
    <details>
      <summary>Why hemispheres instead of flat ends?</summary>
      <p>Hemispheres distribute pressure uniformly, eliminating bending stresses that flat plates would experience, which is crucial for thin-walled high-pressure designs.</p>
    </details>
    <details>
      <summary>How does this compare to spherical tanks?</summary>
      <p>Capsules offer more volume for the same diameter while being easier to manufacture and transport than full spheres, though spheres remain optimal for pure pressure containment.</p>
    </details>
    <details>
      <summary>Does wall thickness affect volume?</summary>
      <p>Yes — internal volume calculations must subtract wall thickness; high-precision pi ensures accuracy even after these adjustments.</p>
    </details>
    
    <p class="italic-note">The next article examines annular areas in rings, washers, and flow paths.</p>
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