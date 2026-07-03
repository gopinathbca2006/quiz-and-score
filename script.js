function login(){
var username = document.getElementById("username").value;
var password = document.getElementById("password").value;
if(username=="jeenu1396" && password=="1317"){
 window.location="quiz.html";
}
else{
document.getElementById("msg").innerHTML="Invalid Username or Password";

}

}

function checkQuiz(){

    var score = 0;

    var q1 = document.querySelector('input[name="q1"]:checked');
    var q2 = document.querySelector('input[name="q2"]:checked');
    var q3 = document.querySelector('input[name="q3"]:checked');
    var q4 = document.querySelector('input[name="q4"]:checked');
    var q5 = document.querySelector('input[name="q5"]:checked');

    if(q1 && q1.value=="a"){
        score++;
    }

    if(q2 && q2.value=="b"){
        score++;
    }

    if(q3 && q3.value=="c"){
        score++;
    }

    if(q4 && q4.value=="a"){
        score++;
    }

    if(q5 && q5.value=="a"){
        score++;
    }

    localStorage.setItem("score",score);

    window.location="result.html";

}
function checkQuiz() {

    var score = 0;

    var q1 = document.querySelector('input[name="q1"]:checked');
    var q2 = document.querySelector('input[name="q2"]:checked');
    var q3 = document.querySelector('input[name="q3"]:checked');
    var q4 = document.querySelector('input[name="q4"]:checked');
    var q5 = document.querySelector('input[name="q5"]:checked');

    if(q1 && q1.value=="a"){
        score++;
    }

    if(q2 && q2.value=="b"){
        score++;
    }

    if(q3 && q3.value=="c"){
        score++;
    }

    if(q4 && q4.value=="a"){
        score++;
    }

    if(q5 && q5.value=="a"){
        score++;
    }

    localStorage.setItem("marks", score);

    window.location = "result.html";
}