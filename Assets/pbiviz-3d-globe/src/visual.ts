import powerbi from "powerbi-visuals-api";
import * as THREE from "three";
import "./../style/visual.less";

import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import IVisual = powerbi.extensibility.visual.IVisual;
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
import ISelectionManager = powerbi.extensibility.ISelectionManager;
import ISelectionId = powerbi.visuals.ISelectionId;
import DataView = powerbi.DataView;

interface GlobePoint {
  location: string;
  category: string;
  value: number;
  lat: number;
  lon: number;
  selectionId: ISelectionId;
  colorHex: string;
}

// Accurate coordinates for all 50 US states + DC + global countries (incl. CRM accounts locations)
const GEO_COORDS: Record<string, [number, number]> = {
  // US States + DC
  "alabama": [32.8, -86.8], "alaska": [64.2, -152.5], "arizona": [34.0, -111.1],
  "arkansas": [34.8, -92.2], "california": [36.8, -119.4], "colorado": [39.0, -105.5],
  "connecticut": [41.6, -72.7], "delaware": [39.0, -75.5], "district of columbia": [38.9, -77.0],
  "florida": [27.8, -81.8], "georgia": [32.7, -83.4], "hawaii": [20.8, -156.3],
  "idaho": [44.2, -114.5], "illinois": [40.0, -89.2], "indiana": [39.8, -86.1],
  "iowa": [42.0, -93.2], "kansas": [38.5, -98.0], "kentucky": [37.7, -84.7],
  "louisiana": [31.2, -92.1], "maine": [45.3, -69.0], "maryland": [39.0, -76.6],
  "massachusetts": [42.4, -71.4], "michigan": [44.3, -85.6], "minnesota": [46.4, -94.3],
  "mississippi": [32.7, -89.7], "missouri": [38.5, -92.5], "montana": [46.9, -110.4],
  "nebraska": [41.5, -99.9], "nevada": [38.8, -116.4], "new hampshire": [43.7, -71.6],
  "new jersey": [40.1, -74.5], "new mexico": [34.5, -106.0], "new york": [42.9, -75.5],
  "north carolina": [35.6, -79.8], "north dakota": [47.5, -100.5], "ohio": [40.4, -82.8],
  "oklahoma": [35.6, -97.5], "oregon": [43.9, -120.6], "pennsylvania": [41.0, -77.6],
  "rhode island": [41.7, -71.5], "south carolina": [33.8, -80.9], "south dakota": [44.4, -100.2],
  "tennessee": [35.9, -86.4], "texas": [31.5, -99.3], "utah": [39.3, -111.7],
  "vermont": [44.0, -72.7], "virginia": [37.5, -78.7], "washington": [47.4, -120.7],
  "west virginia": [38.6, -80.6], "wisconsin": [44.5, -89.8], "wyoming": [43.1, -107.6],
  // Countries (CRM accounts + global hubs)
  "united states": [39.5, -98.35], "usa": [39.5, -98.35], "us": [39.5, -98.35],
  "canada": [56.1, -106.3], "mexico": [23.6, -102.5], "brazil": [-14.2, -51.9],
  "panama": [8.5, -80.8], "argentina": [-38.4, -63.6], "chile": [-35.7, -71.5],
  "united kingdom": [55.4, -3.4], "uk": [55.4, -3.4], "france": [46.2, 2.2],
  "germany": [51.2, 10.4], "italy": [41.9, 12.6], "spain": [40.5, -3.7],
  "belgium": [50.5, 4.5], "netherlands": [52.1, 5.3], "norway": [60.5, 8.5],
  "sweden": [60.1, 18.6], "poland": [51.9, 19.1], "romania": [45.9, 24.9],
  "switzerland": [46.8, 8.2], "kenya": [-0.02, 37.9], "south africa": [-30.6, 22.9],
  "nigeria": [9.1, 8.7], "egypt": [26.8, 30.8], "jordan": [30.6, 36.2],
  "india": [20.6, 78.9], "china": [35.9, 104.2], "japan": [36.2, 138.3],
  "korea": [35.9, 127.8], "south korea": [35.9, 127.8], "philippines": [12.9, 121.8],
  "philipines": [12.9, 121.8], "indonesia": [-0.8, 113.9], "australia": [-25.3, 133.8],
  "central": [39.0, -94.6], "east": [40.7, -74.0], "west": [37.8, -122.4]
};

// Simplified accurate world landmass polygons [lon, lat] for crisp offline 3D globe texture
const CONTINENTS: Array<Array<[number, number]>> = [
  // North America
  [[-168,66],[-162,55],[-140,60],[-125,49],[-124,40],[-117,32],[-105,20],[-87,14],[-78,9],[-82,15],[-89,21],[-97,26],[-90,29],[-81,25],[-81,31],[-75,35],[-70,42],[-60,46],[-64,51],[-55,52],[-65,60],[-80,63],[-95,69],[-125,70],[-155,71]],
  // Greenland
  [[-52,60],[-42,60],[-20,70],[-18,81],[-45,83],[-65,77],[-56,68]],
  // South America
  [[-78,9],[-72,11],[-60,8],[-50,0],[-35,-6],[-38,-15],[-42,-23],[-53,-34],[-65,-42],[-68,-55],[-74,-52],[-72,-35],[-70,-18],[-81,-5],[-79,2]],
  // Europe
  [[-9,37],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[10,58],[5,61],[15,69],[28,71],[42,66],[45,50],[38,45],[29,41],[23,37],[16,40],[12,44],[5,43],[-5,36]],
  // UK & Ireland
  [[-6,50],[-3,58],[0,51]],
  // Africa
  [[-17,15],[-12,28],[-5,36],[10,37],[25,32],[33,31],[43,12],[51,11],[41,-2],[40,-15],[33,-26],[20,-35],[15,-26],[12,-15],[9,-1],[2,6],[-8,5],[-15,11]],
  // Madagascar
  [[44,-25],[49,-13],[50,-16],[47,-25]],
  // Asia
  [[27,41],[40,42],[50,40],[60,55],[75,72],[105,76],[140,73],[170,66],[162,55],[142,53],[135,43],[129,35],[121,31],[120,23],[108,21],[104,10],[100,14],[92,22],[80,8],[72,21],[66,25],[56,26],[48,30],[36,36]],
  // Japan
  [[130,31],[136,34],[141,38],[145,44],[140,42],[135,36]],
  // Indonesia / Philippines
  [[95,5],[105,-6],[115,-8],[125,-8],[120,1],[110,1]],
  [[120,18],[126,10],[124,6],[120,14]],
  // Australia
  [[114,-22],[122,-17],[131,-12],[142,-11],[153,-26],[150,-37],[140,-38],[129,-32],[115,-34]],
  // New Zealand
  [[167,-46],[174,-41],[178,-37],[173,-35],[171,-43]]
];

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function buildEarthTexture(warm: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Ocean base
  ctx.fillStyle = warm ? "#E8DEC9" : "#0F2033";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle lat/lon graticule grid
  ctx.strokeStyle = warm ? "rgba(120, 110, 92, 0.22)" : "rgba(85, 214, 245, 0.14)";
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * canvas.width;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * canvas.height;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }

  // Continents
  ctx.fillStyle = warm ? "#D5C7AE" : "#1D3650";
  ctx.strokeStyle = warm ? "#A7967B" : "#3E7B99";
  ctx.lineWidth = 1.6;
  for (const poly of CONTINENTS) {
    ctx.beginPath();
    poly.forEach(([lon, lat], idx) => {
      const x = ((lon + 180) / 360) * canvas.width;
      const y = ((90 - lat) / 180) * canvas.height;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Subtle US border grid hint for North America clarity
  ctx.strokeStyle = warm ? "rgba(120, 102, 82, 0.35)" : "rgba(85, 214, 245, 0.28)";
  ctx.lineWidth = 1.2;
  const usBox: Array<[number, number]> = [[-124.5, 49], [-95, 49], [-83, 45.5], [-67, 45], [-75, 35], [-81, 25], [-97, 26], [-117, 32.5], [-124.5, 42]];
  ctx.beginPath();
  usBox.forEach(([lon, lat], i) => {
    const x = ((lon + 180) / 360) * canvas.width;
    const y = ((90 - lat) / 180) * canvas.height;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export class Visual implements IVisual {
  private host: IVisualHost;
  private selectionManager: ISelectionManager;
  private root: HTMLDivElement;
  private canvas: HTMLCanvasElement;
  private hud: HTMLDivElement;
  private legend: HTMLDivElement;
  private hoverTag: HTMLDivElement;

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private globeGroup: THREE.Group;
  private earthMesh: THREE.Mesh;
  private haloMesh: THREE.Mesh;
  private markersGroup: THREE.Group;

  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private interactiveMeshes: THREE.Mesh[] = [];
  private points: GlobePoint[] = [];
  private selectedLoc: string | null = null;
  private isWarm = false;
  private hasAutoFramed = false;

  // Orbit state
  private rotY = 0;
  private rotX = 0.35;
  private camDist = 2.65;
  private isDragging = false;
  private dragMoved = false;
  private lastX = 0;
  private lastY = 0;
  private animId = 0;
  private autoRotate = false;

  constructor(options: VisualConstructorOptions) {
    this.host = options.host;
    this.selectionManager = options.host.createSelectionManager();

    this.root = document.createElement("div");
    this.root.className = "globe-root";
    options.element.appendChild(this.root);

    this.canvas = document.createElement("canvas");
    this.canvas.className = "globe-canvas";
    this.root.appendChild(this.canvas);

    this.hoverTag = document.createElement("div");
    this.hoverTag.className = "globe-hover-tag";
    this.hoverTag.style.opacity = "0";
    this.root.appendChild(this.hoverTag);

    this.legend = document.createElement("div");
    this.legend.className = "globe-legend";
    this.root.appendChild(this.legend);

    this.hud = document.createElement("div");
    this.hud.className = "globe-hud";
    this.hud.textContent = "Interactive 3D Globe (Three.js) · Drag to orbit · Scroll to zoom · Click pillar to cross-filter";
    this.root.appendChild(this.hud);

    // Three.js WebGL setup with preserveDrawingBuffer: true so screenshots/exports always capture cleanly!
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 100);
    this.camera.position.set(0, 0, this.camDist);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    this.scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
    dirLight.position.set(4, 3, 5);
    this.scene.add(dirLight);
    const rimLight = new THREE.DirectionalLight(0x7edce5, 0.35);
    rimLight.position.set(-4, -2, -3);
    this.scene.add(rimLight);

    this.globeGroup = new THREE.Group();
    this.scene.add(this.globeGroup);

    const sphereGeo = new THREE.SphereGeometry(1.0, 64, 48);
    const sphereMat = new THREE.MeshPhongMaterial({
      map: buildEarthTexture(false),
      shininess: 14,
      specular: new THREE.Color(0x223344)
    });
    this.earthMesh = new THREE.Mesh(sphereGeo, sphereMat);
    this.globeGroup.add(this.earthMesh);

    const haloGeo = new THREE.SphereGeometry(1.035, 48, 36);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x55d6f5,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide
    });
    this.haloMesh = new THREE.Mesh(haloGeo, haloMat);
    this.globeGroup.add(this.haloMesh);

    this.markersGroup = new THREE.Group();
    this.globeGroup.add(this.markersGroup);

    this.bindEvents();
    this.startLoop();
  }

  private bindEvents(): void {
    this.canvas.addEventListener("pointerdown", (e: PointerEvent) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
    });

    window.addEventListener("pointerup", () => {
      this.isDragging = false;
    });

    this.canvas.addEventListener("pointermove", (e: PointerEvent) => {
      if (this.isDragging) {
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) this.dragMoved = true;
        this.rotY += dx * 0.007;
        this.rotX = Math.max(-1.25, Math.min(1.25, this.rotX + dy * 0.007));
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        return;
      }
      this.handleHover(e);
    });

    this.canvas.addEventListener("wheel", (e: WheelEvent) => {
      e.preventDefault();
      this.camDist = Math.max(1.55, Math.min(4.2, this.camDist + e.deltaY * 0.0014));
      this.camera.position.z = this.camDist;
    }, { passive: false });

    this.canvas.addEventListener("click", (e: MouseEvent) => {
      if (this.dragMoved) return;
      const hit = this.pickPoint(e);
      if (hit) {
        this.selectedLoc = this.selectedLoc === hit.location ? null : hit.location;
        this.selectionManager.select(hit.selectionId, e.ctrlKey || e.metaKey);
      } else {
        this.selectedLoc = null;
        this.selectionManager.clear();
      }
      this.updateSelectionVisuals();
    });
  }

  private pickPoint(e: MouseEvent): GlobePoint | null {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactiveMeshes, false);
    if (hits.length > 0) {
      const pt = hits[0].object.userData?.point as GlobePoint | undefined;
      return pt || null;
    }
    return null;
  }

  private handleHover(e: MouseEvent): void {
    const hit = this.pickPoint(e);
    if (hit) {
      this.canvas.style.cursor = "pointer";
      const fmtVal = hit.value >= 1000000 ? `${(hit.value / 1000000).toFixed(2)}M`
        : hit.value >= 1000 ? `${(hit.value / 1000).toFixed(1)}K`
        : hit.value.toFixed(1);
      this.hoverTag.textContent = hit.category
        ? `${hit.location} · ${fmtVal} (${hit.category})`
        : `${hit.location} · ${fmtVal}`;
      this.hoverTag.style.opacity = "1";
      this.host.tooltipService.show({
        coordinates: [e.clientX, e.clientY],
        isTouchEvent: false,
        dataItems: [
          { displayName: "Location", value: hit.location },
          { displayName: "Value", value: fmtVal },
          ...(hit.category ? [{ displayName: "Category", value: hit.category }] : [])
        ],
        identities: [hit.selectionId]
      });
    } else {
      this.canvas.style.cursor = this.isDragging ? "grabbing" : "grab";
      this.hoverTag.style.opacity = "0";
      this.host.tooltipService.hide({ immediately: true, isTouchEvent: false });
    }
  }

  private updateSelectionVisuals(): void {
    for (const m of this.interactiveMeshes) {
      const pt = m.userData?.point as GlobePoint | undefined;
      const mat = m.material as THREE.MeshPhongMaterial;
      if (!pt) continue;
      if (this.selectedLoc && pt.location !== this.selectedLoc) {
        mat.opacity = 0.28;
        mat.emissiveIntensity = 0.05;
      } else if (this.selectedLoc && pt.location === this.selectedLoc) {
        mat.opacity = 1.0;
        mat.emissiveIntensity = 0.65;
      } else {
        mat.opacity = 0.94;
        mat.emissiveIntensity = 0.22;
      }
    }
  }

  private startLoop(): void {
    const tick = () => {
      this.animId = requestAnimationFrame(tick);
      if (this.autoRotate && !this.isDragging) {
        this.rotY += 0.002;
      }
      this.globeGroup.rotation.y = this.rotY;
      this.globeGroup.rotation.x = this.rotX;
      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }

  public update(options: VisualUpdateOptions): void {
    const w = Math.max(120, options.viewport.width);
    const h = Math.max(120, options.viewport.height);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();

    const dv: DataView | undefined = options.dataViews && options.dataViews[0];
    const cat = dv && dv.categorical;
    if (!cat || !cat.categories || cat.categories.length === 0) {
      return;
    }

    // Identify location & optional category columns
    const locCol = cat.categories.find(c => c.source.roles && c.source.roles["location"]) || cat.categories[0];
    const grpCol = cat.categories.find(c => c.source.roles && c.source.roles["category"]);
    const valCol = cat.values && cat.values[0];

    const rawLocs = locCol.values;
    const rawGrps = grpCol ? grpCol.values : null;
    const rawVals = valCol ? valCol.values : null;

    // Detect if dataset is primarily US States (Warm Clay theme) vs Global Countries (Dark Executive theme)
    let usStateHits = 0;
    const usSet = new Set(["california","texas","florida","new york","maine","vermont","ohio","illinois","georgia","virginia","washington","oregon"]);
    for (let i = 0; i < rawLocs.length; i++) {
      if (usSet.has(String(rawLocs[i] || "").trim().toLowerCase())) usStateHits++;
    }
    const themeObj = dv.metadata?.objects?.["globeSettings"]?.["themeMode"] as string | undefined;
    const wantWarm = themeObj === "warm" ? true : themeObj === "dark" ? false : (usStateHits >= 3);

    if (wantWarm !== this.isWarm || !this.hasAutoFramed) {
      this.isWarm = wantWarm;
      const mat = this.earthMesh.material as THREE.MeshPhongMaterial;
      mat.map = buildEarthTexture(this.isWarm);
      mat.needsUpdate = true;
      (this.haloMesh.material as THREE.MeshBasicMaterial).color.set(this.isWarm ? 0xc9785b : 0x55d6f5);
      (this.haloMesh.material as THREE.MeshBasicMaterial).opacity = this.isWarm ? 0.06 : 0.11;
      this.hud.style.color = this.isWarm ? "#5E5349" : "#9BB1C7";
      this.hoverTag.style.background = this.isWarm ? "rgba(252,248,240,0.94)" : "rgba(16,24,39,0.92)";
      this.hoverTag.style.color = this.isWarm ? "#443A34" : "#E8F1FA";
      this.hoverTag.style.border = this.isWarm ? "1px solid #D5C7AE" : "1px solid #2A3F59";
    }

    // Build points array with real Power BI ISelectionIds!
    const pts: GlobePoint[] = [];
    let maxVal = 0;
    for (let i = 0; i < rawLocs.length; i++) {
      const locName = String(rawLocs[i] || "").trim();
      const coords = GEO_COORDS[locName.toLowerCase()];
      if (!coords) continue;
      const val = rawVals ? Number(rawVals[i] || 0) : 1;
      if (val > maxVal) maxVal = val;
      const catName = rawGrps ? String(rawGrps[i] || "").trim() : "";
      const selId = this.host.createSelectionIdBuilder().withCategory(locCol, i).createSelectionId();

      let colorHex = this.isWarm ? "#C9785B" : "#55D6F5";
      if (catName.toLowerCase().includes("cat")) colorHex = "#788B68";
      else if (catName.toLowerCase().includes("dog")) colorHex = "#C9785B";
      else if (catName.toLowerCase().includes("tied")) colorHex = "#D8B56D";
      else if (catName.toLowerCase().includes("central")) colorHex = "#55D6F5";
      else if (catName.toLowerCase().includes("east")) colorHex = "#A99AF7";
      else if (catName.toLowerCase().includes("west")) colorHex = "#4CD4A9";

      pts.push({
        location: locName,
        category: catName,
        value: val,
        lat: coords[0],
        lon: coords[1],
        selectionId: selId,
        colorHex
      });
    }
    this.points = pts;

    // Clear old markers
    while (this.markersGroup.children.length > 0) {
      const ch = this.markersGroup.children.pop()!;
      this.markersGroup.remove(ch);
    }
    this.interactiveMeshes = [];

    // Populate 3D extruded pillars & clickable glowing caps on the globe surface
    const safeMax = maxVal > 0 ? maxVal : 1;
    const isUSFocus = usStateHits >= 3;
    const pillarRadius = isUSFocus ? 0.017 : 0.024;
    const maxHeight = isUSFocus ? 0.24 : 0.36;

    const legendMap = new Map<string, string>();
    for (const pt of pts) {
      if (pt.category) legendMap.set(pt.category, pt.colorHex);
      const norm = Math.max(0.14, Math.sqrt(Math.max(0, pt.value) / safeMax));
      const height = 0.04 + norm * maxHeight;
      const surfPos = latLonToVec3(pt.lat, pt.lon, 1.0);
      const dir = surfPos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

      // 3D Pillar
      const geo = new THREE.CylinderGeometry(pillarRadius * 0.72, pillarRadius, height, 14);
      const col = new THREE.Color(pt.colorHex);
      const mat = new THREE.MeshPhongMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.22,
        transparent: true,
        opacity: 0.94,
        shininess: 40
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(dir.clone().multiplyScalar(1.0 + height / 2));
      mesh.quaternion.copy(quat);
      mesh.userData = { point: pt };
      this.markersGroup.add(mesh);
      this.interactiveMeshes.push(mesh);

      // Base ring disc
      const ringGeo = new THREE.RingGeometry(pillarRadius * 1.15, pillarRadius * 1.9, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(dir.clone().multiplyScalar(1.003));
      ring.lookAt(dir.clone().multiplyScalar(2.0));
      this.markersGroup.add(ring);
    }

    // For Global CRM mode, add sleek curved 3D arcs connecting international hubs to US HQ!
    if (!isUSFocus && pts.length > 1) {
      const hq = latLonToVec3(39.5, -98.35, 1.005);
      for (const pt of pts) {
        if (pt.location.toLowerCase() === "united states") continue;
        const dst = latLonToVec3(pt.lat, pt.lon, 1.005);
        const mid = hq.clone().add(dst).multiplyScalar(0.5).normalize().multiplyScalar(1.26);
        const curve = new THREE.QuadraticBezierCurve3(hq, mid, dst);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(28));
        const arcMat = new THREE.LineBasicMaterial({ color: 0x55d6f5, transparent: true, opacity: 0.42 });
        this.markersGroup.add(new THREE.Line(arcGeo, arcMat));
      }
    }

    // Auto-frame camera nicely on first data load!
    if (!this.hasAutoFramed && pts.length > 0) {
      this.hasAutoFramed = true;
      if (isUSFocus) {
        // Aim squarely at continental US (lat ~39, lon ~-96) zoomed in nicely!
        this.rotY = -(((-96 + 180) * Math.PI) / 180) + Math.PI / 2;
        this.rotX = (39 * Math.PI) / 180;
        this.camDist = 1.98;
      } else {
        // Global Atlantic/Americas/Europe hero angle
        this.rotY = -(((-35 + 180) * Math.PI) / 180) + Math.PI / 2;
        this.rotX = (28 * Math.PI) / 180;
        this.camDist = 2.65;
      }
      this.camera.position.z = this.camDist;
    }

    // Update legend pills
    this.legend.innerHTML = "";
    this.legend.style.color = this.isWarm ? "#443A34" : "#DDE9EA";
    if (legendMap.size > 0) {
      legendMap.forEach((hex, label) => {
        const item = document.createElement("span");
        item.className = "globe-legend-item";
        item.innerHTML = `<span class="globe-dot" style="background:${hex}"></span><span>${label}</span>`;
        this.legend.appendChild(item);
      });
    } else {
      const item = document.createElement("span");
      item.className = "globe-legend-item";
      item.innerHTML = `<span class="globe-dot" style="background:${this.isWarm ? "#C9785B" : "#55D6F5"}"></span><span>${pts.length} locations</span>`;
      this.legend.appendChild(item);
    }

    this.updateSelectionVisuals();
    this.globeGroup.rotation.y = this.rotY;
    this.globeGroup.rotation.x = this.rotX;
    this.renderer.render(this.scene, this.camera);
  }

  public destroy(): void {
    cancelAnimationFrame(this.animId);
    this.renderer.dispose();
  }
}
