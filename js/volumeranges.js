let sfxVol = 0.5;
let ambienceVol = 0.5;
let sfxLast = 0.5;        
let ambienceLast = 0.5;

function setVolumes() 
{
    let savedSfx = getCookie("doordle-sfx-volume");
    let savedAmbience = getCookie("doordle-ambience-volume");

    updateSfx(savedSfx !== null ? savedSfx : sfxVol);
    updateAmbience(savedAmbience !== null ? savedAmbience : ambienceVol);
}

function updateSlider(slider) 
{
    let v = Number(slider.value);
    slider.style.setProperty('--range-progress', v);

    if (slider.id == "rangeSfx") {
        sfxVol = v;
        if (v > 0) sfxLast = v;

        setCookie("doordle-sfx-volume", v);
    }
    else {
        ambienceVol = v;
        if (v > 0) ambienceLast = v;

        if (window.ambienceSound)
            window.ambienceSound.volume(v);

        setCookie("doordle-ambience-volume", v);  
    }
}

function updateSfx(val) {
    let num = Number(val);

    let slider = document.getElementById("rangeSfx");
    slider.value = num;
    updateSlider(slider);

    document.getElementById("iconSfx").src = "assets/images/icon" + ((num == 0) ? "No" : "") + "Sfx.png";
}

function updateAmbience(val) {
    let num = Number(val);

    let slider = document.getElementById("rangeAmbience");
    slider.value = num;
    updateSlider(slider);

    document.getElementById("iconAmbience").src = "assets/images/icon" + ((num == 0) ? "No" : "") + "Ambience.png";
}

function toggleSfx() {
    updateSfx(sfxVol > 0 ? 0 : sfxLast);
}

function toggleAmbience() {
    updateAmbience(ambienceVol > 0 ? 0 : ambienceLast);
}