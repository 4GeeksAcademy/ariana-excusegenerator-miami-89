import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";



window.onload = function() {
  let first = "A ";
  let adj = ["sleep-deprived ","overcaffeinated ", "suspicious ","dramatic ","confused ","hyperactive ","chaotic ","legendary ","unpredictable "];
  let noun = ["swimmer ", "deer ", "dog ", "villager ", "driver ", "president ", "bunny"];
  let action = ["ate my ","hid my ","sold my ","dropped my ","painted my ","launched my ","confiscated my ","teleported my ","accidentally deleted my ","ran away with my"];
  let possession = ["laptop ","backpack ","headphones ","coffee ","homework ","charger ","passport ","notebook ","bike ","tablet "];
  let where = ["at the airport","inside the elevator","during a Zoom meeting","at the grocery store","in the parking lot","on the highway","at the gym"];

   
  //so what this does is math.random generates a random number and then multiplies it by array length. 
  // then Math.floor rounds it down. so rdm1 is a random position inside the adjective list! That's how this works!
  let rdm1 = Math.floor(Math.random() * adj.length);
  let rdm2 = Math.floor(Math.random() * noun.length);
  let rdm3 = Math.floor(Math.random() * action.length);
  let rdm4 = Math.floor(Math.random() * possession.length);
  let rdm5 = Math.floor(Math.random() * where.length);

  
  document.querySelector("#excuse").innerHTML = first + adj[rdm1] + noun[rdm2] + action[rdm3] + possession[rdm4] + where[rdm5]; //document.querySelector finds this HTML element: <p id="excuse"></p>
  
};


