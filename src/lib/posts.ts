import { LINKS } from './site'

export type Figure = {
  images: { src: string; alt: string; ratio: string }[]
  caption?: string
}

// Drops the self-hosted trailer player into a post
export type Trailer = { trailer: true }

export type Post = {
  slug: string
  number: number
  title: string
  date: string
  excerpt: string
  tags?: string[]
  // Thumbnail on the dev blog list
  cover: string
  // Strings are paragraphs: '## ' starts a subheading, '- ' lines make a list, [text](url) is a link
  // Figures render one or more images side by side
  body: (string | Figure | Trailer)[]
}

// Newest first
export const posts: Post[] = [
  {
    slug: 'release',
    number: 5,
    title: 'Release!',
    date: '2026-12-16',
    excerpt: 'A donation goal hit, an official Steam page created, a trailer produced, more game updates developed and even more bonuses to be explored!',
    cover: '/images/blog/devblog-5/title-menu.webp',
    body: [
      'The time has come to finally make a big announcement again.',
      'We proudly present to you our first big game release:',
      `Ravenshall: Whimsical Exterminator has been finished and will be available on its official Steam and [Itch](${LINKS.itch}) pages!`,
      'So for the last time we get to take you with us and show you what happened over the last two weeks at Moonberry Games.',
      '## Thank you for your Support!',
      'Previously we asked for your help.',
      'Many of you heard our call and sprang to action. Together you raised €120 of our €100 goal across 12 donations.',
      'Thanks to you donating we were finally able to set up Ravenshall’s own Steam page.',
      'There it will be accessible for all of you to explore our mystical world.',
      'Ravenshall’s Itch page has received a beauty-update as well!',
      '## Watch our Trailer!',
      'To leave an impeccable first impression with the release of Ravenshall:',
      { trailer: true },
      `You can find the official Release Trailer to enjoy on our [YouTube](${LINKS.youtube}) and on our Steam page too.`,
      '## Title Menu Updates',
      'It wouldn’t be a real Moonberry Games DevBlog without mentioning what has happened on the development side of our game!',
      'Since feature lock was hit in the last update our focus shifted to improving the current game.',
      'This also includes a brand new Title Menu!',
      'Our artists really captured the essence of Ravenshall’s whimsical but mystical nature with the new art.',
      {
        images: [{ src: '/images/blog/devblog-5/title-menu.webp', alt: 'The Ravenshall title menu: a misty violet forest with a glowing lantern and wooden sign buttons reading Start, Settings and Quit Game', ratio: '1600 / 899' }],
      },
      '## Filling the Village with Life',
      'Rumors occurred that new residents to Ravenshall’s village cabins have arrived.',
      'Or have these creatures always been part of the local flora?',
      'It’s up to you to discover!',
      '## Added bonuses!',
      'Do you want to have a sticker of your favourite character or item?',
      'Make sure to let us know so we can bring one to you!',
      'We got our first merch draft ready and will start production in the near future.',
      '## Enjoy your time in Ravenshall',
      'Since Ravenshall’s development has finished, this is also the last DevBlog for now.',
      'Thank you especially, the reader, for looking into our update articles and keeping up to date with our progress.',
      'Your support has been immaculate!',
      'Have fun playing Ravenshall and remember to look up our official Trailer!',
      `- [Instagram](${LINKS.instagram})\n- [TikTok](${LINKS.tiktok})\n- [YouTube](${LINKS.youtube})`,
      '– Your Moonberry Games Team',
    ],
  },
  {
    slug: 'feature-lock',
    number: 4,
    title: 'We’ve hit feature lock!',
    date: '2026-12-03',
    excerpt: 'Final content additions, a vibrant fauna and the opportunity to support us!',
    cover: '/images/blog/devblog-4/bestiary.webp',
    body: [
      'Another two weeks have passed and we have officially reached feature lock.',
      'This week’s update marks the final content additions to Ravenshall and from this point on we will only continue to improve on existing features.',
      'But this also means we have some things to show off for this blog!',
      '## You can now support us!',
      'To help us release Ravenshall on Steam we opened a GoFundMe page where you as a player now have the ability to back Moonberry Games.',
      `This is our [GoFundMe page](${LINKS.gofundme}).`,
      'Every donation is appreciated!',
      'Together with this, we also posted a small GoFundMe Reel including gameplay footage.',
      'You can find our video [here](https://www.instagram.com/reel/DgNHpjNoOh_/).',
      '## Creature Catalogue',
      'Even the most eagle-eyed hero misses a clue sometimes.',
      'This ominous companion assists you in your investigations. He catches hints that a trained adventurer otherwise might have missed.',
      'Accompanying the player on their journey, the Bestiary can be accessed through the inventory whenever in need.',
      {
        images: [
          { src: '/images/blog/devblog-4/bestiary.webp', alt: 'A leather-bound book with a scowling face, its stitched mouth pinched by a green clawed hand', ratio: '1 / 1' },
          { src: '/images/blog/devblog-4/creature-hand.webp', alt: 'A severed green hand with long claws, rings and a dark purple button on its wrist', ratio: '1 / 1' },
        ],
      },
      '## Making things go boom!',
      'Explosions! That’s what was missing. We now have explosions!',
      'Some creatures seem to be more persistent than others. It requires spicier tools to deal with these foes, which is why we added bombs.',
      'Will the villagers agree with these methods?',
      'Have fun!',
      '## New Art',
      'The village of Ravenshall is becoming more lovely with every passing minute.',
      'Nature is an essential part of our game. Therefore we are expanding Ravenshall’s fauna!',
      'Discover new types of mushrooms, as well as other changes in nature’s behaviour in our game’s latest version.',
      {
        images: [
          { src: '/images/blog/devblog-4/blue-mushrooms.webp', alt: 'Three tall mushrooms with pointed blue and purple caps', ratio: '605 / 641' },
          { src: '/images/blog/devblog-4/red-mushroom.webp', alt: 'A stout mushroom with a wide orange-red cap and pale spots', ratio: '498 / 486' },
        ],
      },
      '## Expanded UI',
      'Not to forget, our team worked on improving the game’s UI.',
      'This includes several indicators and displays that help the player better understand the surrounding world.',
      'Something else regarding the UI is brewing for one of the next updates too.',
      'Keep an eye out!',
      '## Next up...',
      'Of course a feature lock doesn’t mean that production is finished.',
      'We want to offer our players their best experience exploring Ravenshall.',
      'This is the reason why the next weeks are all about patching and improving what we already have.',
      'To keep up with what’s going on at Moonberry Games and not miss an update, remember to follow us on our socials!',
      `- [Instagram](${LINKS.instagram})\n- [TikTok](${LINKS.tiktok})\n- [YouTube](${LINKS.youtube})`,
      '– Your Moonberry Games Team',
    ],
  },
  {
    slug: 'the-sound-of-mystery',
    number: 3,
    title: 'The Sound of Mystery',
    date: '2026-11-21',
    excerpt: 'Content additions, a new tune and our official YouTube!',
    cover: '/images/blog/devblog-3/puzzle-room.webp',
    body: [
      'Even during school break development took no stop and Ravenshall has once again been blessed with new content additions.',
      '## It continues?',
      'One of the things a true puzzle-solving adventure needs is.. you guessed it. Puzzles!',
      'To further strengthen the whimsical theme of Ravenshall we decided to challenge players with another mysterious puzzle to work out.',
      'Be sure that where this new riddle is hidden, something of a different and rather strange nature resides too.',
      {
        images: [{ src: '/images/blog/devblog-3/puzzle-room.webp', alt: 'A dim wooden room with shelves of glowing potion bottles and rolled-up scrolls scattered across the floor', ratio: '478 / 243' }],
      },
      '## Mind-boggling tunes!',
      'This update sounds like music to our ears. Literally!',
      'Playing experiences are now accompanied by our very own Ravenshall soundtrack.',
      'Explore our world with a tune that immerses you deeper into the mood of our village grounds and mystical forest.',
      '## We have a YouTube!',
      'To conclude this short update we announce Moonberry Games’ official YouTube channel!',
      'Make sure to subscribe, as this is the place to find important teasers, trailers and announcements about our projects!',
      `You can find our YouTube here: [youtube.com/@MoonberryGames70](${LINKS.youtube})`,
      'The next update is going to be essential as it’s the last time new features will be added to the project and we’re stepping closer and closer to releasing Ravenshall.',
      'For more content also check our other socials and tune into our next blog post!',
      `- [Instagram](${LINKS.instagram})\n- [TikTok](${LINKS.tiktok})`,
      '– Your Moonberry Games Team',
    ],
  },
  {
    slug: 'identity',
    number: 2,
    title: 'Identity',
    date: '2026-11-04',
    excerpt: 'Lore additions, an expanded toolkit, lots of polishing and the birth of our name.',
    cover: '/images/blog/devblog-2/orb.webp',
    body: [
      'We have a huge announcement to make!',
      'While everyone in the team has been hard at work polishing and expanding, the marketing team finalized the steps to finally give our game a name. Drumrolls, please..',
      'Our game will be called: [Ravenshall](/games/ravenshall)!',
      'You might have already seen it being revealed in our very first [title teaser](/games/ravenshall#trailer) posted on the website and our social media accounts.',
      'But that’s not the only thing that has been brewing in the shadows of the forest..',
      '## There’s lore!',
      'For far too long has the story of our heroic adventurer just been a concept in the minds of our designers.',
      'The forest might not be as whimsical as everyone believes it is. In fact, every now and then it has been known to show its cruel side. For some individuals this leads to life changing conditions.',
      'As of last week, the tragedy that we call our hero’s past has been taken on and is now presented as an equally sorrowful and legendary opening cutscene in our game.',
      '## What’s that on the toolkit?',
      'Other than a lot of polishing, something completely new has found its way into the game files. And its origins are yet to be investigated.',
      'We’re talking about a new tool for our adventurer that might come handy in his journey. This magical orb is said to reveal the hidden mysteries of the unexplored forest.',
      {
        images: [{ src: '/images/blog/devblog-2/orb.webp', alt: 'A glowing purple magical orb with a bright white light at its core', ratio: '3 / 2' }],
      },
      '## Coming up...',
      'These have been an exciting two weeks with a wide variety of progress in all departments.',
      'As for what’s next: Of course we continue expanding and polishing our existing features while further adding content that suits the investigative nature of our mystical lands.',
      'Remember to follow us on our socials to not miss any updates on Ravenshall and also check out our [title teaser](/games/ravenshall#trailer) if you have not seen it yet!',
      `- [Instagram](${LINKS.instagram})\n- [TikTok](${LINKS.tiktok})`,
      '– Your Moonberry Games Team',
    ],
  },
  {
    slug: 'laying-the-foundations',
    number: 1,
    title: 'The Foundations',
    date: '2026-10-06',
    excerpt: 'Laying the groundwork in a whimsical forest: how our studio built its first playable prototype in just two weeks.',
    cover: '/images/blog/devblog-1/creature-concept.webp',
    body: [
      'Welcome to Moonberry Games’ very first DevBlog! Over the past two weeks, we’ve been building our studio from the ground up to take our upcoming game from an idea on paper to our first playable prototype!',
      'Follow along for a look behind the scenes in our whimsical forest.',
      '## Moonberry’s vision',
      'Long story short: we are building a fantasy-puzzle game with investigative and action elements, which we plan to bring to platforms like Steam in the near future!',
      'Step into the boots of a grumpy veteran. A mischievous gnome just burned down your cabin and, as if that wasn’t enough, snatched your belongings before disappearing into the forest. You’re back at square one. Luckily, the local villagers are friendly enough to help you out with tips and tools, although they do expect a favor or two in return to deal with their own monstrous problems in and around the village.',
      {
        images: [{ src: '/images/blog/devblog-1/veteran-concept.webp', alt: 'Sketch of the veteran: a broad-shouldered man with brown hair and stubble, hands on hips', ratio: '651 / 955' }],
        caption: 'Our grumpy veteran',
      },
      'As our Game Design Lead Ronnie describes it, the game flow consists of two parts. First, you grab a quest in the village and use your tools like a detective to uncover clues and track down the creature. Once you know what’s lurking out there, you suddenly have to use those exact same tools in a completely different way. Use them as combat mechanics to outsmart the beasts.',
      '## Where we stand right now',
      'To make our prototype run so quickly, everyone in the studio dove straight into building the essentials. Our world is already taking shape and the early outlines of the village are in place. Magical huts are being built and the first few inhabitants are already moving into their new homes.',
      {
        images: [{ src: '/images/blog/devblog-1/village-layout.webp', alt: 'Hand-drawn village map with a river, houses, a church, fields, a village centre, a private training area and the main character’s house', ratio: '640 / 574' }],
        caption: 'Our village is taking shape',
      },
      'But they are not the only ones new to the forest: our veteran hero is learning to walk in these woods again and is busy testing prototype tools that serve multiple purposes. Whether it’s helping the residents solve the mysteries of the forest or defending himself against what lurks within, our hero is getting ready to do it all.',
      {
        images: [
          { src: '/images/blog/devblog-1/lantern.webp', alt: 'Two black lanterns with purple glass roofs, one dark and one glowing warm yellow', ratio: '954 / 717' },
          { src: '/images/blog/devblog-1/creature-concept.webp', alt: 'Animated greyscale painting of a tentacled object with a single eye', ratio: '961 / 1021' },
        ],
        caption: 'Tools of various purpose',
      },
      'And with good reason, as the first creatures are already roaming deep among the trees.',
      {
        images: [
          { src: '/images/blog/devblog-1/spider-sketches.webp', alt: 'Sketches of spider creatures with button-covered bodies, notes reading “fatter”, “skinny” and “fluffy”, and a curly web', ratio: '816 / 567' },
          { src: '/images/blog/devblog-1/villager-concept.jpg', alt: 'Painted villager: a grey-haired old woman with round glasses, a green cloak over a purple robe, and a large wooden spoon as a staff', ratio: '3 / 4' },
        ],
        caption: 'Some friendly, some unfriendly creatures',
      },
      'If you want to learn more about the team behind the game, check out our [About Us](/about) page!',
      '## Website & socials are live!',
      'Beyond the development, our marketing team has already set up social media accounts so that you can follow our journey and look into upcoming behind-the-scenes content:',
      `- Instagram: [instagram.com/moonberry.games](${LINKS.instagram})\n- TikTok: [tiktok.com/@moonberrygames](${LINKS.tiktok})`,
      '## What’s next?',
      'With the foundation in place, the next two weeks are all about polishing to make the overall player experience more immersive. Our goal is to connect our core features more seamlessly and give the player a clear, rewarding objective.',
      'Check out our socials and stay tuned for upcoming updates!',
      '– Your Moonberry Games Team',
    ],
  },
]

export const formatDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

// Splits a paragraph into plain text and [text](url) links
export const inline = (text: string) =>
  text.split(/(\[[^\]]+\]\([^)]+\))/).map((part) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return link ? { text: link[1], href: link[2] } : { text: part }
  })
