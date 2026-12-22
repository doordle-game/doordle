function setCookie(cname, value, seconds = 31536000) 
{
    document.cookie = cname + "=" + value + "; max-age=" + Math.floor(seconds) + "; path=/; SameSite=Lax";
}

function getCookie(cname) 
{
    let found = document.cookie.split("; ").find(c => c.startsWith(cname + "="));

    return found ? found.substring(cname.length + 1) : null;
}