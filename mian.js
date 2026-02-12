// document.querySelector("#images").addEventListener("click",function (e) {
//  console.log(e.target.tagName);
//  if (e.target.tagName === "IMG") {
//     console.log(e.target.id);
//     let removeIt = e.target.parentNode 
//     removeIt.parentNode.removeChild(removeIt)
//  }
// })

const sayNaveed =function () {
  console.log("Naveed") 
}
const changeText = function () {
   
document.querySelector("h1").innerHTML= "Naveed";
}
 const changeMe = setTimeout(changeText,5000)
document.querySelector("#stop").addEventListener("click", function () {
 clearTimeout(changeMe)
 console.log("STOPPED")  
})

setTimeout(sayNaveed,2000)