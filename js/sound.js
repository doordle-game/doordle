let sfxClick = new Howl({
    src: ['assets/sounds/sfxClick.mp3'],
    volume: sfxVol
});

let sfxHover = new Howl({
    src: ['assets/sounds/sfxHover.mp3'],
    volume: sfxVol
})

let sfxLeave = new Howl({
    src: ['assets/sounds/sfxLeave.mp3'],
    volume: sfxVol
})

let sfxThemeChange = new Howl({
    src: ['assets/sounds/sfxThemeChange.mp3'],
    volume: sfxVol
})

let sfxWin = new Howl({
    src: ['assets/sounds/sfxWin.mp3'],
    volume: sfxVol
})

const sfxclass = ".pointer";

function playSfx(sound) {
    sound.volume(sfxVol);
    sound.play();
}

document.addEventListener("mouseover", e => {
    let el = e.target.closest(sfxclass);
    if (el && !el.contains(e.relatedTarget)) playSfx(sfxHover);
});

document.addEventListener("mouseout", e => {
    let el = e.target.closest(sfxclass);
    if (el && !el.contains(e.relatedTarget)) playSfx(sfxLeave);
});

document.addEventListener("click", e => {
    if (e.target.closest(".themeBtn")) {
        playSfx(sfxThemeChange);
        return;
    }

    if (e.target.closest(sfxclass))
        playSfx(sfxClick);
});


window.ambienceSound = new Howl({
    src: [getAmbience()],
    volume: ambienceVol,
    loop: true,
    onplayerror: () => {
        window.ambienceSound.once('unlock', () => {
            window.ambienceSound.play();
        });
    }
});

setVolumes();

function getAmbience() 
{
    let theme = getCookie("doordle-theme") || "0";
    let url = "";

    switch (theme) {
        case "0": url = "https://static.wikitide.net/doorswiki/0/0b/HotelAmbience.wav"; break;
        case "1": url = "https://static.wikitide.net/doorswiki/0/0c/MinesAmbience2.mp3"; break;
        case "2": url = "assets/sounds/ambienceArchives.flac"; break;
        case "3": url = "https://static.wikitide.net/doorswiki/f/f2/Leaves.mp3"; break;
        case "4": url = "https://static.wikitide.net/doorswiki/8/8c/StairwellAmbienceLoop.ogg"; break;
        case "5": url = "assets/sounds/ambienceBackdoor.flac"; break;
        case "6": url = "assets/sounds/ambienceGlitch.ogg"; break;
        case "7": url = "assets/sounds/ambienceCringle.flac"; break;
        case "8": url = "https://static.wikitide.net/doorswiki/9/9c/DoorsManor-BeginningLoop_InGame_Loop.ogg"; break;
    }

    return url;
}

function changeAmbience() {
    if (window.ambienceSound) {
        window.ambienceSound.stop();
        window.ambienceSound.unload();
    }

    let newAmbience = new Howl({
        src: [getAmbience()],
        volume: ambienceVol,
        loop: true,
        onplayerror: () => {
            newAmbience.once("unlock", () => newAmbience.play());
        }
    });

    window.ambienceSound = newAmbience;
    newAmbience.play();
}
