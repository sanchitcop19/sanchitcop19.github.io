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
        { photo: "photos/01-snow-day.jpg", date: "2000s", title: "That one time I made a fuss for no reason" },
        { photo: "photos/02-dance-floor.jpg", date: "2017", title: "King and queen of the dance floor" },
        { photo: "photos/03-red-dress-dance.jpg", date: "2017", title: "Stealing the spotlight again" },
        { photo: "photos/04-flower-wall-dance.jpg", date: "2018", title: "Caught in the act" },
        { photo: "photos/05-with-friends.jpg", date: "2019", title: "My friends love being fed by you folks" },
        { photo: "photos/06-by-the-sea.jpg", date: "2020", title: "I probably complained about not wanting my picture taken before this lol" },
        { photo: "photos/07-christmas-eve-hike.jpg", date: "2020", title: "Showing off my new state" },
        { photo: "photos/08-forest-walk.jpg", date: "2021", title: "Mom running cold as always" },
        { photo: "photos/09-grand-canyon.jpg", date: "2021", title: "Anniversary trip to the grandest of canyons" },
        { photo: "photos/10-giant-naan.jpg", date: "2023", title: "XL naan as promised" },
        { photo: "photos/11-mount-rainier.jpg", date: "2023", title: "Beautiful couple in front of an ugly mountain" },
        { photo: "photos/14-kashmir-horses.jpg", date: "2023", title: "The one where everyone complained" },
        { photo: "photos/15-rainforest-umbrella.jpg", date: "2024", title: "Camping in the rain" },
        { photo: "photos/12-idaho.jpg", date: "2024", title: "Consolation fall trip to Idaho of all places" },
        { photo: "photos/13-fall-colors.jpg", date: "2024", title: "The one with a feast for the eyes" },
    ],

    /* ── The closing note ─────────────────────────────────── */

    closing: {
        title: "Happy Anniversary ♥",
        body: "",
        signoff: "— Sanchit",
    },
};
