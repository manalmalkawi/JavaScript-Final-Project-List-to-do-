const inputs=document.getElementById("input");
const listtodo=document.getElementById("list");
function Add()
{
    let li= document.createElement('li');
    li.innerHTML=inputs.value ;
    listtodo.appendChild(li);
    let span=document.createElement("span");
    span.innerHTML="\u00d7";
    li.appendChild(span);
    inputs.value="";
    localStoragess()

}
//استعنت بهاد الفنكشن بالانترنت 
listtodo.addEventListener("click",function(e){
    if(e.target.tagName==="LI")
    {
        e.target.classList.toggle("checked");
        localStoragess()

    }
    else if (e.target.tagName==="SPAN")
        e.target.parentElement.remove();
    localStoragess()

},false
);
function localStoragess()
{
    localStorage.setItem("data",list.innerHTML);
}
function presentlist()
{
    list.innerHTML=localStorage.getItem("data");
}
presentlist();
