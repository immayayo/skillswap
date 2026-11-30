
function submitOffer() {
    let name = document.getElementById("name").value;
    let skill = document.getElementById("skill").value;
    let start = document.getElementById("start").value;
    let end = document.getElementById("end").value;
    let place = document.getElementById("place").value;
    let fee = document.getElementById("fee").value;

    if (name == "" || skill == "" || start == "" || end == "" || place == "" || fee == "") {
        alert("Please fill all the required details!");
    }
    else if (start >= end) {
        alert("End time must be later than start time!");
    }
    
       else {
    alert("Registration Successful!\n" +
          "Name: " + name + "\n" +
          "Skill: " + skill + "\n" +
          "Time: " + start + " - " + end + "\n" +
          "Place: " + place + "\n" +
          "Fee: " + fee + " points/hour");
}
    }
