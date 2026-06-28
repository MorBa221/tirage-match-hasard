
let equipe=document.getElementById("nombre_equipe");
let boutongner=document.getElementById("bouttongenerer");
let conteneur=document.getElementById("contener");
boutongner.id="bout";

boutongner.addEventListener("click",genererinput);
equipe.addEventListener("keydown",function(event){
    if(event.key === "Enter")
        genererinput();

});
function genererinput (){
    boutongner.disabled=true;
    equipe.disabled=true;
let nombre_dequipe=Number(equipe.value);
if (nombre_dequipe < 2) {
        alert("Il faut au moins 2 équipes !");
        return;
    }

    conteneur.textContent="";
    for(let i=1;i<=nombre_dequipe;i++){
      let nouvelinput=document.createElement("input");
      nouvelinput.type="text";
      nouvelinput.className="equipe";
      nouvelinput.placeholder="equipe"+i;
      conteneur.appendChild(nouvelinput);
    }

affichebouton();
}

function affichebouton(){
    let conteneure=document.getElementById("conteneurbout");

let boutpoule=document.createElement("button");
boutpoule.textContent="match de poule";
boutpoule.id="bout";
let boutondirect=document.createElement("button");
boutondirect.textContent="match a elimination direct";
boutondirect.id="bout";
conteneure.appendChild(boutondirect);
conteneure.appendChild(boutpoule);
boutondirect.addEventListener("click",function(){
    let tab=recup();
    let n=tab.length;
    for(let i = n - 1; i > 0; i--){
        let j=Math.floor(Math.random()*(i+1));
        [tab[i],tab[j]]=[tab[j],tab[i]];
    }
    let conten=document.getElementById("contener3");
    conten.textContent="";
     conten.id="conte";
    for(let i=0;i<n;i+=2){
        let para=document.createElement("p");
        let adversaire = tab[i+1] ? tab[i+1] : "PAS D'ADVERSAIRE";
        para.textContent=tab[i] + " VS " + adversaire;
        para.className = "match-style";
        conten.appendChild(para);
      
    }
   
});
boutpoule.addEventListener("click",genererpoule);

function genererpoule (){
     let tab=recup();
     let n=tab.length;
     for(let i=n-1;i>0;i--){
        let j=Math.floor(Math.random()*(i+1));
        [tab[i],tab[j]]=[tab[j],tab[i]];
     }
     let nouvcontener=document.getElementById("contener1");
     nouvcontener.id="cont";
     nouvcontener.textContent=" ";
     let taillepoule=4;
     let numpoule=1;
     for(let i=0;i<n;i+=taillepoule){
        let poule=tab.slice(i,(i+taillepoule));
        let nouvdiv=document.createElement("div");
        nouvdiv.className="nouv";
        nouvdiv.textContent=" ";
        let titre=document.createElement("h3");
        titre.className="tit";
        titre.textContent="Poule "+numpoule;
        nouvdiv.appendChild(titre);
        poule.forEach(function(equipe){
             let para=document.createElement("p");
             para.className="match-style";
             para.textContent=equipe;
             nouvdiv.appendChild(para);

        });
        nouvcontener.appendChild(nouvdiv);
        numpoule++;
     }
    
}
}

function recup(){
let recuperation=document.querySelectorAll(".equipe");
let tableau=Array.from(recuperation).map(input => input.value);
return tableau;
}




