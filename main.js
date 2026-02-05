console.log('it works');
/*
Mail
Crea una lista di email di invitati ad una festa.
Chiedi all’utente la sua email,
controlla che sia nella lista di chi può accedere,
stampa un messaggio appropriato sull’esito del controllo, utilizzando un ciclo for.
Non è consentito usare nessun metodo proprio degli array (come includes, per esempio).
Si può fare? Certo che si basta ragionare un po’.
Nota: 
Non è necessario provvedere alla validazione delle email
*/

//tools: variables - array - for loop - boolean value

//guest list
const emailGuests = ['pippo@gmail.com', 'pluto@libero.it', 'paperino@hotmail.com', 'obelix@gmail.it']
const userEmail = prompt('Type your email here!')
let guest = false;
//SE l'email inserita dall'utente è nella lista invitati allora il valore booleano è true
for (let i = 0; i < emailGuests.length; i++) {
    if (emailGuests[i] === userEmail) {
        guest = true;
        break;
    }
}
console.log(guest);

if (guest) {
    alert("Your email is on the list! Welcome!")
} else {
    alert("ERROR! the email you entered is not on the list, try again!")
}

/*
Gioco dei dadi
Generare un numero random da 1 a 6, sia per il giocatore sia per il computer.
Stabilire il vincitore, in base a chi fa il punteggio più alto.

Prima di partire a scrivere codice poniamoci qualche domanda:
Che ci sia un array da qualche parte?
Se dobbiamo confrontare qualcosa che "cosa" ci serve?
*/

// tools: variables - Math.random - if/else if/else 

//genera un numero casuale da 1 a 6 per l'umano e per il robot 
const human = Math.floor(Math.random() * 6) + 1;
const robot = Math.floor(Math.random() * 6) + 1;
// SE il numero dell'umano è più alto di quello del robot, l'umano vince
if (human > robot) {
    console.log('Human wins!');
// ALTRIMENTI SE il numero del robot è più alto, il robot vince
} else if (robot > human) {
    console.log('Robot wins! Bzzz');
// ALTRIMENTI il numero è uguale per entrambi, pareggio
} else {
    console.log('Whoops, that is clearly a draw! wanna try again?');

}
