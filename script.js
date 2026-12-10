let today = new Date();
let dateElement = document.getElementById("today");
if (dateElement) {
    dateElement.innerHTML =
        "Today's Date: " + today.toDateString();
}
$(document).ready(function() {
    $("#welcomeBtn").click(function() {
        alert("Button is working!");
        $("#message").text(
            "Welcome to my Personal Website!"
        );
    });
});