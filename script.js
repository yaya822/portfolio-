
// navbar for mobile //
const navMenu=document.getElementById('nav__menu');
const navToggle=document.getElementById('nav__toggle');
const navClose=document.getElementById('nav__close');
if(navToggle){
    navToggle.addEventListener("click",function(){
        navMenu.classList.add('show-menu');
        console.log("test");
        
    })
}
if(navClose){
    navClose.addEventListener("click",function(){
        navMenu.classList.remove('show-menu');
    })
}
//remove menu mobile    //
const navLink= document.querySelectorAll('.nav__link');


function linkAction (){
    const navMenu=document.getElementById('nav__menu');
    navMenu.classList.remove('show-menu');
}
navLink.forEach(n=>n.addEventListener("click",linkAction));


// Home typed.js // 
const typedHome = new Typed('#home__typed',{
    strings:['Web Developer','Computer Engineer'],
    typeSpeed:50,
    loop:true,
    backDelay:1000,
    backSpeed:40,
    cursorChar:'_'
})

// EmailJs 
document.addEventListener("DOMContentLoaded", function () {
    console.log("js charge")
        emailjs.init("VFEyXWVtFUhjYJcwY") 
        document.getElementById('form').addEventListener("submit",function(e){
            e.preventDefault();
            emailjs.sendForm(
                "service_nrx0mg4",
                "template_62mzqcg",
                this
            )
            .then(function(){
                alert("email envoyer avec succes !");
            },function(error){
                alert("erreur:"+error.text)
            });
});
});