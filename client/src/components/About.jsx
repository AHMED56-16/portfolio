import useReveal from "../useReveal";

export default function About() {
  const [ref, visible] = useReveal();

  const skills = [
    "Embedded C / C++",
    "Arduino Uno",
    "ESP32",
    "STM32 & Microcontrollers",
    "IoT & Sensor Integration",
    "Robotics & Control Systems",
    "Circuit Analysis & Design",
    "Firmware Development",
    "Git & Version Control",
  ];

  return (
    <section id="about">
      <div className="container">
        <div className="eyebrow">About</div>
        <h2 className="section-title">Grounded in circuits, driven by building things</h2>
        <p className="section-sub">
          A short read on how I got here and what I'm working with day to day.
        </p>

        <div ref={ref} className={`reveal about-grid ${visible ? "visible" : ""}`}>
          <p className="about-text">
            I'm a second-year Electrical Engineering student at NED University with a 
            3.688 CGPA. My focus lies at the intersection of embedded systems, 
            firmware development, and robotics, taking concepts from a schematic to 
            physical, working hardware. I thrive on hands-on execution, whether that 
            means low-level programming, circuit design, or exploring aerial and 
            ground dynamics. Outside academics, I actively contribute to technical 
            communities, lead student initiatives, and work on bridging theoretical 
            engineering with real-world applications.
          </p>

          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>
              Working with
            </div>
            <div>
              {skills.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}