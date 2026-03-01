import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

export let isInComputerMode = false;
let fpsActive = false;
let plc;
let cameraRef;
const keys = { w: false, a: false, s: false, d: false };
const velocity = new THREE.Vector3();

export function setupMovement(camera, domElement, onLock, onUnlock) {
  cameraRef = camera;
  plc = new PointerLockControls(camera, domElement);

  // Key event listeners
  const onKeyDown = (e) => {
    if (!fpsActive || isInComputerMode) return;
    if (e.code === 'KeyW') keys.w = true;
    if (e.code === 'KeyA') keys.a = true;
    if (e.code === 'KeyS') keys.s = true;
    if (e.code === 'KeyD') keys.d = true;
  };

  const onKeyUp = (e) => {
    if (e.code === 'KeyW') keys.w = false;
    if (e.code === 'KeyA') keys.a = false;
    if (e.code === 'KeyS') keys.s = false;
    if (e.code === 'KeyD') keys.d = false;
  };

  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup', onKeyUp);

  plc.addEventListener('lock', () => {
    if (isInComputerMode) return; // Prevent lock if in computer
    fpsActive = true;
    if (onLock) onLock();
  });

  plc.addEventListener('unlock', () => {
    fpsActive = false;
    // Reset keys to prevent getting stuck moving after unlock
    keys.w = false; keys.a = false; keys.s = false; keys.d = false;
    velocity.set(0, 0, 0);
    if (onUnlock) onUnlock();
  });

  return {
    getControls: () => plc,
    isLocked: () => plc.isLocked,
    lock: () => {
      if (!isInComputerMode) plc.lock();
    },
    unlock: () => {
      plc.unlock();
    }
  };
}

export function updateMovement(dt) {
  if (!fpsActive || isInComputerMode || !plc) return;
  const SPEED = 12, DAMP = 10;
  
  velocity.x -= velocity.x * DAMP * dt;
  velocity.z -= velocity.z * DAMP * dt;
  
  if (keys.w) velocity.z -= SPEED * dt;
  if (keys.s) velocity.z += SPEED * dt;
  if (keys.a) velocity.x -= SPEED * dt;
  if (keys.d) velocity.x += SPEED * dt;
  
  plc.moveForward(-velocity.z * dt);
  plc.moveRight(-velocity.x * dt);
  
  // Clamp to small room dimensions
  cameraRef.position.x = THREE.MathUtils.clamp(cameraRef.position.x, -2.5, 2.5);
  cameraRef.position.z = THREE.MathUtils.clamp(cameraRef.position.z, -2.5, 2.5);
  cameraRef.position.y = 1.65;
}

export function setComputerMode(active) {
  isInComputerMode = active;
  if (active) {
    fpsActive = false;
    if (plc && plc.isLocked) plc.unlock();
    // Force stop movement
    keys.w = false; keys.a = false; keys.s = false; keys.d = false;
    velocity.set(0, 0, 0);
  }
}
