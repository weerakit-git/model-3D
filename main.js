
import * as THREE from 'https://cdn.skypack.dev/three@0.129.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.skypack.dev/three@0.129.0/examples/jsm/loaders/GLTFLoader.js';

let scene, camera, renderer;
let model, mixer;

// -----------------------
// 1) Scene
// -----------------------
scene = new THREE.Scene();


// -----------------------
// 2) Camera
// -----------------------
camera = new THREE.PerspectiveCamera(
  30,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.z = 10;
camera.lookAt(0, 0, 0);


// -----------------------
// 3) Renderer
// -----------------------
renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
});

renderer.toneMapping = THREE.LinearToneMapping;
renderer.toneMappingExposure = Math.pow(2, -12);

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

document.getElementById("container3D").appendChild(renderer.domElement);


// -----------------------
// 4) LIGHTS (สำคัญที่สุด ไม่งั้นโมเดลขาวโพลน)
// -----------------------
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(1, 1, 1);
scene.add(dirLight);

const ambient = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambient);



// -----------------------
// 5) Load GLB Model
// -----------------------
const loader = new GLTFLoader();


loader.load(
  "./model.glb",
  (gltf) => {
    model = gltf.scene;
    // หา center หลังหมุน
    const box = new THREE.Box3().setFromObject(model);
    const center = new THREE.Vector3();
    box.getCenter(center);

    // ขยับกลับเข้ากลาง
    model.position.sub(center);

    model.scale.set(1, 1, 1);
    scene.add(model);

    // animation
    mixer = new THREE.AnimationMixer(model);
    if (gltf.animations.length > 0) {
      mixer.clipAction(gltf.animations[0]).play();
    }
  }
);


// -----------------------
// 6) Animation Loop
// -----------------------
function animate() {
  requestAnimationFrame(animate);

  if (mixer) mixer.update(0.01);

  renderer.render(scene, camera);
}

animate();


// -----------------------
// 7) Handle browser resize
// -----------------------
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

