<script>
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'Why High-Precision π Matters in Spherical Tank & Dome Design',
      description: 'Explore how spherical cap volume and surface area formulas help engineers accurately size tank heads, pressure vessels, and architectural domes.',
      icon: 'bi- globe-central-southline'
    },
    {
      href: '/blog/posts/post2',
      title: 'Torus Calculations: Pipes, Tires, and Space Habitats',
      description: 'See real-world uses of torus volume and surface area in designing toroidal fuel tanks, pneumatic tires, and cooling coils.',
      icon: 'bi-circle-upside-down'
    },
    {
      href: '/blog/posts/post3',
      title: 'Conical Frustum Volumes in Hoppers, Nozzles & Transition Pieces',
      description: 'Learn why the frustum volume formula (with π) is essential for calculating material capacity in industrial hoppers and rocket nozzles.',
      icon: 'bi-funnel'
    },
    {
      href: '/blog/posts/post4',
      title: 'Capsule Shapes: Medicine to Pressure Vessels',
      description: 'Understand how the capsule (spherocylinder) volume formula supports design of cylindrical tanks with hemispherical ends.',
      icon: 'bi-capsule'
    },
    {
      href: '/blog/posts/post5',
      title: 'Annular Areas: Rings, Washers, and Pipe Cross-Sections',
      description: 'Discover practical applications of annulus area (π(R² − r²)) in sizing gaskets, O-rings, and bearing races.',
      icon: 'bi-record-circle'
    },
    {
      href: '/blog/posts/post6',
      title: 'Sector & Arc Formulas in Gears, Fans, and Radar Sweeps',
      description: 'How circular sector area and arc length are used to design gear teeth profiles and radar antenna sweep angles.',
      icon: 'bi-pie-chart'
    },
    {
      href: '/blog/posts/post7',
      title: 'Ellipse Circumference Approximations for Orbits',
      description: 'Ramanujan’s high-accuracy ellipse perimeter formula helps in modeling oval ducts and approximating orbital paths.',
      icon: 'bi-bounding-box-circles'
    }
  ];
</script>

<svelte:head>
  <title>Blog | High-Precision π Calculator Insights</title>
  <meta name="description" content="Practical guides and real-world engineering applications of advanced π calculations." />
</svelte:head>

<div class="container py-5">
  <header class="text-center mb-5" in:fade={{ duration: 1000 }}>
    <div class="badge rounded-pill bg-brand-accent px-3 py-2 mb-3 text-white shadow-sm">ENGINEERING INSIGHTS</div>
    <h1 class="display-4 fw-bold text-gradient mb-3">
      The Precision Journal
    </h1>
    <p class="lead text-muted mx-auto" style="max-width: 750px;">
      Deep dives into how high-accuracy π computations power real-world designs—ensuring safety, efficiency, and material optimization in complex geometries.
    </p>
    <div class="header-divider mx-auto"></div>
  </header>

  <div class="posts-grid">
    {#each posts as post, i}
      <div in:fly={{ y: 30, duration: 600, delay: i * 100 }}>
        <a href="{base}{post.href}" class="glass-card post-link">
          <div class="post-content">
            <div class="icon-box mb-3">
              <i class="bi {post.icon || 'bi-bookmark-star'}"></i>
            </div>
            <h2 class="h5 post-title mb-3">{post.title}</h2>
            <p class="small opacity-75 mb-4 line-clamp">
              {post.description}
            </p>
            <div class="mt-auto d-flex align-items-center justify-content-between">
              <span class="read-more-text">Read Article</span>
              <div class="arrow-circle">
                <i class="bi bi-arrow-right-short"></i>
              </div>
            </div>
          </div>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  /* Grid Layout */
  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 2rem;
    padding-bottom: 5rem;
  }

  /* Glass Card Styling */
  .glass-card {
    display: block;
    height: 100%;
    padding: 2rem;
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: 28px;
    text-decoration: none;
    color: var(--color-text-main);
    box-shadow: var(--glass-shadow);
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    position: relative;
    overflow: hidden;
  }

  .glass-card:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
    border-color: var(--brand-accent);
  }

  /* Title & Content */
  .post-title {
    color: var(--color-text-main);
    font-weight: 700;
    line-height: 1.4;
    transition: color 0.3s;
  }

  .glass-card:hover .post-title {
    color: var(--brand-accent);
  }

  .line-clamp {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* UI Elements */
  .header-divider {
    width: 60px;
    height: 4px;
    background: var(--brand-accent);
    border-radius: 10px;
    margin-top: 2rem;
  }

  .bg-brand-accent {
    background-color: var(--brand-accent) !important;
    font-size: 0.75rem;
    letter-spacing: 1px;
    font-weight: 700;
  }

  .icon-box {
    font-size: 1.5rem;
    color: var(--brand-accent);
    background: rgba(62, 180, 137, 0.1);
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
  }

  .read-more-text {
    font-weight: 700;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    opacity: 0.8;
  }

  .arrow-circle {
    width: 32px;
    height: 32px;
    background: var(--brand-accent);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.3s ease;
  }

  .glass-card:hover .arrow-circle {
    transform: translateX(5px);
  }

  @media (max-width: 768px) {
    .posts-grid {
      grid-template-columns: 1fr;
    }
  }
</style>