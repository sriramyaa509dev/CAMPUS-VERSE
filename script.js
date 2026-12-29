
/* =====================================================
   CAMPUSVERSE
   SST CAMPUS DATA MODULE
===================================================== */

/*
   DEMO DATA

   These are sample facilities and coordinates.
   Replace them with verified SST campus information.
*/

export const facilities = [

    {
        id: "F-01",
        name: "Main Library",
        category: "Learning Space",
        icon: "▤",

        hours: "09:00–18:00",

        open: 9,
        close: 18,

        location: "Academic Zone · Block A",

        description:
            "A quiet learning space for individual study, reading and academic research.",

        x: -4.2,
        z: -2.1,

        color: 0x4e9fa7
    },

    {
        id: "F-02",
        name: "Innovation Lab",
        category: "Technology",
        icon: "⌘",

        hours: "10:00–17:00",

        open: 10,
        close: 17,

        location: "Innovation Wing · Block B",

        description:
            "A collaborative space for building, experimenting and working on technology projects.",

        x: 0,
        z: -3.2,

        color: 0x607bc0
    },

    {
        id: "F-03",
        name: "Campus Cafeteria",
        category: "Food & Refreshment",
        icon: "☕",

        hours: "08:00–20:00",

        open: 8,
        close: 20,

        location: "Student Hub · Ground Floor",

        description:
            "A student-friendly space to take a break and grab refreshments between classes.",

        x: 4.1,
        z: -1.5,

        color: 0xb77d50
    },

    {
        id: "F-04",
        name: "Auditorium",
        category: "Events & Gatherings",
        icon: "▣",

        hours: "09:00–19:00",

        open: 9,
        close: 19,

        location: "Central Campus · East Wing",

        description:
            "A venue for talks, presentations, campus events and student gatherings.",

        x: -3.5,
        z: 3.2,

        color: 0x8a6bb3
    },

    {
        id: "F-05",
        name: "Student Lounge",
        category: "Student Space",
        icon: "⌂",

        hours: "08:00–21:00",

        open: 8,
        close: 21,

        location: "Student Hub · Block C",

        description:
            "An informal place for students to connect, recharge and collaborate.",

        x: 1.2,
        z: 3.4,

        color: 0x559a78
    },

    {
        id: "F-06",
        name: "Computer Centre",
        category: "Technology",
        icon: "▣",

        hours: "09:00–18:00",

        open: 9,
        close: 18,

        location: "Academic Zone · Block D",

        description:
            "A shared computing facility for coursework, practice and digital resources.",

        x: 5,
        z: 3.2,

        color: 0x9b8b50
    }

];


/* =====================================================
   FACILITY AVAILABILITY
===================================================== */

/*
   Checks whether a facility is currently open
   based on its configured operating hours.
*/

export function getFacilityStatus(
    facility,
    now = new Date()
) {

    const currentMinutes =
        now.getHours() * 60 +
        now.getMinutes();

    const openingMinutes =
        facility.open * 60;

    const closingMinutes =
        facility.close * 60;

    if (
        currentMinutes >= openingMinutes &&
        currentMinutes < closingMinutes
    ) {

        return "OPEN NOW";

    }

    return "CLOSED";

}


/* =====================================================
   FIND FACILITY BY ID
===================================================== */

export function getFacilityById(id) {

    return facilities.find(
        facility => facility.id === id
    );

}


/* =====================================================
   SEARCH FACILITIES
===================================================== */

export function searchFacilities(query) {

    const searchTerm =
        query.trim().toLowerCase();

    if (!searchTerm) {
        return [];
    }

    return facilities.filter(facility => {

        const searchableText = [

            facility.name,
            facility.category,
            facility.location

        ].join(" ").toLowerCase();

        return searchableText.includes(searchTerm);

    });

}


/* =====================================================
   GET FACILITIES BY CATEGORY
===================================================== */

export function getFacilitiesByCategory(category) {

    if (category === "All") {
        return facilities;
    }

    return facilities.filter(

        facility =>
            facility.category === category

    );

}


/* =====================================================
   GET OPEN FACILITIES
===================================================== */

export function getOpenFacilities(now = new Date()) {

    return facilities.filter(

        facility =>
            getFacilityStatus(facility, now) === "OPEN NOW"

    );

}
