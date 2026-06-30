function addComment(){

let comment=document.getElementById("commentInput").value;

if(comment=="") return;

let li=document.createElement("li");
li.innerText=comment;

document.getElementById("comments").appendChild(li);

document.getElementById("commentInput").value="";
}