import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap, reduceMotion, useReveal } from '../hooks';
import { PROJECTS } from '../data';
import { Words } from './UI';
import './Showreel.css';

const projects = PROJECTS.filter((project) =>
  ['01', '02', '03', '04', '05'].includes(project.num)
);

const SCENES = [
  {
    title: 'ARJUN ADURKAR.',
    subtitle: 'FRONTEND DEVELOPER',
    label: 'PORTFOLIO / 2026',
    color: '#ff5428',
    duration: 4,
  },
  {
    title: 'I BUILD EXPERIENCES.',
    subtitle: 'DESIGN. DEVELOPMENT. INNOVATION.',
    label: 'INTRODUCTION',
    color: '#9255ff',
    duration: 4,
  },

  ...projects.map((project, index) => ({
    title: project.short,
    subtitle: project.category,
    label: `PROJECT / ${project.num}`,
    image: project.image,
    stack: project.stack,
    color: ['#ff5428', '#9255ff', '#ff245d', '#568dff'][
      index % 4
    ],
    duration: 8,
  })),

  {
    title: 'CODE × CREATIVITY.',
    subtitle: 'TURNING IDEAS INTO DIGITAL EXPERIENCES',
    label: 'THE PROCESS',
    color: '#9255ff',
    duration: 5,
  },
  {
    title: 'BEYOND THE CODE.',
    subtitle: 'ARJUN ADURKAR — AVAILABLE FOR WORK',
    label: 'END / 2026',
    color: '#ff5428',
    duration: 5,
  },
];

const TOTAL_DURATION = SCENES.reduce(
  (total, scene) => total + scene.duration,
  0
);

export default function Showreel() {
  const root = useRef(null);
  const frame = useRef(null);
  const canvas = useRef(null);
  const content = useRef(null);
  const timeline = useRef(null);
  const colorRef = useRef(new THREE.Color('#ff5428'));

  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [progress, setProgress] = useState(0);

  const sceneData = SCENES[sceneIndex];

  useReveal(root);

  // THREE.JS — 3D PARTICLES & NEON OBJECTS

  useEffect(() => {
    const host = canvas.current;

    if (!host || reduceMotion()) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      65,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      100
    );

    camera.position.z = 9;

    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
      });
    } catch {
      return;
    }

    renderer.setSize(
      host.clientWidth,
      host.clientHeight
    );

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5)
    );

    host.appendChild(renderer.domElement);

    // Main 3D object

    const geometry = new THREE.TorusKnotGeometry(
      1.8,
      0.35,
      100,
      12
    );

    const material = new THREE.MeshBasicMaterial({
      color: colorRef.current,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });

    const object = new THREE.Mesh(
      geometry,
      material
    );

    scene.add(object);

    // Floating particle system

    const count = 1200;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 25;
    }

    const particleGeometry =
      new THREE.BufferGeometry();

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMaterial =
      new THREE.PointsMaterial({
        color: colorRef.current,
        size: 0.035,
        transparent: true,
        opacity: 0.65,
      });

    const particles = new THREE.Points(
      particleGeometry,
      particleMaterial
    );

    scene.add(particles);

    // Neon rings

    const rings = [];

    for (let i = 0; i < 5; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(
          2.5 + i * 0.5,
          0.012,
          8,
          100
        ),
        new THREE.MeshBasicMaterial({
          color: colorRef.current,
          transparent: true,
          opacity: 0.2,
        })
      );

      ring.rotation.x = i * 0.4;
      ring.rotation.y = i * 0.3;

      scene.add(ring);
      rings.push(ring);
    }

    let mouseX = 0;
    let mouseY = 0;

    const handleMouse = (event) => {
      const rect = host.getBoundingClientRect();

      mouseX =
        ((event.clientX - rect.left) / rect.width - 0.5) * 2;

      mouseY =
        ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const container = frame.current;

    container?.addEventListener(
      'pointermove',
      handleMouse
    );

    const resize = () => {
      const width = host.clientWidth;
      const height = Math.max(host.clientHeight, 1);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);

    let animationId;
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();

      object.rotation.x = time * 0.15;
      object.rotation.y = time * 0.22;

      particles.rotation.y = time * 0.035;
      particles.rotation.x = time * 0.015;

      material.color.lerp(colorRef.current, 0.05);
      particleMaterial.color.lerp(
        colorRef.current,
        0.05
      );

      rings.forEach((ring, index) => {
        ring.rotation.z =
          time * (0.1 + index * 0.025);

        ring.material.color.lerp(
          colorRef.current,
          0.05
        );
      });

      camera.position.x +=
        (mouseX * 0.5 - camera.position.x) * 0.025;

      camera.position.y +=
        (-mouseY * 0.5 - camera.position.y) * 0.025;

      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);

      observer.disconnect();

      container?.removeEventListener(
        'pointermove',
        handleMouse
      );

      scene.traverse((item) => {
        item.geometry?.dispose();
        item.material?.dispose();
      });

      renderer.dispose();

      renderer.domElement.remove();
    };
  }, []);

  // GSAP — SCENE TIMELINE

  useEffect(() => {
    const tl = gsap.timeline({
      paused: true,

      onUpdate: () => {
        setProgress(tl.progress() * 100);
      },

      onComplete: () => {
        setPlaying(false);
        setFinished(true);
      },
    });

    const timer = { value: 0 };

    let elapsed = 0;

    SCENES.forEach((item, index) => {
      tl.call(
        () => setSceneIndex(index),
        [],
        elapsed
      );

      tl.to(
        timer,
        {
          value: index + 1,
          duration: item.duration,
          ease: 'none',
        },
        elapsed
      );

      elapsed += item.duration;
    });

    timeline.current = tl;

    return () => tl.kill();
  }, []);

  // CINEMATIC SCENE TRANSITIONS

  useEffect(() => {
    colorRef.current.set(sceneData.color);

    if (reduceMotion()) return;

    const ctx = gsap.context(() => {
      const transition = gsap.timeline();

      transition
        .fromTo(
          '.sr-flash',
          { opacity: 0.75 },
          {
            opacity: 0,
            duration: 0.45,
            ease: 'power2.out',
          }
        )
        .fromTo(
          '.sr-title',
          {
            y: 90,
            opacity: 0,
            scale: 1.25,
            rotateX: -40,
            filter: 'blur(15px)',
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            filter: 'blur(0px)',
            duration: 0.9,
            ease: 'expo.out',
          },
          0
        )
        .fromTo(
          '.sr-subtitle, .sr-stack span',
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            stagger: 0.05,
            duration: 0.5,
          },
          0.35
        );

      if (sceneData.image) {
        transition.fromTo(
          '.sr-screen',
          {
            scale: 0.65,
            opacity: 0,
            rotateY: -35,
            rotateX: 15,
            z: -200,
          },
          {
            scale: 1,
            opacity: 1,
            rotateY: -8,
            rotateX: 5,
            z: 0,
            duration: 1.3,
            ease: 'expo.out',
          },
          0.15
        );

        gsap.to('.sr-screen', {
          y: -12,
          rotateY: 5,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, content);

    return () => ctx.revert();
  }, [sceneIndex, started]);

  // PLAYER CONTROLS

  const toggle = () => {
    const tl = timeline.current;

    if (!tl) return;

    if (playing) {
      tl.pause();
      setPlaying(false);
      return;
    }

    setStarted(true);

    if (finished) {
      setSceneIndex(0);
      setFinished(false);
      tl.restart();
    } else {
      tl.play();
    }

    setPlaying(true);
  };

  const replay = () => {
    setStarted(true);
    setFinished(false);
    setSceneIndex(0);
    setPlaying(true);

    timeline.current?.restart();
  };

  const fullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await frame.current?.requestFullscreen();
      }
    } catch {
      // Fullscreen may be unavailable on some devices.
    }
  };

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
        <span>(05) Project Showreel</span>
        <span>Development · Design · Technology</span>
      </div>

      <i className="sec__line" data-line />

      <h2 className="display h-xl glitch">
        <Words text="BEYOND THE|CODE." />
      </h2>

      <div
        className="sr-frame"
        ref={frame}
        style={{ '--sr-neon': sceneData.color }}
      >
        <div className="sr-grid" />

        <div
          className="sr-canvas"
          ref={canvas}
          aria-hidden="true"
        />

        <div className="sr-glow" />
        <div className="sr-scanlines" />

        {/* TOP HUD */}

        <div className="sr-hud">
          <span>
            <i className="sr-dot" />
            PROJECT SHOWREEL
          </span>

          <span>ARJUN® / 2026</span>

          <span>
            {String(sceneIndex + 1).padStart(2, '0')}
            /
            {String(SCENES.length).padStart(2, '0')}
          </span>
        </div>

        {/* CINEMATIC CONTENT */}

        <div
          className={`sr-content ${
            sceneData.image ? 'sr-has-project' : ''
          }`}
          ref={content}
        >
          <div className="sr-flash" />

          <div className="sr-copy">
            <div className="sr-label">
              [ {sceneData.label} ]
            </div>

            <h3 className="sr-title">
              {sceneData.title}
            </h3>

            <p className="sr-subtitle">
              {sceneData.subtitle}
            </p>

            {sceneData.stack && (
              <div className="sr-stack">
                {sceneData.stack.slice(0, 5).map(
                  (tech) => (
                    <span key={tech}>{tech}</span>
                  )
                )}
              </div>
            )}
          </div>

          {sceneData.image && (
            <div className="sr-screen-wrap">
              <div className="sr-screen">
                <div className="sr-browser">
                  <span />
                  <span />
                  <span />
                  <small>PROJECT PREVIEW</small>
                </div>

                <img
                  src={sceneData.image}
                  alt={`${sceneData.title} website preview`}
                />
              </div>
            </div>
          )}
        </div>

        {/* START OVERLAY */}

        {!started && (
          <div className="sr-start">
            <span className="sr-start-kicker">
              SELECTED WORKS — 2026
            </span>

            <h3>
              BEYOND
              <br />
              <em>THE CODE.</em>
            </h3>

            <button
              className="sr-start-button"
              onClick={toggle}
            >
              <span>▶</span>
              PLAY SHOWREEL
            </button>

            <small>
              {TOTAL_DURATION} SEC · REAL-TIME 3D
            </small>
          </div>
        )}

        {/* FINISH OVERLAY */}

        {finished && (
          <div className="sr-end">
            <span>END OF SHOWREEL</span>

            <h3>LET'S BUILD.</h3>

            <button onClick={replay}>
              ↻ WATCH AGAIN
            </button>
          </div>
        )}

        {/* PLAYER CONTROLS */}

        <div className="sr-controls">
          <div className="sr-progress">
            <div
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="sr-control-row">
            <button
              onClick={toggle}
              aria-label={
                playing ? 'Pause showreel' : 'Play showreel'
              }
            >
              {playing ? 'Ⅱ' : '▶'}
            </button>

            <button
              onClick={replay}
              aria-label="Replay showreel"
            >
              ↻
            </button>

            <span className="sr-time">
              {Math.floor(
                (progress / 100) * TOTAL_DURATION
              )}s / {TOTAL_DURATION}s
            </span>

            <span className="sr-live">
              REAL-TIME 3D
            </span>

            <button
              onClick={fullscreen}
              aria-label="Toggle fullscreen"
            >
              ⛶
            </button>
          </div>
        </div>
      </div>

      <div className="sr-footer mono">
        <span>DESIGNED & DEVELOPED BY ARJUN ADURKAR</span>
        <span>REACT × GSAP × THREE.JS</span>
      </div>
    </section>
  );
}