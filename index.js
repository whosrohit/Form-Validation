let formData = document.querySelector(".form");
let submitButton = document.querySelector(".button");
let firstName, lastName, email, password, field;
let errorMessages = document.querySelectorAll(".error-message");
let emptyfield = document.querySelectorAll(".empty-field");

/*to make red border around the input fields */
let fistTarget, lastTarget, emailTarget, passTarget;

/*to make the submit button go to success.html */
let fnFlag, lnFlag, eFlag, passFlag;
let showPassBtn = document.querySelector(".btn");

/*Regular Expression for input fields */
const nameRegex = /^[A-Z][a-z]*$/;
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

/*Hiding the Error Message & Empty field mssg in default case */
for (let errorMessage of errorMessages) {
    errorMessage.classList.add("d-none");
}
for (let element of emptyfield) {
    element.classList.add("d-none");
}

/*Placing the values to the respective field using data-key */
formData.addEventListener("keyup", (e) => {
    e.preventDefault();
    field = e.target.dataset.key;

    switch (field) {
        case "firstName":
            firstName = e.target.value;
            fistTarget = e.target;
            break;
        case "lastName":
            lastName = e.target.value;
            lastTarget = e.target;
            break;
        case "email":
            email = e.target.value;
            emailTarget = e.target;
            break;
        case "password":
            password = e.target.value;
            passTarget = e.target;
            break;
        default:
            firstName = lastName = email = password = "";
            break;
    }
});

/*Submit Button */
submitButton.addEventListener("click", (e) => {
    e.preventDefault();
    console.log(firstName, lastName, email, password);
    if (firstName) {
        emptyfield[0].classList.add("d-none");
        if (!nameRegex.test(firstName)) {
            errorMessages[0].classList.remove("d-none");
            fistTarget.classList.add("error");
            fnFlag = false;
        }
        else {
            errorMessages[0].classList.add("d-none");
            fistTarget.classList.remove("error");
            fnFlag = true;
        }
    } else {
        emptyfield[0].classList.remove("d-none");
    }

    if (lastName) {
        emptyfield[1].classList.add("d-none");
        if (!nameRegex.test(lastName)) {
            errorMessages[1].classList.remove("d-none");
            lastTarget.classList.add("error");
            lnFlag = false;
        }
        else {
            errorMessages[1].classList.add("d-none");
            lastTarget.classList.remove("error");
            lnFlag = true;
        }
    } else {
        emptyfield[1].classList.remove("d-none");
    }

    if (email) {
        emptyfield[2].classList.add("d-none");
        if (!emailRegex.test(email)) {
            errorMessages[2].classList.remove('d-none');
            emailTarget.classList.add("error");
            eFlag = false;
        }
        else {
            errorMessages[2].classList.add('d-none');
            emailTarget.classList.remove("error");
            eFlag = true;
        }
    } else {
        emptyfield[2].classList.remove("d-none");
    }

    if (password) {
        emptyfield[3].classList.add("d-none");
        if (!passwordRegex.test(password)) {
            errorMessages[3].classList.remove("d-none");
            passTarget.classList.add("error");
            passFlag = false;
        } else {
            errorMessages[3].classList.add("d-none");
            passTarget.classList.remove("error");
            passFlag = true;
        }
    } else {
        emptyfield[3].classList.remove("d-none");
    }

    if(fnFlag && lnFlag && eFlag && passFlag){
        fistTarget.value = lastTarget.value = emailTarget.value = passTarget = "";
        window.location.href = "success.html";
    }
});

showPassBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    if(passTarget.getAttribute("type") === "text"){
        passTarget.setAttribute("type", "password");
    }
    else{
        passTarget.setAttribute("type", "text");
    }
});
