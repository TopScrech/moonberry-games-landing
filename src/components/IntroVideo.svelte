<script lang="ts">
  // The silent intro scene: foggy village, the fairy lamp glowing in the grass. The clip's tail is crossfaded into its
  // head, so it loops without a seam. Stays on the poster frame for people who ask for reduced motion
  type Props = { class?: string }
  let { class: className = '' }: Props = $props()

  const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  let video: HTMLVideoElement | undefined = $state()

  let lastTime = -1

  // Browsers sometimes pause muted background video (tab switches, power saving) or freeze it on a frame after a few
  // loops while still claiming to play. Either way, rewind and start it again
  function resume() {
    if (still || !video || document.hidden) return
    if (video.ended) video.currentTime = 0
    if (video.paused) video.play().catch(() => {})
  }

  function watchdog() {
    if (still || !video || document.hidden || video.readyState < 2) return
    if (!video.paused && video.currentTime === lastTime) {
      video.currentTime = 0
      video.play().catch(() => {})
    }
    resume()
    lastTime = video.currentTime
  }

  $effect(() => {
    if (still) return
    const timer = setInterval(watchdog, 1000)
    return () => clearInterval(timer)
  })
</script>

<svelte:document onvisibilitychange={resume} />

<video
  bind:this={video}
  class="intro-video {className}"
  poster="/images/game/intro-poster.jpg"
  autoplay={!still}
  muted
  loop
  playsinline
  preload="auto"
  aria-hidden="true"
  onpause={resume}
  onended={resume}
  onstalled={resume}
>
  <!-- Both in MP4: Safari loops MP4 more reliably than webm. AV1 first for browsers that decode it, H.264 otherwise -->
  <source src="/videos/intro-scene-av1.mp4" type='video/mp4; codecs="av01.0.12M.10"' />
  <source src="/videos/intro-scene.mp4" type='video/mp4; codecs="avc1.640033"' />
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
