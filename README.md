# 🌐 CAMPUSVERSE
### Explore. Discover. Navigate. Your Campus, Reimagined.

**An Interactive 3D Campus Resource Finder for SST Campus**

<p align="center">

  **A smarter way to experience your campus.**

</p>

---

## 🚀 Overview

CAMPUSVERSE is an interactive, web-based campus exploration and resource discovery platform designed to make navigating educational campuses simpler, smarter and more intuitive.

Finding a particular building, locating a facility, or figuring out whether a campus resource is currently available can sometimes be inconvenient, especially for new students and visitors.

CAMPUSVERSE aims to solve this problem by bringing campus information together in one immersive digital environment.

Through an interactive 3D campus interface, students can explore campus buildings, discover important facilities, search for specific locations, check operating hours and access relevant facility information — all from a single platform.

Instead of navigating through a traditional list or static campus map, CAMPUSVERSE transforms campus exploration into an engaging digital experience.

**Our vision is simple: Make every corner of the campus easier to discover.**

---

## 🎯 Problem Statement

Students and visitors often face difficulties when trying to:

- Locate buildings and facilities across campus.
- Discover available campus resources.
- Find information about facility operating hours.
- Navigate unfamiliar campus spaces.
- Access campus-related information without switching between multiple sources.

Traditional static maps and scattered information systems do not always provide an intuitive exploration experience.

CAMPUSVERSE addresses these challenges through a unified, interactive campus resource finder.

---

## 💡 Our Solution

CAMPUSVERSE introduces a digital campus environment where users can visually explore buildings and access facility information through an interactive interface.

The platform combines 3D visualization, intelligent search, facility information, availability indicators and personalized preferences to create a more accessible campus discovery experience.

---

## ✨ Key Features

### 1. 🏙️ Interactive 3D Campus Explorer

- Explore a three-dimensional representation of the campus.
- Rotate the campus view to explore buildings from different angles.
- Zoom in and out for a closer look.
- Select individual buildings to access their information.
- Visually distinguish campus structures within the digital environment.

### 2. 🔍 Smart Facility Search

- Search for campus buildings and facilities.
- Find locations using facility names and categories.
- Access matching results dynamically.
- Navigate directly to a selected facility from search results.

### 3. 🟢 What's Open? — Availability Tracking

- View facility operating hours.
- Identify facilities currently marked as open or closed.
- Display availability information based on operating schedules.
- Refresh availability indicators automatically.

### 4. 📍 Facility Information Panel

Each facility can display:

- Facility name.
- Facility category.
- Operating hours.
- Current availability.
- Campus location.
- Facility identification.
- Description and relevant information.

### 5. ⭐ Personalised Favourites

- Save frequently visited facilities.
- Access saved locations conveniently.
- Remove previously saved facilities.
- Retain favourite selections using browser LocalStorage.

### 6. 📱 Responsive User Interface

- Modern, futuristic visual design.
- Responsive layouts for different screen sizes.
- Interactive elements and smooth transitions.
- Accessible facility information and navigation controls.

---

## 🛠️ Technology Stack

CAMPUSVERSE is designed using core web technologies and browser-based functionality.

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and semantic elements |
| CSS3 | Styling, responsive layouts and animations |
| JavaScript | Application logic and interactivity |
| Three.js | Interactive 3D campus visualization |
| DOM Manipulation | Dynamic content and interface updates |
| LocalStorage | Saving user favourites and preferences |
| Git & GitHub | Version control and source code management |
| GitHub Pages | Static website deployment and hosting |

**Development approach:** Vanilla HTML, CSS and JavaScript, with Three.js for 3D rendering.

---

## 🏗️ Project Architecture

The project follows a modular structure to keep the application organised, readable and maintainable.

```text
CAMPUSVERSE/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── data.js
│   ├── campus.js
│   ├── search.js
│   ├── navigation.js
│   └── app.js
│
├── assets/
│   ├── images/
│   └── models/
│
└── README.md
```

### Core Modules

**index.html**
Defines the main application structure, navigation, campus explorer, facility panels and interface sections.

**style.css**
Controls the visual identity, layout, typography, responsive behaviour, animations and overall user experience.

**data.js**
Maintains the campus facility dataset, including names, categories, operating schedules, descriptions and locations.

**campus.js**
Handles the Three.js scene, camera, lighting, 3D buildings, user controls and building selection.

**search.js**
Implements dynamic facility searching and displays matching results.

**app.js**
Connects the application modules and manages user interactions, facility selection, availability indicators and favourites.

---

## ⚙️ How It Works

The application follows a straightforward interaction flow:

1. The user opens CAMPUSVERSE.
2. The interactive 3D campus environment loads.
3. The user explores the campus by rotating and zooming the 3D view.
4. A building can be selected directly or discovered using the search bar.
5. The selected facility's information appears in the details panel.
6. Its availability is calculated using the configured operating schedule.
7. The user can save frequently visited facilities to favourites.
8. Saved preferences remain available through browser LocalStorage.

---

## 💻 Installation and Setup

### Prerequisites

- A modern web browser.
- Git installed on your system.
- A code editor such as Visual Studio Code.
- Internet access for the Three.js CDN and Google Fonts used in the current implementation.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/CAMPUSVERSE.git
```

### 2. Navigate to the Project

```bash
cd CAMPUSVERSE
```

### 3. Run the Application Locally

Since the application uses JavaScript ES modules, run it through a local development server.

```bash
python3 -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000
```

### 4. Deploy Using GitHub Pages

1. Open the CAMPUSVERSE GitHub repository.
2. Navigate to Settings.
3. Select Pages.
4. Choose Deploy from a branch.
5. Select the `main` branch.
6. Select the `/ (root)` directory.
7. Save the configuration.

Once deployment completes, the website will be available at:

```text
https://YOUR-USERNAME.github.io/CAMPUSVERSE/
```

---

## 🔐 Data and Storage

CAMPUSVERSE uses a browser-based data approach for its initial implementation.

- Facility information is maintained in a structured JavaScript dataset.
- Availability is calculated using configured opening and closing hours.
- Favourites are stored using browser LocalStorage.
- User preferences can persist between browser sessions.

**Data transparency:** The initial implementation uses illustrative facility information and sample operating schedules. These are demonstration values and should not be interpreted as verified live SST Campus information.

The current application does not connect to live campus management systems, sensors or real-time occupancy services.

---

## 🌟 What Makes CAMPUSVERSE Different?

CAMPUSVERSE is designed around the idea that campus discovery should be visual, interactive and convenient.

Rather than presenting users with only a conventional directory, it brings together:

- Spatial exploration through 3D visualization.
- Facility discovery through search.
- Availability information through operating schedules.
- Personalised access through saved favourites.
- A unified interface for campus exploration.

The goal is to make campus information more approachable and easier to access.

---

## 🔮 Future Enhancements

CAMPUSVERSE has significant potential for further development.

Planned enhancements include:

- **Accurate 3D Campus Mapping:** Recreating the actual campus layout and building structures.
- **Smart Route Navigation:** Finding and displaying routes between campus locations.
- **Live Availability Integration:** Connecting to verified facility availability sources.
- **Building-Level Exploration:** Adding more detailed views of individual facilities.
- **Advanced Search and Filters:** Filtering resources by category, availability and location.
- **Campus Announcements:** Displaying important campus updates and facility notifications.
- **Accessibility Support:** Improving navigation for users with different accessibility needs.
- **Progressive Web App Support:** Making the platform more convenient to access across devices.

---

## 🎓 Project Objectives

Through CAMPUSVERSE, we aim to demonstrate the practical application of:

- Front-end web development.
- JavaScript programming and modular architecture.
- DOM manipulation and event-driven programming.
- Interactive 3D graphics.
- Structured data management.
- Browser-based storage.
- Responsive UI/UX design.
- Version control and web deployment.

---

## 📌 Project Information

| Detail | Description |
|---|---|
| Project | CAMPUSVERSE |
| Platform | Web Application |
| Campus | SST Campus |
| Category | Campus Resource Finder |
| Interface | Interactive 3D |
| Frontend | HTML, CSS, JavaScript |
| 3D Engine | Three.js |
| Storage | Browser LocalStorage |
| Deployment | GitHub Pages |

---

## 👩‍💻 Author

**Developed as a campus technology project with the vision of making campus exploration smarter, simpler and more interactive.**

---

<p align="center">

### CAMPUSVERSE

**Explore. Discover. Navigate.**

*Your campus, reimagined in 3D.*

</p>
