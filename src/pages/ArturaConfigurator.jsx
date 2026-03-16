import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
// ── COLOUR OPTIONS ────────────────────────────────────────────────────────────
const COLOURS = [
  { id: "papaya",    name: "Papaya Spark",     hex: "#F97316", metalness: 0.7, roughness: 0.25 },
  { id: "onyx",      name: "Onyx Black",        hex: "#0A0A0A", metalness: 0.9, roughness: 0.15 },
  { id: "supernova", name: "Supernova Silver",  hex: "#C0C0C8", metalness: 1.0, roughness: 0.1  },
  { id: "azure",     name: "Azure Blue",        hex: "#1E40AF", metalness: 0.7, roughness: 0.2  },
  { id: "vermillion",name: "Vermillion Red",    hex: "#991B1B", metalness: 0.7, roughness: 0.2  },
  { id: "ceramic",   name: "Ceramic White",     hex: "#F5F5F0", metalness: 0.5, roughness: 0.3  },
  { id: "lime",      name: "Lime Green",        hex: "#16A34A", metalness: 0.7, roughness: 0.2  },
  { id: "gold",      name: "Volcano Gold",      hex: "#B45309", metalness: 0.9, roughness: 0.15 },
];


// 1. Path to your GLB inside /public folder
const GLB_PATH = "/models/artura.glb";

// 2. Keywords that identify the BODY PAINT meshes.
//    When the model loads, ALL mesh names are printed to DevTools console.
//    Check those names, then update this list to match the body/paint parts.
//    Matching is case-insensitive. Common names: "body", "paint", "exterior"
const BODY_MESH_KEYWORDS = ["2022paint_material"];

// ─────────────────────────────────────────────────────────────────────────────

// ── HELPER: apply colour to identified body meshes ───────────────────────────
function applyColour(meshes, colour) {
  if (!meshes || meshes.length === 0) return;
  const col = new THREE.Color(colour.hex);
  meshes.forEach((mesh) => {
    if (!mesh.material) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    mats.forEach((mat) => {
      mat.color.set(col);
      mat.metalness = colour.metalness;
      mat.roughness = colour.roughness;
      mat.needsUpdate = true;
    });
  });
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function ArturaConfigurator() {
  const mountRef      = useRef(null);
  const sceneRef      = useRef(null);
  const rendererRef   = useRef(null);
  const cameraRef     = useRef(null);
  const controlsRef   = useRef(null);
  const frameRef      = useRef(null);
  const bodyMeshesRef = useRef([]); // paint-able mesh references

  const [activeColour, setActiveColour] = useState(COLOURS[0]);
  const [loading, setLoading]           = useState(true);
  const [loadError, setLoadError]       = useState(null);
  const [rotating, setRotating]         = useState(true);
  const [meshNames, setMeshNames]       = useState([]); // debug list

  // ── INIT THREE.JS ────────────────────────────────────────────────────────
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0d0d0d");
    scene.fog = new THREE.Fog("#0d0d0d", 25, 70);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(40, el.clientWidth / el.clientHeight, 0.01, 1000);
    camera.position.set(5, 2.5, 5);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    el.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // OrbitControls — drag, pinch, scroll all handled automatically
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping   = true;
    controls.dampingFactor   = 0.06;
    controls.autoRotate      = true;
    controls.autoRotateSpeed = 1.2;
    controls.minPolarAngle   = Math.PI / 8;
    controls.maxPolarAngle   = Math.PI / 2.05;
    controls.minDistance     = 2;
    controls.maxDistance     = 15;
    controls.target.set(0, 0.6, 0);
    controlsRef.current = controls;

    controls.addEventListener("start", () => {
      controls.autoRotate = false;
      setRotating(false);
    });

    // ── LIGHTING ────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    const keyLight = new THREE.DirectionalLight(0xfff5e0, 2.5);
    keyLight.position.set(6, 8, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near   = 0.1;
    keyLight.shadow.camera.far    = 50;
    keyLight.shadow.camera.left   = -10;
    keyLight.shadow.camera.right  = 10;
    keyLight.shadow.camera.top    = 10;
    keyLight.shadow.camera.bottom = -10;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xddeeff, 1.0);
    fillLight.position.set(-6, 4, -3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf97316, 0.6);
    rimLight.position.set(-4, 3, -6);
    scene.add(rimLight);

    scene.add(new THREE.PointLight(0xffffff, 0.3, 20));

    // ── GROUND ──────────────────────────────────────────────────────────
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.MeshStandardMaterial({ color: "#111", metalness: 0.2, roughness: 0.8 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const grid = new THREE.GridHelper(40, 40, 0x222222, 0x191919);
    grid.position.y = 0.001;
    scene.add(grid);

    // ── ENV MAP ──────────────────────────────────────────────────────────
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();

    // ── LOAD GLB ─────────────────────────────────────────────────────────
    const dracoLoader = new DRACOLoader();
    // Using Google's hosted Draco decoder — works without local setup
    dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      GLB_PATH,

      // ── onLoad ──────────────────────────────────────────────────────
      (gltf) => {
        const model = gltf.scene;

        // Auto-fit: measure bounding box and position/scale camera accordingly
        const box    = new THREE.Box3().setFromObject(model);
        const size   = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);

        // Sit model on ground
        model.position.y -= box.min.y;

        // Reposition camera based on model size
        const fov  = camera.fov * (Math.PI / 180);
        const dist = Math.abs(maxDim / Math.sin(fov / 2)) * 0.75;
        camera.position.set(center.x + dist * 0.6, center.y + dist * 0.3, center.z + dist * 0.6);
        camera.near = dist * 0.001;
        camera.far  = dist * 10;
        camera.updateProjectionMatrix();

        controls.target.set(center.x, (center.y - box.min.y) * 0.5, center.z);
        controls.minDistance = dist * 0.25;
        controls.maxDistance = dist * 3;
        controls.update();

        // ── Enable shadows on all meshes, log names ──────────────────
        const allNames = [];
        model.traverse((node) => {
          if (!node.isMesh) return;
          node.castShadow    = true;
          node.receiveShadow = true;
          allNames.push(node.name);
          // Print every mesh + material name to console for identification
          console.log(
            `Mesh: "${node.name}" | Mat: "${node.material?.name || "unnamed"}"`
          );
        });
        setMeshNames(allNames);

        // ── Identify body/paint meshes by keyword ────────────────────
        const bodyMeshes = [];
        model.traverse((node) => {
          if (!node.isMesh) return;
          const n = node.name.toLowerCase();
          const m = (node.material?.name || "").toLowerCase();
          if (BODY_MESH_KEYWORDS.some((kw) => n.includes(kw) || m.includes(kw))) {
            bodyMeshes.push(node);
            console.log(`✅ Paint mesh: "${node.name}"`);
          }
        });

        // Fallback: if nothing matched keywords, paint everything
        // → Once you know the real mesh names, update BODY_MESH_KEYWORDS above
        if (bodyMeshes.length === 0) {
          console.warn("⚠️ No keyword matches. Painting all meshes (fallback). Update BODY_MESH_KEYWORDS.");
          model.traverse((node) => { if (node.isMesh) bodyMeshes.push(node); });
        }

        bodyMeshesRef.current = bodyMeshes;

        // Apply starting colour
        applyColour(bodyMeshes, COLOURS[0]);

        scene.add(model);
        setLoading(false);
      },

      // ── onProgress ──────────────────────────────────────────────────
      undefined,

      // ── onError ─────────────────────────────────────────────────────
      (err) => {
        console.error("GLB load failed:", err);
        setLoadError(`Could not load model from "${GLB_PATH}". Check the path and try again.`);
        setLoading(false);
      }
    );

    // ── RENDER LOOP ──────────────────────────────────────────────────────
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // ── RESIZE ───────────────────────────────────────────────────────────
    const onResize = () => {
      if (!el) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  // ── RE-PAINT WHEN COLOUR SWATCH CLICKED ─────────────────────────────────
  useEffect(() => {
    applyColour(bodyMeshesRef.current, activeColour);
  }, [activeColour]);

  const toggleRotate = () => {
    const c = controlsRef.current;
    if (!c) return;
    c.autoRotate = !c.autoRotate;
    setRotating(c.autoRotate);
  };

  // ── UI ───────────────────────────────────────────────────────────────────
  return (
    <div className="bg-[#0d0d0d] min-h-screen text-[#e8e0d4] flex flex-col">

      {/* TOP BAR */}
      <div className="flex items-center justify-between px-6 lg:px-10 py-5 border-b border-orange-500/10 flex-shrink-0">
        <div className="flex items-baseline gap-2">
          <span className="font-black text-[18px] text-white tracking-tight">VANTOR</span>
          <span className="text-[10px] tracking-[0.35em] uppercase text-orange-500/60 font-semibold">Motors</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-orange-500 text-[11px] tracking-[0.25em] uppercase font-semibold hidden sm:block">McLaren Artura</span>
          <span className="text-orange-100/20 text-[11px] hidden sm:block">—</span>
          <span className="text-orange-100/40 text-[11px] tracking-[0.2em] uppercase hidden sm:block">3D Configurator</span>
        </div>
        <button className="bg-orange-500 hover:bg-orange-400 text-black text-[11px] font-black tracking-[0.2em] uppercase px-6 py-2.5 border-none cursor-pointer transition-colors duration-200">
          SAVE CONFIG
        </button>
      </div>

      {/* MAIN */}
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">

        {/* 3D VIEWPORT */}
        <div className="relative flex-1 min-h-[60vw] lg:min-h-0">
          <div ref={mountRef} className="absolute inset-0" />

          {/* Loading */}
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#0d0d0d] z-10 pointer-events-none">
              <div className="text-center">
                <div className="w-10 h-10 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                <p className="text-orange-100/40 text-[11px] tracking-[0.3em] uppercase">Loading Model</p>
              </div>
            </div>
          )}

          {/* Error */}
          {loadError && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#0d0d0d] z-10 px-6">
              <div className="text-center max-w-sm">
                <p className="text-orange-500 text-[13px] font-semibold mb-3">Model Load Error</p>
                <p className="text-orange-100/40 text-[12px] leading-relaxed mb-3">{loadError}</p>
                <p className="text-orange-100/20 text-[11px]">
                  Expected path: <span className="text-orange-400 font-mono">{GLB_PATH}</span>
                </p>
              </div>
            </div>
          )}

          {/* Hints */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-orange-100/20 text-[10px] tracking-[0.25em] uppercase pointer-events-none select-none whitespace-nowrap">
            Drag to rotate · Scroll to zoom
          </div>

          {/* Rotate toggle */}
          <div className="absolute top-4 right-4">
            <button
              onClick={toggleRotate}
              title="Toggle auto-rotate"
              className={`w-9 h-9 flex items-center justify-center border text-[15px] font-black transition-all duration-200 cursor-pointer ${
                rotating
                  ? "bg-orange-500 border-orange-500 text-black"
                  : "bg-transparent border-orange-500/20 text-orange-100/40 hover:border-orange-500/50 hover:text-orange-100/60"
              }`}
            >
              ↻
            </button>
          </div>

          {/* Model label */}
          <div className="absolute top-4 left-4 pointer-events-none">
            <p className="text-white font-black text-[22px] leading-none uppercase tracking-wide">Artura</p>
            <p className="text-orange-500 text-[10px] tracking-[0.3em] uppercase font-semibold mt-1">
              {activeColour.name}
            </p>
          </div>

          {/* Debug: mesh names — remove once BODY_MESH_KEYWORDS is correct */}
          {meshNames.length > 0 && !loadError && (
            <div className="absolute bottom-12 left-4 max-w-[260px] max-h-28 overflow-y-auto pointer-events-none">
              <p className="text-orange-500/30 text-[9px] tracking-wider uppercase mb-1">
                Meshes ({meshNames.length}) — check console:
              </p>
              {meshNames.slice(0, 8).map((n) => (
                <p key={n} className="text-orange-100/15 text-[9px] font-mono leading-tight truncate">{n}</p>
              ))}
              {meshNames.length > 8 && (
                <p className="text-orange-100/10 text-[9px]">+{meshNames.length - 8} more in console</p>
              )}
            </div>
          )}
        </div>

        {/* SIDEBAR */}
        <div className="w-full lg:w-[300px] flex-shrink-0 border-t lg:border-t-0 lg:border-l border-orange-500/10 flex flex-col bg-[#0a0a0a]">

          {/* Colour picker */}
          <div className="p-6 border-b border-orange-500/8 flex-1">
            <p className="text-[10px] tracking-[0.3em] uppercase text-orange-500 font-semibold mb-1">Exterior Colour</p>
            <p className="text-white font-black text-[18px] mb-6 leading-tight">{activeColour.name}</p>

            <div className="grid grid-cols-4 gap-3 mb-8">
              {COLOURS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveColour(c)}
                  title={c.name}
                  className={`relative aspect-square cursor-pointer border-none p-0 transition-all duration-200 ${
                    activeColour.id === c.id ? "scale-110" : "hover:scale-105"
                  }`}
                  style={{ background: c.hex }}
                >
                  {activeColour.id === c.id && (
                    <>
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/80 shadow-sm" />
                      </span>
                      <span className="absolute -inset-1 border-2 border-orange-500 pointer-events-none" />
                    </>
                  )}
                </button>
              ))}
            </div>

            <div className="border border-orange-500/10 divide-y divide-orange-500/8">
              {[
                { label: "Finish",    value: activeColour.metalness > 0.85 ? "Metallic" : activeColour.metalness > 0.6 ? "Metallic Pearl" : "Satin" },
                { label: "Code",      value: activeColour.hex.toUpperCase() },
                { label: "Available", value: "Made to Order" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between px-4 py-3">
                  <span className="text-orange-100/30 text-[11px] tracking-[0.1em] uppercase">{row.label}</span>
                  <span className="text-white text-[12px] font-semibold">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="p-6 border-b border-orange-500/8">
            <p className="text-[10px] tracking-[0.3em] uppercase text-orange-100/30 font-semibold mb-4">Configuration Summary</p>
            <div className="space-y-3 mb-6">
              {[
                { label: "Model",  value: "McLaren Artura" },
                { label: "Year",   value: "2026" },
                { label: "Colour", value: activeColour.name },
                { label: "Engine", value: "3.0L V6 Hybrid" },
                { label: "Power",  value: "671 hp" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between">
                  <span className="text-orange-100/30 text-[11px] tracking-[0.08em] uppercase">{row.label}</span>
                  <span className="text-orange-100/70 text-[12px]">{row.value}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-orange-500/10 pt-4">
              <div className="flex items-center justify-between mb-5">
                <span className="text-orange-100/40 text-[11px] tracking-[0.1em] uppercase">Starting from</span>
                <span className="text-white font-black text-[20px]">$273,800</span>
              </div>
              <button className="w-full bg-orange-500 hover:bg-orange-400 text-black font-black text-[11px] tracking-[0.2em] uppercase py-4 border-none cursor-pointer transition-colors duration-200 mb-3">
                REQUEST THIS CONFIG
              </button>
              <button className="w-full bg-transparent hover:bg-orange-500/5 border border-orange-500/20 hover:border-orange-500/40 text-orange-100/50 hover:text-orange-100/70 text-[11px] tracking-[0.15em] uppercase py-3.5 cursor-pointer transition-all duration-200">
                BOOK A TEST DRIVE
              </button>
            </div>
          </div>

          {/* Spec strip */}
          <div className="p-6">
            <div className="grid grid-cols-3 gap-3">
              {[
                { val: "3.0s", label: "0–62 mph" },
                { val: "205",  label: "Top Speed" },
                { val: "671",  label: "Horsepower" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-white font-black text-[18px] leading-none mb-1">{s.val}</div>
                  <div className="text-orange-100/25 text-[9px] tracking-[0.15em] uppercase">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}