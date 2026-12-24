// variable
const sign_up_btn = document.getElementById('sign_up_btn');

// Create function Method - 1.

//     sign_up_btn.addEventListener('click', function(){

//     body_control.textContent = ('Your Work is Done');
//     body_control.style.background = '#000';
//     body_control.style.color = '#fff';
// })

//Create function Method - 2.
function singbtn(){
    body_control.textContent = ('Congratulation !');
    body_control.style.background = '#000';
    body_control.style.color = '#fff';
    body_control.style.margin = '300px';

}

body_control.addEventListener('click' , singbtn);



let name = prompt("Enter your name:");
let profaction = prompt("Enter your profaction:")
alert(`Hello, \n${name} \n Your profaction is *${profaction}*`)