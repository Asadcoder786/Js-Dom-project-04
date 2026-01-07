var elem1 = document.querySelectorAll(".elem")
console.log(elem1);
elem1.forEach(function(val){
console.log(val.childNodes[3]);

val.addEventListener("mouseenter",function(){
    val.childNodes[3].style.opacity=1
})
val.addEventListener("mouseleave",function(){
    val.childNodes[3].style.opacity=0
    
    
})
val.addEventListener("mousemove",function(dets){
    val.childNodes[3].style.left = dets.x+"px"
    val.childNodes[3].style.top = dets.y+"px"

    
    
})
}

)







// var elem1img= document.querySelector("#elem1 img")
// elem1.addEventListener("mousemove",function(dets){
//     elem1img.style.left=dets.x+"px"
//     elem1img.style.top=dets.y+"px"

// })
// elem1.addEventListener("mouseenter",function(dets){
//     elem1img.style.opacity=1;
// })
// elem1.addEventListener("mouseleave",function(dets){
//     elem1img.style.opacity=0;
// })