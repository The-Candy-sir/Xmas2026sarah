
/* =========================================
   OUR LITTLE WORLD
   A Christmas Gift from Jino to Sarah
   JavaScript
========================================= */


/* =========================================
   1. TIME SETTINGS
========================================= */

const TIME_ZONES = {
    china: "Asia/Shanghai",
    france: "Europe/Paris"
};


/* =========================================
   2. LIVE CLOCKS
========================================= */

function updateClocks() {

    const now = new Date();

    // Guangzhou clock
    const chinaTime = new Intl.DateTimeFormat("en-GB", {
        timeZone: TIME_ZONES.china,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    }).format(now);

    const chinaDate = new Intl.DateTimeFormat("en-GB", {
        timeZone: TIME_ZONES.china,
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(now);


    // Nice / Paris clock
    const franceTime = new Intl.DateTimeFormat("en-GB", {
        timeZone: TIME_ZONES.france,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    }).format(now);

    const franceDate = new Intl.DateTimeFormat("en-GB", {
        timeZone: TIME_ZONES.france,
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(now);


    document.getElementById("china-clock").textContent = chinaTime;
    document.getElementById("china-date").textContent = chinaDate;

    document.getElementById("france-clock").textContent = franceTime;
    document.getElementById("france-date").textContent = franceDate;

}

updateClocks();
setInterval(updateClocks, 1000);



/* =========================================
   3. RELATIONSHIP COUNTER
========================================= */

// July 9, 2025 at midnight in China.
// Change the time here if you want a more precise starting moment.

const relationshipStart = new Date("2025-07-09T00:00:00+08:00");

function updateRelationshipCounter() {

    const now = new Date();

    let difference = now - relationshipStart;

    if (difference < 0) {
        difference = 0;
    }

    const seconds = Math.floor(difference / 1000);

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;


    document.getElementById("counter-days").textContent = days;

    document.getElementById("counter-hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("counter-minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("counter-seconds").textContent =
        String(remainingSeconds).padStart(2, "0");

}

updateRelationshipCounter();
setInterval(updateRelationshipCounter, 1000);



/* =========================================
   4. NICE LOCAL DATE
========================================= */

// Get the actual calendar date in Nice.
// This works even when the visitor is in China.

function getNiceDate() {

    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: TIME_ZONES.france,
        year: "numeric",
        month: "numeric",
        day: "numeric"
    }).formatToParts(new Date());

    const result = {};

    parts.forEach(part => {
        if (part.type !== "literal") {
            result[part.type] = Number(part.value);
        }
    });

    return {
        year: result.year,
        month: result.month,
        day: result.day
    };

}



/* =========================================
   5. THE 24 ADVENT SURPRISES
========================================= */

// Each day has:
// 1. A title
// 2. A little illustration
// 3. A message
// 4. A secret note
// 5. A song

const adventSurprises = [

    {
        title: "la petit Boujour",
        image: "💌",
        message: "Ciao,ma belle Xmas is arrveing ,and I prepare this beatuful advent calendar for you.",
        secret: "Chaque jour,il y a un secret et un chasion pour toi.",
        song: "Les Champs-Élysées"
    },
    {
        title: "Ma femme a rire grande",
        image: "😁",
        message: "Your smile is one of my favourite things in this world. I hope today gives you a thousand reasons to smile.",
        secret: "I will laugh czarily when I talk to others,some people thinks I psycho,but I just remember your viasge in my mind.",
        song: "EXO Smile On My Face"
    },

    {
        title: "A Warm Hug",
        image: "🤗",
        message: "Toujour remember the moments hold your body.",
        secret: "I wish I could teleport to Nice for five minutes just to hug you.",
        song: "BTS – Hold Me Tight（잡아줘）"
    },

    {
        title: "Our First Meeting",
        image: "🏕",
        message: "Nuremberg,we buried too many memories la-bas.",
        secret: "Do you remember know my memoire to you? Brillant ,hot ,and a little bit shy",
        song: "相亲相爱-丁于"
    },

    {
        title: "Our First Adventure",
        image: "🎒",
        message: "Out of campsite,we went to a local resto to eat dinner,they have local Bavarian sausages.",
        secret: "Chinese sausages is better,greater,bigger that Germanys,espcially mine .",
        song: "Mastermind - Taylor Swift"
    },

    {
        title: " Marseille",
        image: "👆🏿",
        message: "You told me that your favourite singer is Jul.",
        secret: "Actually, I've always been a bit confused about the pronunciation of raper and rapper but they have little differences.",
        song: "Tchikita- JUl"
    },

    {
        title: "A Beautiful Memory",
        image: "📸",
        message: "Every photograph tells a story. I hope we keep collecting memories that we will smile about years from now.",
        secret: "My favourite memories are not always the biggest ones. Sometimes they are just the little moments with you.",
        song: "Photograph - Ed Sheeran"
    },

    {
        title: "A Little Wish",
        image: "🎁",
        message: "If I could make one Christmas wish, it would be to spend more ordinary days with you.",
        secret: "I don't need a perfect life. I just want a life where we can share it together.",
        song: "Perfect - Ed Sheeran"
    },

    {
        title: "The Distance",
        image: "🌍",
        message: "Nice and Guangzhou may be far apart on a map, but distance cannot measure how much someone means to you.",
        secret: "9400 kilometres is just a number. You are much closer to me than that.",
        song: "I Won't Give Up - Jason Mraz"
    },

    {
        title: "Tallinn",
        image: "🌷",
        message: "Entendu dire il y a medieval fairy tale town with the best preservation.",
        secret: "I think you are really match whit that ville,cause you look like a princess of fairy tales town.",
        song: "Bloom - The Paper Kites"
    },

    {
        title: "Your Kind Heart",
        image: "🦋",
        message: "There are so many little things about you that I appreciate. Your kindness, your personality, and the way you make my days brighter.",
        secret: "I hope you know how special you are to me.",
        song: "Lover - Taylor Swift"
    },

    {
        title: "Helsinki",
        image: "🌙",
        message: "I want to go to Finland to see the aurora, Santa Claus is there.",
        secret: "Wizz airline is ready.",
        song: "Snowman - Sia"
    },

    {
        title: "Strasbourg",
        image: "🚂",
        message: "The Christmas market in Strasbourg is world-renowned. They speak both French and German.",
        secret: "Ich komme aus Deutschland.",
        song: "I'm Yours - Jason Mraz"
    },

    {
        title: "Little Things",
        image: "🍓",
        message: "Love is also about little things: remembering, listening, laughing, and making time for each other.",
        secret: "I want to keep learning all the little things that make you happy.",
        song: "Best Part - Daniel Caesar"
    },

    {
        title: "A Future Home",
        image: "🏡",
        message: "I sometimes imagine a little home where we can decorate the Christmas tree together every December.",
        secret: "We should have a mansion instead of an apartment.",
        song: "Home - Michael Bublé"
    },

    {
        title: "A Thousand Kisses",
        image: "💋",
        message: "Sending you a thousand kisses from far away. Keep a few for tomorrow!",
        secret: "If I were there, I would probably never want to say goodbye.",
        song: "Kiss Me - Sixpence None the Richer"
    },

    {
        title: "Our Little World",
        image: "🌎",
        message: "The world is huge, but somehow we found each other. I think that is something worth celebrating.",
        secret: "Of all the people in the world, I am so happy that our paths crossed.",
        song: "The Luckiest - Ben Folds"
    },

    {
        title: "A Promise",
        image: "🤝",
        message: "Stay with you is my promise.",
        secret: "I want us to be a team, through the easy days and the difficult ones.",
        song: "Stand by Me - Ben E. King"
    },

    {
        title: "Quebec",
        image: "🕯️",
        message: "Quebec experiences heavy snowfall during winter, Let's go there to live for two years .",
        secret: "The Korean drama Ghost was filmed in Quebec.",
        song: "Have Yourself a Merry Little Christmas"
    },

    {
        title: "A Little Snowman",
        image: "⛄",
        message: "Imagine us building a snowman together, laughing at how silly it looks, and taking too many photographs.",
        secret: "Actually both Nice and Canton never snow.",
        song: "Winter Wonderland"
    },

    {
        title: "My Favourite Person",
        image: "❤️",
        message: "You are not just someone I love. You are someone I want to share my everyday life with.",
        secret: "I am grateful that I get to call you my favourite person.",
        song: "Just the Way You Are - Bruno Mars"
    },

    {
        title: "Almost Christmas",
        image: "🔔",
        message: "Only a little more to go! I hope you can feel the Christmas magic around you today.",
        secret: "I have been looking forward to giving you this little website.",
        song: "Last Christmas - talor swift!"
    },

    {
        title: "One More Sleep",
        image: "🎅",
        message: "Tomorrow is Christmas Eve! Hope you have great with you parents Lea and Milo.",
        secret: "I used to dream have xmas dinner with our family.",
        song: "It's Beginning to Look a Lot Like Christmas"
    },

    {
        title: "Christmas Eve",
        image: "🎄",
        message: "The most magic night in a year.",
        secret: "Stay with me.Stay with me!Stay with me!!.",
        song: "Stay With Me"
    }

];



/* =========================================
   6. ADVENT CALENDAR ELEMENTS
========================================= */

const adventGrid = document.getElementById("advent-grid");
const adventModal = document.getElementById("advent-modal");

const closeAdventButton = document.getElementById("close-advent");

const adventDayLabel = document.getElementById("advent-day-label");
const adventTitle = document.getElementById("advent-title");
const adventImage = document.getElementById("advent-image");
const adventMessage = document.getElementById("advent-message");
const adventSecret = document.getElementById("advent-secret");
const adventSong = document.getElementById("advent-song");

const progressText = document.getElementById("advent-progress-text");
const progressBar = document.getElementById("advent-progress-bar");

const christmasSpecial = document.getElementById("christmas-special");


/* Store opened doors separately for each year */

function getOpenedDoors(year) {

    try {
        const saved = localStorage.getItem(
            "sarah-advent-opened-" + year
        );

        return saved ? JSON.parse(saved) : [];

    } catch (error) {
        return [];
    }

}


function saveOpenedDoors(year, openedDoors) {

    try {
        localStorage.setItem(
            "sarah-advent-opened-" + year,
            JSON.stringify(openedDoors)
        );

    } catch (error) {
        console.warn("Could not save Advent progress.", error);
    }

}



/* =========================================
   7. RENDER ADVENT CALENDAR
========================================= */

function renderAdventCalendar() {

    const today = getNiceDate();

    const year = today.year;
    const month = today.month;
    const day = today.day;

    const openedDoors = getOpenedDoors(year);

    adventGrid.innerHTML = "";


    adventSurprises.forEach((surprise, index) => {

        const doorNumber = index + 1;

        const isUnlocked =
            month === 12 && day >= doorNumber;

        const isOpened =
            openedDoors.includes(doorNumber);


        const door = document.createElement("button");

        door.type = "button";

        door.className = "advent-door";

        if (!isUnlocked) {
            door.classList.add("locked");
        }

        if (isOpened) {
            door.classList.add("opened");
        }

        door.disabled = !isUnlocked;

        door.setAttribute(
            "aria-label",
            isUnlocked
                ? `Open December ${doorNumber}`
                : `December ${doorNumber}, locked`
        );


        door.innerHTML = `
            <span class="door-number">${doorNumber}</span>
            <span class="door-icon">
                ${isUnlocked ? surprise.image : "❄"}
            </span>
            <span class="door-label">
                ${isOpened ? "OPENED" : isUnlocked ? "OPEN ME" : "LOCKED"}
            </span>
        `;


        if (isUnlocked) {

            door.addEventListener("click", () => {
                openAdventDoor(doorNumber);
            });

        }


        adventGrid.appendChild(door);

    });


    // Update progress
    const openedCount = openedDoors.length;

    progressText.textContent =
        `${openedCount} / 24 doors opened`;

    progressBar.style.width =
        `${(openedCount / 24) * 100}%`;


    // Christmas special
    if (month === 12 && day >= 25) {
        christmasSpecial.classList.add("visible");
    } else {
        christmasSpecial.classList.remove("visible");
    }

}



/* =========================================
   8. OPEN AN ADVENT DOOR
========================================= */

function openAdventDoor(dayNumber) {

    const today = getNiceDate();

    // Check again before opening.
    // This prevents opening a future door manually.

    if (today.month !== 12 || today.day < dayNumber) {
        return;
    }

    const surprise = adventSurprises[dayNumber - 1];

    if (!surprise) {
        return;
    }


    // Fill the popup

    adventDayLabel.textContent =
        `DECEMBER ${dayNumber}`;

    adventTitle.textContent =
        surprise.title;

    adventImage.textContent =
        surprise.image;

    adventMessage.textContent =
        surprise.message;

    adventSecret.textContent =
        surprise.secret;


    // Search the song on YouTube
    adventSong.href =
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(surprise.song);

    adventSong.textContent =
        "LISTEN TO: " + surprise.song + " ♫";


    // Show modal
    adventModal.classList.add("active");

    adventModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";


    // Save progress
    const openedDoors = getOpenedDoors(today.year);

    if (!openedDoors.includes(dayNumber)) {

        openedDoors.push(dayNumber);

        saveOpenedDoors(today.year, openedDoors);

    }


    renderAdventCalendar();

}



/* =========================================
   9. CLOSE ADVENT POPUP
========================================= */

function closeAdventModal() {

    adventModal.classList.remove("active");

    adventModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


closeAdventButton.addEventListener(
    "click",
    closeAdventModal
);


// Click outside the popup to close it

adventModal.addEventListener("click", function(event) {

    if (event.target === adventModal) {
        closeAdventModal();
    }

});


// Press ESC to close

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeAdventModal();
    }

});


// First render

renderAdventCalendar();


// Refresh the calendar periodically.
// Useful when the visitor keeps the page open around midnight.

setInterval(renderAdventCalendar, 60000);



/* =========================================
   10. CHRISTMAS SNOWFALL
========================================= */

function createSnowfall() {

    const snowContainer =
        document.getElementById("snow-container");

    if (!snowContainer) {
        return;
    }

    const snowSymbols = ["❄", "❅", "❆", "·"];

    const snowCount = 35;


    for (let i = 0; i < snowCount; i++) {

        const snowflake = document.createElement("span");

        snowflake.className = "snowflake";

        snowflake.textContent =
            snowSymbols[
                Math.floor(Math.random() * snowSymbols.length)
            ];

        snowflake.style.left =
            Math.random() * 100 + "%";

        snowflake.style.fontSize =
            (8 + Math.random() * 12) + "px";

        snowflake.style.animationDuration =
            (7 + Math.random() * 12) + "s";

        snowflake.style.animationDelay =
            (-Math.random() * 15) + "s";

        snowflake.style.opacity =
            0.3 + Math.random() * 0.6;

        snowContainer.appendChild(snowflake);

    }

}

createSnowfall();



/* =========================================
   11. SAVE EDITED LOVE LETTER
========================================= */

const letterContent =
    document.querySelector(".letter-content");

const LETTER_STORAGE_KEY = "jino-sarah-christmas-letter";


function restoreLetter() {

    if (!letterContent) {
        return;
    }

    try {

        const savedLetter =
            localStorage.getItem(LETTER_STORAGE_KEY);

        if (savedLetter) {
            letterContent.innerHTML = savedLetter;
        }

    } catch (error) {
        console.warn("Could not restore the letter.", error);
    }

}


function saveLetter() {

    if (!letterContent) {
        return;
    }

    try {

        localStorage.setItem(
            LETTER_STORAGE_KEY,
            letterContent.innerHTML
        );

    } catch (error) {
        console.warn("Could not save the letter.", error);
    }

}


if (letterContent) {

    restoreLetter();

    letterContent.addEventListener(
        "input",
        saveLetter
    );

}



/* =========================================
   12. WELCOME MESSAGE
========================================= */

console.log(
    "%cMerry Christmas, Sarah! ❤️",
    "color: #bd5d4b; font-size: 22px; font-weight: bold;"
);

console.log(
    "%cMade with love by Jino, from Guangzhou to Nice.",
    "color: #668b5c; font-size: 13px;"
);

const audio = document.getElementById('bgAudio');
const btn = document.getElementById('musicBtn');
audio.volume = 0.3;

const wantAutoPlay = localStorage.getItem('bgMusicAuto') === 'on';
if (wantAutoPlay) {
  audio.play().then(()=>{
    btn.textContent = '⏸';
  }).catch(()=>{});
}

btn.addEventListener('click', () => {
  if(audio.paused){
    audio.play();
    btn.textContent = '⏸';
    localStorage.setItem('bgMusicAuto','on');
  }else{
    audio.pause();
    btn.textContent = '🎵';
    localStorage.setItem('bgMusicAuto','off');
  }
});

