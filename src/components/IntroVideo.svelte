<script lang="ts">
  // The silent intro scene: foggy village, the fairy lamp glowing in the grass. Loops muted and stays on the poster
  // frame for people who ask for reduced motion
  type Props = { class?: string }
  let { class: className = '' }: Props = $props()

  const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
</script>

<video class="intro-video {className}" poster="/images/game/intro-poster.jpg" autoplay={!still} muted loop playsinline preload="metadata" aria-hidden="true">
  <source src="/videos/intro-scene.webm" type='video/webm; codecs="av01.0.08M.08"' />
  <source src="/videos/intro-scene.mp4" type="video/mp4" />
</video>

<style>
  .intro-video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    background: var(--night-deep);
  }
</style>
