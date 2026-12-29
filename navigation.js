
/* =====================================================
   CAMPUSVERSE — CAMPUS NAVIGATION
===================================================== */

import { facilities } from "./data.js";

export function createNavigation(onDestinationSelect) {

    let currentDestination = null;

    function findDestination(id) {
        return facilities.find(
            facility => facility.id === id
        );
    }

    function navigateTo(id) {

        const destination = findDestination(id);

        if (!destination) {
            console.warn("Destination not found:", id);
            return;
        }

        currentDestination = destination;

        if (typeof onDestinationSelect === "function") {
            onDestinationSelect(destination);
        }

        return destination;
    }

    function getCurrentDestination() {
        return currentDestination;
    }

    function clearDestination() {
        currentDestination = null;
    }

    function getAllDestinations() {
        return facilities;
    }

    return {
        navigateTo,
        getCurrentDestination,
        clearDestination,
        getAllDestinations
    };
}
