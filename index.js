// Constants
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2507";
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

// State
let parties = [];
let selectedParty;

// Fetching API

// updates state with all parties from api
async function getParties() {
  try {
    const response = await fetch(API);
    const partiesres = await response.json();

    parties = partiesres.data;
    render();
  } catch (e) {
    console.error(`getParties error:`, e);
  }
}

// updates state for a single selected party from api
async function getParty(id) {
  try {
    const response = await fetch(API + "/" + id);
    const partiesres = await response.json();

    selectedParty = partiesres.data;
    render();
  } catch (e) {
    console.error("getParty error:", e);
  }
}

// Components

// building each individual party for the section later
function buildPartyListItem(party) {
  const li = document.createElement("li");
  li.textContent = party.name;

  li.addEventListener("click", (event) => {
    getParty(party.id);
  });

  return li;
}

// building the details of each selected party
function buildPartyDetails() {
  if (!selectedParty) {
    const p = document.createElement("p");
    p.textContent = "Please select a party to learn more.";
    return p;
  }

  const sec = document.createElement("section");
  sec.classList.add("party");

  const h2 = document.createElement("h2");
  h2.textContent = "Party Details";

  const h3 = document.createElement("h3");
  h3.innerText = `${selectedParty.name} #${selectedParty.id}`;

  const p = document.createElement("p");
  const date = new Date(selectedParty.date);
  const formattedDate = date.toLocaleString();
  p.innerText = `${formattedDate}`;

  const p2 = document.createElement("p");
  p2.innerText = `${selectedParty.location}`;

  const p3 = document.createElement("p");
  p3.innerText = `${selectedParty.description}`;

  sec.append(h2, h3, p, p2, p3);
  return sec;
}

// Making the section the party list will exist
function buildPartyListSec() {
  const sec = document.createElement("section");

  const h2 = document.createElement("h2");
  h2.innerText = "Upcoming Parties";

  const ul = document.createElement("ul");
  ul.classList.add("parties");

  for (let i = 0; i < parties.length; ++i) {
    const li = buildPartyListItem(parties[i]);
    ul.append(li);
  }

  sec.append(h2, ul);
  return sec;
}

// Render function
function render() {
  const app = document.querySelector("#app");
  app.innerHTML = ``;

  const partyListSec = buildPartyListSec();
  const partyDetails = buildPartyDetails();

  app.append(partyListSec, partyDetails);
}

// Init statement to render it all after we've gotten the parties
async function init() {
  await getParties();
  render();
}

init();

// This heading was hell, I just slapped it here and it worked
const h1 = document.createElement("h1");
h1.textContent = "Party Planner";
document.body.prepend(h1);
