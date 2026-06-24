message = document.getElementById('message');
const formButton = document.getElementById('submitForm');

const email = document.getElementById('email');
age = document.getElementById('age');
nickname = document.getElementById('nickname');
//let message.innerText = "hello";
formButton.addEventListener('click', function(event) {
    event.preventDefault();
    
    const regex = /^\S+@\S+\.\S+$/;

    
    if (email.value != "" && age.value != "" && nickname.value != ""){
        if (regex.test(email.value)){
            console.log("valid email");
            greetings = "Thank you for subscribing, " + nickname.value + "! ";
            if (age.value < 13){
                message.setAttribute('style', 'color:green');
                message.innerText = greetings + "You get a 50% discount!"
                //alert('50% Discount!');
                //prompt('What\'s your favorite dish from our menu?:');
            }
            else if (age.value >= 60){
                message.setAttribute('style', 'color:green');
                message.innerText = greetings + "You get an 80% discount!"
                //alert('80% Discount!');
                //confirm('Do you want avail?');
            } else {
                message.setAttribute('style', 'color:black');
                message.innerText = greetings;
            }
        } else {
            console.log("invalid email");
            message.setAttribute('style', 'color:red');
            message.innerText = "Please enter a valid email.";
        } 
    } else { 
            message.setAttribute('style', 'color:red');
            message.innerText = "Please complete the form details.";
        }
    
    setTimeout(function(){ document.querySelector('.main').style.display = 'none'; }, 5000);
    setTimeout(function(){ window.close();}, 5000);
});

document.getElementById("eventBtn").addEventListener("click", function() {
        alert("Handled with addEventListener!");
    });
