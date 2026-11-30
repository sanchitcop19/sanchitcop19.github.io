/* ============================================================
   EDIT THIS FILE — nothing else.

   The global is still called BIRTHDAY so the caption editor at
   /tools/captions.html can read and update this page like the
   others. It's just a name.

   weddingDate drives the live "together for" counter and the
   "Happy Nth Anniversary" line. Use YYYY-MM-DD.

   Moments run oldest first. To add another, drop it into the
   list in the right spot — the left/right alternation sorts
   itself out. Fields: photo, date, title, and an optional
   caption. A moment with no photo renders as a quiet italic
   interlude.

   The setup panel at the bottom shows until weddingDate is set
   and there's at least one moment.

   Adding more:  ./add-photos.sh ~/some/folder
   Publishing:   git add . && git commit -m "photos" && git push
   ============================================================ */

window.BIRTHDAY = {
    /* ── Hero ─────────────────────────────────────────────── */

    name: "Mom & Dad",

    /* YYYY-MM-DD. Leave blank to hide the counter. */
    weddingDate: "",

    /* Leave blank and it becomes "Happy 30th Anniversary ♥"
       (or whichever number it is) once weddingDate is set. */
    eyebrow: "",

    /* Leave blank and it becomes "Married 8 December 1996". */
    subtitle: "",

    /* ── A poem before the timeline ───────────────────────── */
    /* A starter. Make it yours — the inside jokes are what land. */

    poem: [
        "Two people said yes on an ordinary day,",
        "And somehow it's still the best thing they say.",
        "Through cities and chaos, through money and none,",
        "Through raising a kid who thinks he's the fun one.",
        "You argue like pros and you make up like pros,",
        "You still split the last bite, and everyone knows.",
        "Whatever I've got that is gentle or wise,",
        "I learnt it from you two, right in front of my eyes.",
    ],

    /* ── The timeline ─────────────────────────────────────── */
    /* Oldest first. They alternate left/right automatically. */

    /* Each one looks like this:

       { photo: "photos/wedding.jpg", date: "December 1996", title: "The day you said yes" },

       The caption editor (/tools/captions.html) can upload photos
       and fill this list in for you. */

    moments: [
        {
            photo:   "photos/01-snow-day.jpg",
            date:    "Early 2000s",
            title:   "Little me, big snow",
            caption: "Dad made sure my first snow day was a proper one.",
        },
        {
            photo:   "photos/02-dance-floor.jpg",
            date:    "Around 2017",
            title:   "First on the dance floor",
            caption: "Some things never change: you two are always the first ones dancing.",
        },
        {
            photo:   "photos/03-red-dress-dance.jpg",
            date:    "December 2017",
            title:   "Showstoppers",
            caption: "Dad in a bow tie, Mom in red, and the whole room watching.",
        },
        {
            photo:   "photos/04-flower-wall-dance.jpg",
            date:    "January 2018",
            title:   "In perfect step",
            caption: "Years in and still matching each other's moves.",
        },
        {
            photo:   "photos/05-with-friends.jpg",
            date:    "Around 2019",
            title:   "Adopted by my friends",
            caption: "Every friend of mine ends up calling you family.",
        },
        {
            photo:   "photos/06-by-the-sea.jpg",
            date:    "January 2020",
            title:   "By the sea",
            caption: "Sunshine, sea breeze, and the two of you as close as ever.",
        },
        {
            photo:   "photos/07-christmas-eve-hike.jpg",
            date:    "December 2020",
            title:   "Christmas Eve on the trail",
            caption: "Bundled up in the woods, all three of us together.",
        },
        {
            photo:   "photos/08-forest-walk.jpg",
            date:    "January 2021",
            title:   "New year, new trails",
            caption: "Mom, wrapped up warm and waving us on.",
        },
        {
            photo:   "photos/09-grand-canyon.jpg",
            date:    "December 2021",
            title:   "At the Grand Canyon",
            caption: "Big views, bigger hugs.",
        },
        {
            photo:   "photos/10-giant-naan.jpg",
            date:    "March 2023",
            title:   "A naan for the whole family",
            caption: "Dad finally meets his match.",
        },
        {
            photo:   "photos/11-mount-rainier.jpg",
            date:    "September 2023",
            title:   "Mount Rainier",
            caption: "Mountains, fall colors, and the two of you side by side.",
        },
        {
            photo:   "photos/12-idaho.jpg",
            date:    "Around 2024",
            title:   "Idaho",
            caption: "Dad on selfie duty while Mom takes the throne.",
        },
        {
            photo:   "photos/14-kashmir-horses.jpg",
            date:    "Spring 2025",
            title:   "Kashmir on horseback",
            caption: "Snow on the peaks, pines all around, and Dad riding like he was born in the saddle.",
        },
        {
            photo:   "photos/13-fall-colors.jpg",
            date:    "Fall 2025",
            title:   "Fall colors",
            caption: "Red leaves, tall pines, and the two of you, still each other's favorite view.",
        },
        {
            photo:   "photos/15-rainforest-umbrella.jpg",
            date:    "Fall 2025",
            title:   "Camping in the rain",
            caption: "Dad on umbrella duty, Mom supervising. Teamwork, as always.",
        },
    ],

    /* ── The closing note ─────────────────────────────────── */

    closing: {
        title: "Happy Anniversary ♥",
        body: "",
        signoff: "— Sanchit",
    },
};
