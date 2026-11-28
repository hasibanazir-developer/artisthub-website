/**
 * Source + licence for every photo/video under public/media (excluding artist photos,
 * whose credits live in artists.ts). Used for captions and the site credits list.
 */
export type Credit = { title: string; author: string; license: string; source: string; note?: string }

export const photoCredits: Record<string, Credit> = {
  "stage-lights": {
    "title": "Red stage lights",
    "author": "rawpixel",
    "license": "CC0 1.0 (public domain)",
    "source": "https://www.rawpixel.com/image/5949608/free-public-domain-cc0-photo"
  },
  "festival-crowd": {
    "title": "Future Music Festival 2011 (5520569298)",
    "author": "Eva Rinaldi Celebrity and Live Music Photographer",
    "license": "CC BY-SA 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Future_Music_Festival_2011_(5520569298).jpg"
  },
  "concert-crowd-colour": {
    "title": "A large crowd enjoys a music concert illuminated by colorful lights and a stunning stage display",
    "author": "Shixart1985",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:A_large_crowd_enjoys_a_music_concert_illuminated_by_colorful_lights_and_a_stunning_stage_display.jpg"
  },
  "hero-bg": {
    "title": "Beach-Please-2022-crowd-stage-lights-night-performance",
    "author": "PinkBeachPlanet",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Beach-Please-2022-crowd-stage-lights-night-performance.jpg",
    "note": "blurred and colour-toned for ArtistHub"
  }
}

export const videoCredits: Record<string, Credit> = {
  "red-light-tunnel": {
    "title": "Tunnels made of forms with lines of red light",
    "author": "Mixkit",
    "license": "Mixkit License (free)",
    "source": "https://mixkit.co/free-stock-video/tunnels-made-of-forms-with-lines-of-red-light-35644/"
  },
  "crowd-lights": {
    "title": "Festival crowd jumping and dancing at night",
    "author": "Mixkit",
    "license": "Mixkit License (free)",
    "source": "https://mixkit.co/free-stock-video/festival-crowd-jumping-and-dancing-at-night-14088/"
  },
  "crowd-arms": {
    "title": "Crowd at a concert with arms raised in slow motion",
    "author": "Mixkit",
    "license": "Mixkit License (free)",
    "source": "https://mixkit.co/free-stock-video/crowd-at-a-concert-with-arms-raised-in-slow-motion-48509/"
  },
  "hands-lights": {
    "title": "Crowd jumping at the concert",
    "author": "Mixkit",
    "license": "Mixkit License (free)",
    "source": "https://mixkit.co/free-stock-video/crowd-jumping-at-the-concert-14084/"
  },
  "festival-audience": {
    "title": "Audience of a music festival",
    "author": "Mixkit",
    "license": "Mixkit License (free)",
    "source": "https://mixkit.co/free-stock-video/audience-of-a-music-festival-4185/"
  },
  "fireworks-night": {
    "title": "Fireworks at night sky",
    "author": "Mixkit",
    "license": "Mixkit License (free)",
    "source": "https://mixkit.co/free-stock-video/fireworks-at-night-sky-4064/"
  },
  "fireworks-sky": {
    "title": "Large fireworks display",
    "author": "Mixkit",
    "license": "Mixkit License (free)",
    "source": "https://mixkit.co/free-stock-video/large-fireworks-display-48291/"
  }
}
