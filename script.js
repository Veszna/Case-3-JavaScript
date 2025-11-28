console.log("Hello world");

/**
 * * * * Antaganden:
 * - HTML-filen innehåller fyra input-fält (för nya uppgifter) med id='addName', id='addAddress', 
 * id='addEmail', id='addPhone'
 * - HTML-filen innehåller en knapp (för att lägga till uppgifter) med id='addContactButton'.
 * - HTML-filen innehåller en 'table/tbody' (för att visa uppgifterna) med id='contactContainer'.
 * - CSS-klasser som btn, etc., är definierade i en extern stylesheet.
 */

// =================================================================
//    Nödvändiga konstanter
//    Konstanter för lagring av uppgifter och nycklar.
// =================================================================

// Extra: Nyckel för att spara kontaktlistan i localStorage
// const STORAGE_KEY = 'contact_list'; 

// Array för att hålla alla kontakt-objekt i minnet
let contacts = [];

// =================================================================
//    Element på sidan som behövs för att appen ska fungera
//    Hämta referenser till de viktiga HTML-elementen.
// =================================================================
const contactContainerEl = document.querySelector("#contactContainer");
const addNameEl = document.querySelector('#addName');
const addAddressEl = document.querySelector('#addAddress');
const addEmailEl = document.querySelector('#addEmail');
const addPhoneEl = document.querySelector('#addPhone');
const addContactButtonEl = document.querySelector('#addContactButton');

if (!contactContainerEl || !addNameEl || !addAddressEl || !addEmailEl || !addPhoneEl || !addContactButtonEl) {
    console.error('Nödvändiga HTML-element saknas. Kontrollera att de finns med i HTML-filen med rätt id-attribut.');
} else {
    console.log('Alla nödvändiga HTML-element hittades.');
}

// =================================================================
//  Hjälpfunktioner och Eventhanterare
//    Logik för att hantera appens funktioner, inklusive redigering.
// =================================================================

/**
 * Extra: Laddar uppgifter från localStorage.
 */


/**
 * Extra: Sparar den aktuella todo-arrayen till localStorage.
 */


/**
 * Renderar (ritar ut) listan med uppgifter på sidan.
 */

    // Töm listan först
   

    // Loopa igenom alla todos
    

        // Skapa listelement
        

        // fyll den med html
    

        // Nästa steg: styling och eventhantering
       


        // Lägg till i listan på sidan
       


/**
 * Eventhanterare för att lägga till en ny uppgift.
 * @param {Event} event - Det utlösande händelseobjektet (t.ex. klick).
 */

    // Förhindra standardbeteendet (viktigt om det är en submit-knapp i ett formulär)
    // event.preventDefault(); 

 

    // Kontrollera att texten inte är tom
  

    // Skapa nytt todo-objekt och lägg till i arrayen
   

    // Rensa input-fältet
  

    // rita om listan
  

    // Extra: Spara uppdaterad lista
    // saveTodos();


/**
 * Eventhanterare för att markera en uppgift som klar eller inte klar.
 * @param {Event} event - Det utlösande händelseobjektet (klick på texten).
 */

   

/**
 * Eventhanterare för att ta bort en uppgift.
 * @param {Event} event - Det utlösande händelseobjektet (klick på Ta bort-knappen).
 */

   // Hämta index från data-attributet
  
   
   // Ta bort från arrayen
  

   // Rita om listan



/**
 * Eventhanterare för att starta redigering av en uppgift.
 * Den ersätter texten med ett input-fält och byter ut kontrollknapparna.
 * @param {Event} event - Det utlösande händelseobjektet.
 */

    


/**
 * Eventhanterare för att spara den redigerade uppgiften.
 * @param {Event} event - Det utlösande händelseobjektet.
 */



// =================================================================
//  Koppling av element och eventhanterare (Initiering)
//    Koppla eventhanterarna till de hämtade elementen och starta appen.
// =================================================================

// Kontrollera om elementet finns innan eventlyssnare kopplas


// Lägg till lyssnare för Enter-tryck i input-fältet

// Ladda befintliga uppgifter när appen startar
