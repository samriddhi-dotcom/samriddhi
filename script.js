//document.getElementById("college-name").style.color="red";

function hello (){
    alert("Button clicked YAYY");
}
document.getElementById("welcome-btn").
onclick=hello();

document.getElementById("welcome-btn").addEventListener("click",()=>{
    alert("button clicked FINALLY!!!!!!");
    document.getElementById("college-name")="green";

}) 
