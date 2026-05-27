 function calculateAge(){
    let dob=document.querySelector(".input").value;
let birthday=new Date(dob);
let today= new Date();
let years= today.getFullYear() - birthday.getFullYear();
let months= today.getMonth() - birthday.getMonth();
let days= today.getDate() - birthday.getDate();
if(days<0){
    months--;
    days+=30;
}
if (months<0){
    years--;
    months+=12;
}
if(birthday>today){
    alert("Please enter a valid date of birth");
    return;
}
document.getElementById("years").innerHTML=years;
document.getElementById("months").innerHTML=months;
document.getElementById("days").innerHTML=days;}