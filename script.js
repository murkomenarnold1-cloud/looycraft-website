// BUTTON MESSAGE

function showMessage() {
    alert("Welcome to LootCraft! Applications are now open.");
}

// FORM SUBMISSION

document
.getElementById("applicationForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Application Submitted Successfully!");

});