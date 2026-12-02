// ===============================
// SmartSpend Authentication
// ===============================


// ===============================
// REGISTER
// ===============================

const registerButton =
    document.getElementById("registerButton");


if (registerButton) {

    registerButton.addEventListener(
        "click",
        function () {

            const name =
                document
                    .getElementById("registerName")
                    .value
                    .trim();


            const email =
                document
                    .getElementById("registerEmail")
                    .value
                    .trim();


            const password =
                document
                    .getElementById("registerPassword")
                    .value;


            const message =
                document.getElementById(
                    "registerMessage"
                );


            if (
                name === "" ||
                email === "" ||
                password === ""
            ) {

                message.textContent =
                    "Please fill all fields.";

                message.style.color =
                    "red";

                return;
            }


            if (password.length < 6) {

                message.textContent =
                    "Password must be at least 6 characters.";

                message.style.color =
                    "red";

                return;
            }


            const existingUser =
                JSON.parse(
                    localStorage.getItem(
                        "smartSpendUser"
                    )
                );


            if (
                existingUser &&
                existingUser.email === email
            ) {

                message.textContent =
                    "Account already exists. Please login.";

                message.style.color =
                    "red";

                return;
            }


            const user = {

                name: name,

                email: email,

                password: password

            };


            localStorage.setItem(
                "smartSpendUser",
                JSON.stringify(user)
            );


            message.textContent =
                "Account created successfully!";

            message.style.color =
                "green";


            setTimeout(
                function () {

                    window.location.href =
                        "login.html";

                },
                1000
            );

        }
    );

}



// ===============================
// LOGIN
// ===============================

const loginButton =
    document.getElementById("loginButton");


if (loginButton) {

    loginButton.addEventListener(
        "click",
        function () {

            const email =
                document
                    .getElementById("loginEmail")
                    .value
                    .trim();


            const password =
                document
                    .getElementById("loginPassword")
                    .value;


            const message =
                document.getElementById(
                    "loginMessage"
                );


            const user =
                JSON.parse(
                    localStorage.getItem(
                        "smartSpendUser"
                    )
                );


            if (!user) {

                message.textContent =
                    "No account found. Please register first.";

                message.style.color =
                    "red";

                return;
            }


            if (
                email === user.email &&
                password === user.password
            ) {

                localStorage.setItem(
                    "smartSpendLoggedIn",
                    "true"
                );


                message.textContent =
                    "Login successful!";

                message.style.color =
                    "green";


                setTimeout(
                    function () {

                        window.location.href =
                            "dashboard.html";

                    },
                    700
                );

            } else {

                message.textContent =
                    "Invalid email or password.";

                message.style.color =
                    "red";

            }

        }
    );

}



// ===============================
// PROTECT DASHBOARD
// ===============================

if (
    window.location.pathname.endsWith(
        "dashboard.html"
    )
) {

    const loggedIn =
        localStorage.getItem(
            "smartSpendLoggedIn"
        );


    if (loggedIn !== "true") {

        window.location.href =
            "login.html";

    }

}