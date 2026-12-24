// This is the only file you edit to update the site.
//
// NEW ENTRY   copy a block in `entries`, change it, save. Order doesn't matter: newest date shows first.
// PHOTOS      put the image in the photos/ folder (JPEG, PNG or WebP), then add src: "photos/name.jpg".
//             Until a photo has a src, its `sketch` shows: cup, road, flower, pear, mountain, dog or chip.
// MUSIC       give a song a link, or put an MP3 you own in music/ and use file: "music/name.mp3".
// STICKER     optional, on any entry: sticker: "pear" (same names as the sketches).
// fwef
// Long entries run onto the next page by themselves. Leave a blank line between paragraphs. Delete `sample: true` once the words are yours.

const entries = [
  {
    id: "this-week",
    date: "2026-12-23",
    title: "What this week looked like",
    sample: true,
    text: `so I've had this thanksgiving card sitting on my desk for the past two months and I never got a chance to mail it to you. 

I kinda realized that I should probably stop doing things like this as much as it feels weird. I texted you on thanksgiving and I had so much more to say but again, I had to hold myself back. `,
    photos: [{ sketch: "cup", alt: "", caption: "reading spot" }],
    sticker: "chip"
  },
  {
    id: "back-from-mexico",
    date: "2026-11-27",
    title: "Back from Mexico",
    sample: true,
    text: `I landed in Seattle last night at 7:45 and drove home. Thanksgiving with the family today.

The best part of the trip was my grandma. She gave me a hug and said some kind things to me, and I've been thinking about it since. I figured out that words like that matter to me more than any gift does.`,
    photos: [{ sketch: "road", alt: "", caption: "the drive home" }, { sketch: "flower", alt: "", caption: "marigolds" }],
    sticker: "flower",
    song: "La Llorona"
  },
  {
    id: "pear-season",
    date: "2026-08-15",
    title: "Pear season",
    sample: true,
    text: `I grew up picking pears with my parents, and I still go back every summer to help them.

Add the part only you would know here: the heat, the ladder, what your dad says when you slow down.`,
    photos: [{ sketch: "pear", alt: "", caption: "almost ready" }],
    sticker: "pear"
  }
];

// Photos that aren't part of an entry. Entry photos join the gallery by themselves.
const photos = [
  { sketch: "mountain", alt: "", caption: "clear morning", date: "2026-12-05" },
  { sketch: "dog", alt: "", caption: "waiting on me", date: "2026-10-18" },
  { sketch: "chip", alt: "", caption: "work brain", date: "2026-09-20" }
];

const songs = [
  { title: "La Llorona", by: "Ángela Aguilar", link: "https://www.youtube.com/results?search_query=angela+aguilar+la+llorona" },
  { title: "The Strokes", by: "Any album", link: "https://www.youtube.com/results?search_query=the+strokes" },
  { title: "Joan Sebastian", by: "Any album", link: "https://www.youtube.com/results?search_query=joan+sebastian" }
];
