window.addEventListener("scroll",function(){
  document.getElementById("navbar").classList.toggle("scrolled",window.scrollY>40);
  document.getElementById("scrollTop").classList.toggle("show",window.scrollY>400);
});
document.getElementById("hamburger").addEventListener("click",function(){document.getElementById("mobNav").classList.add("open")});
document.getElementById("mobClose").addEventListener("click",closeMob);
function closeMob(){document.getElementById("mobNav").classList.remove("open")}
var obs=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)x.target.classList.add("visible")})},{threshold:0.1});
document.querySelectorAll(".reveal").forEach(function(el){obs.observe(el)});
function submitForm(){
  var n=document.getElementById("fn").value.trim(),e=document.getElementById("fe").value.trim();
  if(!n||!e){alert("Please enter your name and email address.");return}
  document.getElementById("fWrap").style.display="none";
  document.getElementById("fSuccess").style.display="block";
}