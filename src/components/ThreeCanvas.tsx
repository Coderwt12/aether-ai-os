import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// GLSL 3D Simplex Noise implementation for procedural continents, night city lights, and cloud systems
const noiseGLSL = `
// Description : Array and textureless GLSL 2D/3D/4D simplex 
//               noise functions.
//      Author : Ian McEwan, Ashima Arts.
//  Maintainer : stegu
//     Lastmod : 20110822 (ijm)
//     License : Copyright (C) 2011 Ashima Arts. All rights reserved.
//               Distributed under the MIT License. See LICENSE file.
//               https://github.com/ashima/webgl-noise
//               https://github.com/stegu/webgl-noise

vec4 permute(vec4 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) { 
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  // First corner
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

  // Other corners
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  //  x0 = x0 - 0. + 0.0 * C 
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - D.yyy;      // x3 = x0 - 1. + 3.0 * C.xxx

  // Permutations
  i = mod(i, 289.0 ); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  // Gradients
  // ( N*N points uniformly distributed on a sphere, mapped to x,y,z)
  float n_ = 1.0/7.0; // N=7
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);  //  mod(p,N*N)

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  //Normalise gradients
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  // Mix final noise value
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
}

// Fractal Brownian Motion using Simplex Noise
float fBM(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;
  for (int i = 0; i < 4; i++) {
    value += amplitude * snoise(p * frequency);
    amplitude *= 0.5;
    frequency *= 2.05;
  }
  return value;
}
`;

export default function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeSatellites, setActiveSatellites] = useState(6);
  const [coordinates, setCoordinates] = useState("COORD // 28.6139° N, 77.2090° E");

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // 1. Scene, Camera, and Renderer Setup
    const scene = new THREE.Scene();
    
    // Atmospheric space fog
    scene.fog = new THREE.FogExp2(0x05070a, 0.04);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    // Position slightly closer for a massive, dramatic view of the planet
    camera.position.set(0, 2, 11);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    // 2. Global Space Earth Group (holds Earth, atmosphere, clouds, and satellites)
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Setup light source simulating a sun
    const sunLightPos = new THREE.Vector3(12, 4, 8);
    
    // Create soft ambient filling light
    const ambientLight = new THREE.AmbientLight(0x0a111a, 0.85);
    scene.add(ambientLight);

    // Create intense directional blue-white sun light
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.8);
    sunLight.position.copy(sunLightPos);
    scene.add(sunLight);

    // Side accent light for cyber blue aura
    const fillLight = new THREE.DirectionalLight(0x00e5ff, 1.2);
    fillLight.position.set(-10, -2, -5);
    scene.add(fillLight);

    // 3. Premium Procedural Earth Globe Sphere
    // Radius 3.5 for high display volume
    const globeGeometry = new THREE.SphereGeometry(3.5, 64, 64);

    // Custom Shader material compiling high-fidelity cyber Earth features
    const globeMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSunPosition: { value: sunLightPos },
        uCameraPosition: { value: camera.position },
        uLandColor: { value: new THREE.Color(0x0b1118) }, // dark-navy landmass
        uOceanColor: { value: new THREE.Color(0x040608) }, // deep-slate oceans
        uGridColor: { value: new THREE.Color(0x00e5ff) }, // glowing cyan grid edge lines
        uCityLightsColor: { value: new THREE.Color(0xffcf6d) }, // warm golden city networks
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vViewPosition;

        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vPosition = position;
          vViewPosition = cameraPosition - worldPosition.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vViewPosition;

        uniform float uTime;
        uniform vec3 uSunPosition;
        uniform vec3 uLandColor;
        uniform vec3 uOceanColor;
        uniform vec3 uGridColor;
        uniform vec3 uCityLightsColor;

        ${noiseGLSL}

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);
          vec3 lightDir = normalize(uSunPosition);

          // Rotate coordinate system slowly to simulate Earth's rotation
          float angle = uTime * 0.025;
          mat3 rotationMat = mat3(
            cos(angle), 0.0, sin(angle),
            0.0, 1.0, 0.0,
            -sin(angle), 0.0, cos(angle)
          );
          vec3 rotatedPos = rotationMat * vPosition;

          // 1. Generate procedural landmasses using FBM
          float elevation = fBM(rotatedPos * 0.48);
          
          // Classify as Land vs Ocean
          bool isLand = elevation > -0.05;
          vec3 baseColor = isLand ? uLandColor : uOceanColor;

          // Compute diffuse lighting factor
          float diffuse = max(dot(normal, lightDir), 0.0);

          // 2. High-end Specular shading on Oceans
          float specular = 0.0;
          if (!isLand) {
            vec3 reflectDir = reflect(-lightDir, normal);
            specular = pow(max(dot(reflectDir, viewDir), 0.0), 45.0) * 1.5;
          }

          // 3. Cybernetic outlines for Landmass Edges (Fresnel-like height border detection)
          float edgeGlow = 0.0;
          float edgeThreshold = abs(elevation - (-0.05));
          if (edgeThreshold < 0.065) {
            edgeGlow = (1.0 - (edgeThreshold / 0.065)) * 0.85;
          }

          // 4. Night-side city lights
          float cityLights = 0.0;
          if (isLand) {
            // Generate dense networks of city light points on land only
            float noiseFactor = snoise(rotatedPos * 1.8 + vec3(11.2, 5.4, 9.8));
            float noiseDots = snoise(rotatedPos * 12.0);
            if (noiseFactor > 0.1 && noiseDots > 0.4) {
              cityLights = clamp((noiseDots - 0.4) * 2.5, 0.0, 1.0);
            }
          }

          // Smoothly blend city lights on the dark hemisphere of the planet
          float darkHemisphere = smoothstep(0.4, 0.0, diffuse);
          vec3 currentLights = cityLights * darkHemisphere * uCityLightsColor * 2.0;

          // Assemble composite surface color
          vec3 surfaceColor = baseColor;
          
          // Apply diffuse lighting on daytime side
          surfaceColor += vec3(diffuse * 0.45);

          // Apply ocean specular reflection
          surfaceColor += vec3(specular) * uGridColor * (diffuse + 0.15);

          // Add glowing cyan borders for land outlines
          surfaceColor += edgeGlow * uGridColor * (diffuse * 0.8 + 0.2);

          // Add night-side city lights
          surfaceColor += currentLights;

          // Add soft rim glow / Fresnel to the surface edge
          float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.5);
          surfaceColor += fresnel * uGridColor * 0.35;

          gl_FragColor = vec4(surfaceColor, 1.0);
        }
      `,
    });

    const globe = new THREE.Mesh(globeGeometry, globeMaterial);
    worldGroup.add(globe);

    // 4. Glowing Atmosphere Scattering Halo (BackSide Fresnel Sphere)
    // Slightly larger than the Earth (radius 3.9)
    const atmosphereGeometry = new THREE.SphereGeometry(3.85, 32, 32);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uSunPosition: { value: sunLightPos },
        uGlowColor: { value: new THREE.Color(0x00e5ff) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;

        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vViewPosition = cameraPosition - worldPosition.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;

        uniform vec3 uSunPosition;
        uniform vec3 uGlowColor;

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);
          vec3 lightDir = normalize(uSunPosition);

          // Fresnel calculations - back face glowing rim
          float intensity = pow(0.7 - dot(normal, viewDir), 4.0);
          
          // Dim atmosphere on the dark side of the sun lighting
          float lightFactor = dot(normal, lightDir);
          float shadowBlend = smoothstep(-0.6, 0.3, lightFactor);

          vec3 glow = uGlowColor * intensity * 2.2 * shadowBlend;
          gl_FragColor = vec4(glow, intensity * shadowBlend * 0.7);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });

    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    worldGroup.add(atmosphere);

    // 5. High-Altitude Drifting Clouds Layer
    // Radius 3.62
    const cloudsGeometry = new THREE.SphereGeometry(3.6, 45, 45);
    const cloudsMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSunPosition: { value: sunLightPos },
        uCloudColor: { value: new THREE.Color(0x7cf7ff) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;

        uniform float uTime;
        uniform vec3 uSunPosition;
        uniform vec3 uCloudColor;

        ${noiseGLSL}

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 lightDir = normalize(uSunPosition);

          // Animate and distort clouds coordinate system over time
          float angle = uTime * 0.038;
          mat3 rotationMat = mat3(
            cos(angle), 0.0, sin(angle),
            0.0, 1.0, 0.0,
            -sin(angle), 0.0, cos(angle)
          );
          vec3 rotatedPos = rotationMat * vPosition;

          // Generate detailed cloud density via noise octave
          float cloudDensity = fBM(rotatedPos * 0.75 + vec3(uTime * 0.02, 0.0, uTime * 0.01));
          cloudDensity = smoothstep(0.08, 0.5, cloudDensity) * 0.42;

          float diffuse = max(dot(normal, lightDir), 0.0);
          vec3 finalCloudColor = uCloudColor * (diffuse * 0.6 + 0.4);

          gl_FragColor = vec4(finalCloudColor, cloudDensity * (diffuse * 0.8 + 0.2));
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
    });

    const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
    worldGroup.add(clouds);

    // 6. Orbiting Satellites and Data Path Rings
    const satellites: Array<{
      mesh: THREE.Group;
      angle: number;
      speed: number;
      radiusX: number;
      radiusZ: number;
      inclination: number;
    }> = [];

    const orbitColors = [0x00e5ff, 0x6d5bff, 0x7cf7ff, 0x6dff94];

    // Assemble 6 active orbital nodes
    for (let i = 0; i < 6; i++) {
      const radiusX = 4.8 + i * 0.35;
      const radiusZ = 4.8 + i * 0.35;
      const inclination = (Math.random() - 0.5) * 1.0; // Inclined planes

      // Draw high-precision dashed path lines
      const ringGeometry = new THREE.BufferGeometry();
      const ringPointsCount = 72;
      const ringPositions = new Float32Array((ringPointsCount + 1) * 3);

      for (let j = 0; j <= ringPointsCount; j++) {
        const theta = (j / ringPointsCount) * Math.PI * 2;
        // Map path onto tilted inclination angles
        const rx = radiusX * Math.cos(theta);
        const rz = radiusZ * Math.sin(theta);
        const ry = rx * Math.sin(inclination);

        ringPositions[j * 3] = rx * Math.cos(inclination);
        ringPositions[j * 3 + 1] = ry;
        ringPositions[j * 3 + 2] = rz;
      }

      ringGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(ringPositions, 3)
      );

      const ringMaterial = new THREE.LineDashedMaterial({
        color: orbitColors[i % orbitColors.length],
        dashSize: 0.15,
        gapSize: 0.1,
        transparent: true,
        opacity: 0.18,
      });

      const pathLine = new THREE.Line(ringGeometry, ringMaterial);
      pathLine.computeLineDistances(); // Necessary for dashed line rendering
      worldGroup.add(pathLine);

      // Create high-tech satellite nodes
      const satGroup = new THREE.Group();
      
      // Satellite body (Double cone / Octahedron mesh)
      const satBodyGeom = new THREE.OctahedronGeometry(0.12);
      const satBodyMat = new THREE.MeshBasicMaterial({
        color: orbitColors[i % orbitColors.length],
      });
      const satBody = new THREE.Mesh(satBodyGeom, satBodyMat);
      satGroup.add(satBody);

      // Rotating solar panels / antennas
      const panelGeom = new THREE.BoxGeometry(0.35, 0.01, 0.05);
      const panelMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.6,
      });
      const panel = new THREE.Mesh(panelGeom, panelMat);
      panel.position.set(0, 0, 0);
      satGroup.add(panel);

      worldGroup.add(satGroup);

      satellites.push({
        mesh: satGroup,
        angle: Math.random() * Math.PI * 2,
        speed: 0.005 + Math.random() * 0.008,
        radiusX,
        radiusZ,
        inclination,
      });
    }

    // 7. Mouse Capture for Parallax shifts
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Map screen coordinates from -1 to 1
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      
      targetMouseX = x * 1.5;
      targetMouseY = y * 1.5;

      // Update coordinates display panel
      const lat = (28.6139 + y * 2.5).toFixed(4);
      const lng = (77.2090 + x * 2.5).toFixed(4);
      setCoordinates(`COORD // ${lat}° N, ${lng}° E`);
    };

    container.addEventListener("mousemove", handleMouseMove);

    // Touch Support for mobile device dragging coordinates
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const rect = container.getBoundingClientRect();
        const x = ((e.touches[0].clientX - rect.left) / rect.width) * 2 - 1;
        const y = -((e.touches[0].clientY - rect.top) / rect.height) * 2 + 1;
        targetMouseX = x * 1.5;
        targetMouseY = y * 1.5;
      }
    };
    container.addEventListener("touchmove", handleTouchMove, { passive: true });

    // 8. Responsive Sizing using ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      if (!container || !canvas) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // 9. Main Render Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Slow, organic auto rotation of the Earth globe
      globe.rotation.y = elapsedTime * 0.025;

      // Rotate clouds slightly faster
      clouds.rotation.y = elapsedTime * 0.038;
      clouds.rotation.x = elapsedTime * 0.005;

      // Update uniforms time clock
      globeMaterial.uniforms.uTime.value = elapsedTime;
      cloudsMaterial.uniforms.uTime.value = elapsedTime;

      // Interpolate mouse parallax coordinates
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Cinematic sweeping camera movement combined with subtle interactive mouse parallax
      camera.position.x = Math.sin(elapsedTime * 0.12) * 1.5 + mouseX * 1.2;
      camera.position.y = 1.5 + Math.cos(elapsedTime * 0.08) * 0.8 + mouseY * 1.0;
      camera.position.z = 10.5 + Math.sin(elapsedTime * 0.05) * 1.2;
      camera.lookAt(0, 0, 0);

      // Update Satellites positions
      satellites.forEach((sat, index) => {
        sat.angle += sat.speed;
        const rx = sat.radiusX * Math.cos(sat.angle);
        const rz = sat.radiusZ * Math.sin(sat.angle);
        const ry = rx * Math.sin(sat.inclination);

        sat.mesh.position.x = rx * Math.cos(sat.inclination);
        sat.mesh.position.y = ry;
        sat.mesh.position.z = rz;

        // Auto spin satellite solar panels
        sat.mesh.rotation.y = elapsedTime * 0.8 + index;
        sat.mesh.rotation.x = elapsedTime * 0.2;
      });

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("touchmove", handleTouchMove);
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative flex flex-col justify-end overflow-hidden">
      {/* 3D WebGL Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      
      {/* HUD Holographic compass/indicators overlay */}
      <div className="absolute top-4 right-4 z-10 hidden sm:flex flex-col text-[8px] font-mono text-[#00E5FF]/40 border border-white/5 bg-[#05070a]/40 p-2.5 rounded select-none pointer-events-none">
        <div>ORBIT_PITCH: +12.44°</div>
        <div>CAM_FOV: 45.00 DEG</div>
        <div>RENDERER_API: WEBGL_2</div>
        <div className="mt-1 border-t border-white/5 pt-1 text-[#6DFF94]">6 NODES LOCKED</div>
      </div>

      <div className="absolute top-1/2 left-4 -translate-y-1/2 z-10 hidden lg:flex flex-col gap-1 items-center font-mono text-[9px] text-white/20 select-none pointer-events-none">
        <span>|</span>
        <span>0</span>
        <span>0</span>
        <span>1</span>
        <span>|</span>
        <span>S</span>
        <span>C</span>
        <span>A</span>
        <span>N</span>
        <span>|</span>
      </div>

      {/* Dynamic Overlay HUD Info */}
      <div className="relative z-10 p-4 m-4 glass-panel border border-[#00e5ff]/20 bg-[#05070a]/65 text-[10px] font-mono text-[#00e5ff]/80 flex justify-between items-center select-none pointer-events-none cyber-corners">
        <div className="hologram-sweep" />
        <div>
          <div className="font-bold tracking-widest text-[#7cf7ff]">ORBITAL LATTICE TELEMETRY</div>
          <div className="text-[#00e5ff]/50 text-[9px] mt-0.5">{coordinates}</div>
        </div>
        <div className="text-right">
          <div className="font-bold tracking-wider">{activeSatellites} ACTIVE COUPLERS</div>
          <div className="text-[#6dff94] animate-pulse text-[9px] mt-0.5 font-semibold">● SECURE HANDSHAKE NOMINAL</div>
        </div>
      </div>
    </div>
  );
}
