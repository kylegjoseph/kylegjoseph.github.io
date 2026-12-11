export interface ProjectLink {
  label: string;
  url: string;
}

export interface StreamingLinks {
  spotify?: string;
  tidal?: string;
  appleMusic?: string;
  youtube?: string;
}

export interface Project {
  id: number;
  slug: string;
  legacyPath: string;
  title: string;
  image: string;
  youtubeEmbedUrl?: string;
  headings: string[];
  credits: string[];
  links: ProjectLink[];
  streamingLinks?: StreamingLinks;
}

export const SITE_META = {
  name: "KYLE JOSEPH",
  bio: "Kyle Joseph is a Brooklyn-based producer, mixer, and musician.",
  inquiryPrefix: "For all inquiries please contact ",
  email: "kylejosephproductions@gmail.com",
  photoCredit: "Photo by Fernando Minichiello",
  aboutImage: "/images/about-kyle.jpg",
  studioImage: "/images/studio-kyle.jpg",
  studioBio:
    "Kyle owns and operates his own studio in Gowanus, Brooklyn. It is outfitted to enable all stages of the recording, producing, and mixing process at the highest level.",
  instagramUrl: "https://www.instagram.com/kylegjoseph/",
} as const;

// Switch between:
// - "modal": built-in Streaming links sheet with Spotify, Tidal, Apple Music, YouTube
// - "spotify": original direct Spotify links (instant 1-line undo)
export const STREAMING_LINKS_MODE: "modal" | "spotify" = "modal";

export const PROJECTS: Project[] = [
  {
    "id": 41,
    "slug": "death-valley-girls-reveler-season-of-dreaming-remix",
    "legacyPath": "/work/death-valley-girls-reveler-season-of-dreaming-remix",
    "title": "Death Valley Girls, Reveler \"Season of Dreaming (Remix)\"",
    "image": "/assets/aistudio/Bone-Sound-SlowXmas6-final_64bd0a16.JPEG",
    "headings": [
      "Death Valley Girls, Reveler",
      "“Season of Dreaming (Remix)”"
    ],
    "credits": [
      "Artist/Producer/Mix Engineer/Mastering Engineer"
    ],
    "links": [
      {
        "label": "Streaming links",
        "url": "https://lnk.to/slowxmas6"
      }
    ]
  },
  {
    "id": 1,
    "slug": "matthew-aucoin-music-for-new-bodies-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wj36b-6dxc4-66sz9",
    "title": "Matthew Aucoin \"Music For New Bodies\" LP",
    "image": "/images/work/01-matthew-aucoin-music-for-new-bodies-lp.jpg",
    "headings": [
      "Matthew Aucoin",
      "“Music For New Bodies” LP"
    ],
    "credits": [
      "Electronics"
    ],
    "links": [
      {
        "label": "NY Times",
        "url": "https://www.nytimes.com/2024/04/18/arts/music/music-for-new-bodies-aucoin-graham-sellars.html"
      },
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/5pZeg8zzXRwxI0Mb4TIp4c?si=ceec27652a3448fe"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/5pZeg8zzXRwxI0Mb4TIp4c",
      "tidal": "https://listen.tidal.com/album/563724644",
      "appleMusic": "https://music.apple.com/us/album/aucoin-music-for-new-bodies/6815218181",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_ltHc-xPBvWbEiem2wnIgDyeMGlzipijPc"
    }
  },
  {
    "id": 2,
    "slug": "tru-pierone-cousins-ep",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wj36b-6dxc4",
    "title": "Tru Pierone \"Cousins\" EP",
    "image": "/images/work/02-tru-pierone-cousins-ep.jpg",
    "headings": [
      "Tru Pierone",
      "“Cousins” EP"
    ],
    "credits": [
      "Producer/Engineer/Mixer/Guitar/Bass"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/3cbtcNUYXkU9o5wi3aKAeb?si=U0tehKFXTNu5iXvwbST_vQ"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/3cbtcNUYXkU9o5wi3aKAeb",
      "tidal": "https://listen.tidal.com/album/472954414",
      "appleMusic": "https://music.apple.com/us/album/cousins-ep/1852991054",
      "youtube": "https://www.youtube.com/watch?v=AkavLlywYo8"
    }
  },
  {
    "id": 3,
    "slug": "roland-faunte-cloth-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wcbmf-8asrm-pnk4l-alj6l-wlh59",
    "title": "Roland Faunte \"Cloth\" LP",
    "image": "/images/work/03-roland-faunte-cloth-lp.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/hqESvX8uJwA?feature=oembed",
    "headings": [
      "Roland Faunte",
      "“Cloth” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer/Guitar/Bass"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/64jNryXzegt4qcwwUALRY0?si=UTxWkJRCQOSUzi4uxCjzrA"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/64jNryXzegt4qcwwUALRY0",
      "tidal": "https://listen.tidal.com/album/391353084",
      "appleMusic": "https://music.apple.com/us/album/cloth/1772313999",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_mhxOLHgBM_NBXYVN8qf8sx7PuVUX2a7P0"
    }
  },
  {
    "id": 4,
    "slug": "sean-barna-internal-trembling-ep",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp",
    "title": "Sean Barna \"Internal Trembling\" EP",
    "image": "/images/work/04-sean-barna-internal-trembling-ep.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/3dNBG0MKA0E?feature=oembed",
    "headings": [
      "Sean Barna",
      "“Internal Trembling” EP"
    ],
    "credits": [
      "Song: Firefly",
      "Producer/Engineer/Mixer/Guitar/Bass"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/7e63CgfbinWc0FKBfa6hAY?si=CsfblLjTTZ-UHi8wAi2-8A"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/7e63CgfbinWc0FKBfa6hAY",
      "tidal": "https://listen.tidal.com/album/503042279",
      "appleMusic": "https://music.apple.com/us/album/internal-trembling/1881496185",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_myWZBsqf6wBM0Yg1B8QWyfnZM1JlPLnbA"
    }
  },
  {
    "id": 5,
    "slug": "tru-pierone-slowly-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wj36b",
    "title": "Tru Pierone \"Slowly\" Single",
    "image": "/images/work/05-tru-pierone-slowly-single.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/CKY_TxiiwNs?feature=oembed",
    "headings": [
      "Tru Pierone",
      "“Slowly” Single"
    ],
    "credits": [
      "Producer/Engineer/Mixer/Guitar"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/2TuACmtNKFLJoHC08IkY7E?si=88ae313b88cb4024"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/2TuACmtNKFLJoHC08IkY7E",
      "tidal": "https://listen.tidal.com/track/416925365",
      "appleMusic": "https://music.apple.com/us/album/slowly/1796161998?i=1796162359",
      "youtube": "https://www.youtube.com/watch?v=CKY_TxiiwNs"
    }
  },
  {
    "id": 6,
    "slug": "hypoluxo-hypoluxo-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr",
    "title": "Hypoluxo \"Hypoluxo\" LP",
    "image": "/images/work/06-hypoluxo-hypoluxo-lp.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/_XXl2LPjKLU?feature=oembed",
    "headings": [
      "Hypoluxo",
      "“Hypoluxo” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/5guhShHvrqZr5fzUSx8Cvl?si=VDiB8xzNSK2vVQkx0rObfw"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/5guhShHvrqZr5fzUSx8Cvl",
      "tidal": "https://listen.tidal.com/album/272196191",
      "appleMusic": "https://music.apple.com/us/album/hypoluxo/1666395143",
      "youtube": "https://www.youtube.com/watch?v=_XXl2LPjKLU"
    }
  },
  {
    "id": 7,
    "slug": "daisy-the-great-persephone-scarborough-fair",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx",
    "title": "Daisy The Great \"Persephone/Scarborough Fair\"",
    "image": "/images/work/07-daisy-the-great-persephone-scarborough-fair.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/ne9RA1nCX8Q?feature=oembed",
    "headings": [
      "Daisy The Great",
      "“Perseophone/Scarborough Fair”"
    ],
    "credits": [
      "Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/1rfs73T2KSZGksW0JVAOM9?si=WkpA7z8OREGH7dPf1YEY0Q"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/1rfs73T2KSZGksW0JVAOM9",
      "tidal": "https://listen.tidal.com/album/429514115",
      "appleMusic": "https://music.apple.com/us/album/persephone-scarborough-fair-single/1808059147",
      "youtube": "https://www.youtube.com/watch?v=ne9RA1nCX8Q"
    }
  },
  {
    "id": 8,
    "slug": "henry-hoagland-the-great-filter-sweep-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl",
    "title": "Henry Hoagland \"The Great Filter Sweep\" Single",
    "image": "/images/work/08-henry-hoagland-the-great-filter-sweep-single.jpg",
    "headings": [
      "Henry Hoagland",
      "“The Great Filter Sweep” Single"
    ],
    "credits": [
      "Producer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/1IFDwS1xMHRoDyUtxRdbjv?si=d1a650046caf493a"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/1IFDwS1xMHRoDyUtxRdbjv",
      "tidal": "https://listen.tidal.com/track/443015662",
      "appleMusic": "https://music.apple.com/us/album/the-great-filter-sweep/1821597976?i=1821597977",
      "youtube": "https://www.youtube.com/watch?v=_SQT3SbK7ZA"
    }
  },
  {
    "id": 9,
    "slug": "mons-vi-leave-me-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr",
    "title": "Mons Vi \"Leave Me\" Single",
    "image": "/images/work/09-mons-vi-leave-me-single.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/US3Cj00KL34?feature=oembed",
    "headings": [
      "Mons Vi",
      "“Leave Me” Single"
    ],
    "credits": [
      "Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/2WioFGiZsssKhzrst1vV5J?si=88bbaa01a3564a31"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/2WioFGiZsssKhzrst1vV5J",
      "tidal": "https://listen.tidal.com/track/363010287",
      "appleMusic": "https://music.apple.com/us/album/leave-me-feat-margaux/1746213341?i=1746213342",
      "youtube": "https://www.youtube.com/watch?v=US3Cj00KL34"
    }
  },
  {
    "id": 10,
    "slug": "roland-faunte-sewing-kit-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd",
    "title": "Roland Faunte \"Sewing Kit\" LP",
    "image": "/images/work/10-roland-faunte-sewing-kit-lp.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/ofNPHLwSYXQ?feature=oembed",
    "headings": [
      "Roland Faunte",
      "“Sewing Kit” LP"
    ],
    "credits": [
      "Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/5A2FlVu4CvuMLfTcEBvMtE?si=yspN8n8ZSvmLJFsNkc7h9g"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/5A2FlVu4CvuMLfTcEBvMtE",
      "tidal": "https://listen.tidal.com/album/345700594",
      "appleMusic": "https://music.apple.com/us/album/sewing-kit/1732278962",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_lvZMosx9m5JomzZdjux42ISdOBNgM9rtU"
    }
  },
  {
    "id": 11,
    "slug": "dave-raskin-loose-the-shades-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97",
    "title": "Dave Raskin \"Loose the Shades\" LP",
    "image": "/images/work/11-dave-raskin-loose-the-shades-lp.jpg",
    "headings": [
      "Dave Raskin “Loose The Shades” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer/Bass"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/72kNZbL242sXwQaAwWvaLA?si=uzM5d2DgTz6iT_Mmz0ExSw"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/72kNZbL242sXwQaAwWvaLA",
      "tidal": "https://listen.tidal.com/album/246688768",
      "appleMusic": "https://music.apple.com/us/album/loose-the-shades/1643521723",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_mOg3F-LcEkV1QJ5ZeYTPhZFRZ-Wv7sB7Q"
    }
  },
  {
    "id": 12,
    "slug": "flasher-constant-image-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3",
    "title": "Flasher \"Constant Image\" LP",
    "image": "/images/work/12-flasher-constant-image-lp.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/lfnTFMxuLL8?feature=oembed",
    "headings": [
      "Flasher",
      "“Constant Image” LP"
    ],
    "credits": [
      "Engineer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/6fvUDhvz6hDVck9epHLnf6?si=IMwl5rhSQaqECO5E5GNRxg"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/6fvUDhvz6hDVck9epHLnf6",
      "tidal": "https://listen.tidal.com/album/88092657",
      "appleMusic": "https://music.apple.com/us/album/constant-image/1367442672",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_kvS2qUnsqx60dzqiB0BFRVMuKkhACcfg8"
    }
  },
  {
    "id": 13,
    "slug": "saint-honestly-oh-my-god-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wcbmf-8asrm-pnk4l-alj6l",
    "title": "Saint Honestly \"Oh My God\" Single",
    "image": "/images/work/13-saint-honestly-oh-my-god-single.jpg",
    "headings": [
      "Saint Honestly",
      "“Oh My God” Single"
    ],
    "credits": [
      "Co-Producer/Engineer/Mixer/Guitar/Bass"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/3agGeutbBRsJuitQWpa2GG?si=VezjRMFORRC1ZFqbQeT3JA"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/3agGeutbBRsJuitQWpa2GG",
      "tidal": "https://listen.tidal.com/track/348839255",
      "appleMusic": "https://music.apple.com/us/album/oh-my-god-single/1734146436",
      "youtube": "https://www.youtube.com/watch?v=zuVSNb1uGBc"
    }
  },
  {
    "id": 14,
    "slug": "anika-lose-you-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wj36b-6dxc4-bregx",
    "title": "Anika \"Lose you\" Single",
    "image": "/images/work/14-anika-lose-you-single.jpg",
    "headings": [
      "ANIKA",
      "“Lose You” Single"
    ],
    "credits": [
      "Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/0AlecxBkSg6SxnBmjN5peP?si=4f0e3f3cc0cf4554"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/0AlecxBkSg6SxnBmjN5peP",
      "tidal": "https://listen.tidal.com/track/563874595",
      "appleMusic": "https://music.apple.com/us/album/lose-you/6815435446?i=6815435447",
      "youtube": "https://www.youtube.com/watch?v=ByVVVuEKBAU"
    }
  },
  {
    "id": 15,
    "slug": "henry-hoagland-after-the-show-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982",
    "title": "Henry Hoagland \"After the Show\" Single",
    "image": "/images/work/15-henry-hoagland-after-the-show-single.jpg",
    "headings": [
      "Henry Hoagland",
      "“After the Show” Single"
    ],
    "credits": [
      "Producer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/6wIGnuzWw8XOOmXU0RoyWP?si=e8b030e2d8034a96"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/6wIGnuzWw8XOOmXU0RoyWP",
      "tidal": "https://listen.tidal.com/track/444090466",
      "appleMusic": "https://music.apple.com/us/album/after-the-show/1822718517?i=1822718518",
      "youtube": "https://www.youtube.com/watch?v=bVxHDtbgefc"
    }
  },
  {
    "id": 16,
    "slug": "buffy-midflight-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wj36b-t66yk",
    "title": "Buffy \"Midflight\" Single",
    "image": "/images/work/16-buffy-midflight-single.jpg",
    "headings": [
      "Buffy",
      "“Midflight” Single"
    ],
    "credits": [
      "Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/7DPWLMIw6XNSTnehilmK4H?si=d8f1585a47d04f44"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/7DPWLMIw6XNSTnehilmK4H",
      "tidal": "https://listen.tidal.com/track/405521444",
      "appleMusic": "https://music.apple.com/us/album/midflight/1785536947?i=1785536948",
      "youtube": "https://www.youtube.com/watch?v=9oL2hgdQzcc"
    }
  },
  {
    "id": 17,
    "slug": "roland-faunte-needle-and-thread-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn",
    "title": "Roland Faunte \"Needle and Thread\" LP",
    "image": "/images/work/17-roland-faunte-needle-and-thread-lp.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/yceqlGShZZI?feature=oembed",
    "headings": [
      "Roland Faunte",
      "“Needle and Thread” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer/Bass"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/7JP7sMotsbfFLSR2i3q6kI?si=VK8-CpS3TTegZ0voYEmWyA"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/7JP7sMotsbfFLSR2i3q6kI",
      "tidal": "https://listen.tidal.com/album/345678549",
      "appleMusic": "https://music.apple.com/us/album/needle-and-thread/1732277889",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_n6cjWudYWzSKxb6WjYXI05tLt74G1MZcU"
    }
  },
  {
    "id": 18,
    "slug": "marigolding-half-of-me-has-never-been-here-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk",
    "title": "Marigolding \"Half of Me Has Never Been Here\" LP",
    "image": "/images/work/18-marigolding-half-of-me-has-never-been-here-lp.jpg",
    "headings": [
      "Marigolding",
      "“Half of Me Has Never Been Here” LP"
    ],
    "credits": [
      "Mixer/Guitar"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/08eCTqfIgiBKAzf0lx4CIo?si=pOEAd9FNTweywhvKNl-h3g"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/08eCTqfIgiBKAzf0lx4CIo",
      "tidal": "https://listen.tidal.com/album/241941240",
      "appleMusic": "https://music.apple.com/us/album/half-of-me-has-never-been-here/1638632808",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_nvIPQoYjnKLHE4Krrz88YO6gH0ygBVN4U"
    }
  },
  {
    "id": 19,
    "slug": "kyle-joseph-unmarked-pill-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c",
    "title": "Kyle Joseph \"Unmarked Pill\" Single",
    "image": "/images/work/19-kyle-joseph-unmarked-pill-single.jpg",
    "headings": [
      "Kyle Joseph “Unmarked Pill” Single"
    ],
    "credits": [
      "Artist/Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/1sRavYofPOxPHgd2JlHTjU?si=HlL_0Q9HTTqdeESi-bIWgg"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/1sRavYofPOxPHgd2JlHTjU",
      "tidal": "https://listen.tidal.com/track/243321897",
      "appleMusic": "https://music.apple.com/us/album/unmarked-pill-single/1640017669",
      "youtube": "https://www.youtube.com/watch?v=knbwejRcfhE"
    }
  },
  {
    "id": 20,
    "slug": "nick-pope-wowed-me-out-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce",
    "title": "Nick Pope \"Wowed Me Out\" LP",
    "image": "/images/work/20-nick-pope-wowed-me-out-lp.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/HeBHNliM3wc?feature=oembed",
    "headings": [
      "Nick Pope",
      "“Wowed Me Out” LP"
    ],
    "credits": [
      "Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/5zpQXUsGrQBUyddI2VO1Jy?si=V-9NHRqhRHOJysMxEAeuIQ"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/5zpQXUsGrQBUyddI2VO1Jy",
      "tidal": "https://listen.tidal.com/album/125566853",
      "appleMusic": "https://music.apple.com/us/album/wowed-me-out/1491567569",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_nIAZaWFRkwMUM9zXqdXE7kb8E6pAplUnk"
    }
  },
  {
    "id": 21,
    "slug": "sean-barna-everyone-s-a-queen-on-halloween",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wcbmf-8asrm-pnk4l-alj6l-xtxe8",
    "title": "Sean Barna \"Everyone's A Queen On Halloween\"",
    "image": "/images/work/21-sean-barna-everyone-s-a-queen-on-halloween.jpg",
    "headings": [
      "Sean Barna",
      "“Everyone’s A Queen On Halloween” Single"
    ],
    "credits": [
      "Producer/Engineer/Mixer/Performer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/0W4yOqh6AxDP2S6YioscGl?si=b3459157cb6a4be4"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/0W4yOqh6AxDP2S6YioscGl",
      "tidal": "https://listen.tidal.com/track/503046647",
      "appleMusic": "https://music.apple.com/us/album/everyones-a-queen-on-halloween/1881510225?i=1881510226",
      "youtube": "https://www.youtube.com/watch?v=UnCps81HncM"
    }
  },
  {
    "id": 22,
    "slug": "aerhart-the-keeper-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wj36b-mlg6r",
    "title": "Aerhart \"The Keeper\" LP",
    "image": "/images/work/22-aerhart-the-keeper-lp.jpg",
    "headings": [
      "Aerhart",
      "“The Keeper” LP"
    ],
    "credits": [
      "Co-Producer/Mixer/Instrumentalist"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/0VIzN5erpaComxHDNypRwk?si=e4f1f9396dbc469e"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/0VIzN5erpaComxHDNypRwk",
      "tidal": "https://listen.tidal.com/track/400654120",
      "appleMusic": "https://music.apple.com/us/album/the-keeper/1794954440",
      "youtube": "https://www.youtube.com/watch?v=Ml2ie6jG-i0"
    }
  },
  {
    "id": 23,
    "slug": "youth-in-a-roman-field-get-caught-trying-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6",
    "title": "Youth In A Roman Field \"Get Caught Trying\" LP",
    "image": "/images/work/23-youth-in-a-roman-field-get-caught-trying-lp.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/NmKKBtAkVEE?start=123&feature=oembed",
    "headings": [
      "Youth In A Roman Field",
      "“Get Caught Trying” LP"
    ],
    "credits": [
      "Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/0wZCtCt1PZiWolPJqRIClC?si=wvKczPNpQDSVzPIvRVEkzg"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/0wZCtCt1PZiWolPJqRIClC",
      "tidal": "https://listen.tidal.com/album/433537693",
      "appleMusic": "https://music.apple.com/us/album/get-caught-trying-feat-claire-wellin/1812060636",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_lk0C1zgQka4WZnuAjwAZJyBMapG57U7W4"
    }
  },
  {
    "id": 24,
    "slug": "forever-honey-could-i-come-here-alone-ep",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h",
    "title": "Forever Honey \"Could I Come Here Alone\" EP",
    "image": "/images/work/24-forever-honey-could-i-come-here-alone-ep.jpg",
    "headings": [
      "Forever Honey",
      "“Could I Come Here Alone” EP"
    ],
    "credits": [
      "Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/1wHYIVOff3V4eVXRIOMk30?si=YJEtQ7BkRRmCQRdSWnMMFQ"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/1wHYIVOff3V4eVXRIOMk30",
      "tidal": "https://listen.tidal.com/album/402591050",
      "appleMusic": "https://music.apple.com/us/album/could-i-come-here-alone-ep/1782458167",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_mCTNP7C3Ap6EpjLb254Fg_9B10kARR1LE"
    }
  },
  {
    "id": 25,
    "slug": "forever-honey-satellite-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys",
    "title": "Forever Honey \"Satellite\" Single",
    "image": "/images/work/25-forever-honey-satellite-single.jpg",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/62klWvuKW2k?feature=oembed",
    "headings": [
      "Forever Honey",
      "“Satellite” Single"
    ],
    "credits": [
      "Producer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/4TmCePyUYhoW7GrjjYjaG9?si=037b67e083f74769"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/4TmCePyUYhoW7GrjjYjaG9",
      "tidal": "https://listen.tidal.com/track/443015560",
      "appleMusic": "https://music.apple.com/us/album/satellite/1821595494?i=1821595495",
      "youtube": "https://www.youtube.com/watch?v=62klWvuKW2k"
    }
  },
  {
    "id": 26,
    "slug": "sam-pearce-bay-state-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj",
    "title": "Sam Pearce \"Bay State\" LP",
    "image": "/images/work/26-sam-pearce-bay-state-lp.jpg",
    "headings": [
      "Sam Pearce",
      "“Bay State” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer/Bass"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/6pptxv5lg5kaYWO99WMtgH?si=8SxbG_WJSzyX0QyQVdEL2w"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/6pptxv5lg5kaYWO99WMtgH",
      "tidal": "https://listen.tidal.com/album/179700949",
      "appleMusic": "https://music.apple.com/us/album/bay-state/1561884989",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_mKHQWADh7w4vrZ_MGiqrjJxvaTh4OvXxY"
    }
  },
  {
    "id": 27,
    "slug": "monitor-morning-song-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf",
    "title": "Monitor \"Morning Song\" LP",
    "image": "/images/work/27-monitor-morning-song-lp.jpg",
    "headings": [
      "Monitor",
      "“Morning Song” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/7pYvCApDcVC48yz7WZvJzX?si=c7QI38aLTau7zcNsUq_ycQ"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/7pYvCApDcVC48yz7WZvJzX",
      "tidal": "https://listen.tidal.com/album/182937074",
      "appleMusic": "https://music.apple.com/us/album/morning-song/1566030422",
      "youtube": "https://www.youtube.com/watch?v=kFORIF9kERo"
    }
  },
  {
    "id": 28,
    "slug": "justin-bloom-better-together-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk",
    "title": "Justin Bloom \"Better Together\" LP",
    "image": "/images/work/28-justin-bloom-better-together-lp.jpg",
    "headings": [
      "Justin Bloom",
      "“Better Together” LP"
    ],
    "credits": [
      "Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/3oYNk3PTRcg7zHHeqrKVX9?si=BdFsSXweTRyO3nt7DpKqmw"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/3oYNk3PTRcg7zHHeqrKVX9",
      "tidal": "https://listen.tidal.com/album/140425228",
      "appleMusic": "https://music.apple.com/us/album/better-together-feat-benjy-ali-alex-lorraine/1512222853",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_m0XTrnu2dMAqy6mMZeGcMREIce51xPOY8"
    }
  },
  {
    "id": 29,
    "slug": "lizdelise-holy-matrimony-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wj36b-t4npg",
    "title": "Lizdelise \"Holy Matrimony\" LP",
    "image": "/images/work/29-lizdelise-holy-matrimony-lp.jpg",
    "headings": [
      "Lizdelise",
      "“Holy Matrimony” LP"
    ],
    "credits": [
      "Song: Tell Me",
      "Producer/Engineer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/7ji2r6d7ytCr2dWAVQFTEs?si=43c79be81b224c9b"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/7ji2r6d7ytCr2dWAVQFTEs",
      "tidal": "https://listen.tidal.com/track/98822863",
      "appleMusic": "https://music.apple.com/us/album/holy-matrimony/1442464957",
      "youtube": "https://www.youtube.com/watch?v=HQUeb2w8vX0"
    }
  },
  {
    "id": 30,
    "slug": "nick-christian-macdonald-rain-would-gather-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5",
    "title": "Nick Christian Macdonald \"Rain Would Gather\" LP",
    "image": "/images/work/30-nick-christian-macdonald-rain-would-gather-lp.jpg",
    "headings": [
      "Nick Christian Macdonald",
      "“Rain Would Gather” LP"
    ],
    "credits": [
      "Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/548jR3JATfUQinHEOVuC6v?si=GeKw3gVgQ4K2m4uCMinEkg"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/548jR3JATfUQinHEOVuC6v",
      "tidal": "https://listen.tidal.com/album/181047450",
      "appleMusic": "https://music.apple.com/us/album/rain-would-gather/1563621736",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_lOKZfAiB7bYfChM5eQHK7uKwaAvy4Myao"
    }
  },
  {
    "id": 31,
    "slug": "laura-wolf-good-veins-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8",
    "title": "Laura Wolf \"Good Veins\" Single",
    "image": "/images/work/31-laura-wolf-good-veins-single.jpg",
    "headings": [
      "Laura Wolf",
      "“Good Veins” Single"
    ],
    "credits": [
      "Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/7etv7Cz20wJPgYsFPO9fpO?si=50991e1f580b4eb1"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/7etv7Cz20wJPgYsFPO9fpO",
      "tidal": "https://listen.tidal.com/track/119910586",
      "appleMusic": "https://music.apple.com/us/album/good-veins/1483139153?i=1483139154",
      "youtube": "https://www.youtube.com/watch?v=rsczqWM7P30"
    }
  },
  {
    "id": 32,
    "slug": "justin-bloom-found-sight-single",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry",
    "title": "Justin Bloom \"Found Sight\" Single",
    "image": "/images/work/32-justin-bloom-found-sight-single.jpg",
    "headings": [
      "Justin Bloom",
      "“Found Sight” Single"
    ],
    "credits": [
      "Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/7KbidI5GGIJNSgExrzDCAA?si=6c992601a9c14247"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/track/7KbidI5GGIJNSgExrzDCAA",
      "tidal": "https://listen.tidal.com/track/101319285",
      "appleMusic": "https://music.apple.com/us/album/found-sight/1447324415?i=1447324418",
      "youtube": "https://www.youtube.com/watch?v=__c6ixIQ-uA"
    }
  },
  {
    "id": 33,
    "slug": "adler-hall-beware-the-water-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-l768l",
    "title": "Adler Hall \"Beware the Water\" LP",
    "image": "/images/work/33-adler-hall-beware-the-water-lp.jpg",
    "headings": [
      "Adler Hall",
      "“Beware the Water” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer/Guitar"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://adlerhall.bandcamp.com/album/beware-the-water"
      }
    ]
  },
  {
    "id": 34,
    "slug": "adler-hall-tourist-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls",
    "title": "Adler Hall \"Tourist\" LP",
    "image": "/images/work/34-adler-hall-tourist-lp.jpg",
    "headings": [
      "Adler Hall",
      "“Tourist” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer/Guitar/Bass"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/3kny8Vyz60manJssFgAqEI?si=3J7e4MV6TxWp-ml4_vNbdQ"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/3kny8Vyz60manJssFgAqEI",
      "tidal": "https://listen.tidal.com/album/64555092",
      "appleMusic": "https://music.apple.com/us/album/tourist-pt-1/1150028091",
      "youtube": "https://www.youtube.com/watch?v=zzw9dRzYyWM"
    }
  },
  {
    "id": 35,
    "slug": "sea-offs-en-root-ep",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88",
    "title": "Sea Offs \"En Root\" EP",
    "image": "/images/work/35-sea-offs-en-root-ep.jpg",
    "headings": [
      "Sea Offs",
      "“En root” EP"
    ],
    "credits": [
      "Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/6l4oHsKJhT4VjIcQwBObOY?si=csvZ1w1UTsWFMA1-HzVz0w"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/6l4oHsKJhT4VjIcQwBObOY",
      "tidal": "https://listen.tidal.com/album/133883013",
      "appleMusic": "https://music.apple.com/us/album/en-root-ep/1502206787",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_kxX9wWR2EIZ-p8F4hAoal61u-PdAcN4jw"
    }
  },
  {
    "id": 36,
    "slug": "cold-weather-boy-fog-ep",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe",
    "title": "Cold Weather Boy \"Fog\" EP",
    "image": "/images/work/36-cold-weather-boy-fog-ep.jpg",
    "headings": [
      "Cold Weather Boy",
      "“Fog” EP"
    ],
    "credits": [
      "Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/1UfqMxOQr3z1aRg7SHsICM?si=Nlx7wVEISrahQZsuzQzNMQ"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/1UfqMxOQr3z1aRg7SHsICM",
      "tidal": "https://listen.tidal.com/album/106448900",
      "appleMusic": "https://music.apple.com/us/album/fog-ep/1457520936",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_n5lEDKf8BQBAMYIOe1_5nlkvZfDqT7lVI"
    }
  },
  {
    "id": 37,
    "slug": "nick-pope-howl-and-flood-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wcbmf",
    "title": "Nick Pope \"Howl and Flood\" LP",
    "image": "/images/work/37-nick-pope-howl-and-flood-lp.jpg",
    "headings": [
      "Nick Pope",
      "“Howl and Flood” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/1krLfekXrG2IidJLhmUvb1?si=T4cnSHecTpmg9DgMdQE-mw"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/1krLfekXrG2IidJLhmUvb1",
      "tidal": "https://listen.tidal.com/album/72938742",
      "appleMusic": "https://music.apple.com/us/album/howl-and-flood/1227445744",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_nGf55ZpdJZ4xX5VgGlCGx6n572Y-w6GdE"
    }
  },
  {
    "id": 38,
    "slug": "monitor-memorand-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wcbmf-8asrm",
    "title": "Monitor \"Memorand\" LP",
    "image": "/images/work/38-monitor-memorand-lp.jpg",
    "headings": [
      "Monitor",
      "“Monitor” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/1bwncptWjEQnjW0XFuDSyw?si=mEZYSXWYQh2DU5pA5CSNfw"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/1bwncptWjEQnjW0XFuDSyw",
      "tidal": "https://listen.tidal.com/album/79460895",
      "appleMusic": "https://music.apple.com/us/album/memorand/1291710711",
      "youtube": "https://www.youtube.com/watch?v=abNaQmUxxJU"
    }
  },
  {
    "id": 39,
    "slug": "nick-pope-souvenirs-and-astronauts-lp",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wcbmf-8asrm-pnk4l",
    "title": "Nick Pope \"Souvenirs and Astronauts\" LP",
    "image": "/images/work/39-nick-pope-souvenirs-and-astronauts-lp.jpg",
    "headings": [
      "Nick Pope",
      "“Souvenirs and Astronauts” LP"
    ],
    "credits": [
      "Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/album/7jp76Qg3EhTVhFKj2SAUzs?si=0sL608J4Rcy-32Kk8S3UOg"
      }
    ],
    "streamingLinks": {
      "spotify": "https://open.spotify.com/album/7jp76Qg3EhTVhFKj2SAUzs",
      "tidal": "https://listen.tidal.com/album/66671604",
      "appleMusic": "https://music.apple.com/us/album/souvenirs-and-astronauts/1171252989",
      "youtube": "https://www.youtube.com/playlist?list=OLAK5uy_mXeRVVf5COVYLMbiIgguP2MYPRSnxf1BI"
    }
  },
  {
    "id": 40,
    "slug": "marigolding-both-ep",
    "legacyPath": "/work/project-one-f5w4d-knx97-5xn4c-szbx6-ftw2h-er982-rz8hl-tylrk-twfys-bgehr-tx5xf-bpbwj-8zhfx-zx8y5-s76jr-h57hn-rjwce-rydyk-ap8s8-586ry-fmjh3-r9b88-r26ls-y25xd-h6cbe-4dkrp-wcbmf-8asrm-pnk4l-8b8rw",
    "title": "Marigolding \"Both\" EP",
    "image": "/images/work/40-marigolding-both-ep.jpg",
    "headings": [
      "Marigolding",
      "“Both” EP"
    ],
    "credits": [
      "Producer/Engineer/Mixer"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://marigolding.bandcamp.com/album/both"
      }
    ]
  }
];

export function findProjectByPath(pathname: string): Project | undefined {
  const normalized = pathname.replace(/\/+$/, "");
  const slugPart = normalized.replace(/^\/work\//, "");
  return PROJECTS.find(
    (p) => p.slug === slugPart || p.legacyPath.replace(/\/+$/, "") === normalized
  );
}
