<script lang="ts">
  import Asset from '../components/Asset.svelte'
  import PageHero from '../components/PageHero.svelte'
  import TapPortrait from '../components/TapPortrait.svelte'
  import { PRODUCT_OWNER, STUDIO_NAME, teams } from '../lib/site'

  const collage = [
    { file: 'everyone', alt: `The whole ${STUDIO_NAME} team together on the stairs` },
    { file: 'laptop', alt: 'Five team members gathered around a laptop' },
    { file: 'railing', alt: 'Six team members lined up along a railing' },
    { file: 'atrium', alt: 'Three team members standing in the atrium' },
    { file: 'stairs', alt: 'Eight team members posing at the bottom of the stairs' },
    { file: 'meeting', alt: 'Team members discussing around a laptop at a table' },
  ]
</script>

<PageHero title="About" image="/images/about/hero.jpg">
  <p>This is where you find all about us!</p>
</PageHero>

<section class="game-intro container" aria-labelledby="studio-title">
  <h2 id="studio-title">Meet {STUDIO_NAME}</h2>
  <div class="intro-text">
    <p>
      We are {STUDIO_NAME}. We started in 2026 and are currently based at Hanze University of Applied Sciences, studying CMGT. We are
      currently developing our new product, and you can follow our progress through our biweekly blog posts.
    </p>
    <p>
      Our goal is to listen to feedback and continuously improve the quality of our work, making sure everyone who uses our products has
      a pleasant experience.
    </p>
  </div>
  <figure class="collage">
    <div class="collage-grid">
      {#each collage as photo (photo.file)}
        <Asset src="/images/team/collage/{photo.file}.webp" alt={photo.alt} ratio="2 / 1" />
      {/each}
    </div>
    <figcaption>
      <span class="caption">The talents behind our work</span>
      <span class="subtitle">{STUDIO_NAME}</span>
    </figcaption>
  </figure>
</section>

<section class="owner container" aria-labelledby="owner-title">
  <div class="owner-text">
    <h2 id="owner-title">The product owner</h2>
    <p>
      The mastermind behind it all… The Product Owner is responsible for the vision of the game, and making sure we achieve that goal.
      He has personally thought of the game idea and works hard to see his invention come to life.
    </p>
  </div>
  <figure class="owner-portrait">
    <Asset src="/images/team/product-owner.webp" alt="Discord avatar of {PRODUCT_OWNER.name}, {PRODUCT_OWNER.role}" ratio="1 / 1" />
    <figcaption><span class="name">{PRODUCT_OWNER.name}</span> {PRODUCT_OWNER.role}</figcaption>
  </figure>
</section>

<section class="team container" aria-labelledby="team-title">
  <h2 id="team-title">Our teams</h2>
  <div class="teams">
    {#each teams as team (team.slug)}
      {@const src = team.lead.portrait ?? `/images/team/${team.slug}/lead.webp`}
      {@const alt = `${team.lead.portrait ? 'Portrait' : 'Discord avatar'} of ${team.lead.name}, ${team.lead.role}`}
      <section class="department" aria-labelledby="team-{team.slug}">
        <div class="department-text">
          <h3 id="team-{team.slug}">{team.name}</h3>
          <div class="team-description">
            {#each team.paragraphs as paragraph (paragraph)}
              <p>{paragraph}</p>
            {/each}
          </div>
        </div>
        <figure class="lead">
          {#if team.lead.animation}
            <TapPortrait {src} {alt} animation={team.lead.animation} label="Toggle cat animation" ratio="3 / 4" />
          {:else}
            <Asset {src} {alt} ratio="3 / 4" />
          {/if}
          <figcaption><span class="name">{team.lead.name}</span> {team.lead.role}</figcaption>
        </figure>
      </section>
    {/each}
  </div>
</section>

<style>
  .owner {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: clamp(32px, 6vw, 96px);
    align-items: center;
    padding-block: clamp(56px, 8vw, 120px);
  }
  .game-intro { padding-top: clamp(56px, 8vw, 120px); }
  .game-intro h2 { margin-bottom: 28px; }
  .intro-text { max-width: 72ch; color: var(--ink-soft); font-size: 1.075rem; }
  /* Team collage: ultrawide prints in a 2×3 grid */
  .collage { margin-top: clamp(32px, 5vw, 56px); }
  .collage-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(12px, 2.4vw, 32px); }
  .collage figcaption { margin-top: clamp(16px, 2.4vw, 28px); }
  .collage .caption { display: block; font-size: 1.05rem; color: var(--ink); }
  .collage .subtitle { display: block; font-size: 0.95rem; color: var(--wisp); }
  .owner-portrait { width: 100%; max-width: 400px; justify-self: center; }
  h2 { font-size: clamp(2.2rem, 5vw, 3.5rem); }
  .owner-text p { max-width: 58ch; color: var(--ink-soft); font-size: 1.075rem; }
  .owner-text h2 { margin-bottom: 28px; }

  .team { padding-block: clamp(48px, 6vw, 80px) clamp(96px, 12vw, 160px); }
  .team > h2 { margin-bottom: clamp(28px, 4vw, 48px); }
  .teams { display: grid; gap: clamp(48px, 7vw, 88px); }
  .department {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(200px, 300px);
    gap: clamp(32px, 6vw, 96px);
    align-items: center;
    padding-top: clamp(28px, 4vw, 48px);
  }
  /* Alternate the portrait side so the stack of teams reads as a zigzag */
  .department:nth-child(even) { grid-template-columns: minmax(200px, 300px) minmax(0, 1fr); }
  .department:nth-child(even) .lead { order: -1; }
  .department::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 5px;
    background: var(--night-line);
    mask: var(--brush) center / 100% 100% no-repeat;
  }
  .department h3 { margin: 0 0 24px; font-size: clamp(1.8rem, 3vw, 2.6rem); }
  .team-description { max-width: 60ch; color: var(--ink-soft); font-size: 1.075rem; }
  .team-description p { margin: 0; }
  .team-description p + p { margin-top: 1em; }
  figure { margin: 0; min-width: 0; }
  figcaption { margin-top: 14px; font-size: 0.95rem; color: var(--ink-soft); }
  figcaption .name { display: block; font-family: var(--font-display); font-size: 1.6rem; line-height: 1.1; color: var(--ink); }
  .lead figcaption, .owner-portrait figcaption { color: var(--wisp); }

  @media (max-width: 860px) {
    .owner { grid-template-columns: 1fr; }
    .department, .department:nth-child(even) { grid-template-columns: minmax(0, 1fr) 220px; gap: 32px; }
    .department:nth-child(even) .lead { order: 0; }
  }
  @media (max-width: 540px) {
    .department, .department:nth-child(even) { grid-template-columns: 1fr; gap: 24px; }
    .lead { width: 60%; max-width: 260px; }
    .collage-grid { grid-template-columns: 1fr; }
  }
</style>
