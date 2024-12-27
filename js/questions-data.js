const DEFAULT_PRACTICE_SETS = [
  { id: "set1", title: "Practice Set 1: Mechanics & Gravitation", durationMins: 20, topic: "Mechanics" },
  { id: "set2", title: "Practice Set 2: Electricity & Magnetism", durationMins: 20, topic: "Electrodynamics" },
  { id: "set3", title: "Practice Set 3: Optics, Waves & Modern Physics", durationMins: 25, topic: "Optics & Modern" }
];

const DEFAULT_PHYSICS_QUESTIONS = [
  {
    id: "q1",
    topic: "Kinematics",
    question: "A particle starts from rest with uniform acceleration 2 m/s^2. What is the distance covered in the 5th second?",
    options: ["9 m", "10 m", "25 m", "18 m"],
    answer: 0,
    explanation: "S_n = u + a/2 * (2n - 1) = 0 + 1 * (10 - 1) = 9 m."
  },
  {
    id: "q2",
    topic: "Laws of Motion",
    question: "A force of 20 N acts on a 4 kg block initially at rest. What is its momentum after 3 seconds?",
    options: ["15 kg m/s", "60 kg m/s", "80 kg m/s", "20 kg m/s"],
    answer: 1,
    explanation: "Impulse = F * t = change in momentum = 20 * 3 = 60 kg m/s."
  },
  {
    "id": "q3",
    "topic": "Work, Energy & Power",
    "question": "If the kinetic energy of a body is increased by 300%, by what percentage does its linear momentum increase?",
    "options": [
      "100%",
      "150%",
      "200%",
      "300%"
    ],
    "answer": 0,
    "explanation": "p = sqrt(2mK). K becomes 4K, so p becomes 2p (100% increase)."
  },
  {
    "id": "q4",
    "topic": "Gravitation",
    "question": "What is the escape velocity from the surface of Earth (approx)?",
    "options": [
      "7.9 km/s",
      "11.2 km/s",
      "9.8 km/s",
      "15.0 km/s"
    ],
    "answer": 1,
    "explanation": "v_e = sqrt(2gR) = 11.2 km/s."
  },
  {
    "id": "q5",
    "topic": "Electrostatics",
    "question": "Two point charges +4 uC and +1 uC are separated by 3 m. Where is the null point from +4 uC?",
    "options": [
      "1 m",
      "1.5 m",
      "2 m",
      "2.5 m"
    ],
    "answer": 2,
    "explanation": "4 / x^2 = 1 / (3 - x)^2 => 2/x = 1/(3 - x) => x = 2 m."
  },
  {
    "id": "q6",
    "topic": "Capacitance",
    "question": "A 4 uF capacitor is charged to 100 V. What is the energy stored in it?",
    "options": [
      "0.02 J",
      "0.04 J",
      "0.2 J",
      "2.0 J"
    ],
    "answer": 0,
    "explanation": "U = 0.5 * C * V^2 = 0.5 * 4e-6 * 10000 = 0.02 J."
  },
  {
    "id": "q7",
    "topic": "Current Electricity",
    "question": "Three 6 ohm resistors are connected in parallel. What is the equivalent resistance?",
    "options": [
      "18 ohm",
      "6 ohm",
      "3 ohm",
      "2 ohm"
    ],
    "answer": 3,
    "explanation": "R_eq = R / n = 6 / 3 = 2 ohm."
  },
  {
    "id": "q8",
    "topic": "Moving Charges & Magnetism",
    "question": "A proton enters a uniform magnetic field perpendicular to its velocity. Its path is:",
    "options": [
      "Parabolic",
      "Circular",
      "Straight line",
      "Hyperbolic"
    ],
    "answer": 1,
    "explanation": "Magnetic Lorentz force acts perpendicular to velocity, producing uniform circular motion."
  },
  {
    "id": "q9",
    "topic": "Ray Optics",
    "question": "An object is placed at 2f in front of a convex lens of focal length f. The image is formed at:",
    "options": [
      "f",
      "2f",
      "Infinity",
      "f/2"
    ],
    "answer": 1,
    "explanation": "For u = -2f, 1/v = 1/f - 1/(2f) = 1/(2f), so v = +2f."
  },
  {
    "id": "q10",
    "topic": "Dual Nature & Photoelectric Effect",
    "question": "The stopping potential in a photoelectric experiment depends on:",
    "options": [
      "Intensity of light",
      "Frequency of incident light",
      "Area of emitter",
      "Distance of source"
    ],
    "answer": 1,
    "explanation": "By Einstein's equation, eV_0 = h*nu - phi_0, which depends on frequency."
  },
  {
    "id": "q11",
    "topic": "Semiconductors",
    "question": "Which logic gate gives a LOW (0) output only when both inputs are HIGH (1)?",
    "options": [
      "AND",
      "OR",
      "NAND",
      "NOR"
    ],
    "answer": 2,
    "explanation": "NAND is NOT(A AND B), so output is 0 only when A = 1 and B = 1."
  },
  {
    "id": "q12",
    "topic": "Thermodynamics",
    "question": "In an isothermal expansion of an ideal gas, which quantity remains constant?",
    "options": [
      "Pressure",
      "Volume",
      "Internal Energy",
      "Entropy"
    ],
    "answer": 2,
    "explanation": "For an ideal gas, internal energy U depends only on temperature T."
  },
  {
    "id": "q13",
    "topic": "Oscillations (SHM)",
    "question": "The time period of a simple pendulum of length L on Earth is T. If length becomes 4L, new time period is:",
    "options": [
      "T/2",
      "T",
      "2T",
      "4T"
    ],
    "answer": 2,
    "explanation": "T = 2*pi*sqrt(L/g), so T is proportional to sqrt(L)."
  },
  {
    "id": "q14",
    "topic": "Waves",
    "question": "Sound waves in air are:",
    "options": [
      "Transverse",
      "Longitudinal",
      "Electromagnetic",
      "Polarized"
    ],
    "answer": 1,
    "explanation": "Sound propagates in air via compressions and rarefactions (longitudinal)."
  },
  {
    "id": "q15",
    "topic": "Electromagnetic Induction",
    "question": "Lenz's law is a direct consequence of the law of conservation of:",
    "options": [
      "Charge",
      "Momentum",
      "Energy",
      "Mass"
    ],
    "answer": 2,
    "explanation": "Opposing flux change requires mechanical work, which converts into electrical energy."
  },
  {
    "id": "q16",
    "topic": "Alternating Current",
    "question": "At resonance in a series LCR circuit, the power factor is:",
    "options": [
      "0",
      "0.5",
      "0.707",
      "1"
    ],
    "answer": 3,
    "explanation": "At resonance X_L = X_C, so Z = R and cos(phi) = R/Z = 1."
  },
  {
    "id": "q17",
    "topic": "Electromagnetic Waves",
    "question": "Which electromagnetic wave has the shortest wavelength?",
    "options": [
      "X-rays",
      "Ultraviolet",
      "Gamma rays",
      "Microwaves"
    ],
    "answer": 2,
    "explanation": "Gamma rays have the highest frequency and shortest wavelength in the EM spectrum."
  },
  {
    "id": "q18",
    "topic": "Atoms",
    "question": "According to Bohr's model, the radius of the nth orbit of hydrogen is proportional to:",
    "options": [
      "n",
      "n^2",
      "1/n",
      "1/n^2"
    ],
    "answer": 1,
    "explanation": "r_n = 0.529 * n^2 / Z Angstrom."
  },
  {
    "id": "q19",
    "topic": "Nuclei",
    "question": "If the half-life of a radioactive sample is 10 hours, what fraction remains after 30 hours?",
    "options": [
      "1/2",
      "1/4",
      "1/8",
      "1/16"
    ],
    "answer": 2,
    "explanation": "30 hours = 3 half-lives; remaining fraction = (1/2)^3 = 1/8."
  },
  {
    "id": "q20",
    "topic": "Rotational Motion",
    "question": "What is the moment of inertia of a solid sphere of mass M and radius R about its diameter?",
    "options": [
      "(1/2)MR^2",
      "(2/5)MR^2",
      "(2/3)MR^2",
      "MR^2"
    ],
    "answer": 1,
    "explanation": "Standard moment of inertia of a solid sphere about a diameter is (2/5)MR^2."
  },
  {
    "id": "q21",
    "topic": "Properties of Fluids",
    "question": "Bernoulli's theorem is based on the conservation of:",
    "options": [
      "Mass",
      "Angular momentum",
      "Energy",
      "Charge"
    ],
    "answer": 2,
    "explanation": "Bernoulli's equation expresses conservation of mechanical energy per unit volume."
  },
  {
    "id": "q22",
    "topic": "Units & Dimensions",
    "question": "What is the dimensional formula of Planck's constant h?",
    "options": [
      "[M L^2 T^-1]",
      "[M L^2 T^-2]",
      "[M L T^-1]",
      "[M L^2 T^-3]"
    ],
    "answer": 0,
    "explanation": "h = E / nu => [M L^2 T^-2] / [T^-1] = [M L^2 T^-1]."
  },
  {
    "id": "q23",
    "topic": "Wave Optics",
    "question": "In Young's double slit experiment, if slit separation is halved, the fringe width:",
    "options": [
      "Halves",
      "Doubles",
      "Remains same",
      "Becomes four times"
    ],
    "answer": 1,
    "explanation": "Fringe width beta = lambda * D / d; halving d doubles beta."
  },
  {
    "id": "q24",
    "topic": "Thermal Properties",
    "question": "The relation between coefficient of linear (alpha) and volume (gamma) expansion is:",
    "options": [
      "gamma = alpha",
      "gamma = 2*alpha",
      "gamma = 3*alpha",
      "alpha = 3*gamma"
    ],
    "answer": 2,
    "explanation": "For an isotropic solid, volume expansion gamma = 3 * alpha."
  },
  {
    "id": "q25",
    "topic": "Mechanical Properties of Solids",
    "question": "The SI unit of Young's modulus of elasticity is:",
    "options": [
      "N",
      "N/m",
      "N/m^2",
      "J/m^2"
    ],
    "answer": 2,
    "explanation": "Y = Stress / Strain; since strain is dimensionless, unit is N/m^2 (Pascal)."
  },
  {
    "id": "q26",
    "topic": "Circular Motion",
    "question": "A car moves on a flat circular track of radius r with speed v. Minimum coefficient of friction required is:",
    "options": [
      "v^2 / (rg)",
      "rg / v^2",
      "v / (rg)",
      "v^2 * r / g"
    ],
    "answer": 0,
    "explanation": "Centripetal force mv^2/r <= mu*mg => mu >= v^2/(rg)."
  },
  {
    "id": "q27",
    "topic": "Alternating Current",
    "question": "A step-up transformer increases:",
    "options": [
      "Current",
      "Voltage",
      "Power",
      "Frequency"
    ],
    "answer": 1,
    "explanation": "A step-up transformer increases AC voltage while decreasing current proportionally."
  },
  {
    "id": "q28",
    "topic": "Waves",
    "question": "When a sound source moves towards a stationary observer, the apparent frequency:",
    "options": [
      "Decreases",
      "Increases",
      "Remains unchanged",
      "Becomes zero"
    ],
    "answer": 1,
    "explanation": "Wavefronts compress ahead of the moving source, increasing observed frequency."
  }
];
