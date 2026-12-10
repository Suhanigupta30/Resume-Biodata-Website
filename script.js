let today = new Date();
document.getElementById("today")?.innerHTML =
    "Today's Date: " + today.toDateString();
$(document).ready(function() {
    $("#welcomeBtn").click(function() {
        $("#message").text(
            "Welcome to my Personal Website!"
        );
    });
});