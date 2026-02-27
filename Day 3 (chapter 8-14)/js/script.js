// Concatenate some string//
document.getElementById("Concatenatesomestring").onclick= function(){
    
    let firstname = "Good Day";
    let secondname = "Hammad";
    let symbol = "!";
    let fullname = firstname + " " + secondname + symbol;
    alert(fullname)

}

// Add Name From User//
document.getElementById("AddNameFromUser").onclick= function(){

    let firstname = prompt("Please enter your Name");

    document.getElementById("result").innerHTML= firstname;

}

// Clear input//
document.getElementById("button-2").onclick= function(){

    document.getElementById("result").innerHTML= "" ;

} 

// Comparison operator//
document.getElementById("ComprisionOperator").onclick= function(){

    // var num1 = 16;
    // var num2 = 15;

    var num1 = prompt("please enter the first number");
    var num2 = prompt("please enter the first number");


    if(num1 > num2){
        alert("yes, your condition is true.")
        }
        else{
            alert("no, your condition is false.")
        }
    }


// if Else if//
document.getElementById("IfElseIf").onclick= function(){

    var num1 = prompt("please enter the first number");
    var num2 = prompt("please enter the first number");

    if(num1 >= num2){
        alert("yes, your first condition is true.")
    }
    else if(num1 == num2){
        alert("yes, your second condition is true.")
    }
    else if(num1 <= num2){
        alert("yes, your third condition is true.")
    }
    else{
        alert("no, your condition is false.")
    }
}

// Testing Test Of Condition//
document.getElementById("TestingTestOfCondition").onclick= function(){

    var age = prompt("please enter your age?");
    var weight = prompt("please enter your weight?");

    if(age >= 17 && weight <= 70 ){
        alert("yes,you are a smart man.")
    }
    else if(age >= 17 && weight > 70 ){
        alert("yes,you are a faty man.")
    }
    else{
        alert("no, you are a baby.")
    }
}

//if Statement Nested//
document.getElementById("ifStatementNested").onclick= function(){
    var age = prompt("please your age")

    if (age >= 17){
       
        var weight = prompt("please enter your weight") ;

        if(weight <= 70){
            alert("you are a smart man.")
        }
        else{
            alert("you are a faty man.")
        }  
    }
    else {
        alert("you, are a baby.")
    }
}

// Login page//
document.getElementById("Loginpage").onclick= function(){

    alert("login page")
}