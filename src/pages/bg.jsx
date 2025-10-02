import { useEffect, useRef } from "react";
import * as THREE from "three";

const Starfield = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.3, //near 
      5000 //far
    );
    camera.position.z = 1000;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio); // ✅ sharper canvas
    renderer.setClearColor(0x000000, 1);

    // clear old canvas if exists
    if (mountRef.current.firstChild) {
      mountRef.current.removeChild(mountRef.current.firstChild);
    }
    mountRef.current.appendChild(renderer.domElement);

    // ⭐ Stars
    const starCount = 2000;
    const positions = [];
    for (let i = 0; i < starCount; i++) {
      positions.push((Math.random() - 0.5) * 4000);
      positions.push((Math.random() - 0.5) * 4000);
      positions.push((Math.random() - 0.5) * 4000);
    }

    const starsGeometry = new THREE.BufferGeometry();
    starsGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    const starsMaterial = new THREE.PointsMaterial({
      color:0x0ffff,
      size: 10,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation:true,
       
    });

    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    let clock = new THREE.Clock();

    // ✅ Mouse interaction
    let targetX = 0;
    let targetY = 0;
    const onMouseMove = (event) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove);

    // Animate
    const animate = () => {
      requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();
      starsMaterial.opacity = 0.5 + Math.sin(elapsed * 2) * 0.4;

      stars.rotation.y += targetX * 0.0003;
      stars.rotation.x += targetY * 0.0003;

      renderer.render(scene, camera);
    };
    animate();

    // ✅ Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", onMouseMove);
      if (mountRef.current?.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 w-full h-full" />;
};

export default Starfield;
