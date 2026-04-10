/******************************************************************************
Funksjoner og metoder oppgave

Les oppgaveteksten NØYE. Vis noen eksempler i koden din som tester
funksjonene og metodene dine. Bruk en variasjon av pilfunksjoner (arrow functions)
og funksjoner laget med nøkkelordet `function`.

Legg til kommentarer i koden din som kort forklarer hva den gjør.

******************************************************************************/

/******************************************************************************
1.

Lag følgende funksjon:

Funksjonen skal ta inn et tall som parameter og returnere
"Oddetall" hvis tallet er et oddetall og "Partall" hvis tallet er et partall.
(PS: Funksjonen skal bruke return, du skal ikke bruke console log inni
funksjonen)

******************************************************************************/

// Skriv koden for oppgave 1 her
let n = 13;
function checkParity(n) {
  if (n % 2 === 0) {
    return "Partall";
  } else {
    return "Oddetall";
  }
}
console.log(checkParity(n));

/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter og returnere stringen
i STORE BOKSTAVER med et utropstegn på slutten.

Eksempel: "Dette er kult" skal returnere "DETTE ER KULT!"

******************************************************************************/

// Skriv koden for oppgave 2 her
function stringToUpperCase(str) {
  return str.toUpperCase() + "!";
}
console.log(stringToUpperCase("Dette er kult"));

/******************************************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere:

 - Et navn (string)
 - En time på døgnet (nummer)

Funksjonen skal returnere:
"Ugyldig tid" hvis timeverdien er mindre enn 0.
"God natt (mottatt navn)" hvis timeverdien er mellom 0 og 5.
"God morgen (mottatt navn)" hvis timeverdien er mellom 6 og 11.
"God dag (mottatt navn)" hvis timeverdien er mellom 12 og 17.
"God kveld (mottatt navn)" hvis timeverdien er mellom 18 og 23.
"Ugyldig tid" hvis timeverdien er større enn 23.

Hvis ingen timeverdi mottas, skal funksjonen returnere en feilmelding.

******************************************************************************/

// Skriv koden for oppgave 3 her
function greetingMessage(str, Number) {
  if (Number < 0) return "Ugyldig tid";
  else if (Number >= 0 && Number <= 5) return `God natt ${str}`;
  else if (Number >= 6 && Number <= 11) return `God morgen ${str}`;
  else if (Number >= 12 && Number <= 17) return `God dag ${str}`;
  else if (Number >= 18 && Number <= 23) return `God kveld ${str}`;
  return "Error: Feil input";
}
console.log(greetingMessage("John doe", 12));

/******************************************************************************
4.

Lag følgende funksjon:

Funksjonen skal ta inn en array som parameter og returnere arrayen
med første og siste indeks fjernet.

Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
["To", "Tre", "Fire", "Fem"].

******************************************************************************/

// Skriv koden for oppgave 4 her
const digits = ["En", "To", "Tre", "Fire", "Fem", "Seks"];
function middleDigits(digits) {
  if (digits.length <= 2) return [];
  digits.shift();
  digits.pop();
  return digits;
}
console.log(middleDigits(digits));

/******************************************************************************
5.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter.

Bruk stringmetoder på stringen for å gjøre følgende:
 - Erstatt ordet "vanskelig" med "gøy".
 - Fjern mellomrom fra starten og slutten av stringen.

Returner deretter den oppdaterte stringen.

Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".
Eksempel 2: " Det er vanskelig å bruke metoder " skal returnere "Det er gøy å bruke metoder".
Eksempel 3: "   vanskelig        " skal returnere "gøy".

******************************************************************************/

// Skriv koden for oppgave 5 her
const text = "  Javascript er vanskelig   ";
function replaceAndTrim(text) {
  return text.replace("vanskelig", "gøy").trim();
}
console.log(replaceAndTrim(text));

/******************************************************************************
6.

Fullfør følgende steg for å manipulere "items"-arrayet. Hvert steg skal
fullføres ved å bruke passende array-metoder.

*******************************************************************************/

const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

/*******************************************************************************
Steg 1: Fjern det første elementet ("Bok") fra arrayen ved hjelp av riktig metode.

Steg 2: Finn og erstatt "Viskelær" med "Linjal" i arrayen.

Steg 3: Bruk splice-metoden til å fjerne både "Penn" og "Notatbok", og legg til "Markeringspenn" i deres plass.

Steg 4: Kombiner alle elementene i arrayen til en enkelt string ved å bruke " | " som separator.

Ekstra utfordring: Lag et nytt array som kun inkluderer elementer som inneholder bokstaven "e".

******************************************************************************/

// Skriv koden for oppgave 6 her
function oppgaveNummer6(items) {
  items.shift();
  items.splice(2, 1, "Linjal");
  items.splice(0, 2, "Markeringspenn");
  let joinedString = items.join(" | ");
  let filteredArray = items.filter((item) => item.includes("e"));
  let result = { joinedString, filteredArray };
  return result;
}
console.log(oppgaveNummer6(items));

/******************************************************************************
7.

EKSTRA UTFORDRING #1:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere, en array og en string.

Sjekk om arrayen inneholder stringen. Hvis den gjør det, fjern elementet
fra arrayet og returner den oppdaterte arrayen.

Hvis arrayet ikke inneholder stringen, legg stringen til på slutten
av arrayet og returner det oppdaterte arrayet.

Eksempel 1: (["Rød", "Grønn"], "Blå") --> ["Rød", "Grønn", "Blå"]
Eksempel 2: (["Rød", "Grønn", "Blå"], "Grønn") --> ["Rød", "Blå"]
Eksempel 3: (["En", "To", "Tre"], "Fire") --> ["En", "To", "Tre", "Fire"]
Eksempel 4: (["En", "To", "Tre"], "To") --> ["En", "Tre"]

******************************************************************************/

// Skriv koden for oppgave 7 her
const oppgaveArr7 = ["Rød", "Grønn"];
const oppgaveStr7 = "Blå";

function oppgaveNummer7(oppgaveArr7, oppgaveStr7) {
  const index = oppgaveArr7.indexOf(oppgaveStr7);
  if (index !== -1) {
    oppgaveArr7.splice(index, 1);
    return oppgaveArr7;
  } else {
    oppgaveArr7.push(oppgaveStr7);
  }
  return oppgaveArr7;
}
//test cases
console.log("Test 1(legg til):", oppgaveArr7.slice(), oppgaveStr7);
console.log(
  "Test 2 (fjern):",
  oppgaveNummer7(["Rød", "Grønn", "Blå"], "Grønn"),
);

/******************************************************************************
8.

EKSTRA UTFORDRING #2:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn ett parameter.

Hvis parameteret er en string:
Returner stringen med "😎" lagt til i starten og slutten.

Hvis parameteret er et tall:
Doble verdien, konverter den til en string, og returner den med "😎" lagt til i
starten og slutten.

Hvis parameteret er en boolean:
Returner "😎Ja😎" hvis parameteret er true, eller "😎Slapp av😎" hvis parameteret er false.

Hvis parameteret er en annen datatype:
Returner "😎Kun primitive verdier😎".

******************************************************************************/

// Skriv koden for oppgave 8 her
const oppgave8Param = "God Dag";

function oppgaveNummer8(oppgave8Param) {
  if (typeof oppgave8Param === "string") {
    let newString = `😎${oppgave8Param}😎`;
    return newString;
  } else if (Number.isFinite(oppgave8Param)) {
    let doubledValue = oppgave8Param * 2;
    let newString = `😎${doubledValue.toString()}😎`;
    return newString;
  } else if (oppgave8Param === true) {
    return "😎Ja😎";
  } else if (oppgave8Param === false) {
    return "😎Slapp av😎";
  } else {
    return "😎Kun primitive verdier😎";
  }
}

console.log(oppgaveNummer8(oppgave8Param)); // Skal legge til 😎
console.log("Tall:", oppgaveNummer8(5)); // Skal doble og legge til 😎
console.log("Boolean true:", oppgaveNummer8(true)); // Skal returnere 😎Ja😎
console.log("Boolean false:", oppgaveNummer8(false)); // Skal returnere 😎Slapp av😎
console.log("Array:", oppgaveNummer8([1, 2, 3])); // Skal returnere 😎Kun primitive verdier😎
console.log("Null:", oppgaveNummer8(null)); // Skal returnere 😎Kun primitive verdier😎
