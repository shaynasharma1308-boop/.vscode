let index=0;
let color=["red","blue","green","yellow"];

let myButton=document.getElementById("btn");
let mycontainer=document.getElementsByClassName("container")[0];
myButton.addEventListener("click",() => {
    mycontainer.style.background=color[index++];
    if(index>color.length-1){
        index=0;
    }
})
