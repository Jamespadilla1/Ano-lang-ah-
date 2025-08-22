// Alert
function showWelcome() {
    alert("Welcome to Javascript!");
}
function goodMorning() {
    alert("Bonjour!");
}
function goodAfternoon() {
    alert("Bonnuit!");
}
function specialMessege() {
    alert("Special Message for You!");
}

// User info
function getName() {
    let name = prompt("Enter your Name: ");
    if (name) {
        document.getElementById("displayName").innerText = "Hello " + name + "!";
    }
}
// Calculate Age
function calculateAge() {
    let input = prompt("Enter your Birthday: ");
    if (input) {
        let age;

        if (/^\d{4}$/.test(input)) {
            age = new Date().getFullYear() - parseInt(input);
        } else {
            let birthDate = new Date(input);
            if (!isNaN(birthDate)) {
                let today = new Date();
                age = today.getFullYear() - birthDate.getFullYear();

                if (
                    today.getMonth() < birthDate.getMonth() ||
                    (today.getMonth() === birthDate.getMonth() &&
                        today.getDate() < birthDate.getDate())
                ) {
                    age--;
                }
            }
        }

        if (age) {
            document.getElementById("ageResult").innerText =
                "You are " + age + " years old.";
        } else {
            document.getElementById("ageResult").innerText =
                "invalid input. Use YYYY or MM/DD/YYYY";
        }
    }
}

// Get Profile
function getProfile() {
    let fname = prompt("First Name: ");
    let lname = prompt("Last Name: ");
    let hobby = prompt("Favorite Hobby: ");
    let food = prompt("Favorite Food: ");
    document.getElementById("profile").innerText =
    "Name: " + fname + " " + lname + " | Hobby: " + hobby + " | Food: " + food;
}


function askPermission() {
    let asnwer = confirm("May I change the bg-color?")
    if (answer) {
        document.body.style.backgroundColor = "pink";
    } else {
        alert("ok, keep original color!")
    }
}