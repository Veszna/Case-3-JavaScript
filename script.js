console.log("Hello world");

/**
 * Super enkel JavaScript-mall för en Att-göra-lista (To-Do App).
 * Detta skript förväntas laddas i slutet av <body>-taggen i HTML-filen.
 * * * * Antaganden:
 * - HTML-filen innehåller ett input-fält (för nya uppgifter) med id='newTodoInput'.
 * - HTML-filen innehåller en knapp (för att lägga till uppgifter) med id='addTodoButton'.
 * - HTML-filen innehåller en UL/OL (för att visa uppgifterna) med id='todoListContainer'.
 * - CSS-klasser som todo-item, btn, etc., är definierade i en extern stylesheet.
 */

// =================================================================
//    Nödvändiga konstanter
//    Konstanter för lagring av uppgifter och nycklar.
// =================================================================

// Extra: Nyckel för att spara att-göra-listan i localStorage
// const STORAGE_KEY = 'simple_todo_list'; 

// Array för att hålla alla att-göra-objekt i minnet



// =================================================================
//    Element på sidan som behövs för att appen ska fungera
//    Hämta referenser till de viktiga HTML-elementen.
// =================================================================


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
