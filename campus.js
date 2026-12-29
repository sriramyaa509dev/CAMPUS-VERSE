
/* =====================================================
   CAMPUSVERSE — 3D CAMPUS ENGINE
   Powered by Three.js
===================================================== */

import * as THREE from "three";

import {
    OrbitControls
} from "three/addons/controls/OrbitControls.js";

import {
    facilities
} from "./data.js";


/* =====================================================
   MAIN CAMPUS INITIALIZATION
===================================================== */

export function createCampus(container, onSelect) {

    // SCENE
    const scene = new THREE.Scene();

    scene.background = new THREE.Color(0x10243a);

    scene.fog = new THREE.Fog(
        0x10243a,
        22,
        48
    );


    // CAMERA
    const camera = new THREE.PerspectiveCamera(
        38,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.set(12, 13, 16);


    // RENDERER
    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    renderer.shadowMap.enabled = true;

    renderer.shadowMap.type =
        THREE.PCFSoftShadowMap;

    renderer.outputColorSpace =
        THREE.SRGBColorSpace;

    container.prepend(renderer.domElement);


    /* =================================================
       LIGHTING
    ================================================= */

    const ambientLight = new THREE.HemisphereLight(
        0xb9e7ff,
        0x26364d,
        2.1
    );

    scene.add(ambientLight);


    const sunlight = new THREE.DirectionalLight(
        0xc4f4ff,
        2.6
    );

    sunlight.position.set(-8, 15, 9);

    sunlight.castShadow = true;

    scene.add(sunlight);


    const accentLight = new THREE.PointLight(
        0x3b8fff,
        28,
        28
    );

    accentLight.position.set(8, 7, -8);

    scene.add(accentLight);


    /* =================================================
       CAMPUS GROUND
    ================================================= */

    const ground = new THREE.Mesh(

        new THREE.PlaneGeometry(30, 23),

        new THREE.MeshStandardMaterial({
            color: 0x19334a,
            roughness: 0.9
        })

    );

    ground.rotation.x = -Math.PI / 2;

    ground.position.y = -0.16;

    ground.receiveShadow = true;

    scene.add(ground);


    /* =================================================
       CAMPUS GRID
    ================================================= */

    const grid = new THREE.GridHelper(
        30,
        30,
        0x376079,
        0x25465e
    );

    grid.position.y = -0.13;

    scene.add(grid);


    /* =================================================
       CAMPUS WALKWAYS
    ================================================= */

    const pathMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x29465c,
            roughness: 1
        });


    const walkwayPositions = [

        [-7, 0, 1, 16],

        [7, 0, 1, 16],

        [0, 0, 1.2, 20]

    ];


    walkwayPositions.forEach(
        ([x, z, width, height]) => {

            const path = new THREE.Mesh(

                new THREE.BoxGeometry(
                    width,
                    0.08,
                    height
                ),

                pathMaterial

            );

            path.position.set(
                x,
                -0.08,
                z
            );

            path.receiveShadow = true;

            scene.add(path);

        }
    );


    const centralPath = new THREE.Mesh(

        new THREE.BoxGeometry(
            18,
            0.08,
            1.15
        ),

        pathMaterial

    );

    centralPath.position.set(
        0,
        -0.08,
        0
    );

    scene.add(centralPath);


    /* =================================================
       CAMPUS LANDSCAPING
    ================================================= */

    const treeMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x327c70,
            roughness: 1
        });


    const trunkMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x765b4a
        });


    const treePositions = [

        [-8, -5],
        [-7, 5],
        [8, -5],
        [8, 6],
        [-1, -7],
        [3, 7],
        [-10, 0],
        [10, 0]

    ];


    treePositions.forEach(([x, z]) => {

        const trunk = new THREE.Mesh(

            new THREE.CylinderGeometry(
                0.09,
                0.13,
                0.65,
                7
            ),

            trunkMaterial

        );

        trunk.position.set(x, 0.25, z);

        scene.add(trunk);


        const crown = new THREE.Mesh(

            new THREE.SphereGeometry(
                0.48,
                9,
                7
            ),

            treeMaterial

        );

        crown.position.set(x, 0.82, z);

        crown.scale.y = 1.15;

        crown.castShadow = true;

        scene.add(crown);

    });


    /* =================================================
       BUILDING CREATION
    ================================================= */

    const clickableBuildings = [];


    facilities.forEach((facility, index) => {

        const building = new THREE.Group();

        building.position.set(
            facility.x,
            0,
            facility.z
        );


        // Building dimensions
        const height = [
            2.4,
            3.2,
            2.1,
            2.8,
            1.8,
            2.6
        ][index];

        const width = [
            2.2,
            2.5,
            2.4,
            2.6,
            2.7,
            2.3
        ][index];


        // Main building material
        const buildingMaterial =
            new THREE.MeshStandardMaterial({

                color: facility.color,

                roughness: 0.48,

                metalness: 0.12

            });


        // Main building body
        const body = new THREE.Mesh(

            new THREE.BoxGeometry(
                width,
                height,
                2.1
            ),

            buildingMaterial

        );

        body.position.y = height / 2;

        body.castShadow = true;

        body.receiveShadow = true;

        body.userData.facilityId =
            facility.id;

        building.add(body);

        clickableBuildings.push(body);


        // Roof
        const roof = new THREE.Mesh(

            new THREE.BoxGeometry(
                width + 0.12,
                0.16,
                2.22
            ),

            new THREE.MeshStandardMaterial({

                color: 0x263e56,

                metalness: 0.35,

                roughness: 0.4

            })

        );

        roof.position.y = height + 0.08;

        roof.castShadow = true;

        building.add(roof);


        // Glowing windows
        const windowMaterial =
            new THREE.MeshStandardMaterial({

                color: 0x8de8ef,

                emissive: 0x2d8e9b,

                emissiveIntensity: 0.55,

                metalness: 0.2

            });


        const rows = Math.max(
            2,
            Math.floor(height / 0.65)
        );


        for (let row = 0; row < rows; row++) {

            const windowStrip = new THREE.Mesh(

                new THREE.BoxGeometry(
                    width * 0.78,
                    0.1,
                    0.025
                ),

                windowMaterial

            );

            windowStrip.position.set(
                0,
                0.55 + row * 0.48,
                1.065
            );

            building.add(windowStrip);


            const sideWindow = new THREE.Mesh(

                new THREE.BoxGeometry(
                    0.025,
                    0.1,
                    1.55
                ),

                windowMaterial

            );

            sideWindow.position.set(
                width / 2 + 0.012,
                0.55 + row * 0.48,
                0
            );

            building.add(sideWindow);

        }


        // Building base
        const base = new THREE.Mesh(

            new THREE.BoxGeometry(
                width + 0.28,
                0.13,
                2.35
            ),

            new THREE.MeshStandardMaterial({
                color: 0x4a7186
            })

        );

        base.position.y = 0.07;

        building.add(base);


        // Glowing building marker
        const marker = new THREE.Mesh(

            new THREE.SphereGeometry(
                0.11,
                12,
                12
            ),

            new THREE.MeshBasicMaterial({
                color: 0x62e7df
            })

        );

        marker.position.set(
            0,
            height + 0.42,
            0
        );

        building.add(marker);


        // Marker ring
        const halo = new THREE.Mesh(

            new THREE.TorusGeometry(
                0.2,
                0.018,
                6,
                24
            ),

            new THREE.MeshBasicMaterial({
                color: 0x62e7df
            })

        );

        halo.rotation.x = Math.PI / 2;

        halo.position.copy(marker.position);

        building.add(halo);


        scene.add(building);

    });


    /* =================================================
       CAMERA CONTROLS
    ================================================= */

    const controls = new OrbitControls(
        camera,
        renderer.domElement
    );

    controls.enableDamping = true;

    controls.dampingFactor = 0.06;

    controls.maxPolarAngle =
        Math.PI / 2.05;

    controls.minDistance = 9;

    controls.maxDistance = 28;

    controls.target.set(0, 0, 0);


    /* =================================================
       BUILDING SELECTION
    ================================================= */

    const raycaster = new THREE.Raycaster();

    const pointer = new THREE.Vector2();


    renderer.domElement.addEventListener(
        "click",
        event => {

            const rect =
                renderer.domElement.getBoundingClientRect();

            pointer.x =
                ((event.clientX - rect.left) /
                rect.width) * 2 - 1;

            pointer.y =
                -((event.clientY - rect.top) /
                rect.height) * 2 + 1;


            raycaster.setFromCamera(
                pointer,
                camera
            );


            const hits = raycaster.intersectObjects(
                clickableBuildings,
                false
            );


            if (hits.length > 0) {

                const facilityId =
                    hits[0].object.userData.facilityId;

                const facility = facilities.find(
                    item => item.id === facilityId
                );

                if (facility) {
                    onSelect(facility);
                }

            }

        }
    );


    /* =================================================
       ANIMATION LOOP
    ================================================= */

    let animationFrame;

    function animate() {

        animationFrame =
            requestAnimationFrame(animate);

        controls.update();

        renderer.render(
            scene,
            camera
        );

    }

    animate();


    /* =================================================
       RESPONSIVE RESIZING
    ================================================= */

    function resizeScene() {

        const width = container.clientWidth;

        const height = container.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;

        camera.updateProjectionMatrix();

        renderer.setSize(
            width,
            height
        );

    }


    const resizeObserver =
        new ResizeObserver(resizeScene);

    resizeObserver.observe(container);


    // Hide loading screen after initialization
    document
        .getElementById("sceneLoading")
        ?.classList.add("hidden");


    /* =================================================
       RETURN PUBLIC CONTROLS
    ================================================= */

    return {

        focus(facility) {

            controls.target.set(
                facility.x,
                1,
                facility.z
            );

            camera.position.set(
                facility.x + 8,
                9,
                facility.z + 10
            );

        },

        destroy() {

            cancelAnimationFrame(
                animationFrame
            );

            resizeObserver.disconnect();

            renderer.dispose();

        }

    };

}
