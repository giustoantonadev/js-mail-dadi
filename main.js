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

const emailGuests = ['pippo@gmail.com', 'pluto@libero.it', 'paperino@hotmail.com', 'obelix@gmail.it']

const userEmail = prompt('Type your email here!')

let guest = false;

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