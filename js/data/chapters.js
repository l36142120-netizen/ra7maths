/**
 * CBSE Class 10 Mathematics — chapters and formulas
 */
const CHAPTERS = [
  {
    id: 1,
    slug: "real-numbers",
    title: "Real Numbers",
    icon: "hash",
    summary: "Euclid's division, prime factorisation, HCF, LCM, and irrational numbers.",
    formulas: [
      {
        id: "rn-euclid-lemma",
        title: "Euclid's Division Lemma",
        latex: "a = bq + r, \\quad 0 \\leq r < b",
        plainText: "a = bq + r, where 0 ≤ r < b",
        type: "theorem",
        important: true,
        variables: [
          { symbol: "a", meaning: "Dividend (positive integer)" },
          { symbol: "b", meaning: "Divisor (positive integer)" },
          { symbol: "q", meaning: "Quotient" },
          { symbol: "r", meaning: "Remainder" }
        ],
        explanation: "Any positive integer a divided by b leaves a unique quotient q and remainder r less than b.",
        example: "17 = 5 × 3 + 2, so q = 3 and r = 2"
      },
      {
        id: "rn-euclid-algorithm",
        title: "Euclid's Division Algorithm (HCF)",
        latex: "\\text{HCF}(a,b) = \\text{HCF}(b, r)",
        plainText: "HCF(a, b) = HCF(b, r), where r is the remainder when a is divided by b",
        type: "theorem",
        important: false,
        explanation: "Repeatedly divide and take remainders until remainder is 0; the last non-zero divisor is the HCF.",
        example: "HCF(455, 42): 455 = 42×10 + 35 → HCF(42,35) → … → HCF = 7"
      },
      {
        id: "rn-fta",
        title: "Fundamental Theorem of Arithmetic",
        latex: "n = p_1^{a_1} \\cdot p_2^{a_2} \\cdots p_k^{a_k}",
        plainText: "Every composite number n can be uniquely expressed as a product of prime powers",
        type: "theorem",
        important: true,
        explanation: "Each whole number greater than 1 has one unique prime factorisation (order of primes ignored).",
        example: "360 = 2³ × 3² × 5"
      },
      {
        id: "rn-hcf-lcm-product",
        title: "HCF × LCM Product Rule",
        latex: "\\text{HCF}(a,b) \\times \\text{LCM}(a,b) = a \\times b",
        plainText: "HCF(a, b) × LCM(a, b) = a × b",
        type: "formula",
        important: true,
        variables: [
          { symbol: "a, b", meaning: "Two positive integers" }
        ],
        explanation: "For any two positive integers, the product of HCF and LCM equals the product of the numbers.",
        example: "HCF(12,18)=6, LCM(12,18)=36, and 6×36 = 12×18 = 216"
      },
      {
        id: "rn-hcf-definition",
        title: "Highest Common Factor (HCF)",
        latex: "\\text{HCF}(a,b) = \\text{largest common divisor of } a \\text{ and } b",
        plainText: "HCF(a, b) = largest positive integer dividing both a and b",
        type: "definition",
        important: false,
        explanation: "HCF is the greatest number that divides both given numbers exactly.",
        example: "HCF(24, 36) = 12"
      },
      {
        id: "rn-lcm-definition",
        title: "Lowest Common Multiple (LCM)",
        latex: "\\text{LCM}(a,b) = \\text{smallest common multiple of } a \\text{ and } b",
        plainText: "LCM(a, b) = smallest positive integer divisible by both a and b",
        type: "definition",
        important: false,
        explanation: "LCM is the smallest number that both given numbers divide into exactly.",
        example: "LCM(4, 6) = 12"
      },
      {
        id: "rn-irrational-root2",
        title: "Irrationality of √2",
        latex: "\\sqrt{2} \\text{ is irrational}",
        plainText: "√2 is irrational (cannot be written as p/q in lowest terms)",
        type: "theorem",
        important: false,
        explanation: "Proved by contradiction: assuming √2 = p/q in lowest terms leads to both p and q being even.",
        example: "√2 ≈ 1.414… is a non-terminating, non-repeating decimal"
      },
      {
        id: "rn-irrational-sum",
        title: "Sum/Difference of Rational and Irrational",
        latex: "r + s \\text{ and } r - s \\text{ are irrational if } r \\text{ is rational, } s \\text{ irrational, } r \\neq 0",
        plainText: "r ± s is irrational when r is non-zero rational and s is irrational",
        type: "theorem",
        important: false,
        explanation: "Adding or subtracting a non-zero rational from an irrational always gives an irrational.",
        example: "5 + √3 and 5 − √3 are both irrational"
      },
      {
        id: "rn-decimal-expansion",
        title: "Decimal Expansion of Rational Numbers",
        latex: "\\frac{p}{q} \\text{ (in lowest terms) has terminating decimal iff prime factors of } q \\text{ are only 2 and/or 5}",
        plainText: "p/q (lowest terms) terminates iff q has only 2 and/or 5 as prime factors",
        type: "theorem",
        important: false,
        explanation: "A rational number in simplest form terminates if the denominator's prime factors are 2, 5, or both.",
        example: "3/8 = 0.375 (terminates); 1/3 = 0.333… (repeating)"
      },
      {
        id: "rn-prime-factorisation",
        title: "Prime Factorisation Method for HCF/LCM",
        latex: "\\text{HCF} = \\prod p_i^{\\min(a_i,b_i)}, \\quad \\text{LCM} = \\prod p_i^{\\max(a_i,b_i)}",
        plainText: "HCF = product of lowest powers; LCM = product of highest powers of common primes",
        type: "formula",
        important: false,
        explanation: "Write both numbers in prime factor form; take min powers for HCF and max powers for LCM.",
        example: "24=2³×3, 36=2²×3² → HCF=2²×3=12, LCM=2³×3²=72"
      }
    ]
  },
  {
    id: 2,
    slug: "polynomials",
    title: "Polynomials",
    icon: "poly",
    summary: "Zeros of polynomials, division algorithm, remainder and factor theorems.",
    formulas: [
      {
        id: "poly-degree",
        title: "Degree of a Polynomial",
        latex: "\\deg p(x) = \\text{highest power of } x \\text{ with non-zero coefficient}",
        plainText: "Degree = highest power of x with non-zero coefficient",
        type: "definition",
        important: false,
        explanation: "The degree is the largest exponent of the variable when the polynomial is written in standard form.",
        example: "deg(3x⁴ − 2x + 7) = 4"
      },
      {
        id: "poly-zeros-quadratic",
        title: "Zeros of Quadratic Polynomial",
        latex: "\\text{If } p(x)=ax^2+bx+c \\text{ has zeros } \\alpha, \\beta: \\quad \\alpha+\\beta=-\\frac{b}{a}, \\quad \\alpha\\beta=\\frac{c}{a}",
        plainText: "For ax²+bx+c with zeros α, β: α+β = −b/a and αβ = c/a",
        type: "formula",
        important: true,
        variables: [
          { symbol: "α, β", meaning: "Zeros (roots) of the polynomial" },
          { symbol: "a, b, c", meaning: "Coefficients" }
        ],
        explanation: "Sum and product of zeros of a quadratic are directly related to its coefficients.",
        example: "For x²−5x+6: α+β=5, αβ=6"
      },
      {
        id: "poly-zeros-cubic-relation",
        title: "Zeros of Cubic Polynomial",
        latex: "\\alpha+\\beta+\\gamma=-\\frac{b}{a}, \\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=\\frac{c}{a}, \\quad \\alpha\\beta\\gamma=-\\frac{d}{a}",
        plainText: "For ax³+bx²+cx+d: sum of zeros = −b/a, sum of products of pairs = c/a, product = −d/a",
        type: "formula",
        important: false,
        explanation: "For a cubic ax³+bx²+cx+d, the three zeros satisfy these symmetric relations with coefficients.",
        example: "For x³−6x²+11x−6, sum of zeros = 6"
      },
      {
        id: "poly-division-algorithm",
        title: "Polynomial Division Algorithm",
        latex: "p(x) = g(x) \\cdot q(x) + r(x), \\quad \\deg r < \\deg g \\text{ or } r(x)=0",
        plainText: "p(x) = g(x)·q(x) + r(x), where degree of r < degree of g or r = 0",
        type: "theorem",
        important: false,
        explanation: "Dividing polynomial p(x) by g(x) gives a unique quotient q(x) and remainder r(x).",
        example: "x³+2x²−x+1 = (x−1)(x²+3x+2) + 3"
      },
      {
        id: "poly-remainder-theorem",
        title: "Remainder Theorem",
        latex: "p(a) = \\text{remainder when } p(x) \\text{ is divided by } (x-a)",
        plainText: "p(a) = remainder when p(x) is divided by (x − a)",
        type: "theorem",
        important: true,
        explanation: "Substituting x = a into p(x) directly gives the remainder upon division by (x − a).",
        example: "Remainder when p(x)=x³−2x+1 is divided by (x−2): p(2)=8−4+1=5"
      },
      {
        id: "poly-factor-theorem",
        title: "Factor Theorem",
        latex: "(x-a) \\text{ is a factor of } p(x) \\iff p(a)=0",
        plainText: "(x − a) is a factor of p(x) if and only if p(a) = 0",
        type: "theorem",
        important: true,
        explanation: "If p(a)=0, then (x−a) divides p(x) exactly; conversely, a factor gives a zero at x=a.",
        example: "Since p(1)=0, (x−1) is a factor of p(x)"
      },
      {
        id: "poly-linear-factor",
        title: "Number of Zeroes vs Degree",
        latex: "\\text{A polynomial of degree } n \\text{ has at most } n \\text{ zeroes}",
        plainText: "A polynomial of degree n has at most n zeroes",
        type: "theorem",
        important: false,
        explanation: "The graph of a degree-n polynomial can cut the x-axis at most n times.",
        example: "A cubic can have 1, 2, or 3 zeroes, never more than 3"
      },
      {
        id: "poly-sum-zeros-cubic",
        title: "Sum of Zeroes (Cubic)",
        latex: "\\alpha+\\beta+\\gamma=-\\frac{b}{a}",
        plainText: "Sum of zeroes of ax³+bx²+cx+d = −b/a",
        type: "formula",
        important: false,
        explanation: "The sum of all three zeroes of a cubic equals minus the x² coefficient divided by the leading coefficient.",
        example: "For 2x³−3x²+x−5, sum of zeroes = −(−3)/2 = 3/2"
      },
      {
        id: "poly-product-zeros-cubic",
        title: "Product of Zeroes (Cubic)",
        latex: "\\alpha\\beta\\gamma=-\\frac{d}{a}",
        plainText: "Product of zeroes of ax³+bx²+cx+d = −d/a",
        type: "formula",
        important: false,
        explanation: "The product of all three zeroes equals minus the constant term divided by the leading coefficient.",
        example: "For x³−6x²+11x−6, product of zeroes = −(−6)/1 = 6"
      },
      {
        id: "poly-graph-zeros",
        title: "Geometric Meaning of Zeroes",
        latex: "\\text{Zero of } p(x) \\iff \\text{graph of } y=p(x) \\text{ meets x-axis at that point}",
        plainText: "Zero of p(x) ⟺ graph of y = p(x) meets x-axis at that x-value",
        type: "definition",
        important: false,
        explanation: "Zeroes are the x-coordinates where the polynomial's graph intersects the x-axis.",
        example: "If p(3)=0, the graph passes through (3, 0)"
      }
    ]
  },
  {
    id: 3,
    slug: "linear-equations",
    title: "Pair of Linear Equations",
    icon: "linear",
    summary: "Consistent and inconsistent systems, substitution, elimination, and cross-multiplication.",
    formulas: [
      {
        id: "le-general-form",
        title: "General Form of Pair of Linear Equations",
        latex: "a_1x+b_1y+c_1=0, \\quad a_2x+b_2y+c_2=0",
        plainText: "a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0",
        type: "definition",
        important: false,
        explanation: "Any pair of linear equations in two variables can be written in this standard form.",
        example: "2x + 3y − 6 = 0 and 4x − y + 5 = 0"
      },
      {
        id: "le-consistent-unique",
        title: "Consistent — Unique Solution",
        latex: "\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}",
        plainText: "a₁/a₂ ≠ b₁/b₂ → lines intersect at one point (unique solution)",
        type: "theorem",
        important: false,
        explanation: "When the ratios of x and y coefficients differ, the lines are not parallel and meet at exactly one point.",
        example: "2/4 ≠ 3/(−1) → unique solution"
      },
      {
        id: "le-consistent-infinite",
        title: "Consistent — Infinitely Many Solutions",
        latex: "\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2}",
        plainText: "a₁/a₂ = b₁/b₂ = c₁/c₂ → coincident lines (infinitely many solutions)",
        type: "theorem",
        important: false,
        explanation: "When all three coefficient ratios are equal, the two equations represent the same line.",
        example: "x+y=2 and 2x+2y=4 are the same line"
      },
      {
        id: "le-inconsistent",
        title: "Inconsistent — No Solution",
        latex: "\\frac{a_1}{a_2}=\\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}",
        plainText: "a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → parallel lines (no solution)",
        type: "theorem",
        important: false,
        explanation: "Parallel lines have equal slope but different intercepts, so they never intersect.",
        example: "x+y=1 and 2x+2y=5 have no common solution"
      },
      {
        id: "le-graphical-intersection",
        title: "Graphical Method",
        latex: "\\text{Solution} = \\text{coordinates of intersection of the two lines}",
        plainText: "Solution = (x, y) where the two lines intersect on a graph",
        type: "definition",
        important: false,
        explanation: "Plot both lines; the point where they cross gives the solution to the pair of equations.",
        example: "Lines y=2x and y=−x+3 meet at (1, 2)"
      },
      {
        id: "le-substitution-method",
        title: "Substitution Method",
        latex: "\\text{Express one variable from one equation and substitute into the other}",
        plainText: "Express one variable from one equation and substitute into the other",
        type: "formula",
        important: true,
        explanation: "Solve one equation for x or y, then plug that expression into the second equation.",
        example: "From x+y=5 get y=5−x; substitute into 2x−y=1"
      },
      {
        id: "le-elimination-method",
        title: "Elimination Method",
        latex: "\\text{Make coefficients of one variable equal, then add or subtract equations}",
        plainText: "Make coefficients of one variable equal, then add or subtract the equations",
        type: "formula",
        important: false,
        explanation: "Multiply equations so one variable has equal (or opposite) coefficients, then eliminate it.",
        example: "Multiply first equation by 2 and subtract to eliminate x"
      },
      {
        id: "le-cross-multiplication",
        title: "Cross-Multiplication Method",
        latex: "\\frac{x}{b_1c_2-b_2c_1}=\\frac{y}{c_1a_2-c_2a_1}=\\frac{1}{a_1b_2-a_2b_1}",
        plainText: "x/(b₁c₂−b₂c₁) = y/(c₁a₂−c₂a₁) = 1/(a₁b₂−a₂b₁)",
        type: "formula",
        important: true,
        explanation: "A quick formula to find x and y directly when the denominator (a₁b₂−a₂b₁) is non-zero.",
        example: "For x+y−5=0 and 2x−y−1=0, x = (−5·(−1)−(−1)·1)/(1·(−1)−2·1) = 2"
      },
      {
        id: "le-ratio-test",
        title: "Ratio Test Summary",
        latex: "\\text{Compare } \\frac{a_1}{a_2}, \\frac{b_1}{b_2}, \\frac{c_1}{c_2} \\text{ to classify the system}",
        plainText: "Compare a₁/a₂, b₁/b₂, c₁/c₂ to determine unique, infinite, or no solution",
        type: "definition",
        important: false,
        explanation: "Before solving algebraically, compare coefficient ratios to know what type of solution to expect.",
        example: "Equal x and y ratios but different constant ratio → no solution"
      },
      {
        id: "le-word-problems",
        title: "Forming Linear Equations from Word Problems",
        latex: "\\text{Translate conditions into two equations in two unknowns}",
        plainText: "Translate word-problem conditions into two equations in two unknowns",
        type: "definition",
        important: false,
        explanation: "Define variables for unknown quantities, then write two independent linear relations from the given data.",
        example: "If x and y are two numbers with sum 50 and difference 10: x+y=50, x−y=10"
      }
    ]
  },
  {
    id: 4,
    slug: "quadratic-equations",
    title: "Quadratic Equations",
    icon: "quad",
    summary: "Standard form, discriminant, nature of roots, quadratic formula, and sum/product of roots.",
    formulas: [
      {
        id: "qe-standard-form",
        title: "Standard Form of Quadratic Equation",
        latex: "ax^2+bx+c=0, \\quad a \\neq 0",
        plainText: "ax² + bx + c = 0, where a ≠ 0",
        type: "definition",
        important: true,
        variables: [
          { symbol: "a", meaning: "Coefficient of x² (a ≠ 0)" },
          { symbol: "b", meaning: "Coefficient of x" },
          { symbol: "c", meaning: "Constant term" }
        ],
        explanation: "Any quadratic equation must be written with zero on one side and a non-zero leading coefficient.",
        example: "2x² − 3x + 1 = 0"
      },
      {
        id: "qe-discriminant",
        title: "Discriminant",
        latex: "D = b^2 - 4ac",
        plainText: "D = b² − 4ac",
        type: "formula",
        important: true,
        explanation: "The discriminant D tells whether roots are real and distinct, equal, or not real.",
        example: "For x²−4x+4=0: D=16−16=0"
      },
      {
        id: "qe-quadratic-formula",
        title: "Quadratic Formula",
        latex: "x=\\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}",
        plainText: "x = (−b ± √(b²−4ac)) / 2a",
        type: "formula",
        important: true,
        explanation: "This formula gives both roots of any quadratic equation directly from a, b, and c.",
        example: "For x²−5x+6=0: x = (5±1)/2 → x=3 or x=2"
      },
      {
        id: "qe-nature-roots",
        title: "Nature of Roots",
        latex: "D>0 \\Rightarrow \\text{two distinct real roots}; \\; D=0 \\Rightarrow \\text{two equal real roots}; \\; D<0 \\Rightarrow \\text{no real roots}",
        plainText: "D > 0: two distinct real roots; D = 0: two equal real roots; D < 0: no real roots",
        type: "theorem",
        important: true,
        explanation: "Compare D with zero before solving to know the type of roots without finding exact values.",
        example: "x²+x+1=0 has D=−3<0, so no real roots"
      },
      {
        id: "qe-sum-product-roots",
        title: "Sum and Product of Roots",
        latex: "\\alpha+\\beta=-\\frac{b}{a}, \\quad \\alpha\\beta=\\frac{c}{a}",
        plainText: "α + β = −b/a and αβ = c/a",
        type: "formula",
        important: true,
        variables: [
          { symbol: "α, β", meaning: "Roots of ax²+bx+c=0" }
        ],
        explanation: "Vieta's relations link the roots to coefficients without actually solving the equation.",
        example: "For x²−7x+10=0: sum=7, product=10"
      },
      {
        id: "qe-factorisation-method",
        title: "Factorisation Method",
        latex: "ax^2+bx+c=(px+q)(rx+s) \\Rightarrow \\text{roots from } px+q=0, \\; rx+s=0",
        plainText: "Factor ax²+bx+c into (px+q)(rx+s); roots from px+q=0 and rx+s=0",
        type: "formula",
        important: false,
        explanation: "Split the middle term or use grouping to write the quadratic as a product of two linear factors.",
        example: "x²−5x+6 = (x−2)(x−3) → x=2, x=3"
      },
      {
        id: "qe-completing-square",
        title: "Completing the Square",
        latex: "x^2+bx+\\left(\\frac{b}{2}\\right)^2=\\left(x+\\frac{b}{2}\\right)^2",
        plainText: "x² + bx + (b/2)² = (x + b/2)²",
        type: "identity",
        important: false,
        explanation: "Add and subtract (b/2)² to convert a quadratic trinomial into a perfect square plus a constant.",
        example: "x²+6x+5 = (x+3)²−4"
      },
      {
        id: "qe-zero-product",
        title: "Zero-Product Property",
        latex: "AB=0 \\Rightarrow A=0 \\text{ or } B=0",
        plainText: "If AB = 0, then A = 0 or B = 0",
        type: "theorem",
        important: false,
        explanation: "After factorising, set each linear factor equal to zero to find individual roots.",
        example: "(x−4)(2x+1)=0 → x=4 or x=−1/2"
      },
      {
        id: "qe-perfect-square",
        title: "Perfect Square Trinomial",
        latex: "a^2+2ab+b^2=(a+b)^2, \\quad a^2-2ab+b^2=(a-b)^2",
        plainText: "a²+2ab+b²=(a+b)² and a²−2ab+b²=(a−b)²",
        type: "identity",
        important: false,
        explanation: "Recognising perfect squares helps factorise quadratics quickly when D is a perfect square.",
        example: "x²+10x+25 = (x+5)²"
      },
      {
        id: "qe-word-problems",
        title: "Forming Quadratic from Word Problems",
        latex: "\\text{Translate conditions into } ax^2+bx+c=0",
        plainText: "Translate word-problem conditions into ax²+bx+c=0",
        type: "definition",
        important: false,
        explanation: "Define a variable, express the given relationship, and rearrange to standard quadratic form.",
        example: "Area of rectangle with perimeter 20: x(10−x)=21 → x²−10x+21=0"
      }
    ]
  },
  {
    id: 5,
    slug: "arithmetic-progressions",
    title: "Arithmetic Progressions",
    icon: "ap",
    summary: "nth term, sum of n terms, and properties of AP.",
    formulas: [
      {
        id: "ap-definition",
        title: "Definition of AP",
        latex: "a, \\; a+d, \\; a+2d, \\; a+3d, \\; \\ldots",
        plainText: "a, a+d, a+2d, a+3d, … (each term differs by constant d)",
        type: "definition",
        important: false,
        variables: [
          { symbol: "a", meaning: "First term" },
          { symbol: "d", meaning: "Common difference" }
        ],
        explanation: "An AP is a sequence where each term after the first is obtained by adding a fixed number d.",
        example: "3, 7, 11, 15, … with a=3, d=4"
      },
      {
        id: "ap-nth-term",
        title: "nth Term of an AP",
        latex: "a_n = a + (n-1)d",
        plainText: "aₙ = a + (n−1)d",
        type: "formula",
        important: true,
        explanation: "The nth term equals the first term plus (n−1) times the common difference.",
        example: "For a=5, d=3: a₁₀ = 5 + 9×3 = 32"
      },
      {
        id: "ap-common-difference",
        title: "Common Difference",
        latex: "d = a_{n+1} - a_n",
        plainText: "d = aₙ₊₁ − aₙ (constant for all consecutive terms)",
        type: "definition",
        important: true,
        explanation: "Subtract any term from the next term; the result is always the same d in an AP.",
        example: "In 10, 7, 4, 1, …: d = 7−10 = −3"
      },
      {
        id: "ap-sum-n-terms",
        title: "Sum of First n Terms",
        latex: "S_n = \\frac{n}{2}[2a+(n-1)d] = \\frac{n}{2}(a+a_n)",
        plainText: "Sₙ = n/2 × [2a+(n−1)d] = n/2 × (a+aₙ)",
        type: "formula",
        important: true,
        explanation: "Sum of n terms equals half of n times the sum of first and last terms.",
        example: "Sum of first 10 terms with a=2, d=3: S₁₀ = 5×(4+29)=165"
      },
      {
        id: "ap-sum-first-last",
        title: "Sum Using First and Last Term",
        latex: "S_n = \\frac{n}{2}(a+l)",
        plainText: "Sₙ = n/2 × (a + l), where l is the last term",
        type: "formula",
        important: false,
        variables: [
          { symbol: "l", meaning: "Last term (l = aₙ)" }
        ],
        explanation: "When you know the first and last terms, average them and multiply by n.",
        example: "Sum of 1 to 100: S₁₀₀ = 50×(1+100)=5050"
      },
      {
        id: "ap-sum-odd-n",
        title: "Sum of First n Odd Numbers",
        latex: "1+3+5+\\cdots+(2n-1)=n^2",
        plainText: "1 + 3 + 5 + … + (2n−1) = n²",
        type: "formula",
        important: false,
        explanation: "The first n odd numbers form an AP with a=1, d=2, and their sum is n².",
        example: "1+3+5+7 = 4² = 16"
      },
      {
        id: "ap-middle-term",
        title: "Middle Term Property (3 terms in AP)",
        latex: "\\text{If } a, b, c \\text{ are in AP, then } b=\\frac{a+c}{2}",
        plainText: "If a, b, c are in AP, then b = (a+c)/2",
        type: "theorem",
        important: false,
        explanation: "The middle term of three numbers in AP is the arithmetic mean of the other two.",
        example: "If a=4 and c=10, then b=7"
      },
      {
        id: "ap-three-numbers",
        title: "Three Numbers in AP",
        latex: "a-d, \\; a, \\; a+d",
        plainText: "Three numbers in AP can be written as a−d, a, a+d",
        type: "definition",
        important: false,
        explanation: "Represent three terms in AP with middle term a and common difference d for easier equations.",
        example: "x−2, x, x+2 are in AP with d=2"
      },
      {
        id: "ap-properties",
        title: "Property: aₙ as Mean of Equidistant Terms",
        latex: "a_m = \\frac{a_{m-k}+a_{m+k}}{2}",
        plainText: "aₘ = (aₘ₋ₖ + aₘ₊ₖ)/2 for any valid k",
        type: "theorem",
        important: false,
        explanation: "Any term of an AP equals the average of terms equidistant from it on both sides.",
        example: "In AP 2,5,8,11,14: a₃=8 = (2+14)/2"
      },
      {
        id: "ap-word-problems",
        title: "Forming AP from Word Problems",
        latex: "\\text{Identify } a, d, n \\text{ and use } a_n \\text{ or } S_n \\text{ as needed}",
        plainText: "Identify a, d, n and apply aₙ or Sₙ formula as needed",
        type: "definition",
        important: false,
        explanation: "Read the problem to find which terms are known, then choose the nth-term or sum formula.",
        example: "Salary increases by ₹500 each year → d=500"
      }
    ]
  },
  {
    id: 6,
    slug: "triangles",
    title: "Triangles",
    icon: "triangle",
    summary: "BPT, similarity criteria, area ratio, and Pythagoras theorem.",
    formulas: [
      {
        id: "tri-bpt",
        title: "Basic Proportionality Theorem (BPT)",
        latex: "\\text{If a line parallel to one side of } \\triangle ABC \\text{ cuts other two sides, then } \\frac{AD}{DB}=\\frac{AE}{EC}",
        plainText: "If DE ∥ BC in △ABC, then AD/DB = AE/EC",
        type: "theorem",
        important: true,
        explanation: "A line parallel to the base divides the other two sides in the same ratio (Thales' theorem).",
        example: "If AD:DB = 2:3, then AE:EC = 2:3"
      },
      {
        id: "tri-aaa-similarity",
        title: "AAA Similarity Criterion",
        latex: "\\angle A=\\angle D, \\; \\angle B=\\angle E \\Rightarrow \\triangle ABC \\sim \\triangle DEF",
        plainText: "If two angles of one triangle equal two angles of another, the triangles are similar",
        type: "theorem",
        important: true,
        explanation: "When two angles match, the third automatically matches, so the triangles are similar.",
        example: "Both triangles have angles 30°, 60°, 90° → similar"
      },
      {
        id: "tri-sss-similarity",
        title: "SSS Similarity Criterion",
        latex: "\\frac{AB}{DE}=\\frac{BC}{EF}=\\frac{CA}{FD} \\Rightarrow \\triangle ABC \\sim \\triangle DEF",
        plainText: "If all three sides are proportional, the triangles are similar",
        type: "theorem",
        important: false,
        explanation: "Proportional sides force equal corresponding angles, hence similarity.",
        example: "Sides 3,4,5 and 6,8,10 are in ratio 1:2 → similar"
      },
      {
        id: "tri-sas-similarity",
        title: "SAS Similarity Criterion",
        latex: "\\frac{AB}{DE}=\\frac{AC}{DF} \\text{ and } \\angle A=\\angle D \\Rightarrow \\triangle ABC \\sim \\triangle DEF",
        plainText: "If one angle is equal and the including sides are proportional, triangles are similar",
        type: "theorem",
        important: false,
        explanation: "Two sides proportional with the included angle equal is enough for similarity.",
        example: "AB/DE = AC/DF and ∠A = ∠D → △ABC ~ △DEF"
      },
      {
        id: "tri-area-ratio",
        title: "Ratio of Areas of Similar Triangles",
        latex: "\\frac{\\text{Area}(\\triangle ABC)}{\\text{Area}(\\triangle DEF)}=\\left(\\frac{AB}{DE}\\right)^2",
        plainText: "Area(△ABC)/Area(△DEF) = (AB/DE)²",
        type: "theorem",
        important: true,
        explanation: "Areas of similar triangles are in the ratio of the square of corresponding sides.",
        example: "If sides are in ratio 2:3, areas are in ratio 4:9"
      },
      {
        id: "tri-pythagoras",
        title: "Pythagoras Theorem",
        latex: "\\text{In right } \\triangle ABC \\text{ with } \\angle B=90°: \\; AC^2=AB^2+BC^2",
        plainText: "In right triangle with right angle at B: AC² = AB² + BC²",
        type: "theorem",
        important: true,
        explanation: "In a right triangle, the square of the hypotenuse equals the sum of squares of the other two sides.",
        example: "If AB=3, BC=4, then AC=5"
      },
      {
        id: "tri-converse-pythagoras",
        title: "Converse of Pythagoras Theorem",
        latex: "AC^2=AB^2+BC^2 \\Rightarrow \\angle B=90°",
        plainText: "If AC² = AB² + BC², then ∠B = 90°",
        type: "theorem",
        important: false,
        explanation: "If the sides satisfy the Pythagorean relation, the triangle must be right-angled.",
        example: "Sides 5, 12, 13 satisfy 169=25+144 → right triangle"
      },
      {
        id: "tri-angle-sum",
        title: "Angle Sum Property",
        latex: "\\angle A+\\angle B+\\angle C=180°",
        plainText: "∠A + ∠B + ∠C = 180°",
        type: "theorem",
        important: false,
        explanation: "The three interior angles of any triangle always add up to 180°.",
        example: "If two angles are 50° and 70°, the third is 60°"
      },
      {
        id: "tri-exterior-angle",
        title: "Exterior Angle Property",
        latex: "\\text{Exterior angle} = \\text{sum of two opposite interior angles}",
        plainText: "An exterior angle equals the sum of the two remote interior angles",
        type: "theorem",
        important: false,
        explanation: "An exterior angle of a triangle equals the sum of the two non-adjacent interior angles.",
        example: "If interior angles are 40° and 60°, exterior angle = 100°"
      },
      {
        id: "tri-basic-proportionality-converse",
        title: "Converse of BPT",
        latex: "\\frac{AD}{DB}=\\frac{AE}{EC} \\Rightarrow DE \\parallel BC",
        plainText: "If AD/DB = AE/EC, then DE is parallel to BC",
        type: "theorem",
        important: false,
        explanation: "If a line divides two sides of a triangle in the same ratio, it must be parallel to the third side.",
        example: "Equal ratios on AB and AC imply DE ∥ BC"
      }
    ]
  },
  {
    id: 7,
    slug: "coordinate-geometry",
    title: "Coordinate Geometry",
    icon: "coord",
    summary: "Distance formula, section formula, and area of triangle.",
    formulas: [
      {
        id: "cg-distance-formula",
        title: "Distance Formula",
        latex: "d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}",
        plainText: "d = √((x₂−x₁)² + (y₂−y₁)²)",
        type: "formula",
        important: true,
        explanation: "Distance between two points uses the Pythagorean theorem on their coordinate differences.",
        example: "Distance between (1,2) and (4,6) = √(9+16) = 5"
      },
      {
        id: "cg-distance-origin",
        title: "Distance from Origin",
        latex: "OP=\\sqrt{x^2+y^2}",
        plainText: "OP = √(x² + y²) for point P(x, y)",
        type: "formula",
        important: false,
        explanation: "Special case of the distance formula when one point is the origin (0, 0).",
        example: "Distance of (3,4) from origin = √(9+16) = 5"
      },
      {
        id: "cg-section-formula",
        title: "Section Formula (Internal Division)",
        latex: "P\\left(\\frac{mx_2+nx_1}{m+n},\\;\\frac{my_2+ny_1}{m+n}\\right)",
        plainText: "P = ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)) divides AB internally in ratio m:n",
        type: "formula",
        important: true,
        variables: [
          { symbol: "m:n", meaning: "Ratio in which P divides segment AB internally" }
        ],
        explanation: "Find coordinates of a point dividing a line segment in a given ratio m:n internally.",
        example: "Midpoint is section formula with m=n=1"
      },
      {
        id: "cg-midpoint-formula",
        title: "Midpoint Formula",
        latex: "M\\left(\\frac{x_1+x_2}{2},\\;\\frac{y_1+y_2}{2}\\right)",
        plainText: "M = ((x₁+x₂)/2, (y₁+y₂)/2)",
        type: "formula",
        important: false,
        explanation: "The midpoint is the average of the x-coordinates and the average of the y-coordinates.",
        example: "Midpoint of (2,4) and (6,8) is (4,6)"
      },
      {
        id: "cg-area-triangle",
        title: "Area of Triangle (Coordinates)",
        latex: "\\text{Area}=\\frac{1}{2}|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)|",
        plainText: "Area = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|",
        type: "formula",
        important: true,
        explanation: "Shoelace formula gives the area of a triangle when three vertices are known as coordinates.",
        example: "Vertices (0,0), (4,0), (0,3) → Area = 6 sq units"
      },
      {
        id: "cg-collinearity",
        title: "Collinearity Condition",
        latex: "\\text{Area}=0 \\Rightarrow \\text{three points are collinear}",
        plainText: "If area of triangle formed by three points is 0, they are collinear",
        type: "theorem",
        important: false,
        explanation: "Three points lie on the same straight line if and only if the triangle area is zero.",
        example: "(1,1), (2,2), (3,3) are collinear"
      },
      {
        id: "cg-centroid",
        title: "Centroid of Triangle",
        latex: "G\\left(\\frac{x_1+x_2+x_3}{3},\\;\\frac{y_1+y_2+y_3}{3}\\right)",
        plainText: "G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)",
        type: "formula",
        important: false,
        explanation: "Centroid is the average of the three vertex coordinates; it divides medians in ratio 2:1.",
        example: "Centroid of (0,0), (6,0), (0,9) is (2,3)"
      },
      {
        id: "cg-slope",
        title: "Slope of a Line",
        latex: "m=\\frac{y_2-y_1}{x_2-x_1}",
        plainText: "m = (y₂−y₁)/(x₂−x₁)",
        type: "formula",
        important: false,
        explanation: "Slope measures steepness: change in y divided by change in x between two points.",
        example: "Slope between (1,2) and (3,8) = 6/2 = 3"
      },
      {
        id: "cg-parallel-lines",
        title: "Parallel Lines (Slope)",
        latex: "m_1=m_2 \\Rightarrow \\text{lines are parallel}",
        plainText: "Equal slopes → parallel lines",
        type: "theorem",
        important: false,
        explanation: "Two non-vertical lines are parallel if and only if they have the same slope.",
        example: "Lines with slopes 2 and 2 are parallel"
      },
      {
        id: "cg-perpendicular-lines",
        title: "Perpendicular Lines (Slope)",
        latex: "m_1 \\cdot m_2=-1 \\Rightarrow \\text{lines are perpendicular}",
        plainText: "m₁ × m₂ = −1 → perpendicular lines",
        type: "theorem",
        important: false,
        explanation: "Product of slopes of perpendicular lines is −1 (when neither line is vertical).",
        example: "Slopes 2 and −1/2 are perpendicular"
      }
    ]
  },
  {
    id: 8,
    slug: "trigonometry",
    title: "Introduction to Trigonometry",
    icon: "trig",
    summary: "Trigonometric ratios, complementary angles, identities, and standard values.",
    formulas: [
      {
        id: "trig-sin-ratio",
        title: "Sine Ratio",
        latex: "\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}",
        plainText: "sin θ = opposite/hypotenuse",
        type: "definition",
        important: false,
        explanation: "In a right triangle, sine of angle θ is the ratio of the side opposite θ to the hypotenuse.",
        example: "If opposite=3, hypotenuse=5, then sin θ = 3/5"
      },
      {
        id: "trig-cos-ratio",
        title: "Cosine Ratio",
        latex: "\\cos\\theta=\\frac{\\text{adjacent}}{\\text{hypotenuse}}",
        plainText: "cos θ = adjacent/hypotenuse",
        type: "definition",
        important: false,
        explanation: "Cosine is the ratio of the side adjacent to angle θ to the hypotenuse.",
        example: "If adjacent=4, hypotenuse=5, then cos θ = 4/5"
      },
      {
        id: "trig-tan-ratio",
        title: "Tangent Ratio",
        latex: "\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}=\\frac{\\sin\\theta}{\\cos\\theta}",
        plainText: "tan θ = opposite/adjacent = sin θ/cos θ",
        type: "definition",
        important: false,
        explanation: "Tangent compares opposite and adjacent sides, or can be written as sin/cos.",
        example: "tan 45° = 1"
      },
      {
        id: "trig-reciprocal-ratios",
        title: "Reciprocal Ratios",
        latex: "\\csc\\theta=\\frac{1}{\\sin\\theta}, \\; \\sec\\theta=\\frac{1}{\\cos\\theta}, \\; \\cot\\theta=\\frac{1}{\\tan\\theta}",
        plainText: "cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ",
        type: "definition",
        important: false,
        explanation: "Cosecant, secant, and cotangent are reciprocals of sine, cosine, and tangent respectively.",
        example: "If sin θ = 3/5, then cosec θ = 5/3"
      },
      {
        id: "trig-pythagorean-identity",
        title: "Pythagorean Identity",
        latex: "\\sin^2\\theta+\\cos^2\\theta=1",
        plainText: "sin²θ + cos²θ = 1",
        type: "identity",
        important: true,
        explanation: "The most fundamental trig identity, derived from the Pythagorean theorem.",
        example: "If sin θ = 3/5, then cos θ = 4/5"
      },
      {
        id: "trig-complementary",
        title: "Complementary Angle Relations",
        latex: "\\sin(90°-\\theta)=\\cos\\theta, \\quad \\cos(90°-\\theta)=\\sin\\theta, \\quad \\tan(90°-\\theta)=\\cot\\theta",
        plainText: "sin(90°−θ)=cos θ, cos(90°−θ)=sin θ, tan(90°−θ)=cot θ",
        type: "identity",
        important: true,
        explanation: "Trigonometric ratios of complementary angles are related by swapping sin/cos and tan/cot.",
        example: "sin 60° = cos 30° = √3/2"
      },
      {
        id: "trig-standard-angles",
        title: "Standard Angle Values",
        latex: "\\sin 30°=\\frac{1}{2}, \\; \\sin 45°=\\frac{1}{\\sqrt{2}}, \\; \\sin 60°=\\frac{\\sqrt{3}}{2}, \\; \\sin 90°=1",
        plainText: "sin 30°=1/2, sin 45°=1/√2, sin 60°=√3/2, sin 90°=1",
        type: "formula",
        important: true,
        explanation: "Memorise sin values at 0°, 30°, 45°, 60°, 90°; cos and tan follow from these.",
        example: "cos 60° = sin 30° = 1/2"
      },
      {
        id: "trig-tan-identity",
        title: "Tan Identity",
        latex: "1+\\tan^2\\theta=\\sec^2\\theta",
        plainText: "1 + tan²θ = sec²θ",
        type: "identity",
        important: false,
        explanation: "Divide sin²+cos²=1 by cos²θ to get this second Pythagorean-type identity.",
        example: "If tan θ = 3/4, then sec²θ = 1 + 9/16 = 25/16"
      },
      {
        id: "trig-sec-cot-identities",
        title: "Cot and Cosec Identities",
        latex: "1+\\cot^2\\theta=\\csc^2\\theta",
        plainText: "1 + cot²θ = cosec²θ",
        type: "identity",
        important: false,
        explanation: "Divide sin²+cos²=1 by sin²θ to relate cotangent and cosecant.",
        example: "If cot θ = 1, then cosec²θ = 2"
      },
      {
        id: "trig-trigonometric-ratios-table",
        title: "Values at 0° and 90°",
        latex: "\\sin 0°=0, \\; \\cos 0°=1, \\; \\tan 0°=0; \\quad \\sin 90°=1, \\; \\cos 90°=0",
        plainText: "sin 0°=0, cos 0°=1, tan 0°=0; sin 90°=1, cos 90°=0 (tan 90° undefined)",
        type: "formula",
        important: false,
        explanation: "Boundary values at 0° and 90° are frequently used; tan 90° is undefined.",
        example: "At θ=0°, the opposite side is 0 so sin 0°=0"
      }
    ]
  },
  {
    id: 9,
    slug: "trigonometry-applications",
    title: "Applications of Trigonometry",
    icon: "trig-app",
    summary: "Angle of elevation and depression, height and distance problems.",
    formulas: [
      {
        id: "trig-app-height-distance",
        title: "Height and Distance (General)",
        latex: "h=d\\tan\\theta \\text{ or } h=\\frac{d}{\\tan\\theta} \\text{ depending on setup}",
        plainText: "Height h = d tan θ (or rearrange based on which angle and side are known)",
        type: "formula",
        important: true,
        variables: [
          { symbol: "h", meaning: "Height to be found" },
          { symbol: "d", meaning: "Horizontal distance" },
          { symbol: "θ", meaning: "Angle of elevation or depression" }
        ],
        explanation: "Use the appropriate trig ratio to relate height, horizontal distance, and the given angle.",
        example: "If d=10 m and θ=30°, h=10 tan 30° = 10/√3 m"
      },
      {
        id: "trig-app-angle-elevation",
        title: "Angle of Elevation",
        latex: "\\text{Angle of elevation} = \\angle \\text{ between horizontal and line of sight (upward)}",
        plainText: "Angle of elevation = angle from horizontal up to the line of sight",
        type: "definition",
        important: false,
        explanation: "When you look up at an object, the angle above the horizontal is the angle of elevation.",
        example: "Looking at the top of a tower from ground level"
      },
      {
        id: "trig-app-angle-depression",
        title: "Angle of Depression",
        latex: "\\text{Angle of depression} = \\angle \\text{ between horizontal and line of sight (downward)}",
        plainText: "Angle of depression = angle from horizontal down to the line of sight",
        type: "definition",
        important: false,
        explanation: "When looking down from a higher point, the angle below the horizontal is the angle of depression.",
        example: "From a cliff top looking at a boat below"
      },
      {
        id: "trig-app-line-of-sight",
        title: "Line of Sight",
        latex: "\\text{Line of sight} = \\text{straight line from observer's eye to the object}",
        plainText: "Line of sight = straight line from observer's eye to the object",
        type: "definition",
        important: false,
        explanation: "The line of sight is the hypotenuse in the right triangle formed in height-distance problems.",
        example: "Eye to top of building forms the line of sight"
      },
      {
        id: "trig-app-shadow-problems",
        title: "Shadow Length Formula",
        latex: "\\text{Shadow length}=\\frac{\\text{height}}{\\tan(\\text{angle of elevation of sun})}",
        plainText: "Shadow length = height / tan(angle of elevation of sun)",
        type: "formula",
        important: false,
        explanation: "The sun's angle of elevation, object height, and shadow length form a right triangle.",
        example: "A 10 m pole with sun at 45° casts a 10 m shadow"
      },
      {
        id: "trig-app-two-towers",
        title: "Two Angles of Observation",
        latex: "\\text{Use two right triangles sharing a common side to form equations in } h",
        plainText: "Use two right triangles sharing a common side to set up equations for height",
        type: "formula",
        important: false,
        explanation: "When two angles are observed from different points, write tan relations and eliminate distance.",
        example: "Angles 30° and 60° from two points on the same line"
      },
      {
        id: "trig-app-ladder-wall",
        title: "Ladder Against Wall",
        latex: "h=L\\sin\\theta, \\quad d=L\\cos\\theta",
        plainText: "Height reached h = L sin θ; base distance d = L cos θ",
        type: "formula",
        important: false,
        variables: [
          { symbol: "L", meaning: "Length of ladder (hypotenuse)" }
        ],
        explanation: "A ladder, wall, and ground form a right triangle; use sin and cos to find height and base.",
        example: "Ladder 5 m long at 60°: h = 5 sin 60° = 5√3/2 m"
      },
      {
        id: "trig-app-bridge-river",
        title: "Width of River / Bridge",
        latex: "w=h\\left(\\frac{1}{\\tan\\alpha}-\\frac{1}{\\tan\\beta}\\right)",
        plainText: "Width w = h(1/tan α − 1/tan β) for two depression angles from height h",
        type: "formula",
        important: false,
        explanation: "From a fixed height, two depression angles to opposite banks give two horizontal distances.",
        example: "From 50 m cliff, angles 30° and 45° to river banks"
      },
      {
        id: "trig-app-tan-formula",
        title: "Height Using Tangent",
        latex: "h=d\\tan\\theta",
        plainText: "h = d tan θ (observer at ground level, θ = angle of elevation)",
        type: "formula",
        important: false,
        explanation: "Most common setup: horizontal distance d and angle of elevation θ give height directly.",
        example: "d=20 m, θ=45° → h=20 m"
      },
      {
        id: "trig-app-sin-formula",
        title: "Distance Using Sine",
        latex: "L=\\frac{h}{\\sin\\theta}",
        plainText: "Line of sight L = h/sin θ when height and angle of elevation are known",
        type: "formula",
        important: false,
        explanation: "When height and angle are known, the slant distance (line of sight) is h divided by sin θ.",
        example: "h=10 m, θ=30° → L=10/sin30°=20 m"
      }
    ]
  },
  {
    id: 10,
    slug: "circles",
    title: "Circles",
    icon: "circle",
    summary: "Tangent properties, radius-tangent relationship, and equal tangents.",
    formulas: [
      {
        id: "circ-tangent-radius",
        title: "Tangent Perpendicular to Radius",
        latex: "\\text{Tangent at any point is } \\perp \\text{ to the radius through that point}",
        plainText: "Tangent at any point is perpendicular to the radius at that point",
        type: "theorem",
        important: true,
        explanation: "The radius to the point of contact forms a 90° angle with the tangent line.",
        example: "If OT is radius and PT is tangent at T, then ∠OTP = 90°"
      },
      {
        id: "circ-equal-tangents",
        title: "Equal Tangents from External Point",
        latex: "PA=PB",
        plainText: "Tangents drawn from an external point to a circle are equal: PA = PB",
        type: "theorem",
        important: true,
        explanation: "Two tangents from the same external point P to a circle have equal lengths.",
        example: "If PA and PB are tangents from P, then PA = PB"
      },
      {
        id: "circ-tangent-definition",
        title: "Tangent to a Circle",
        latex: "\\text{A line intersecting the circle at exactly one point}",
        plainText: "A tangent intersects the circle at exactly one point (point of contact)",
        type: "definition",
        important: false,
        explanation: "A tangent touches the circle at one and only one point; it does not cross the interior.",
        example: "Line touching a circle at one point only"
      },
      {
        id: "circ-number-tangents",
        title: "Number of Tangents from a Point",
        latex: "\\text{External point: 2; On circle: 1; Inside circle: 0}",
        plainText: "External point → 2 tangents; on circle → 1; inside → 0",
        type: "theorem",
        important: false,
        explanation: "The position of the point relative to the circle determines how many tangents can be drawn.",
        example: "From a point outside, exactly two tangents can be drawn"
      },
      {
        id: "circ-tangent-secant",
        title: "Tangent vs Secant",
        latex: "\\text{Tangent: 1 intersection; Secant: 2 intersections}",
        plainText: "Tangent meets circle at 1 point; secant meets at 2 points",
        type: "definition",
        important: false,
        explanation: "A secant cuts through the circle at two points; a tangent just touches at one.",
        example: "A chord is part of a secant inside the circle"
      },
      {
        id: "circ-chord-tangent",
        title: "Angle Between Tangent and Chord",
        latex: "\\angle \\text{ between tangent and chord} = \\angle \\text{ in alternate segment}",
        plainText: "Angle between tangent and chord equals angle in the alternate segment",
        type: "theorem",
        important: false,
        explanation: "The angle between tangent and chord at the point of contact equals the angle in the opposite arc.",
        example: "Alternate segment theorem links tangent-chord angle to inscribed angle"
      },
      {
        id: "circ-angle-tangent",
        title: "Right Angle in Tangent-Radius Triangle",
        latex: "\\angle OTP=90°",
        plainText: "∠OTP = 90° where O is centre, T is point of contact, P is external point",
        type: "theorem",
        important: false,
        explanation: "Triangle OTP is right-angled at T; use Pythagoras to find tangent length.",
        example: "OP² = OT² + PT²"
      },
      {
        id: "circ-external-point",
        title: "Tangent Length from External Point",
        latex: "PT=\\sqrt{OP^2-r^2}",
        plainText: "PT = √(OP² − r²), where r is radius and P is external point",
        type: "formula",
        important: false,
        variables: [
          { symbol: "r", meaning: "Radius of circle" },
          { symbol: "OP", meaning: "Distance from centre to external point" }
        ],
        explanation: "Use Pythagoras in right triangle OTP to find tangent length PT.",
        example: "If OP=13 cm, r=5 cm, then PT=12 cm"
      },
      {
        id: "circ-concentric",
        title: "Concentric Circles",
        latex: "\\text{Circles with the same centre, different radii}",
        plainText: "Concentric circles share the same centre but have different radii",
        type: "definition",
        important: false,
        explanation: "Concentric circles have no common tangent between them at the same external point in the usual sense.",
        example: "Two circles both centred at O with radii 3 cm and 5 cm"
      },
      {
        id: "circ-cyclic-quadrilateral",
        title: "Cyclic Quadrilateral (Opposite Angles)",
        latex: "\\angle A+\\angle C=180°, \\quad \\angle B+\\angle D=180°",
        plainText: "Opposite angles of a cyclic quadrilateral sum to 180°",
        type: "theorem",
        important: false,
        explanation: "In a quadrilateral inscribed in a circle, each pair of opposite angles is supplementary.",
        example: "If ∠A=70°, then ∠C=110°"
      }
    ]
  },
  {
    id: 11,
    slug: "areas-related-to-circles",
    title: "Areas Related to Circles",
    icon: "area",
    summary: "Arc length, sector area, segment area, and combinations.",
    formulas: [
      {
        id: "arc-length",
        title: "Arc Length",
        latex: "l=\\frac{\\theta}{360°}\\times 2\\pi r",
        plainText: "Arc length l = (θ/360°) × 2πr",
        type: "formula",
        important: true,
        variables: [
          { symbol: "θ", meaning: "Central angle in degrees" },
          { symbol: "r", meaning: "Radius" }
        ],
        explanation: "Arc length is the fraction θ/360° of the full circumference 2πr.",
        example: "θ=90°, r=7 cm → l = (90/360)×2π×7 = 11 cm (approx.)"
      },
      {
        id: "sector-area",
        title: "Area of Sector",
        latex: "A=\\frac{\\theta}{360°}\\times \\pi r^2",
        plainText: "Area of sector A = (θ/360°) × πr²",
        type: "formula",
        important: true,
        explanation: "Sector area is the fraction θ/360° of the total circle area πr².",
        example: "θ=60°, r=6 cm → A = (60/360)×π×36 = 6π cm²"
      },
      {
        id: "area-circle",
        title: "Area of Circle",
        latex: "A=\\pi r^2",
        plainText: "Area of circle A = πr²",
        type: "formula",
        important: false,
        explanation: "The area enclosed by a circle of radius r is π times the square of the radius.",
        example: "r=7 cm → A = 49π cm²"
      },
      {
        id: "area-segment",
        title: "Area of Segment",
        latex: "A_{\\text{segment}}=A_{\\text{sector}}-A_{\\text{triangle}}",
        plainText: "Area of segment = area of sector − area of corresponding triangle",
        type: "formula",
        important: false,
        explanation: "A segment is the region between a chord and its arc; subtract triangle from sector.",
        example: "Minor segment = sector area minus triangle OAB"
      },
      {
        id: "area-annulus",
        title: "Area of Ring (Annulus)",
        latex: "A=\\pi(R^2-r^2)=\\pi(R+r)(R-r)",
        plainText: "Area of ring = π(R²−r²) = π(R+r)(R−r)",
        type: "formula",
        important: false,
        variables: [
          { symbol: "R", meaning: "Outer radius" },
          { symbol: "r", meaning: "Inner radius" }
        ],
        explanation: "The area between two concentric circles is the difference of their areas.",
        example: "R=5 cm, r=3 cm → A = π(25−9) = 16π cm²"
      },
      {
        id: "area-combination",
        title: "Combined Plane Figures",
        latex: "A_{\\text{total}}=A_1+A_2+\\cdots \\text{ or subtract overlapping parts}",
        plainText: "Total area = sum of parts (or subtract removed/overlapping regions)",
        type: "definition",
        important: false,
        explanation: "Break composite figures into circles, semicircles, triangles, and rectangles; add or subtract areas.",
        example: "Square with four semicircles on sides: add or subtract as needed"
      },
      {
        id: "perimeter-semicircle",
        title: "Perimeter of Semicircle",
        latex: "P=\\pi r+2r=r(\\pi+2)",
        plainText: "Perimeter of semicircle = πr + 2r = r(π+2)",
        type: "formula",
        important: false,
        explanation: "Semicircle perimeter includes the curved arc (πr) plus the diameter (2r).",
        example: "r=7 cm → P = 7π + 14 cm"
      },
      {
        id: "area-semicircle",
        title: "Area of Semicircle",
        latex: "A=\\frac{1}{2}\\pi r^2",
        plainText: "Area of semicircle = ½πr²",
        type: "formula",
        important: false,
        explanation: "A semicircle is half of a full circle, so its area is half of πr².",
        example: "r=4 cm → A = 8π cm²"
      },
      {
        id: "arc-radian",
        title: "Arc Length (Alternative Form)",
        latex: "l=\\frac{\\theta}{360°}\\times 2\\pi r=\\frac{\\pi r\\theta}{180°}",
        plainText: "l = πrθ/180° (θ in degrees)",
        type: "formula",
        important: false,
        explanation: "Equivalent form of arc length formula, useful when θ is given in degrees.",
        example: "θ=120°, r=21 cm → l = π×21×120/180 = 14π cm"
      },
      {
        id: "area-quadrant",
        title: "Area of Quadrant",
        latex: "A=\\frac{1}{4}\\pi r^2",
        plainText: "Area of quadrant = ¼πr²",
        type: "formula",
        important: false,
        explanation: "A quadrant is one-fourth of a circle (90° sector).",
        example: "r=8 cm → A = 16π cm²"
      }
    ]
  },
  {
    id: 12,
    slug: "surface-areas-volumes",
    title: "Surface Areas and Volumes",
    icon: "volume",
    summary: "Surface areas and volumes of solids, frustum, and unit conversion.",
    formulas: [
      {
        id: "sav-cuboid-surface",
        title: "Total Surface Area of Cuboid",
        latex: "TSA=2(lb+bh+hl)",
        plainText: "TSA of cuboid = 2(lb + bh + hl)",
        type: "formula",
        important: false,
        variables: [
          { symbol: "l, b, h", meaning: "Length, breadth, height" }
        ],
        explanation: "Sum the areas of all six rectangular faces of the cuboid.",
        example: "l=4, b=3, h=2 → TSA = 2(12+6+8) = 52 sq units"
      },
      {
        id: "sav-cube-surface",
        title: "Total Surface Area of Cube",
        latex: "TSA=6a^2",
        plainText: "TSA of cube = 6a²",
        type: "formula",
        important: false,
        explanation: "A cube has six equal square faces, each of area a².",
        example: "a=5 cm → TSA = 150 cm²"
      },
      {
        id: "sav-cylinder-curved",
        title: "Curved Surface Area of Cylinder",
        latex: "CSA=2\\pi rh",
        plainText: "CSA of cylinder = 2πrh",
        type: "formula",
        important: true,
        explanation: "The curved surface unwraps to a rectangle of width 2πr and height h.",
        example: "r=7 cm, h=10 cm → CSA = 140π cm²"
      },
      {
        id: "sav-cylinder-total",
        title: "Total Surface Area of Cylinder",
        latex: "TSA=2\\pi r(h+r)",
        plainText: "TSA of cylinder = 2πr(h + r)",
        type: "formula",
        important: false,
        explanation: "Total surface area equals curved area plus two circular bases (2πr²).",
        example: "r=3, h=7 → TSA = 2π×3×10 = 60π sq units"
      },
      {
        id: "sav-cylinder-volume",
        title: "Volume of Cylinder",
        latex: "V=\\pi r^2 h",
        plainText: "Volume of cylinder V = πr²h",
        type: "formula",
        important: true,
        explanation: "Volume equals base area (πr²) times height h.",
        example: "r=7 cm, h=10 cm → V = 490π cm³"
      },
      {
        id: "sav-cone-curved",
        title: "Curved Surface Area of Cone",
        latex: "CSA=\\pi rl",
        plainText: "CSA of cone = πrl, where l = slant height",
        type: "formula",
        important: false,
        variables: [
          { symbol: "l", meaning: "Slant height = √(r²+h²)" }
        ],
        explanation: "The curved surface of a cone uses radius r and slant height l (not vertical height).",
        example: "r=3, l=5 → CSA = 15π sq units"
      },
      {
        id: "sav-cone-volume",
        title: "Volume of Cone",
        latex: "V=\\frac{1}{3}\\pi r^2 h",
        plainText: "Volume of cone V = ⅓πr²h",
        type: "formula",
        important: true,
        explanation: "Cone volume is one-third of the cylinder with the same base and height.",
        example: "r=6, h=9 → V = ⅓×π×36×9 = 108π cu units"
      },
      {
        id: "sav-sphere-surface",
        title: "Surface Area of Sphere",
        latex: "SA=4\\pi r^2",
        plainText: "Surface area of sphere = 4πr²",
        type: "formula",
        important: false,
        explanation: "The surface area of a sphere is four times the area of its great circle.",
        example: "r=7 cm → SA = 196π cm²"
      },
      {
        id: "sav-sphere-volume",
        title: "Volume of Sphere",
        latex: "V=\\frac{4}{3}\\pi r^3",
        plainText: "Volume of sphere V = ⁴⁄₃πr³",
        type: "formula",
        important: true,
        explanation: "Sphere volume depends on the cube of the radius multiplied by 4π/3.",
        example: "r=3 cm → V = 36π cm³"
      },
      {
        id: "sav-frustum-volume",
        title: "Volume of Frustum of Cone",
        latex: "V=\\frac{1}{3}\\pi h(r_1^2+r_1 r_2+r_2^2)",
        plainText: "Volume of frustum V = ⅓πh(r₁² + r₁r₂ + r₂²)",
        type: "formula",
        important: true,
        variables: [
          { symbol: "r₁, r₂", meaning: "Radii of bottom and top circular faces" },
          { symbol: "h", meaning: "Vertical height of frustum" }
        ],
        explanation: "A frustum is a cone with the top cut off; this formula gives its volume.",
        example: "r₁=6, r₂=3, h=4 → V = ⅓π(36+18+9)×4 = 84π cu units"
      }
    ]
  },
  {
    id: 13,
    slug: "statistics",
    title: "Statistics",
    icon: "stats",
    summary: "Mean, median, mode for grouped and ungrouped data, and empirical relation.",
    formulas: [
      {
        id: "stat-mean-direct",
        title: "Mean (Direct Method)",
        latex: "\\bar{x}=\\frac{\\sum f_i x_i}{\\sum f_i}",
        plainText: "Mean x̄ = Σfᵢxᵢ / Σfᵢ",
        type: "formula",
        important: true,
        variables: [
          { symbol: "fᵢ", meaning: "Frequency of ith class/value" },
          { symbol: "xᵢ", meaning: "Class mark or value" }
        ],
        explanation: "Mean is the sum of (frequency × value) divided by total frequency.",
        example: "Σfᵢxᵢ=450, Σfᵢ=50 → x̄=9"
      },
      {
        id: "stat-mean-assumed",
        title: "Mean (Assumed Mean Method)",
        latex: "\\bar{x}=a+\\frac{\\sum f_i d_i}{\\sum f_i}, \\quad d_i=x_i-a",
        plainText: "x̄ = a + Σfᵢdᵢ/Σfᵢ, where dᵢ = xᵢ − a (assumed mean a)",
        type: "formula",
        important: true,
        explanation: "Choose a convenient assumed mean a to simplify calculations with deviations dᵢ.",
        example: "Pick a near the middle of data to keep dᵢ small"
      },
      {
        id: "stat-mean-step-deviation",
        title: "Mean (Step-Deviation Method)",
        latex: "\\bar{x}=a+\\frac{\\sum f_i u_i}{\\sum f_i}\\times h, \\quad u_i=\\frac{x_i-a}{h}",
        plainText: "x̄ = a + (Σfᵢuᵢ/Σfᵢ)×h, where uᵢ = (xᵢ−a)/h",
        type: "formula",
        important: false,
        variables: [
          { symbol: "h", meaning: "Class size (common width)" }
        ],
        explanation: "Further simplifies grouped data when all classes have equal width h.",
        example: "For equal class intervals, h = upper − lower limit of a class"
      },
      {
        id: "stat-median-ungrouped",
        title: "Median (Ungrouped Data)",
        latex: "n \\text{ odd: } \\frac{n+1}{2}\\text{th value}; \\quad n \\text{ even: mean of } \\frac{n}{2}\\text{th and } \\left(\\frac{n}{2}+1\\right)\\text{th}",
        plainText: "Odd n: middle value; even n: average of n/2 th and (n/2+1)th values",
        type: "formula",
        important: false,
        explanation: "After arranging data in ascending order, median is the middle value (or average of two middle values).",
        example: "Data 3,5,7,9,11 → median = 7"
      },
      {
        id: "stat-median-grouped",
        title: "Median (Grouped Data)",
        latex: "\\text{Median}=l+\\left(\\frac{\\frac{N}{2}-cf}{f}\\right)\\times h",
        plainText: "Median = l + ((N/2 − cf)/f) × h",
        type: "formula",
        important: true,
        variables: [
          { symbol: "l", meaning: "Lower limit of median class" },
          { symbol: "N", meaning: "Total frequency (Σfᵢ)" },
          { symbol: "cf", meaning: "Cumulative frequency before median class" },
          { symbol: "f", meaning: "Frequency of median class" },
          { symbol: "h", meaning: "Class size" }
        ],
        explanation: "Locate the median class where cumulative frequency reaches N/2, then interpolate.",
        example: "N=100, median class 20–30 with cf=45, f=20, h=10 → Median = 20 + ((50−45)/20)×10 = 22.5"
      },
      {
        id: "stat-mode-ungrouped",
        title: "Mode (Ungrouped Data)",
        latex: "\\text{Mode = value with highest frequency}",
        plainText: "Mode = value that occurs most frequently",
        type: "definition",
        important: false,
        explanation: "The mode is the observation that appears the maximum number of times.",
        example: "In 2,3,3,5,3,7 the mode is 3"
      },
      {
        id: "stat-mode-grouped",
        title: "Mode (Grouped Data)",
        latex: "\\text{Mode}=l+\\left(\\frac{f_1-f_0}{2f_1-f_0-f_2}\\right)\\times h",
        plainText: "Mode = l + ((f₁−f₀)/(2f₁−f₀−f₂)) × h",
        type: "formula",
        important: false,
        variables: [
          { symbol: "l", meaning: "Lower limit of modal class" },
          { symbol: "f₁", meaning: "Frequency of modal class" },
          { symbol: "f₀, f₂", meaning: "Frequencies of preceding and succeeding classes" }
        ],
        explanation: "Modal class has the highest frequency; use this formula to estimate the mode.",
        example: "Modal class 10–20: l=10, f₁=25, f₀=15, f₂=20, h=10"
      },
      {
        id: "stat-empirical-relation",
        title: "Empirical Relationship",
        latex: "\\text{Mode}=3\\times\\text{Median}-2\\times\\text{Mean}",
        plainText: "Mode = 3 × Median − 2 × Mean",
        type: "formula",
        important: true,
        explanation: "For moderately skewed data, mode can be estimated from mean and median using this relation.",
        example: "Mean=20, Median=18 → Mode ≈ 3×18 − 2×20 = 14"
      },
      {
        id: "stat-range",
        title: "Range",
        latex: "\\text{Range}=\\text{Maximum value}-\\text{Minimum value}",
        plainText: "Range = maximum value − minimum value",
        type: "formula",
        important: false,
        explanation: "Range measures the spread of data as the difference between largest and smallest values.",
        example: "Data 12,15,18,22 → Range = 22−12 = 10"
      },
      {
        id: "stat-cumulative-frequency",
        title: "Cumulative Frequency",
        latex: "cf_i=\\sum_{j=1}^{i} f_j",
        plainText: "Cumulative frequency cfᵢ = sum of frequencies up to ith class",
        type: "definition",
        important: false,
        explanation: "Add frequencies successively to get running totals needed for median of grouped data.",
        example: "frequencies 5,8,12 → cf: 5, 13, 25"
      }
    ]
  },
  {
    id: 14,
    slug: "probability",
    title: "Probability",
    icon: "prob",
    summary: "Classical probability, complement rule, and basic event types.",
    formulas: [
      {
        id: "prob-basic-formula",
        title: "Classical Probability",
        latex: "P(E)=\\frac{\\text{Number of favourable outcomes}}{\\text{Total number of outcomes}}",
        plainText: "P(E) = number of favourable outcomes / total number of equally likely outcomes",
        type: "formula",
        important: true,
        explanation: "When all outcomes are equally likely, probability is favourable count divided by total count.",
        example: "P(getting 6 on die) = 1/6"
      },
      {
        id: "prob-complement",
        title: "Complement Rule",
        latex: "P(\\bar{E})=1-P(E)",
        plainText: "P(not E) = 1 − P(E)",
        type: "formula",
        important: true,
        explanation: "The probability of an event not happening equals 1 minus the probability of it happening.",
        example: "P(not getting 6) = 1 − 1/6 = 5/6"
      },
      {
        id: "prob-impossible",
        title: "Impossible Event",
        latex: "P(E)=0",
        plainText: "P(impossible event) = 0",
        type: "definition",
        important: false,
        explanation: "An event that cannot happen has probability zero.",
        example: "P(getting 7 on a standard die) = 0"
      },
      {
        id: "prob-certain",
        title: "Sure (Certain) Event",
        latex: "P(E)=1",
        plainText: "P(sure event) = 1",
        type: "definition",
        important: false,
        explanation: "An event that must happen has probability 1.",
        example: "P(getting a number ≤ 6 on a die) = 1"
      },
      {
        id: "prob-range",
        title: "Range of Probability",
        latex: "0 \\leq P(E) \\leq 1",
        plainText: "0 ≤ P(E) ≤ 1 for any event E",
        type: "theorem",
        important: false,
        explanation: "Probability is always between 0 and 1 inclusive.",
        example: "No probability can be negative or greater than 1"
      },
      {
        id: "prob-equally-likely",
        title: "Equally Likely Outcomes",
        latex: "P(E)=\\frac{n(E)}{n(S)}",
        plainText: "P(E) = n(E)/n(S), where n(S) is total outcomes and n(E) is favourable outcomes",
        type: "definition",
        important: false,
        variables: [
          { symbol: "n(S)", meaning: "Number of elements in sample space" },
          { symbol: "n(E)", meaning: "Number of outcomes favourable to E" }
        ],
        explanation: "Classical probability applies only when every outcome in sample space S is equally likely.",
        example: "Tossing a fair coin: n(S)=2, P(head)=1/2"
      },
      {
        id: "prob-dice",
        title: "Probability with Dice",
        latex: "n(S)=6 \\text{ for one die}; \\quad P(\\text{even number})=\\frac{3}{6}=\\frac{1}{2}",
        plainText: "One die: n(S)=6; P(even) = 3/6 = 1/2",
        type: "formula",
        important: false,
        explanation: "A standard die has 6 equally likely outcomes; count favourable ones for the event.",
        example: "P(sum 7 with two dice) = 6/36 = 1/6"
      },
      {
        id: "prob-cards",
        title: "Probability with Cards",
        latex: "n(S)=52; \\quad P(\\text{king})=\\frac{4}{52}=\\frac{1}{13}",
        plainText: "Standard deck: n(S)=52; P(king) = 4/52 = 1/13",
        type: "formula",
        important: false,
        explanation: "A standard deck has 52 cards; count cards of the required type for favourable outcomes.",
        example: "P(red card) = 26/52 = 1/2"
      },
      {
        id: "prob-at-least",
        title: "At Least One Event",
        latex: "P(\\text{at least one})=1-P(\\text{none})",
        plainText: "P(at least one) = 1 − P(none)",
        type: "formula",
        important: false,
        explanation: "Often easier to find probability of 'none' and subtract from 1.",
        example: "P(at least one six in two rolls) = 1 − (5/6)²"
      },
      {
        id: "prob-at-most",
        title: "At Most One Event",
        latex: "P(\\text{at most one})=P(\\text{none})+P(\\text{exactly one})",
        plainText: "P(at most one) = P(none) + P(exactly one)",
        type: "formula",
        important: false,
        explanation: "Add probabilities of 'zero' and 'exactly one' occurrence for 'at most one'.",
        example: "P(at most one head in two tosses) = P(0H) + P(1H) = 1/4 + 1/2 = 3/4"
      }
    ]
  }
];
