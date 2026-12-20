let interval;
let update = new Date().setHours(24, 0, 0, 0);
let timer = document.getElementById("lblTimer");

function calcTime() 
{
    let remaining = update - Date.now();

    if (remaining <= 0) 
    {
        clearInterval(interval);
        timer.textContent = "Refresh!";
        window.location.reload();
        return;
    }

    let time = Math.ceil(remaining / 1000);

    let h = Math.floor(time / 3600);
    let m = Math.floor((time % 3600) / 60);
    let s = time % 60;

    timer.textContent = (h > 0 ? h + "h " : "") + (h > 0 || m > 0 ? m + "m " : "") + s + "s";
}

window.onload = function () 
{
    calcTime();
    interval = setInterval(calcTime, 300);
};