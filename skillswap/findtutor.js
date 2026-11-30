function bookSession(name) {
    alert("You have selected " + name + " for tutoring!");
}
function searchTutor() {
    var search = document.getElementById("searchInput").value;
    search = search.toLowerCase();

    var mansi = document.getElementById("mansiCard");
    var aryan = document.getElementById("aryanCard");
    var jaishree = document.getElementById("jaishreeCard");

    mansi.style.display = "none";
    aryan.style.display = "none";
    jaishree.style.display = "none";

    if (search == "python") {
        mansi.style.display = "block";
    }
    else if (search == "html" || search == "css" || search == "html & css") {
        aryan.style.display = "block";
    }
    else if (search == "math" || search == "mathematics") {
        jaishree.style.display = "block";
    }
    else if (search == "") {
        mansi.style.display = "block";
        aryan.style.display = "block";
        jaishree.style.display = "block";
    }
    else {
        alert("Tutor not found!");
    }
}
function clearSearch() {
    document.getElementById("searchInput").value = "";

    document.getElementById("mansiCard").style.display = "block";
    document.getElementById("aryanCard").style.display = "block";
    document.getElementById("jaishreeCard").style.display = "block";
}


