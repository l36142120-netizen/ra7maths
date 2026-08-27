/**
 * MCQ quiz data — ~3 questions per chapter
 */
const QUIZ_DATA = [
  {
    id: "q-rn-1",
    chapterId: 1,
    question: "According to Euclid's Division Lemma, when a positive integer a is divided by b, the remainder r satisfies:",
    options: ["0 ≤ r ≤ b", "0 ≤ r < b", "0 < r < b", "r = b − 1"],
    correct: 1,
    explanation: "Euclid's Division Lemma states a = bq + r where 0 ≤ r < b."
  },
  {
    id: "q-rn-2",
    chapterId: 1,
    question: "For two positive integers a and b, HCF(a,b) × LCM(a,b) equals:",
    options: ["a + b", "a − b", "a × b", "a ÷ b"],
    correct: 2,
    explanation: "HCF × LCM = product of the two numbers."
  },
  {
    id: "q-rn-3",
    chapterId: 1,
    question: "Which of the following is an irrational number?",
    options: ["0.25", "22/7", "√4", "√5"],
    correct: 3,
    explanation: "√5 cannot be expressed as p/q where p, q are integers and q ≠ 0."
  },
  {
    id: "q-poly-1",
    chapterId: 2,
    question: "If α and β are zeros of x² − 5x + 6, then α + β equals:",
    options: ["6", "−5", "5", "−6"],
    correct: 2,
    explanation: "Sum of zeros = −(coefficient of x)/(coefficient of x²) = −(−5)/1 = 5."
  },
  {
    id: "q-poly-2",
    chapterId: 2,
    question: "When P(x) is divided by (x − a), the remainder is:",
    options: ["P(0)", "P(a)", "P(−a)", "a"],
    correct: 1,
    explanation: "Remainder Theorem: remainder on division by (x − a) is P(a)."
  },
  {
    id: "q-poly-3",
    chapterId: 2,
    question: "If (x − 2) is a factor of P(x), then:",
    options: ["P(2) = 0", "P(0) = 2", "P(−2) = 0", "P(2) = 2"],
    correct: 0,
    explanation: "Factor Theorem: (x − a) is a factor iff P(a) = 0."
  },
  {
    id: "q-le-1",
    chapterId: 3,
    question: "Two lines a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 are parallel when:",
    options: ["a₁/a₂ = b₁/b₂ = c₁/c₂", "a₁/a₂ = b₁/b₂ ≠ c₁/c₂", "a₁/a₂ ≠ b₁/b₂", "a₁ + a₂ = 0"],
    correct: 1,
    explanation: "Parallel lines have equal ratio of x and y coefficients but different constant ratios."
  },
  {
    id: "q-le-2",
    chapterId: 3,
    question: "For equations a₁x + b₁y = c₁ and a₂x + b₂y = c₂, if a₁/a₂ = b₁/b₂ = c₁/c₂, the system is:",
    options: ["Consistent with unique solution", "Inconsistent", "Consistent with infinitely many solutions", "Has no variables"],
    correct: 2,
    explanation: "When all three ratios are equal, the lines coincide — infinitely many solutions."
  },
  {
    id: "q-le-3",
    chapterId: 3,
    question: "In cross-multiplication method, x equals:",
    options: ["(c₁b₂ − c₂b₁)/(a₁b₂ − a₂b₁)", "(a₁c₂ − a₂c₁)/(a₁b₂ − a₂b₁)", "(b₁c₂ − b₂c₁)/(a₁b₂ − a₂b₁)", "c₁/c₂"],
    correct: 0,
    explanation: "x = (c₁b₂ − c₂b₁) / (a₁b₂ − a₂b₁) using the cross-multiplication formula."
  },
  {
    id: "q-qe-1",
    chapterId: 4,
    question: "The discriminant of ax² + bx + c = 0 is:",
    options: ["b² + 4ac", "b² − 4ac", "4ac − b²", "b − 4ac"],
    correct: 1,
    explanation: "Discriminant D = b² − 4ac determines the nature of roots."
  },
  {
    id: "q-qe-2",
    chapterId: 4,
    question: "If D = 0 for a quadratic equation, the roots are:",
    options: ["Not real", "Real and distinct", "Real and equal", "Imaginary"],
    correct: 2,
    explanation: "When D = 0, the quadratic has two equal real roots."
  },
  {
    id: "q-qe-3",
    chapterId: 4,
    question: "For ax² + bx + c = 0, the sum of roots is:",
    options: ["b/a", "−b/a", "c/a", "−c/a"],
    correct: 1,
    explanation: "Sum of roots α + β = −b/a."
  },
  {
    id: "q-ap-1",
    chapterId: 5,
    question: "The nth term of an AP with first term a and common difference d is:",
    options: ["a + (n−1)d", "a + nd", "a − (n−1)d", "an + d"],
    correct: 0,
    explanation: "nth term aₙ = a + (n − 1)d."
  },
  {
    id: "q-ap-2",
    chapterId: 5,
    question: "Sum of first n terms of an AP is Sₙ =",
    options: ["n/2 [2a + (n−1)d]", "n[2a + (n−1)d]", "n/2 [a + (n−1)d]", "n(a + d)"],
    correct: 0,
    explanation: "Sₙ = n/2 × [2a + (n−1)d] or n/2 × (first term + last term)."
  },
  {
    id: "q-ap-3",
    chapterId: 5,
    question: "In an AP 3, 7, 11, 15, … the common difference is:",
    options: ["3", "4", "7", "11"],
    correct: 1,
    explanation: "d = second term − first term = 7 − 3 = 4."
  },
  {
    id: "q-tri-1",
    chapterId: 6,
    question: "Basic Proportionality Theorem (Thales) states that if a line is parallel to one side of a triangle:",
    options: ["It bisects the other two sides", "It divides the other two sides in the same ratio", "It is perpendicular to the third side", "The triangle is equilateral"],
    correct: 1,
    explanation: "BPT: A line parallel to one side divides the other two sides proportionally."
  },
  {
    id: "q-tri-2",
    chapterId: 6,
    question: "In a right triangle, the square of the hypotenuse equals:",
    options: ["Sum of other two sides", "Sum of squares of other two sides", "Product of other two sides", "Difference of squares of other two sides"],
    correct: 1,
    explanation: "Pythagoras theorem: c² = a² + b²."
  },
  {
    id: "q-tri-3",
    chapterId: 6,
    question: "Two triangles are similar by AAA criterion when:",
    options: ["All sides are equal", "All corresponding angles are equal", "One angle is equal", "Areas are equal"],
    correct: 1,
    explanation: "AAA: If corresponding angles of two triangles are equal, the triangles are similar."
  },
  {
    id: "q-cg-1",
    chapterId: 7,
    question: "Distance between points (x₁, y₁) and (x₂, y₂) is:",
    options: ["√[(x₂−x₁) + (y₂−y₁)]", "√[(x₂−x₁)² + (y₂−y₁)²]", "(x₂−x₁)² + (y₂−y₁)²", "|x₂−x₁| + |y₂−y₁|"],
    correct: 1,
    explanation: "Distance formula: d = √[(x₂−x₁)² + (y₂−y₁)²]."
  },
  {
    id: "q-cg-2",
    chapterId: 7,
    question: "Section formula (internal) for point dividing (x₁,y₁) and (x₂,y₂) in ratio m:n is:",
    options: ["((mx₁+nx₂)/(m+n), (my₁+ny₂)/(m+n))", "((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n))", "((x₁+x₂)/2, (y₁+y₂)/2)", "((mx₁−nx₂)/(m−n), (my₁−ny₂)/(m−n))"],
    correct: 1,
    explanation: "Internal section: P = ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n))."
  },
  {
    id: "q-cg-3",
    chapterId: 7,
    question: "Area of triangle with vertices (x₁,y₁), (x₂,y₂), (x₃,y₃) is:",
    options: ["½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|", "x₁ + x₂ + x₃", "½(x₁y₁ + x₂y₂ + x₃y₃)", "x₁y₂ − x₂y₁"],
    correct: 0,
    explanation: "Area = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|."
  },
  {
    id: "q-trig-1",
    chapterId: 8,
    question: "sin²θ + cos²θ equals:",
    options: ["0", "1", "2", "tan²θ"],
    correct: 1,
    explanation: "Pythagorean identity: sin²θ + cos²θ = 1."
  },
  {
    id: "q-trig-2",
    chapterId: 8,
    question: "sin(90° − θ) equals:",
    options: ["sin θ", "cos θ", "tan θ", "−sin θ"],
    correct: 1,
    explanation: "Complementary angle: sin(90° − θ) = cos θ."
  },
  {
    id: "q-trig-3",
    chapterId: 8,
    question: "The value of tan 45° is:",
    options: ["0", "1", "√3", "1/√3"],
    correct: 1,
    explanation: "tan 45° = 1 (from standard trigonometric table)."
  },
  {
    id: "q-ta-1",
    chapterId: 9,
    question: "The angle of elevation is measured:",
    options: ["From horizontal downwards", "From horizontal upwards", "From vertical", "Between two objects"],
    correct: 1,
    explanation: "Angle of elevation is the angle above the horizontal line of sight."
  },
  {
    id: "q-ta-2",
    chapterId: 9,
    question: "If height h is observed at angle θ from distance d, then h =",
    options: ["d tan θ", "d sin θ", "d cos θ", "d/ tan θ"],
    correct: 0,
    explanation: "tan θ = h/d, so height h = d tan θ."
  },
  {
    id: "q-ta-3",
    chapterId: 9,
    question: "Angle of depression equals:",
    options: ["Angle of elevation from the object", "90°", "0°", "Twice the elevation"],
    correct: 0,
    explanation: "Angle of depression from a point equals angle of elevation from the object (alternate angles)."
  },
  {
    id: "q-circ-1",
    chapterId: 10,
    question: "The tangent at any point of a circle is:",
    options: ["Parallel to the radius", "Perpendicular to the radius at the point of contact", "Equal to the radius", "Passes through the centre"],
    correct: 1,
    explanation: "Tangent ⊥ radius at the point of contact."
  },
  {
    id: "q-circ-2",
    chapterId: 10,
    question: "Tangents drawn from an external point to a circle are:",
    options: ["Unequal", "Equal in length", "Perpendicular to each other", "Parallel"],
    correct: 1,
    explanation: "Two tangents from an external point to a circle are equal in length."
  },
  {
    id: "q-circ-3",
    chapterId: 10,
    question: "If PT is tangent from external point P and O is centre, then PT =",
    options: ["√(OP² + r²)", "√(OP² − r²)", "OP − r", "OP + r"],
    correct: 1,
    explanation: "Using Pythagoras in right △OTP: PT = √(OP² − r²)."
  },
  {
    id: "q-arc-1",
    chapterId: 11,
    question: "Length of an arc subtending angle θ (in degrees) in a circle of radius r is:",
    options: ["(θ/360) × 2πr", "(θ/180) × πr", "θ × r", "2πr/θ"],
    correct: 0,
    explanation: "Arc length = (θ/360°) × 2πr."
  },
  {
    id: "q-arc-2",
    chapterId: 11,
    question: "Area of a sector with angle θ and radius r is:",
    options: ["(θ/360) × πr²", "(θ/360) × 2πr", "πr²θ", "2πr²/θ"],
    correct: 0,
    explanation: "Sector area = (θ/360°) × πr²."
  },
  {
    id: "q-arc-3",
    chapterId: 11,
    question: "Area of segment = Area of sector −",
    options: ["Area of triangle formed by radii and chord", "Area of circle", "Circumference", "Arc length"],
    correct: 0,
    explanation: "Segment area = sector area minus the triangular portion."
  },
  {
    id: "q-sav-1",
    chapterId: 12,
    question: "Volume of a cylinder with radius r and height h is:",
    options: ["πr²h", "2πrh", "πr²h/3", "4/3 πr³"],
    correct: 0,
    explanation: "Cylinder volume V = πr²h."
  },
  {
    id: "q-sav-2",
    chapterId: 12,
    question: "Volume of a cone with radius r and height h is:",
    options: ["πr²h", "1/3 πr²h", "2/3 πr²h", "πr²h/2"],
    correct: 1,
    explanation: "Cone volume V = (1/3)πr²h."
  },
  {
    id: "q-sav-3",
    chapterId: 12,
    question: "Volume of a sphere of radius r is:",
    options: ["4πr²", "4/3 πr³", "2/3 πr³", "πr³"],
    correct: 1,
    explanation: "Sphere volume V = (4/3)πr³."
  },
  {
    id: "q-stat-1",
    chapterId: 13,
    question: "Mean of grouped data (direct method) is x̄ =",
    options: ["Σfixi / Σfi", "Σfi(xi − a) / Σfi + a", "Σfiui / Σfi × h + a", "l + ((f/2 − cf)/f) × h"],
    correct: 0,
    explanation: "Direct method: mean = Σfixi / Σfi."
  },
  {
    id: "q-stat-2",
    chapterId: 13,
    question: "Empirical relationship between mean, median and mode is:",
    options: ["Mode = 2 Mean − Median", "Mode = 3 Median − 2 Mean", "Mean = 3 Mode − 2 Median", "Median = 2 Mean − Mode"],
    correct: 1,
    explanation: "Mode = 3 Median − 2 Mean (empirical relation)."
  },
  {
    id: "q-stat-3",
    chapterId: 13,
    question: "Median class is the class interval where:",
    options: ["Frequency is maximum", "Cumulative frequency reaches n/2", "Class mark is minimum", "Mean lies"],
    correct: 1,
    explanation: "Median class contains the value n/2 in cumulative frequency."
  },
  {
    id: "q-prob-1",
    chapterId: 14,
    question: "Probability of an event E is P(E) =",
    options: ["Number of unfavourable outcomes / Total outcomes", "Number of favourable outcomes / Total outcomes", "Total outcomes / Favourable outcomes", "1 − Total outcomes"],
    correct: 1,
    explanation: "P(E) = Number of favourable outcomes / Total number of outcomes."
  },
  {
    id: "q-prob-2",
    chapterId: 14,
    question: "For any event E, P(not E) equals:",
    options: ["P(E)", "1 − P(E)", "1 + P(E)", "P(E)/2"],
    correct: 1,
    explanation: "Complement rule: P(E') = 1 − P(E)."
  },
  {
    id: "q-prob-3",
    chapterId: 14,
    question: "Probability of any event lies between:",
    options: ["−1 and 1", "0 and 1 (inclusive)", "0 and 100", "1 and ∞"],
    correct: 1,
    explanation: "Probability always satisfies 0 ≤ P(E) ≤ 1."
  }
];
