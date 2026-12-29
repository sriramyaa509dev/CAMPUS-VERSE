// CAMPUSVERSE deployment refresh
/* =====================================================
   CAMPUSVERSE — SMART SEARCH ENGINE
===================================================== */

import {
    facilities,
    searchFacilities
} from "./data.js";


/* =====================================================
   RENDER SEARCH RESULTS
===================================================== */

export function renderSearchResults(
    query,
    campusFacilities,
    onSelect,
    target
) {

    // Clear previous results
    target.innerHTML = "";

    const searchTerm = query.trim();

    // Hide results when search is empty
    if (!searchTerm) {
        target.classList.remove("visible");
        return;
    }

    // Search matching facilities
    const results = searchFacilities(searchTerm);

    target.classList.add("visible");

    // No results found
    if (results.length === 0) {

        const emptyMessage =
            document.createElement("div");

        emptyMessage.className = "search-result";

        emptyMessage.textContent =
            "No matching facilities found.";

        target.appendChild(emptyMessage);

        return;
    }


    // Display matching results
    results.forEach(facility => {

        const button =
            document.createElement("button");

        button.className = "search-result";

        button.innerHTML = `
            <span>
                ${facility.icon}
                &nbsp;
                ${facility.name}
            </span>

            <small>
                ${facility.category}
            </small>
        `;


        // Select facility when clicked
        button.addEventListener(
            "click",
            () => {

                onSelect(facility);

                target.classList.remove("visible");

            }
        );


        target.appendChild(button);

    });

}
