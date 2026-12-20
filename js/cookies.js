function setCookie(cname, value, seconds = 31536000) 
{
    document.cookie = cname + "=" + value + "; max-age=" + Math.floor(seconds) + "; path=/; SameSite=Lax";

    console.log("set cookie " + cname + ": " + value);
}

function getCookie(cname) 
{
    let found = document.cookie.split("; ").find(c => c.startsWith(cname + "="));

    console.log("got cookie: " + found);

    return found ? found.substring(cname.length + 1) : null;
}