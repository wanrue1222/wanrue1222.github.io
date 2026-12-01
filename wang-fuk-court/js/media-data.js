/* =====================================================================
   media-data.js: every photo, video, map and outside link on the site.
   js/media.js turns these into HTML:
     - the #gallery in index.html shows every item that has a "group"
     - any other page can place items with <div data-media="id1,id2" hidden>
     - sources.html lists every complete item under "Photos and video"

   FIELDS
     id          unique name, used in data-media="..." and in TIMELINE (js/data.js)
     type        "image" | "video" | "link" | "youtube" | "map"
     group       gallery column: "before" | "during" | "after" (leave out = not in the gallery)
     src         image: a file in assets/img/   video: a file in assets/video/
                 (files YOU added; never link to news-site images or video)
     poster      video: the still shown before it plays, a file in assets/img/
     youtubeId   youtube: the 11 characters after "watch?v=" in the YouTube link
     url         link: the page to open
     embedSrc    map: the "src" from Google Maps → Share → Embed a map
                 (must start with https://www.google.com/maps/embed)
     caption     one sentence describing what is shown
     credit      photographer / channel / organisation
     licence     "CC0" | "CC BY 4.0" | "CC BY-SA 3.0" | "CC BY-SA 4.0"
                 (linked to its licence deed; add others in LICENCE_URLS in js/media.js)
     sourceUrl   where the file came from (the Wikimedia Commons file page)
     date        optional, shown on sources.html, e.g. "26 November 2025"
     alt         image/video: real alt text describing the picture
     contentNote optional for youtube, required for video: warning shown before it plays

   REQUIRED (an item is hidden, with a console warning, until these are
   filled in; leave a field as "" until you have it):
     image:   src, alt, caption, credit, licence, sourceUrl
     video:   src, poster, alt, caption, credit, licence, sourceUrl, contentNote
     link:    url, caption, credit
     youtube: youtubeId, caption, credit, sourceUrl
     map:     embedSrc, caption, credit
   Rule: no images of victims (see the footer ethics note).
   ===================================================================== */
const COMMONS = "https://commons.wikimedia.org/wiki/File:";

window.MEDIA = [
  // ----- Gallery: BEFORE -----
  { id: "before-2009", type: "image", group: "before",
    src: "assets/img/before-2009.jpg",
    caption: "Wang Fuk Court in 2009. The government built its eight towers in 1983.",
    credit: "WiNG", licence: "CC BY-SA 3.0", date: "7 May 2009",
    sourceUrl: COMMONS + "Wang_Fuk_Court.jpg",
    alt: "Eight tall residential towers of Wang Fuk Court seen from a distance, with green hills behind." },

  { id: "before-netting", type: "image", group: "before",
    src: "assets/img/before-netting.jpg",
    caption: "25 November 2025, the day before the fire: the towers wrapped in bamboo scaffolding and green netting, seen from a passing train.",
    credit: "Waydwaid", licence: "CC0", date: "25 November 2025",
    sourceUrl: COMMONS + "Wang_Fuk_Court,_one_day_before_the_fire,_encased_in_bamboo_scaffolding_and_green_netting,_November_25,_2025_(1).jpg",
    alt: "Residential towers fully covered in green construction netting over bamboo scaffolding." },

  // ----- Gallery: DURING -----
  { id: "during-smoke", type: "image", group: "during",
    src: "assets/img/during-smoke.jpg",
    caption: "26 November 2025, 5:51 pm: smoke over Tai Po, seen from Tai Po Railway Pier.",
    credit: "OceanHok", licence: "CC0", date: "26 November 2025",
    sourceUrl: COMMONS + "Wang_Fuk_Court_Fire_from_Tai_Po_Railway_Pier_on_26_Nov,_1751.jpg",
    alt: "A tall column of dark smoke rising into the evening sky above Tai Po." },

  { id: "during-night", type: "image", group: "during",
    src: "assets/img/during-night.jpg",
    caption: "26 November 2025, about 9:30 pm: fire engines and ambulances below the burning towers.",
    credit: "Samson Ng (D201@EAL)", licence: "CC BY-SA 4.0", date: "26 November 2025",
    sourceUrl: COMMONS + "Wang_Fuk_Court_-_No.5_Alarm.jpg",
    alt: "Fire engines and ambulances with flashing lights on a road at night, with burning towers in the background." },

  { id: "fire-video", type: "video", group: "during",
    src: "assets/video/fire-footage.webm",
    poster: "assets/img/fire-video-poster.jpg",
    caption: "Footage of the fire, 26 November 2025 (30 seconds).",
    credit: "threads@striking_biking", licence: "CC BY-SA 4.0",
    sourceUrl: COMMONS + "2025_Tai_Po_apartment_fire_footage.webm",
    contentNote: "This video shows the burning towers. It does not show injuries.",
    alt: "Video of the burning towers." },

  // ----- Gallery: AFTER -----
  { id: "after-towers", type: "image", group: "after",
    src: "assets/img/after-towers.jpg",
    caption: "29 November 2025: the burned towers three days after the fire began.",
    credit: "Iflwlou", licence: "CC BY-SA 4.0", date: "29 November 2025",
    sourceUrl: COMMONS + "After_Wang_Fuk_Court_fire_2025-11-29_(2).jpg",
    alt: "Blackened residential towers with burned-out windows, seen from street level." },

  { id: "after-memorial", type: "image", group: "after",
    src: "assets/img/after-memorial.jpg",
    caption: "26 November 2026: people lay flowers at a memorial in Tai Po on the first anniversary.",
    credit: "啤梨頻道 BarryMa TV", licence: "CC BY 4.0", date: "26 November 2026",
    sourceUrl: COMMONS + "First_anniversary_of_deadly_Wang_Fuk_Court_fire_with_memorial_in_Tai_Po_20261126.png",
    alt: "People standing near rows of flowers laid at an outdoor memorial." },

  // ----- Outside links (timeline + housing page) -----
  { id: "history-1982", type: "link",
    url: "https://gwulo.com/media/40926",
    caption: "Wang Fuk Court under construction, 1982 (Gwulo).",
    credit: "Gwulo / Flickr user eatsee111" },

  { id: "sale-1983", type: "link",
    url: "https://gwulo.com/media/52540",
    caption: "Wang Fuk Court goes on sale, January 1983 (SCMP clipping, via Gwulo).",
    credit: "South China Morning Post, via Gwulo" },
];
