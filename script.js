/**
 * * * * Antaganden:
 * - HTML-filen innehåller fyra input-fält (för nya uppgifter) med id='addName', id='addAddress', 
 * id='addEmail', id='addPhone'
 * - HTML-filen innehåller en knapp (för att lägga till uppgifter) med id='addContactButton'.
 * - HTML-filen innehåller en 'table/tbody' (för att visa uppgifterna) med id='contactContainer'.
 * - CSS-klasser som form-items, btn, etc., är definierade i en extern stylesheet.
 */

// =================================================================
//    Nödvändiga konstanter
//    Konstanter för lagring av uppgifter och nycklar.
// =================================================================

// Extra: Nyckel för att spara kontaktlistan i localStorage
const STORAGE_KEY = 'contactList';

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
 * Extra: Laddar kontakter från localStorage.
 */
function loadContacts() {
  const json = localStorage.getItem(STORAGE_KEY);

  console.log(json);

  // Om det inte finns något sparat – returnera en tom lista
  if (!json) {
    return [];
  }

  return JSON.parse(json);
}

/**
 * Extra: Sparar den aktuella kontakt-arrayen till localStorage.
 */
function saveContacts() {
  // Gör om objektet till en text-sträng
  const json = JSON.stringify(contacts);
  localStorage.setItem(STORAGE_KEY, json);
}

/**
 * Renderar (ritar ut) tabellen med kontakter på sidan.
 */
function renderContacts() {
  // Töm tabellen först
  contactContainerEl.innerHTML = '';

  // Loopa igenom alla kontakter
  for (let i = 0; i < contacts.length; i++) {
    const contact = contacts[i];


    // Skapa tabellelement
    const trElement = document.createElement('tr');
    const tdName = document.createElement('td');
    const tdAddress = document.createElement('td');
    const tdEmail = document.createElement('td');
    const tdPhone = document.createElement('td');
    const tdActions = document.createElement('td');

    trElement.setAttribute('data-index', i);

    // fyll den med html
    tdName.innerHTML = `${contact.namn}`;
    tdAddress.innerHTML = `${contact.adress}`;
    tdEmail.innerHTML = `${contact.epost}`;
    tdPhone.innerHTML = `${contact.telefon}`;
    tdActions.innerHTML = `<div class="contact-actions">
            <button class="icon-btn icon-btn-edit"></button>
            <button class="icon-btn icon-btn-highlight"></button>
            <button class="icon-btn icon-btn-delete" data-index=${i}></button>
            </div>`;

    // Nästa steg: styling och eventhantering
    tdActions.classList.add('content-item');

    tdActions.querySelector('.icon-btn-delete').addEventListener('click', handleDeleteContact);
    tdActions.querySelector('.icon-btn-highlight').addEventListener('click', handleHighlightContact);
    tdActions.querySelector('.icon-btn-edit').addEventListener('click', toggleEdit);

    // Lägg till i tabellen på sidan
    trElement.appendChild(tdName);
    trElement.appendChild(tdAddress);
    trElement.appendChild(tdEmail);
    trElement.appendChild(tdPhone);
    trElement.appendChild(tdActions);

    contactContainerEl.appendChild(trElement);
  }
}

/**
 * Eventhanterare för att lägga till en ny kontakt.
 * @param {Event} event - Det utlösande händelseobjektet (t.ex. klick).
 */
function handleAddContact(event) {
  // Förhindra standardbeteendet (viktigt om det är en submit-knapp i ett formulär)
  // event.preventDefault(); 

  const name = addNameEl.value;
  const address = addAddressEl.value;
  const email = addEmailEl.value;
  const phone = addPhoneEl.value;

  // Kontrollera att fönstret inte är tomt
  if (name.trim() === '' || email.trim() === '') {
    alert('Namn och E-post måste fyllas i!');
    return;
  }

  // Skapa nytt kontaktobjekt och lägg till i arrayen
  const newContact = {
    namn: name,
    adress: address,
    epost: email,
    telefon: phone,
  };

  contacts.push(newContact);

  // Rensa input-fältet
  addNameEl.value = '';
  addAddressEl.value = '';
  addEmailEl.value = '';
  addPhoneEl.value = ''; 

  saveContact();
}

// 
function saveContact() {
// Extra: Spara uppdaterad lista
  saveContacts();

  contacts = loadContacts();

  // rita om listan
  renderContacts();
}

/**
 * Eventhanterare för att markera en kontakt som favorit.
 * @param {Event} event - Det utlösande händelseobjektet (klick på texten).
 */
function handleHighlightContact(event) {

  // Hitta den närmaste tabellraden som är en förälder till knappen
  const tableRow = event.target.closest('tr');

  console.log(event.target.outerHTML);

  // Lägg till en klass för att markera raden (se CSS)
  if (tableRow) {
    tableRow.classList.toggle('highlight');
  }
}

/**
 * Eventhanterare för att ta bort en kontakt.
 * @param {Event} event - Det utlösande händelseobjektet (klick på Ta bort-knappen).
 */
function handleDeleteContact(event) {
  // Hämta index från data-attributet
  const index = parseInt(event.target.getAttribute('data-index'));

  // Ta bort från arrayen
  contacts.splice(index, 1);

  // Rita om kontaktlistan
  renderContacts();
}

/**
 * Eventhanterare för att starta redigering av en kontakt.
 * Den ersätter texten med ett input-fält och byter ut kontrollknapparna.
 * @param {Event} event - Det utlösande händelseobjektet.
 */
function handleEditStart(row) {

  // Hitta den närmaste tabellraden som är en förälder till knappen
  const tableRow = row;
  console.log(tableRow.cells);

  const name = tableRow.cells[0];
  const address = tableRow.cells[1];
  const email = tableRow.cells[2];
  const phone = tableRow.cells[3];

  name.setAttribute("contenteditable", true);
  address.setAttribute("contenteditable", true);
  email.setAttribute("contenteditable", true);
  phone.setAttribute("contenteditable", true);

  tableRow.classList.add('edit');
}

/**
 * Eventhanterare för att spara den redigerade kontakten.
 * @param {Event} event - Det utlösande händelseobjektet.
 */
function handleEditSave(row) {
  const tableRow = row;
  // Hämta index från data-attributet
  const index = parseInt(tableRow.getAttribute('data-index'));

  const name = tableRow.cells[0];
  const address = tableRow.cells[1];
  const email = tableRow.cells[2];
  const phone = tableRow.cells[3];

  name.setAttribute("contenteditable", false);
  address.setAttribute("contenteditable", false);
  email.setAttribute("contenteditable", false);
  phone.setAttribute("contenteditable", false);

  tableRow.classList.remove('edit');

  // Här ska vi spara
  const editedContact = {
    namn: name.textContent.trim(),
    adress: address.textContent.trim(),
    epost: email.textContent.trim(),
    telefon: phone.textContent.trim(),
  };

  contacts[index] = editedContact;
  saveContact();
}

function toggleEdit(event) {
  const tableRow = event.target.closest('tr');
  if (tableRow.classList.contains("edit")) {
    handleEditSave(tableRow)
  } else {
    handleEditStart(tableRow)
  }
}


// =================================================================
//  Koppling av element och eventhanterare (Initiering)
//    Koppla eventhanterarna till de hämtade elementen och starta appen.
// =================================================================

// Kontrollera om elementet finns innan eventlyssnare kopplas
addContactButtonEl.addEventListener('click', handleAddContact);

// Lägg till lyssnare för Enter-tryck i input-fältet

// Ladda befintliga kontakter när appen startar
contacts = loadContacts();
renderContacts();