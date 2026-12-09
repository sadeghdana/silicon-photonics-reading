window.GLOSSARY.push(
  { t: 'Die yield', full: 'Die yield', d: 'Fraction of whole dies on a wafer that work. Poisson model Y = exp(−A·D₀); clustered defects (negative binomial) give Y = (1 + A·D₀/α)^−α, higher for large dies.', c: 'L4' },
  { t: 'Dies per wafer', full: 'Dies per wafer (DPW)', d: 'Whole dies that fit inside the usable wafer circle. Approximation N ≈ πd²/(4S) − πd/√(2S): gross area ratio minus the partial dies lost at the edge.', c: 'L4' },
  { t: 'Defect density', full: 'Killer-defect density D₀', d: 'Mean number of defects per unit area (cm⁻²) that kill a die if they land in its critical area. A·D₀ is the mean number of killer defects per die.', c: 'L4' },
  { t: 'Clustering parameter', full: 'Negative-binomial clustering parameter α', d: 'Describes how unevenly defects are spread: small α means strong clustering (defects land on dies already dead, raising yield); α → ∞ recovers the Poisson model.', c: 'L4' },
  { t: 'Parametric yield', full: 'Parametric yield', d: 'Fraction of defect-free parts that also meet specification, e.g. every ring resonance inside its tuning window. For N independent elements it is the per-element pass fraction to the power N.', c: 'L4' },
  { t: 'Compound yield', full: 'Compound (assembly) yield', d: 'Yield of an assembly = product of the yields of all its parts and steps, ∏Yᵢ^nᵢ. Sixteen engines at 99.3 % give 89 %; each must reach Y_target^(1/16).', c: 'L4' },
  { t: 'KGD', full: 'Known-good die', d: 'A die tested well enough before assembly that it can be treated as working; the condition for joining many dies into one expensive package. Known-good engine (KGE) is the same idea for an assembled optical engine.', c: 'L4' },
  { t: 'Defect level', full: 'Defect level (test escapes)', d: 'Fraction of parts that pass a test but are bad: DL = 1 − Y^(1−T) for true yield Y and fault coverage T (Williams and Brown, 1981).', c: 'L4' },
  { t: 'Burn-in', full: 'Burn-in', d: 'Operating parts at raised temperature and bias for hours before shipment to make weak (infant-mortality) units fail in the factory rather than in the field.', c: 'L4' },
  { t: 'PUE', full: 'Power usage effectiveness', d: 'Total facility energy ÷ IT equipment energy. A watt saved at a port saves PUE watts at the meter; Google reports 1.09 (2025), the industry average is about 1.5.', c: 'L4' },
  { t: 'TCO', full: 'Total cost of ownership', d: 'Purchase and installation plus energy, spares and service over the equipment life. Energy per watt: ΔP × PUE × 8760 h × years × price.', c: 'L4' },
  { t: 'Wright’s law', full: 'Wright’s law (learning curve)', d: 'Unit cost falls by a fixed fraction, the learning rate, each time cumulative production doubles: C = C₁·(V/V₁)^−b with b = −log₂(1 − LR).', c: 'L4' },
  { t: 'NRE', full: 'Non-recurring engineering', d: 'One-time cost of a product (design, masks, qualification, test development), spread over all units shipped: NRE/V per unit.', c: 'L4' },
  { t: 'Rework', full: 'Rework', d: 'Removing and replacing a failed part in an assembly instead of scrapping it. Possible with sockets or reflowable joints; each attempt risks damaging the package.', c: 'L4' }
);
