// 1. Declare a variable called age & assign to it your age. Show your age in an alert box.

var age = 17;
alert( "i am " +age+ " years old.");


// 2. Declare & initialize a variable to keep track of how many times a visitor has visited a web page.

var visitCount = 21;
alert("you visit " +visitCount+ " times")


// 3. Declare a variable called birthYear & assign to it your birth year.
var dob = 2009;

document.write("my birth year is" +dob+ "<br>");

document.write("data type of declared variable is Number" +dob+"<br>")
 

// 4. Online clothing store order
var visitorName = "Rehan";
var productTitle = "jeans";
var quantity = 7;

var orderMessage = visitorName + " ordered " + quantity + " " + productTitle;
if (quantity > 1) {
    orderMessage += "(s)";
}
orderMessage += " on SMIT Clothing store";

document.write("<b>" + orderMessage + "</b>");