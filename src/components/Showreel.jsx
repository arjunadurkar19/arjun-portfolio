import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { gsap, reduceMotion, useReveal } from '../hooks';
import { PROJECTS } from '../data';
import { Words } from './UI';

import './Showreel.css';

// ============================================================
// CONFIGURATION
// ============================================================

const THEMES = [
  { color: '#ff451a', mode: 'ARCHITECTURE' },
  { color: '#9255ff', mode: 'MONOLITH' },
  { color: '#ff1744', mode: 'CINEMA' },
  { color: '#68baff', mode: 'CHROME' },
  { color: '#00ffb3', mode: 'ORBITAL' },
];

const projects = PROJECTS.filter((p) =>
  ['01', '02', '03', '04', '05'].includes(p.num)
).map((project, index) => ({
  ...project,
  ...THEMES[index % THEMES.length],
}));

const DURATION = 2;
const TOTAL = projects.length * DURATION;

const TAU = Math.PI * 2;

// ============================================================
// CUSTOM HYPERSPACE SHADER
// ============================================================

const WarpShader = {
  uniforms: {
    tDiffuse: { value: null },
    strength: { value: 0 },
    time: { value: 0 },
  },

  vertexShader: `
    varying vec2 vUv;

    void main() {
      vUv = uv;

      gl_Position =
        projectionMatrix *
        modelViewMatrix *
        vec4(position, 1.0);
    }
  `,

  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float strength;
    uniform float time;

    varying vec2 vUv;

    void main() {

      vec2 center = vUv - 0.5;

      float dist = length(center);

      vec2 uv =
        vUv + center * strength * dist * 0.08;

      vec2 shift =
        center * strength * 0.025;

      vec4 base = texture2D(tDiffuse, uv);

      float r = texture2D(
        tDiffuse, uv + shift
      ).r;

      float g = base.g;

      float b = texture2D(
        tDiffuse, uv - shift
      ).b;

      vec3 color = vec3(r, g, b);

      vec3 blur = vec3(0.0);

      for(int i = 0; i < 5; i++) {

        float f = float(i) / 5.0;

        blur += texture2D(
          tDiffuse,
          uv - center * f * strength * 0.06
        ).rgb;
      }

      blur /= 5.0;

      color = mix(
        color,
        blur,
        strength * 0.35
      );

      float vignette =
        1.0 - smoothstep(
          0.3, 0.85, dist
        ) * 0.5;

      gl_FragColor = vec4(
        color * vignette,
        1.0
      );
    }
  `,
};

// ============================================================
// PROCEDURAL ENVIRONMENT
// ============================================================

function createEnvironment(renderer) {
  const pmrem =
    new THREE.PMREMGenerator(renderer);

  const envScene = new THREE.Scene();

  envScene.background =
    new THREE.Color('#111111');

  const panels = [
    [0, 8, 0, '#ffffff'],
    [-8, 0, 0, '#ff451a'],
    [8, 0, 0, '#4477ff'],
    [0, 0, -8, '#ffffff'],
  ];

  panels.forEach(([x, y, z, color]) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),

      new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
      })
    );

    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);

    envScene.add(mesh);
  });

  const target = pmrem.fromScene(
    envScene,
    0.04
  );

  envScene.traverse((obj) => {
    obj.geometry?.dispose();
    obj.material?.dispose();
  });

  pmrem.dispose();

  return target;
}

// ============================================================
// PROJECT-SPECIFIC CGI OBJECTS
// ============================================================

function createCGI(mode, color, mobile) {
  const group = new THREE.Group();

  const chrome = new THREE.MeshStandardMaterial({
    color: '#b8c0cc',
    metalness: 1,
    roughness: 0.12,
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.35,
    roughness: 0.08,
    transparent: true,
    opacity: 0.35,
    clearcoat: 1,
    side: THREE.DoubleSide,
  });

  const neon = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color)
      .multiplyScalar(2),
  });

  // OFFMODE — ROTATING ARCHITECTURE

  if (mode === 'ARCHITECTURE') {
    for (let i = 0; i < 12; i++) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(
          1.2,
          4 + Math.random() * 3,
          1.2
        ),

        i % 2 === 0 ? glass : chrome
      );

      const angle = (i / 12) * TAU;

      mesh.position.set(
        Math.cos(angle) * 7,
        Math.sin(angle) * 4,
        -2 - Math.random() * 5
      );

      mesh.rotation.set(
        angle,
        angle * 0.5,
        angle
      );

      group.add(mesh);
    }
  }

  // BVR — METALLIC MONOLITHS

  if (mode === 'MONOLITH') {
    for (let i = 0; i < 10; i++) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(
          0.7,
          10,
          2
        ),

        i % 3 === 0 ? neon : chrome
      );

      mesh.position.set(
        (i % 2 ? 1 : -1) *
          (5 + i * 0.35),

        0,

        -i * 1.8
      );

      mesh.rotation.z =
        i % 2 ? 0.25 : -0.25;

      group.add(mesh);
    }
  }

  // ROCKSTAR — CINEMATIC LASERS

  if (mode === 'CINEMA') {
    for (let i = 0; i < 18; i++) {
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(
          0.035,
          0.035,
          24
        ),

        neon
      );

      const angle = (i / 18) * TAU;

      beam.position.set(
        Math.cos(angle) * 7,
        Math.sin(angle) * 5,
        -8
      );

      beam.rotation.y =
        Math.sin(angle) * 0.25;

      beam.rotation.x =
        Math.cos(angle) * 0.25;

      group.add(beam);
    }
  }

  // APPLE — LIQUID CHROME

  if (mode === 'CHROME') {
    for (let i = 0; i < 5; i++) {
      const mesh = new THREE.Mesh(
        new THREE.TorusKnotGeometry(
          1.4,
          0.45,
          mobile ? 48 : 100,
          12,
          2,
          3
        ),

        chrome
      );

      const angle = (i / 5) * TAU;

      mesh.position.set(
        Math.cos(angle) * 7,
        Math.sin(angle) * 4,
        -3
      );

      mesh.rotation.set(
        angle,
        angle * 2,
        0
      );

      group.add(mesh);
    }
  }

  // SMART TRAVEL — HOLOGRAPHIC GLOBE

  if (mode === 'ORBITAL') {
    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(
        3.5,
        mobile ? 18 : 32,
        mobile ? 18 : 32
      ),

      new THREE.MeshBasicMaterial({
        color,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
      })
    );

    globe.position.set(5, 0, -4);

    group.add(globe);

    for (let i = 0; i < 6; i++) {
      const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(
          4 + i * 0.3,
          0.025,
          6,
          80
        ),

        neon
      );

      orbit.position.copy(
        globe.position
      );

      orbit.rotation.set(
        i * 0.55,
        i * 0.8,
        i * 0.3
      );

      group.add(orbit);
    }
  }

  group.userData.materials = [
    chrome,
    glass,
    neon,
  ];

  return group;
}

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function Showreel() {
  const root = useRef(null);
  const frame = useRef(null);
  const canvas = useRef(null);
  const copy = useRef(null);
  const progress = useRef(null);

  const playingRef = useRef(true);
  const visibleRef = useRef(true);
  const resetRef = useRef(false);

  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [fallback, setFallback] = useState(false);

  const project = projects[active];

  useReveal(root);

  // ==========================================================
  // CGI ENGINE
  // ==========================================================

  useEffect(() => {
    const host = canvas.current;

    if (!host || !projects.length) return;

    if (reduceMotion()) {
      setFallback(true);
      setPlaying(false);
      playingRef.current = false;
      return;
    }

    const mobile = window.innerWidth < 768;

    const scene = new THREE.Scene();

    scene.background =
      new THREE.Color('#030303');

    scene.fog = new THREE.FogExp2(
      '#030303',
      0.018
    );

    const camera =
      new THREE.PerspectiveCamera(
        55,
        Math.max(host.clientWidth, 1) /
          Math.max(host.clientHeight, 1),
        0.1,
        250
      );

    camera.position.set(0, 0, 16);

    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !mobile,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(
      Math.min(
        window.devicePixelRatio || 1,
        mobile ? 1 : 1.5
      )
    );

    renderer.setSize(
      Math.max(host.clientWidth, 1),
      Math.max(host.clientHeight, 1)
    );

    renderer.toneMapping =
      THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure = 1.1;

    host.appendChild(renderer.domElement);

    // ========================================================
    // LIGHTING
    // ========================================================

    const ambient =
      new THREE.AmbientLight(
        '#ffffff',
        1.5
      );

    scene.add(ambient);

    const light =
      new THREE.PointLight(
        '#ff451a',
        65,
        50
      );

    light.position.set(0, 5, 10);

    scene.add(light);

    const rimLight =
      new THREE.PointLight(
        '#ffffff',
        45,
        60
      );

    rimLight.position.set(-8, 4, -5);

    scene.add(rimLight);

    const environment =
      createEnvironment(renderer);

    scene.environment =
      environment.texture;

    // ========================================================
    // POST PROCESSING
    // ========================================================

    const composer =
      new EffectComposer(renderer);

    composer.addPass(
      new RenderPass(scene, camera)
    );

    const bloom = new UnrealBloomPass(
      new THREE.Vector2(
        host.clientWidth,
        host.clientHeight
      ),

      mobile ? 0.45 : 0.85,
      0.55,
      0.75
    );

    if (!mobile) {
      composer.addPass(bloom);
    }

    const warp = new ShaderPass(
      WarpShader
    );

    composer.addPass(warp);

    composer.addPass(
      new OutputPass()
    );

    // ========================================================
    // PROJECT SCREENS
    // ========================================================

    const loader =
      new THREE.TextureLoader();

    const textures = [];

    const environments = [];

    const screens = [];

    let disposed = false;

    projects.forEach((item) => {
      const group = new THREE.Group();

      const width = 11.5;
      const height = width * 0.5625;

      const texture = loader.load(
        item.image,

        (loaded) => {
          if (disposed) return;

          const aspect =
            loaded.image.width /
            loaded.image.height;

          const target = width / height;

          if (aspect > target) {
            loaded.repeat.x =
              target / aspect;

            loaded.offset.x =
              (1 - loaded.repeat.x) / 2;
          } else {
            loaded.repeat.y =
              aspect / target;

            loaded.offset.y =
              (1 - loaded.repeat.y) / 2;
          }
        }
      );

      texture.colorSpace =
        THREE.SRGBColorSpace;

      textures.push(texture);

      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(
          width,
          height
        ),

        new THREE.MeshBasicMaterial({
          map: texture,
          toneMapped: false,
        })
      );

      group.add(screen);

      const back = new THREE.Mesh(
        new THREE.BoxGeometry(
          width + 0.3,
          height + 0.3,
          0.18
        ),

        new THREE.MeshStandardMaterial({
          color: '#222222',
          metalness: 0.9,
          roughness: 0.15,
        })
      );

      back.position.z = -0.12;

      group.add(back);

      const edgeSource =
        new THREE.PlaneGeometry(
          width + 0.1,
          height + 0.1
        );

      const edgeGeometry =
        new THREE.EdgesGeometry(
          edgeSource
        );

      edgeSource.dispose();

      const edge = new THREE.LineSegments(
        edgeGeometry,

        new THREE.LineBasicMaterial({
          color: new THREE.Color(item.color)
            .multiplyScalar(2),
        })
      );

      edge.position.z = 0.04;

      group.add(edge);

      // Screen fragments for transitions

      const fragments = [];

      const cols = mobile ? 4 : 8;
      const rows = mobile ? 3 : 5;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const fragment =
            new THREE.Mesh(
              new THREE.BoxGeometry(
                width / cols * 0.94,
                height / rows * 0.94,
                0.12
              ),

              new THREE.MeshStandardMaterial({
                color: item.color,
                metalness: 0.85,
                roughness: 0.18,
              })
            );

          fragment.userData.origin =
            new THREE.Vector3(
              (x + 0.5) * width / cols -
                width / 2,

              (y + 0.5) * height / rows -
                height / 2,

              0
            );

          fragment.visible = false;

          group.add(fragment);

          fragments.push(fragment);
        }
      }

      group.visible = false;

      scene.add(group);

      screens.push({
        group,
        screen,
        back,
        edge,
        fragments,
      });

      const cgi = createCGI(
        item.mode,
        item.color,
        mobile
      );

      cgi.visible = false;

      scene.add(cgi);

      environments.push(cgi);
    });

    // ========================================================
    // HYPERSPACE TUNNEL
    // ========================================================

    const tunnelCount = mobile ? 12 : 24;

    const tunnel = [];

    const tunnelMaterial =
      new THREE.LineBasicMaterial({
        color: '#ff451a',
        transparent: true,
        opacity: 0.3,
      });

    for (let i = 0; i < tunnelCount; i++) {
      const points = [];

      for (let j = 0; j <= 8; j++) {
        const angle = j / 8 * TAU;

        points.push(
          new THREE.Vector3(
            Math.cos(angle) * 11,
            Math.sin(angle) * 8,
            0
          )
        );
      }

      const mesh = new THREE.Line(
        new THREE.BufferGeometry()
          .setFromPoints(points),

        tunnelMaterial
      );

      scene.add(mesh);

      tunnel.push(mesh);
    }

    // ========================================================
    // HYPERSPEED INSTANCED PARTICLES
    // ========================================================

    const count = mobile ? 100 : 350;

    const particleGeometry =
      new THREE.BoxGeometry(
        0.025,
        0.025,
        1.8
      );

    const particleMaterial =
      new THREE.MeshBasicMaterial({
        color: '#ff451a',
      });

    const particles =
      new THREE.InstancedMesh(
        particleGeometry,
        particleMaterial,
        count
      );

    particles.frustumCulled = false;

    const dummy = new THREE.Object3D();

    const particleData =
      Array.from(
        { length: count },

        () => ({
          x: (Math.random() - 0.5) * 35,
          y: (Math.random() - 0.5) * 22,
          z: Math.random() * 120,
          speed: 0.7 + Math.random() * 1.8,
        })
      );

    scene.add(particles);

    // ========================================================
    // RESPONSIVE
    // ========================================================

    const resize = () => {
      const width =
        Math.max(host.clientWidth, 1);

      const height =
        Math.max(host.clientHeight, 1);

      camera.aspect = width / height;

      camera.updateProjectionMatrix();

      renderer.setSize(width, height);

      composer.setSize(width, height);
    };

    let resizeObserver;

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver =
        new ResizeObserver(resize);

      resizeObserver.observe(host);
    } else {
      window.addEventListener(
        'resize',
        resize
      );
    }

    let observer;

    if (
      typeof IntersectionObserver !==
      'undefined'
    ) {
      observer =
        new IntersectionObserver(
          ([entry]) => {
            visibleRef.current =
              entry.isIntersecting;
          }
        );

      observer.observe(host);
    }

    // ========================================================
    // CINEMATIC ANIMATION ENGINE
    // ========================================================

    let elapsed = 0;
    let previous = -1;
    let animationId;

    const clock = new THREE.Clock();

    const color = new THREE.Color();

    const render = () => {
      const cycle = elapsed % TOTAL;

      const index = Math.min(
        projects.length - 1,
        Math.floor(cycle / DURATION)
      );

      const local =
        (cycle % DURATION) / DURATION;

      const transitionIn =
        Math.max(0, 1 - local / 0.12);

      const transitionOut =
        Math.max(
          0,
          (local - 0.85) / 0.15
        );

      const intensity =
        Math.max(
          transitionIn,
          transitionOut
        );

      if (index !== previous) {
        previous = index;

        setActive(index);

        screens.forEach(
          ({ group }, i) => {
            group.visible = i === index;
          }
        );

        environments.forEach(
          (group, i) => {
            group.visible = i === index;
          }
        );
      }

      const item = projects[index];

      color.set(item.color);

      light.color.copy(color);

      tunnelMaterial.color.copy(color);

      particleMaterial.color.copy(color);

      const current = screens[index];

      // CAMERA CHOREOGRAPHY

      const aspectFit = Math.max(
        1,
        1.35 / camera.aspect
      );

      camera.position.set(
        Math.sin(local * TAU) * 1.1,

        Math.cos(local * Math.PI) * 0.6,

        (17 - local * 3.5 +
          intensity * 3) * aspectFit
      );

      camera.lookAt(0, 0, 0);

      camera.rotateZ(
        Math.sin(local * TAU) * 0.045 +
          intensity * 0.08
      );

      // PROJECT SCREEN MOTION

      current.group.rotation.y =
        Math.sin(local * Math.PI) * 0.16;

      current.group.rotation.x =
        Math.cos(local * Math.PI) * 0.08;

      current.group.scale.setScalar(
        0.9 + local * 0.15
      );

      current.screen.visible =
        transitionOut < 0.65;

      current.back.visible =
        transitionOut < 0.65;

      current.edge.visible =
        transitionOut < 0.65;

      // SHATTER TRANSITION

      current.fragments.forEach(
        (fragment, i) => {
          fragment.visible =
            transitionOut >= 0.65;

          const origin =
            fragment.userData.origin;

          const force =
            Math.max(
              0,
              (transitionOut - 0.65) / 0.35
            );

          fragment.position.set(
            origin.x * (1 + force * 2),

            origin.y * (1 + force * 2),

            force * (3 + i % 5)
          );

          fragment.rotation.set(
            force * i * 0.25,
            force * i * 0.15,
            force * i * 0.08
          );
        }
      );

      // UNIQUE CGI ENVIRONMENT

      const cgi = environments[index];

      cgi.rotation.z =
        elapsed * 0.18;

      cgi.rotation.y =
        Math.sin(elapsed * 0.6) * 0.3;

      cgi.children.forEach(
        (mesh, i) => {
          mesh.rotation.z +=
            0.002 * (i % 3 + 1);
        }
      );

      // TUNNEL WARP

      tunnel.forEach((mesh, i) => {
        const z =
          ((elapsed * 35 + i * 7) %
            (tunnelCount * 7));

        mesh.position.z = z -
          tunnelCount * 7 + 12;

        mesh.rotation.z =
          i * 0.08 + elapsed * 0.25;

        mesh.scale.setScalar(
          1 + intensity * 0.2
        );
      });

      // PARTICLE SPEED

      particleData.forEach((p, i) => {
        dummy.position.set(
          p.x,
          p.y,

          ((p.z +
            elapsed * 45 * p.speed) %
            120) - 100
        );

        dummy.scale.set(
          1,
          1,
          1 + intensity * 7
        );

        dummy.updateMatrix();

        particles.setMatrixAt(
          i,
          dummy.matrix
        );
      });

      particles.instanceMatrix
        .needsUpdate = true;

      // CINEMATIC POST EFFECTS

      warp.uniforms.strength.value =
        intensity * 0.85;

      warp.uniforms.time.value =
        elapsed;

      bloom.strength =
        0.65 + intensity * 0.6;

      if (progress.current) {
        progress.current.style.transform =
          `scaleX(${cycle / TOTAL})`;
      }

      composer.render();
    };

    const animate = () => {
      animationId =
        requestAnimationFrame(animate);

      const delta = Math.min(
        clock.getDelta(),
        0.05
      );

      if (resetRef.current) {
        elapsed = 0;
        previous = -1;
        resetRef.current = false;
        render();
      }

      if (
        !playingRef.current ||
        !visibleRef.current ||
        document.hidden
      ) {
        return;
      }

      elapsed += delta;

      render();
    };

    render();

    animate();

    // ========================================================
    // CLEANUP
    // ========================================================

    return () => {
      disposed = true;

      cancelAnimationFrame(animationId);

      observer?.disconnect();

      resizeObserver?.disconnect();

      window.removeEventListener(
        'resize',
        resize
      );

      textures.forEach((texture) => {
        texture.dispose();
      });

      const geometries = new Set();
      const materials = new Set();

      scene.traverse((object) => {
        if (object.geometry) {
          geometries.add(object.geometry);
        }

        if (Array.isArray(object.material)) {
          object.material.forEach(
            (material) =>
              materials.add(material)
          );
        } else if (object.material) {
          materials.add(object.material);
        }

        object.userData.materials?.forEach(
          (material) =>
            materials.add(material)
        );
      });

      geometries.forEach(
        (geometry) => geometry.dispose()
      );

      materials.forEach(
        (material) => material.dispose()
      );

      environment.dispose();

      composer.passes.forEach(
        (pass) => pass.dispose?.()
      );

      if (mobile) bloom.dispose();

      composer.dispose();

      renderer.dispose();

      renderer.domElement.remove();
    };
  }, []);

  // ==========================================================
  // FALLBACK SLIDESHOW
  // ==========================================================

  useEffect(() => {
    if (!fallback || !playing) return;

    const timer = setInterval(() => {
      if (!document.hidden) {
        setActive(
          (i) => (i + 1) % projects.length
        );
      }
    }, DURATION * 1000);

    return () => clearInterval(timer);
  }, [fallback, playing]);

  // ==========================================================
  // KINETIC TYPOGRAPHY
  // ==========================================================

  useEffect(() => {
    if (!copy.current || reduceMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hx-title',

        {
          y: 70,
          scale: 1.12,
          opacity: 0,
          skewY: 5,
        },

        {
          y: 0,
          scale: 1,
          opacity: 1,
          skewY: 0,
          duration: 0.3,
          ease: 'expo.out',
        }
      );

      gsap.fromTo(
        '.hx-category, .hx-stack span',

        {
          x: -20,
          opacity: 0,
        },

        {
          x: 0,
          opacity: 1,
          duration: 0.25,
          stagger: 0.02,
        }
      );
    }, copy);

    return () => ctx.revert();
  }, [active]);

  // ==========================================================
  // CONTROLS
  // ==========================================================

  const toggle = () => {
    playingRef.current =
      !playingRef.current;

    setPlaying(playingRef.current);
  };

  const replay = () => {
    resetRef.current = true;

    playingRef.current = true;

    setPlaying(true);
    setActive(0);
  };

  const fullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await frame.current
          ?.requestFullscreen?.();
      }
    } catch {
      // Fullscreen unavailable.
    }
  };

  if (!project) return null;

  // ==========================================================
  // INTERFACE
  // ==========================================================

  return (
    <section
      id="showreel"
      className="sec reel"
      ref={root}
    >
      <div
        className="sec__label mono"
        data-fade
      >
        <span>(05) Selected Projects</span>

        <span>
          Real-Time Developer Showcase
        </span>
      </div>

      <i className="sec__line" data-line />

      <h2 className="display h-xl glitch">
        <Words text="BEYOND|THE CODE." />
      </h2>

      <div
        className="hx-frame"
        ref={frame}
        style={{
          '--hx-color': project.color,
        }}
      >
        <div
          className="hx-canvas"
          ref={canvas}
          aria-hidden="true"
        />

        {fallback && (
          <img
            className="hx-fallback"
            src={project.image}
            alt={project.name}
          />
        )}

        <div className="hx-vignette" />

        <div className="hx-gradient" />

        <div className="hx-header">
          <div>
            <i />

            ARJUN ADURKAR

            <small>
              SOFTWARE DEVELOPER / 2026
            </small>
          </div>

          <span className="hx-engine">
            {fallback
              ? 'PROJECT SHOWCASE'
              : 'HYPERSPACE ENGINE'}
          </span>

          <span>V.04</span>
        </div>

        <div
          className="hx-watermark"
          aria-hidden="true"
        >
          {project.num}
        </div>

        <div className="hx-copy" ref={copy}>
          <div className="hx-label">
            <span>
              PROJECT / {project.num}
            </span>

            <span>
              {project.mode}
            </span>
          </div>

          <div className="hx-mask">
            <h3 className="hx-title">
              {project.short}
            </h3>
          </div>

          <p className="hx-category">
            {project.category}
          </p>

          <div className="hx-stack">
            {project.stack
              .slice(0, 4)
              .map((tech) => (
                <span key={tech}>
                  {tech}
                </span>
              ))}
          </div>
        </div>

        <div className="hx-index">
          {projects.map((item, index) => (
            <span
              key={item.num}
              className={
                active === index
                  ? 'active'
                  : ''
              }
            >
              {item.num}
            </span>
          ))}
        </div>

        <div className="hx-controls">
          <div className="hx-progress">
            <div
              ref={progress}
              style={
                fallback
                  ? {
                      transform:
                        `scaleX(${(active + 1) / projects.length})`,
                    }
                  : undefined
              }
            />
          </div>

          <div className="hx-control-row">
            <button
              type="button"
              onClick={toggle}
              aria-label={
                playing ? 'Pause' : 'Play'
              }
            >
              {playing ? 'Ⅱ' : '▶'}
            </button>

            <button
              type="button"
              onClick={replay}
              aria-label="Restart"
            >
              ↻
            </button>

            <span className="hx-counter">
              {project.num} / {projects.length}
            </span>

            <span className="hx-loop">
              {TOTAL} SEC / ∞ LOOP
            </span>

            <button
              type="button"
              onClick={fullscreen}
              aria-label="Fullscreen"
            >
              ⛶
            </button>
          </div>
        </div>
      </div>

      <div className="hx-footer mono">
        <span>
          ENGINEERED BY ARJUN ADURKAR
        </span>

        <span>
          REACT / THREE.JS / GLSL / GSAP
        </span>
      </div>
    </section>
  );
}