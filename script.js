



// var x = "5";

// if(x == 5 ){
//     alert("yes x is 5")
// }


// var userName = prompt("Enter Your Name");
// var password = prompt("Enter Your Name");

// if ( userName === "admin" && password === 123 ){
//     alert|("Login Successful")
// }else{
//     alert("Invalid")
// }


// &&
// ||


// var totalCost = 200;
// var materialCost = 100;
// var laborCost = 100;

// if ( totalCost === materialCost + laborCost){
//     alert("Cost Matched")
// }

// var ticket = 12345 ;

// if(ticket !== 12345){
//     alert("Better Luck")
// }





// var age = 20 ;

// if ( age < 10 ){
//     alert("You Are Adult")
// }

// var marks = 40 ;

// if ( marks <= 41 ){
//     alert("Pass")
// }else{
//     alert("Fail")
// }






// var x = 10;
// var y = 5;
// var a = 20;
// var b = 5;


// if ( x + y === a + b){
//     alert("Both Are Equal")
// }







// var marks = prompt("Enter Your Marks");

// if (marks >= 80) {
//     alert("Grade A")
// } else if (marks >= 60) {
//     alert("Grade B")
// } else if (marks >= 40) {
//     alert("Grade C")
// } else {
//     alert("Fail")
// }


// var userName = "Ali"
// var password = "1234"

// var userNameInput = prompt("Enter Name")
// var passwordInput = prompt("Enter Password")


// if(userNameInput === userName){
//     if(passwordInput === password){
//         alert("Login Done")
//     }else{
//         alert("wrong")
//     }
// }else{
//     alert("User Not Found")
// }


// var city0 = "Atlanta";
// var city1 = "Baltimore";
// var city2 = "Chicago";
// var city3 = "Denver";
// var city4 = "Los Angeles";
// var city5 = "Seattle";


// var cities = [ "karachi", "Lahore","Islamad", "Pindi"];

// console.log(cities);

// console.log(cities[2])


// var cities = ['Anas', 10, true ];







// var cities = ["karachi", "Lahore","Islamad"];


// removing and adding in last of array
// cities.pop();
// cities.push("Multan")




// var cities = ["karachi", "Lahore","Islamad"];

// cities.shift();
// cities.unshift("Murree");






// var names = ["Anas","Rohan","Obaid","Nadeem","zahid","Qasim","Zaid"];


// // cities.splice(0 ,4  ,'Multan')
// var newNames = names.slice(0 ,3)
// console.log(newNames);

// console.log(names)



// var name = "Shahmeer";

// var check = name.toUpperCase()
// var check = name.toLowerCase()

// console.log(check)




// var name = "Shahmeer";

// var names = ["Anas","Rohan","Obaid","Nadeem","zahid","Qasim","Zaid"];


// var check = names.length

// console.log(check)




// var text = "World War II";

// var check = text.indexOf(" ")


// var text = "To be or not to be be be.";
// var segIndex = text.lastIndexOf("be")

// console.log(segIndex)

// for (var i = 0; i <= 1000; i++) {
//     console.log("Check ",i)
// }


// var cleanestCities = ["Quetta", "Islamabad", "lahore ","Karachi"];
// var cityCheck = "Quetta";

// var matchFound = false;

// for (var i = 0; i < cleanestCities.length; i++) {
//     if (cityCheck === cleanestCities[i]) {
//         // matchFound = true
//         console.log("City Mil Gayi");
//         break;
//     }
// }

// if(matchFound === false){
//     console.log("City List mein Nhi hai")
// }



// var products = [ "Shoes ", "Shirt ",  "Watch"]





// var firstNames = ["Anas","Rohan","Shahid","Umar"];
// var lastName = [ "Raza","Khan","Shiekh"];

// var fullNames = [];

// for(var i = 0;i < firstNames.length; i++){

//     for(var j = 0; j < lastName.length; j++){
//         // fullNames.push(firstNames[i] + lastName[i])
//         fullNames.push(`${firstNames[i]}  ${lastName[i]}`)
//         break;
//     }
// }

// console.log(fullNames);


// var firstName = "Anas";
// let firstChar = firstName.charAt(1)
// let firstCheck = firstName[0];

// let lastChar = firstName.charAt(firstName.length - 1)

// console.log(firstChar)
// console.log(firstCheck)
// console.log(firstCheck)
// console.log(lastChar)


// var text = "World War II was big. World War II changed history";

// console.log(text)

// var newText = text.replace(/World War II/g,"WW2");

// console.log(newText)


// var scoreAvg = 4.3;
// var numberOfStars = Math.round(scoreAvg);
// console.log(numberOfStars);

// var value = 4.1;
// var numberOfStars = Math.ceil(value);
// console.log(numberOfStars);

// var value = 100.7;
// var numberOfStars = Math.floor(value);
// console.log(numberOfStars);



// var distance = 2.1;
// var charges = Math.ceil(distance * 50)

// console.log(charges)



// var bigDecimal = Math.random();
// // console.log(bigDecimal)
// var improveNum = (bigDecimal * 6) + 1;
// var dice = Math.floor(improveNum)
// console.log("Dice Rolled", dice);




// var result = "200" * 150;

// console.log(result);

// var age = prompt("Enter your Age :");

// var price = 99.99;

// var nextYear = parseInt(price);

// alert(nextYear)


// var num = 25;

// var str = num.toString();

// console.log(str);
// console.log(typeof str)

// var age = "45";

// var next = Number(age);

// console.log(next)
// console.log(typeof next)


// let price = 2500;
// let tax = 0.17;
// let total = price + ( price * tax);
// console.log(total)

// let finalePrice = total.toFixed(2);

// console.log("Total: Rs "+ finalePrice);








// let num = 5.667687;
// let result = num.toFixed(3);
// console.log(result)




// let num = 10.4596;

// let formatted = new Intl.NumberFormat('en-US', {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2
// }).format(num);

// alert(formatted);




// var rightNow = new Date();

// console.log(rightNow.getDay())
// console.log(rightNow.getDate())
// console.log(rightNow.getFullYear())
// console.log(rightNow.getHours())
// console.log(rightNow.getMilliseconds())
// console.log(rightNow.getMinutes())
// console.log(rightNow.getMonth())
// console.log(rightNow.getSeconds())
// console.log(rightNow.getTime())
// console.log(rightNow.getTimezoneOffset())

// var d = new Date("July 21, 1983 13:25:00");
// console.log(d)

// var today = new Date();
// var future = new Date("June 30, 2035")


// var msDigg = future.getTime() - today.getTime();

// var days = Math.floor(msDigg / (1000 * 60 + 60 * 24))


// console.log(days)






// var d = new Date();

// console.log(d)

// d.setFullYear(2001);
// d.setDate(5);
// console.log(d)


// function tellTime(){
//     var now = new Date();
//     var theHr = now.getHours();
//     var theMin = now.getMinutes();

//     alert("Current time:" + theHr + ":" + theMin)
// }
// tellTime();

// Arrow Function
// const tellTime = () =>{

//   console.log("Arrow Funtion Chal gya")
// }

// tellTime()

// const tellTime = function(){

//   console.log("Arrow Funtion Chal gya")
// }



// const getUser = (name) => {
//     console.log("WellCome " + name)
// }

// getUser("Qasim")




// function getUser(greeting){
//     alert(greeting);
// }

// getUser("Hello, There")

// function sendMessage(message){
//     console.log("Message Sent: " + message)
// }

// sendMessage("Hi, How are you?")



// function bankDeposit(amount){
//     console.log(amount + "rupees deposited")
// }
// bankDeposit(500,jhwe)



// const calcTot = (merchTot) => {
//     if (merchTot >= 100) return merchTot;
//     if (merchTot < 50.01) return merchTot + 5;
//     return merchTot + 5 + (0.3 * ( merchTot - 50))
// }

// calcTot()



// function add(a,b){
//     return a + b;
// }

// let result = add(5 , 3)

// console.log(result)



// function deliveryCharge(total){

//     if(total >= 1000){
//         return 0
//     }

//     return 100;
// }

// let charge = deliveryCharge(200);

// console.log(charge);

// var theSum = 1000;

// function addNumber(){
//     var theSum = 2 + 2;
//     console.log("First", theSum)
// }

// addNumber()
// console.log("Second",theSum)



// switch (value) {

//     case "A":
//         break;

//     case "B":
//         break;

//     default:

// }




// let order = "Beef Burger";

// switch (order) {

//     case "Zinger":
//         console.log("Zinger Burger Is Preparing......")
//         break;

//     case "Beef Burger":
//         console.log("Beef Burger Is Preparing......")
//         break;

//     case "Chicken Burger":
//         console.log("Chicken Burger Is Preparing......")
//         break;

//     default: console.log("Sorry , Item not available")

// }


// for (var i = 0; i < 5; i++) {

// }


// var i = 0;

// while (i <= 3) {
//     alert(i)
//     i++;
// }

// var password = ""

// while(password !== "12345"){
//     password = prompt("Enter Password")
// }

// alert("Login Successful")


// var num = 2;

// while(num <= 10){
//     console.log(num)
//     num += 2
// }


// let i = 0;

/*
do{
    alert(i)
    i++;
} while (i <= 3);
*/




// document.getElementById("darkMode").addEventListener("click", function () {
//     document.body.style.backgroundColor = "black";

//     document.body.style.color = "white"
// })



// function checkEmail(){
//     var email = document.getElementById("email").value;

//     if(email.includes("@")){
//         alert("valid Email")
//     }else{
//         alert("Invalid Email")
//     }

// }




// function fillCity() {
//     var cityName;

//     var zipEntered = document.getElementById("zip").value;

//     switch (zipEntered) {
//         case "60608":
//             cityName = "Chicago";
//             break;
//         case "68114":
//             cityName = "Omaha";
//             break;
//         case "53212":
//             cityName = "Milwaukee";
//     }
//     document.getElementById("city").value = cityName;
// }











// function expendLoris(){

//     var fullText = "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Neque quisquam impedit accusamus saepe nesciunt commodi optio eveniet rerum necessitatibus cupiditate amet qui nobis voluptas aspernatur, officia ea maiores corporis quibusdam. "


//     document.getElementById("slowLoris").innerHTML = fullText;

// }





// function makeInvisible(){
//     document.getElementById("ugly").className = "hidden"
// }




function inscreaseText() {
    var para = document.getElementsByTagName("p");

    for (var i = 0; i < para.length; i++) {
        para[i].style.fontSize = "2rem";
    }
}


function returnText() {
    var para = document.getElementsByTagName("p");

    for (var i = 0; i < para.length; i++) {
        para[i].innerHTML = "Changed Full Text";
    }
}





