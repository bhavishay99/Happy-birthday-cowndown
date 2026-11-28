
let countdownInterval;

function startCountdown() {

    let input = document.getElementById("birthdayTime").value;

    if (input === "") {
        alert("Please select Birthday Date and Time!");
        return;
    }

    let birthday = new Date(input).getTime();

    if (birthday <= Date.now()) {
        alert("Please select a future date and time!");
        return;
    }

    clearInterval(countdownInterval);

    document.getElementById("countdownBox").style.display = "block";
    document.getElementById("birthdayMessage").style.display = "none";

    countdownInterval = setInterval(function() {

        let now = new Date().getTime();

        let distance = birthday - now;

        let days = Math.floor(distance / (1000 * 60 * 60 * 24));

        let hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        let minutes = Math.floor(
            (distance % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        let seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        document.getElementById("timer").innerHTML =
            days + " Days : " +
            hours + " Hours : " +
            minutes + " Min : " +
            seconds + " Sec";

        if (distance <= 0) {

            clearInterval(countdownInterval);

            document.getElementById("countdownBox").style.display = "none";

            document.getElementById("birthdayMessage").style.display = "block";
        }

    }, 1000);
}