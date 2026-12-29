
/* =====================================================
   CAMPUSVERSE — MAIN APPLICATION
===================================================== */

import {
    facilities,
    getFacilityStatus
} from "./data.js";

import { createCampus } from "./campus.js";

import { renderSearchResults } from "./search.js";

import { createNavigation } from "./navigation.js";


/* =====================================================
   DOM ELEMENTS
===================================================== */

const campusContainer = document.getElementById("campusScene");
const searchInput = document.getElementById("facilitySearch");
const searchResults = document.getElementById("searchResults");
const facilityGrid = document.getElementById("facilityGrid");

const detailName = document.getElementById("detailName");
const detailCategory = document.getElementById("detailCategory");
const detailIcon = document.getElementById("detailIcon");
const detailStatus = document.getElementById("detailStatus");
const detailHours = document.getElementById("detailHours");
const detailDescription = document.getElementById("detailDescription");
const detailLocation = document.getElementById("detailLocation");
const detailId = document.getElementById("detailId");

const favouritesToggle = document.getElementById("favouritesToggle");
const showAllButton = document.getElementById("showAllButton");
const favouriteButton = document.getElementById("favouriteButton");
const toast = document.getElementById("toast");


/* =====================================================
   APPLICATION STATE
===================================================== */

let selectedFacility = null;
let showFavouritesOnly = false;

const favourites = new Set();


/* =====================================================
   NAVIGATION
===================================================== */

const navigation = createNavigation(selectFacility);


/* =====================================================
   TOAST MESSAGE
===================================================== */

function showToast(message) {

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("visible");

    setTimeout(() => {
        toast.classList.remove("visible");
    }, 2500);

}


/* =====================================================
   FACILITY DETAILS
===================================================== */

function selectFacility(facility) {

    if (!facility) return;

    selectedFacility = facility;

    detailName.textContent = facility.name;
    detailCategory.textContent = facility.category;
    detailIcon.textContent = facility.icon;
    detailHours.textContent = facility.hours;
    detailDescription.textContent = facility.description;
    detailLocation.textContent = facility.location;
    detailId.textContent = facility.id;

    updateStatus(facility);
    updateFavouriteButton();

    if (campus) {
        campus.focus(facility);
    }

}


/* =====================================================
   STATUS
===================================================== */

function updateStatus(facility) {

    const status = getFacilityStatus(facility);

    detailStatus.textContent = status.label;

    detailStatus.classList.remove("open", "closed");

    detailStatus.classList.add(
        status.isOpen ? "open" : "closed"
    );

}


/* =====================================================
   FACILITY CARDS
===================================================== */

function renderFacilities() {

    if (!facilityGrid) return;

    facilityGrid.innerHTML = "";

    let visibleFacilities = facilities;

    if (showFavouritesOnly) {
        visibleFacilities = facilities.filter(
            facility => favourites.has(facility.id)
        );
    }

    visibleFacilities.forEach(facility => {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "facility-card";

        const icon = document.createElement("span");
        icon.textContent = facility.icon;

        const name = document.createElement("strong");
        name.textContent = facility.name;

        const category = document.createElement("small");
        category.textContent = facility.category;

        card.append(icon, name, category);

        card.addEventListener("click", () => {
            navigation.navigateTo(facility.id);
        });

        facilityGrid.appendChild(card);

    });

}


/* =====================================================
   SEARCH
===================================================== */

if (searchInput && searchResults) {

    searchInput.addEventListener("input", () => {

        renderSearchResults(
            searchInput.value,
            facilities,
            selectFacility,
            searchResults
        );

    });

}


/* =====================================================
   FAVOURITES
===================================================== */

function updateFavouriteButton() {

    if (!favouriteButton || !selectedFacility) return;

    const isFavourite = favourites.has(
        selectedFacility.id
    );

    favouriteButton.textContent = isFavourite
        ? "★ Remove Favourite"
        : "☆ Add Favourite";

}

if (favouriteButton) {

    favouriteButton.addEventListener("click", () => {

        if (!selectedFacility) return;

        const id = selectedFacility.id;

        if (favourites.has(id)) {
            favourites.delete(id);
            showToast("Removed from favourites");
        } else {
            favourites.add(id);
            showToast("Added to favourites");
        }

        updateFavouriteButton();
        renderFacilities();

    });

}


/* =====================================================
   FILTER BUTTONS
===================================================== */

if (favouritesToggle) {

    favouritesToggle.addEventListener("click", () => {

        showFavouritesOnly = !showFavouritesOnly;

        renderFacilities();

        showToast(
            showFavouritesOnly
                ? "Showing favourites"
                : "Showing all facilities"
        );

    });

}

if (showAllButton) {

    showAllButton.addEventListener("click", () => {

        showFavouritesOnly = false;

        if (searchInput) {
            searchInput.value = "";
        }

        if (searchResults) {
            searchResults.classList.remove("visible");
        }

        renderFacilities();

        showToast("Showing all campus facilities");

    });

}


/* =====================================================
   INITIALIZE 3D CAMPUS
===================================================== */

let campus = null;

if (campusContainer) {

    try {

        campus = createCampus(
            campusContainer,
            selectFacility
        );

    } catch (error) {

        console.error("Campus initialization failed:", error);

        showToast("Unable to load the 3D campus.");

    }

}


/* =====================================================
   START APPLICATION
===================================================== */

renderFacilities();

console.log("CAMPUSVERSE initialized successfully!");
console.log("Total facilities:", facilities.length);
