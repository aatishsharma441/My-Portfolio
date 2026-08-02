import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: {
          color: {
            value: "#0f172a",
          },
        },

        particles: {
          number: {
            value: 50,
          },

          color: {
            value: "#38bdf8",
          },

          move: {
            enable: true,
            speed: 1,
          },

          links: {
            enable: true,
            distance: 150,
          },
        },
      }}
    />
  );
}