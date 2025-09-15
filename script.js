// selezioniamo l'elelemnto di output
const resultOutput = document.getElementById("result");
const randomEmail = "https://flynn.boolean.careers/exercises/api/random/mail";
const numEmail = 10;
const bottone = document.getElementById("button");

bottone.addEventListener("click", generaEmail);

function generaEmail(){
    resultOutput.innerHTML = "";
    for (i=0; i<numEmail; i++){
        axios.get(randomEmail)
            .then(risposta => {
                //codice da eseguire in caso di successo
                const result = risposta.data.response;
            
                resultOutput.innerHTML += `<li> ${result}</li> `;
            })
            .catch(error => {
                // codice da eseguire in caso di errore
                console.error(error);
            })
    }
}


generaEmail();
