

//TRACCIA




// Scrivi un programma che converta un voto numerico (v) in un giudizio seguendo questi parametri:
// se v e’ minore di 18,  stampare in console  “insufficiente”
// se v e’ maggiore uguale a 18 e minore di 21,  stampare in console “sufficiente”
// se v e’ maggiore uguale a 21 e minore di 24,  stampare in console: “buono”
// se v e’ maggiore uguale a 24 e minore di 27, stampare in console: “distinto”
// se v e’ maggiore uguale a 27 e minore uguale 29, stampare in console: “ottimo”
// se v e’ uguale a 30, stampare in console:  “eccellente”
// Esempio:
// let v = 29;
// Output: Ottimo
// Cercate di risolvere questo esercizio utilizzando prima if, else e poi con switch.

// INIZIO
// condizioni: costrutto fondamentale a capire se una condizione sia vera o meno , molto importante .se vera il blocco di codice verrà eseguito.
// PARAMETRI :
// v < 18  insufficiente
// 18-21  sufficiente, 21-24 buono, 24-27 distinto, 27-29 ottimo , 30 = eccellente
// con: sarà if ed else per altrimenti ; per uso switch (true) tutti i diversi casi



// CASO 1: UTILIZZO UNA CATENZA DI IF ED ELSE IF PER VERIFICARE SEQUENZIALMENTE OGNI INTERVALLO NUMERICO 




//  let v= parseInt(prompt("inserisci il voto"))
let v= 29;

console.log("v sta per Voto");



if (v < 18) {
    
}
console.log(" il v sta per: Insufficiente, in questo caso.");


console.log(" : se v >= 18 e v < 21");
if (v >= 18 && v < 21) {}
console.log("Il v sta per: sufficiente.");


console.log(" : se v >= 21 e v < 24");
if (v >= 21 && v < 24) {}
console.log("Il v sta per: buono.");   

console.log(" : se v >= 24 e v < 27");
if (v >= 24 && v < 27) {}
console.log("Il v sta per: distinto.");

console.log(" : se v >= 27 e v < 29");
if (v >= 27 && v < 24) {}
console.log("Il v sta per: Ottimo.");  

console.log(" : se v === 30");
if (v === 30) {}
console.log("Il voto risulta: Eccellente!");

console.log(" : se v < 0 o v > 30");
if (v < 0 || v > 30) {}
console.log("In questo caso: voto non valido");  








// console.log(" se v ( che sta per voto ) è minore (<) , di;  18 ; E' il voto espresso in parole come;  Insufficiente");
// console.log(" se v >= 18  e v < 21 ; E': sufficiente", "se v e’ maggiore uguale a 18 e minore di 21,  stampare in console “sufficiente”");
// console.log(" se v >= 21 e v <= 24 ; E': buono");
// console.log(" se v = 24 e v <= 27  ; E': Distinto");
// console.log(" se v <= 27  e v <= 29; E': Ottimo");
// console.log(" se v = 30 ; E': Eccellente");
// console.log("");


// _______________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________
// _____________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________







// ALTRO METODO: SWITCH PER VALUTAZIONE DI ESPRESSIONI CONDIZIONALI ALL'INTERNO DEI SINGOLI "CASE"

// Iniziamo; e poi: AVANZANO le CONDIZIONI da farsi .

// let v= 29;



// if (v < 18 ) {
    
// console.log(" il v sta per: Insufficiente, in questo caso.");

// } else if (v >= 18 && v < 21) {
// console.log("Il v sta per: sufficiente.");



// } else if (v >= 21 && v < 24) {
// console.log("Il v sta per: buono.");   


// } else if (v >= 24 && v < 27) {
// console.log("Il v sta per: distinto.");

// } else if (v >= 27 && v < 24) {
// console.log("Il v sta per: Ottimo.");  


// } else if (v === 30) {
// console.log("Il voto risulta: Eccellente!");

// } else if (v < 0 || v > 30) {
// console.log("In questo caso: voto non valido");  

// }







    

// ____________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________
// ______________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________-










// PARTE SECONDA // usando diverso Metodo : Non possono esserci due case con lo stesso valore di costante nello stesso switch



let votoStudente = 29;

switch (true) {
    case (votoStudente < 18):
    console.log("Insufficiente");
    break;


    case (votoStudente >= 18 && votoStudente < 21): 
    console.log("Sufficiente");
    break;



    case (votoStudente >= 21 && votoStudente < 24):
        console.log("Buono");
        break;

          case (votoStudente >= 24 && votoStudente < 27): 
    console.log("Distinto");
    break;


  case (votoStudente >= 27 &&  votoStudente <= 29): 
    console.log("Ottimo");
    break;

 
    case (v === 30):
        console.log("Eccellente!");


}

// let v= parseInt(prompt("inserisci il voto"))