<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'Introduction to Client-Side Crypto Address Detection',
      description: 'Understanding the core concept of identifying cryptocurrency addresses purely in the browser using format patterns and regular expressions.'
    },
    {
      href: '/blog/posts/post2',
      title: 'How Address Format Matching Works',
      description: 'A deep dive into the pattern-matching engine: prefixes, length checks, character sets, and why regex is ideal for fast detection.'
    },
    {
      href: '/blog/posts/post3',
      title: 'Base58 vs Bech32 vs Hex: The Three Main Address Encodings',
      description: 'Exploring the most common encoding schemes across blockchains and how the detector distinguishes between them reliably.'
    },
    {
      href: '/blog/posts/post4',
      title: 'Confidence Levels: Exact, Format, and Ecosystem Matching',
      description: 'Explaining the three-tier confidence system and how it helps users assess detection reliability without checksum validation.'
    },
    {
      href: '/blog/posts/post5',
      title: 'Strict Mode and Checksum Validation Limitations',
      description: 'When and why strict mode provides stronger guarantees, plus the challenges of implementing full checksums client-side.'
    },
    {
      href: '/blog/posts/post6',
      title: 'Batch Detection and Real-Time Processing',
      description: 'How the tool efficiently handles multiple addresses at once with debounced input for smooth performance.'
    },
    {
      href: '/blog/posts/post7',
      title: 'Handling Ambiguous and Unknown Addresses',
      description: 'Common cases of overlapping formats, false positives, and best practices for interpreting "unknown" results.'
    }
  ];
</script>

<svelte:head>
  <title>Blog | Crypto Address Detector Insights</title>
  <meta name="description" content="Technical articles on cryptocurrency address detection, format patterns, confidence scoring, and client-side validation." />
</svelte:head>

<div class="container fade-in blog-index py-5">
  <header class="blog-header text-center mb-5">
    <h1 class="display-5 fw-bold">
      <i class="bi bi-journal-text"></i> Blog: Crypto Address Detector Insights
    </h1>
    <p class="subtitle lead text-muted col-lg-8 mx-auto">
      In-depth technical articles about how client-side address detection works, pattern recognition across blockchains, confidence scoring, encoding formats, and privacy-focused design.
    </p>
  </header>

  <div class="posts-grid row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
    {#each posts as post}
      <div class="col">
        <a href="{base}{post.href}" class="card post-card h-100 text-decoration-none shadow-sm border-0">
          <div class="card-body d-flex flex-column">
            <h2 class="post-title h5 fw-semibold text-primary">{post.title}</h2>
            <p class="post-description text-muted flex-grow-1 small">{post.description}</p>
            <span class="read-more text-primary fw-medium mt-3">Read Article →</span>
          </div>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    min-height: 80vh;
  }

  .blog-header h1 {
    font-size: 2.8rem;
    margin-bottom: 1.5rem;
  }

  .subtitle {
    font-size: 1.2rem;
    line-height: 1.6;
  }

  .post-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    background-color: var(--bs-light);
  }

  .post-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.1);
  }

  .post-card:hover .read-more {
    transform: translateX(6px);
  }

  .post-title {
    margin-bottom: 0.8rem;
  }

  .post-description {
    margin-bottom: 1rem;
  }

  .read-more {
    transition: transform 0.2s ease;
    align-self: flex-start;
  }
</style>