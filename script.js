/* TYPING ANIMATION */

const text="Aspiring AI Engineer | Software Developer";
let i=0;

function typing(){
if(i<text.length){
document.getElementById("typing").innerHTML+=text.charAt(i);
i++;
setTimeout(typing,80);
}
}

typing();

/* DEMO BUTTON */

function demo(){
alert("Project demo will be added soon!");
}

/* PARTICLES BACKGROUND */

particlesJS("particles-js",{
particles:{
number:{value:80},
color:{value:"#38bdf8"},
shape:{type:"circle"},
opacity:{value:0.5},
size:{value:3},
line_linked:{
enable:true,
distance:150,
color:"#38bdf8",
opacity:0.4,
width:1
},
move:{enable:true,speed:2}
},
interactivity:{
events:{onhover:{enable:true,mode:"repulse"}}
}
});
