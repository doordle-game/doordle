const savedTheme = getCookie("doordle-theme");

if (savedTheme)
    applyTheme(savedTheme);
else
    applyTheme(0);

markSelectedTheme();

function applyTheme(value) 
{
    let bg = "#180D0Acc";
    let fg = "#FFDEBD";
    let icon = "invert(85%) sepia(21%) saturate(536%) hue-rotate(331deg) brightness(103%) contrast(104%)";
    let iconBG = "invert(4%) sepia(32%) saturate(1171%) hue-rotate(326deg) brightness(98%) contrast(96%)";

    let img = "assets/images/bgHotel.png";

    switch (value) 
    {
        case "1": bg = "#452F25cc"; fg = "#DDDFF5"; img = "assets/images/bgMines.png"; icon = "invert(84%) sepia(3%) saturate(1616%) hue-rotate(199deg) brightness(108%) contrast(92%)"; iconBG = "invert(16%) sepia(11%) saturate(1925%) hue-rotate(334deg) brightness(97%) contrast(87%)"; break;
        case "2": bg = "#333962cc"; fg = "#BCD1FF"; img = "assets/images/bgArchives.png"; icon = "invert(79%) sepia(10%) saturate(930%) hue-rotate(186deg) brightness(99%) contrast(105%)"; iconBG = "invert(19%) sepia(27%) saturate(1282%) hue-rotate(195deg) brightness(89%) contrast(85%)"; break;
        case "3": bg = "#612D24cc"; fg = "#C5E6B1"; img = "assets/images/bgOutdoors.png"; icon = "invert(89%) sepia(25%) saturate(335%) hue-rotate(47deg) brightness(95%) contrast(93%)"; iconBG = "invert(18%) sepia(32%) saturate(1290%) hue-rotate(323deg) brightness(94%) contrast(88%)"; break;
        case "4": bg = "#19181Ecc"; fg = "#C6C6C6"; img = "assets/images/bgStairwell.png"; icon = "invert(78%) sepia(0%) saturate(0%) hue-rotate(280deg) brightness(98%) contrast(102%)"; iconBG = "invert(8%) sepia(7%) saturate(1389%) hue-rotate(210deg) brightness(92%) contrast(95%)"; break;
        case "5": bg = "#2C1A0Dcc"; fg = "#FFE090"; img = "assets/images/bgBackdoor.png"; icon = "invert(87%) sepia(20%) saturate(965%) hue-rotate(335deg) brightness(105%) contrast(101%)"; iconBG = "invert(9%) sepia(55%) saturate(587%) hue-rotate(343deg) brightness(96%) contrast(96%)"; break;
        case "6": bg = "#4B2151cc"; fg = "#E08EE0"; img = "assets/images/bgGlitch.gif"; icon = "invert(83%) sepia(34%) saturate(991%) hue-rotate(240deg) brightness(91%) contrast(93%)"; iconBG = "invert(15%) sepia(34%) saturate(2300%) hue-rotate(260deg) brightness(88%) contrast(92%)"; break;
        case "7": bg = "#325630cc"; fg = "#D7F4FC"; img = "assets/images/bgCringle.png"; icon = "invert(99%) sepia(59%) saturate(1375%) hue-rotate(172deg) brightness(103%) contrast(98%)"; iconBG = "invert(27%) sepia(11%) saturate(1882%) hue-rotate(69deg) brightness(97%) contrast(87%)"; break;
        case "8": bg = "#4B1814cc"; fg = "#FFC48C"; img = "https://static.wikitide.net/doorswiki/a/a7/The_Estate_main_lobby.png"; icon = "invert(74%) sepia(47%) saturate(384%) hue-rotate(338deg) brightness(102%) contrast(103%)"; iconBG = "invert(11%) sepia(37%) saturate(1914%) hue-rotate(328deg) brightness(108%) contrast(99%)"; break;
        default: break;
    }

    document.documentElement.style.setProperty("--colorbg", bg);
    document.documentElement.style.setProperty("--colorfg", fg);
    document.documentElement.style.setProperty("--colorIcon", icon);
    document.documentElement.style.setProperty("--colorIconBG", iconBG);

    document.body.style.backgroundImage = "url(" + img + ")";
}

function markSelectedTheme(value = getCookie("doordle-theme") ?? "0") 
{
    document.querySelectorAll(".themeBtn").forEach(btn => btn.classList.toggle("selected", btn.value === value));
}

function changeTheme(btn) 
{
    applyTheme(btn.value);
    markSelectedTheme(btn.value);
    setCookie("doordle-theme", btn.value);

    changeAmbience();
}