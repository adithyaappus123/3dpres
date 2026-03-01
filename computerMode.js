import { setComputerMode } from './movementController.js';
import { showDesktop, hideDesktop } from './xpDesktop.js';
import * as THREE from 'three';

// Assume gsap is globally available as it's included in html script tag
let originalPos = new THREE.Vector3();
let originalQuat = new THREE.Quaternion();

export function enterComputer(camera, desktopObject, controlsLockCallback) {
    // Store previous exact camera state
    originalPos.copy(camera.position);
    originalQuat.copy(camera.quaternion);

    // Set explicit mode state to prevent movement bugs
    if (typeof setComputerMode === 'function') {
        setComputerMode(true);
    }

    // Determine target camera position to face desktop screen
    const targetPos = new THREE.Vector3();
    desktopObject.getWorldPosition(targetPos);

    // Move camera slightly back from screen
    targetPos.z += 0.85;
    targetPos.y += 0.0;

    // Animate the camera into position
    gsap.to(camera.position, {
        x: targetPos.x,
        y: targetPos.y,
        z: targetPos.z,
        duration: 1.2,
        ease: 'power3.inOut',
        onComplete: () => {
            console.log("Animation complete, showing desktop...");
            showDesktop(() => exitComputer(camera, controlsLockCallback));
        }
    });

    // Smooth look-at animation
    const dummyCamera = camera.clone();
    dummyCamera.position.copy(targetPos);

    const screenPos = new THREE.Vector3();
    desktopObject.getWorldPosition(screenPos);
    dummyCamera.lookAt(screenPos);

    gsap.to(camera.quaternion, {
        x: dummyCamera.quaternion.x,
        y: dummyCamera.quaternion.y,
        z: dummyCamera.quaternion.z,
        w: dummyCamera.quaternion.w,
        duration: 1.2,
        ease: 'power3.inOut'
    });
}

function exitComputer(camera, controlsLockCallback) {
    hideDesktop();

    gsap.to(camera.position, {
        x: originalPos.x,
        y: originalPos.y,
        z: originalPos.z,
        duration: 1.2,
        ease: 'power3.inOut',
        onComplete: () => {
            // Set explicit mode state back to false to allow movement
            if (typeof setComputerMode === 'function') {
                setComputerMode(false);
            }

            // Auto-lock again to make flow seamless
            if (controlsLockCallback) {
                controlsLockCallback();
            }
        }
    });

    gsap.to(camera.quaternion, {
        x: originalQuat.x,
        y: originalQuat.y,
        z: originalQuat.z,
        w: originalQuat.w,
        duration: 1.2,
        ease: 'power3.inOut'
    });
}
