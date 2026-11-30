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
    
    poem: [
        "You're first on the dance floor before the first song is through,",
        "and every shy uncle gets braver by watching you two.",
        "You've ridden through Kashmir with snow on the peaks,",
        "caught Rainier in the fall at its best of all weeks,",
        "stood at the Grand Canyon and still found a hug,",
        "met a naan the size of a living-room rug.",
        "At a campsite in the rain, with one umbrella, no plan,",
        "Dad's wrestling the spokes like a true outdoorsman,",
        "Mom's watching from the table, unbothered and grand,",
        "which is roughly how every adventure was planned.",
        "My friends call you family the minute they meet;",
        "you've got that effect on a room, on a street.",
        "Whatever I've got that is steady and true,",
        "I picked up for free, from the front row, with you.",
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
        },
        {
            photo:   "photos/02-dance-floor.jpg",
            date:    "Around 2017",
            title:   "First on the dance floor",
        },
        {
            photo:   "photos/03-red-dress-dance.jpg",
            date:    "December 2017",
            title:   "Showstoppers",
        },
        {
            photo:   "photos/04-flower-wall-dance.jpg",
            date:    "January 2018",
            title:   "In perfect step",
        },
        {
            photo:   "photos/05-with-friends.jpg",
            date:    "Around 2019",
            title:   "Adopted by my friends",
        },
        {
            photo:   "photos/06-by-the-sea.jpg",
            date:    "January 2020",
            title:   "By the sea",
        },
        {
            photo:   "photos/07-christmas-eve-hike.jpg",
            date:    "December 2020",
            title:   "Christmas Eve on the trail",
        },
        {
            photo:   "photos/08-forest-walk.jpg",
            date:    "January 2021",
            title:   "New year, new trails",
        },
        {
            photo:   "photos/09-grand-canyon.jpg",
            date:    "December 2021",
            title:   "At the Grand Canyon",
        },
        {
            photo:   "photos/10-giant-naan.jpg",
            date:    "March 2023",
            title:   "A naan for the whole family",
        },
        {
            photo:   "photos/11-mount-rainier.jpg",
            date:    "September 2023",
            title:   "Mount Rainier",
        },
        {
            photo:   "photos/12-idaho.jpg",
            date:    "Around 2024",
            title:   "Idaho",
        },
        {
            photo:   "photos/14-kashmir-horses.jpg",
            date:    "Spring 2025",
            title:   "Kashmir on horseback",
        },
        {
            photo:   "photos/13-fall-colors.jpg",
            date:    "Fall 2025",
            title:   "Fall colors",
        },
        {
            photo:   "photos/15-rainforest-umbrella.jpg",
            date:    "Fall 2025",
            title:   "Camping in the rain",
        },
    ],

    /* ── The closing note ─────────────────────────────────── */

    closing: {
        title: "Happy Anniversary ♥",
        body: "",
        signoff: "— Sanchit",
    },
};
