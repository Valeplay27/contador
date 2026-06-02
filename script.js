
let contador= 0;

function incrementar(){
    contador= contador+1;
        document.getElementById("contador").textContent = contador;
    if(contador>=10){
        document.getElementById("contador").style.color = "green";
    }
}
function decrementar(){
    contador= contador-1;
        document.getElementById("contador").textContent = contador;
    if(contador<10){
        document.getElementById("contador").style.color = "black";
    }
}