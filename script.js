const form = document.querySelector('.form');
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const inputs = [firstNameInput, lastNameInput, emailInput, passwordInput];


inputs.forEach(input => {
    input.addEventListener('input', function() {
        input.classList.remove('error');
        input.nextElementSibling.classList.remove('active');
    });
    
    input.addEventListener('blur', function() {
        // For firstName and lastName - just check if not empty
        if (input.id === 'firstName' || input.id === 'lastName') {
            if (input.value !== "") {
                input.classList.add('correct');
            }
        }
        
        // For email - check @ and .
        if (input.id === 'email') {
            if (input.value.includes("@") && input.value.includes(".")) {
                input.classList.add('correct');
            }
        }
        
        // For password - check all rules
        if (input.id === 'password') {
            const lowerCaseCount = (input.value.match(/[a-z]/g) || []).length;
            if (input.value.length >= 8 && 
                /[A-Z]/.test(input.value) && 
                lowerCaseCount >= 8 && 
                /[0-9]/.test(input.value) && 
                /[!@#$%^&*]/.test(input.value)) {
                input.classList.add('correct');
            }
        }
    });
});


form.addEventListener('submit', function(event) {
    event.preventDefault();
    const lowerCaseCount =  (passwordInput.value.match(/[a-z]/g) || []).length;

    if(firstNameInput.value == "") {
        firstNameInput.classList.add("error")
        firstNameInput.nextElementSibling.classList.add("active");
        firstNameInput.nextElementSibling.textContent = "First Name cannot be empty";
        console.log("you didnt enter any text for first name");
     } else if (lastNameInput.value == "") {
        lastNameInput.classList.add("error")
        lastNameInput.nextElementSibling.classList.add("active");
        lastNameInput.nextElementSibling.textContent = "Last Name cannot be empty";
        console.log("you didnt enter any text for last name") 

    } else if (emailInput.value == "" || !emailInput.value.includes("@") || !emailInput.value.includes(".")) {
        emailInput.classList.add("error")
        emailInput.nextElementSibling.classList.add("active");
        emailInput.nextElementSibling.textContent = "Looks like this is not an email";
        console.log("you didnt enter a valid email");

    } else if (passwordInput.value.length < 8) {
        passwordInput.classList.add("error")
        passwordInput.nextElementSibling.classList.add("active");
        passwordInput.nextElementSibling.textContent = "Password must be at least 8 characters";
        console.log("your password needs to be at least 8 characters");

    } else if (!/[A-Z]/.test(passwordInput.value)) {
        passwordInput.classList.add("error")
        passwordInput.nextElementSibling.classList.add("active");
        passwordInput.nextElementSibling.textContent = "Password must contain an uppercase letter";
        console.log("your password must contain an upperCase letter")

    } else if (lowerCaseCount < 8) {
        passwordInput.classList.add("error")
        passwordInput.nextElementSibling.classList.add("active");
        passwordInput.nextElementSibling.textContent = "Password must contain at least 8 lower case caracters";
        console.log("your password must contain at least 8 lower case caracters")

    } else if (!/[0-9]/.test(passwordInput.value)) {
        passwordInput.classList.add("error")
        passwordInput.nextElementSibling.classList.add("active");
        passwordInput.nextElementSibling.textContent = "Password must contain at least 1 number";
        console.log("your password must contain at least 1 number");

    } else if (!/[!@#$%^&*]/.test(passwordInput.value)) {
        passwordInput.classList.add("error")
        passwordInput.nextElementSibling.classList.add("active");
        passwordInput.nextElementSibling.textContent = "Password must contain at least 1 special caracter";
        console.log("your password must contain at least 1 special caracter")
    } else {
        console.log("form submitted")
    }


});


// /[0-9]/ = chiffre
// /[!@#$%^&*]/ = caractères spéciaux