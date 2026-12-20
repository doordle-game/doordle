function autocomplete(inp, arr) 
{
    var currentFocus = -1;

    inp.addEventListener("input", showList);
    inp.addEventListener("click", showList);

    inp.addEventListener("keydown", function (e) 
    {
        var list = document.getElementById(this.id + "autocomplete-list");

        if (list) list = list.querySelectorAll("div:not(.autocomplete-empty)");

        if (e.key === "ArrowDown") 
        {
            currentFocus++;
            addActive(list);
            e.preventDefault();
        }
        else if (e.key === "ArrowUp") 
        {
            currentFocus--;
            addActive(list);
            e.preventDefault();
        }
        else if (e.key === "Enter") 
        {
            if (currentFocus > -1 && list && list[currentFocus])
            {
                e.preventDefault();
                list[currentFocus].click();
                closeAllLists();
            }
        }
        else if (e.key === "Escape") {
            closeAllLists();
        }
    });

    function addActive(items) {
        if (!items || items.length === 0) return;

        removeActive(items);

        if (currentFocus >= items.length) currentFocus = 0;
        if (currentFocus < 0) currentFocus = items.length - 1;

        items[currentFocus].classList.add("autocomplete-active");
        items[currentFocus].scrollIntoView({ block: "nearest" });
    }

    function removeActive(items) {
        for (var i = 0; i < items.length; i++) {
            items[i].classList.remove("autocomplete-active");
        }
    }

    function closeAllLists(element) {
        var lists = document.getElementsByClassName("autocomplete-items");

        for (var i = lists.length - 1; i >= 0; i--) {
            if (element !== lists[i] && element !== inp) {
                lists[i].parentNode.removeChild(lists[i]);
            }
        }
    }

    function showList()
    {
        closeAllLists();

        var val = this.value;

        currentFocus = -1;

        var list = document.createElement("div");
        list.id = this.id + "autocomplete-list";
        list.className = "autocomplete-items";

        this.parentNode.appendChild(list);

        for (let i = 0; i < arr.length; i++) 
        {
            if (arr[i].name.substr(0, val.length).toUpperCase() === val.toUpperCase()) 
            {
                let item = document.createElement("div");

                let img = document.createElement("img");
                img.src = arr[i].url;

                let strong = document.createElement("strong");
                strong.textContent = arr[i].name.substr(0, val.length);

                let name = document.createElement("span");
                name.appendChild(strong);
                name.appendChild(document.createTextNode(arr[i].name.substr(val.length)));

                item.appendChild(img);
                item.appendChild(name);

                item.addEventListener("click", function () {
                    // inp.value = arr[i].name;
                    makeGuess(arr[i].name);
                    closeAllLists();
                });

                list.appendChild(item);
            }
        } 

        if (!list.hasChildNodes()) 
        {
            let empty = document.createElement("div");
            empty.className = "autocomplete-empty";
            empty.textContent = "No results found";
            list.appendChild(empty);
        }
    }

    document.addEventListener("click", function (e) {
        closeAllLists(e.target);
    });
}