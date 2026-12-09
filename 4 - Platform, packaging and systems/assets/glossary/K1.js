window.GLOSSARY.push(
  { t: 'SOI', full: 'Silicon-on-insulator', d: 'The starting wafer of silicon photonics: a thin crystalline silicon device layer (220 nm in the generic platform) on a 2–3 µm buried oxide, on a 725 µm silicon handle.', c: 'K1' },
  { t: 'BOX', full: 'Buried oxide', d: 'The SiO₂ layer under the device silicon; the lower cladding of every waveguide. Must be thick enough that the evanescent tail, ∝ exp(−γ·depth), never reaches the handle.', c: 'K1' },
  { t: 'Foundry', full: 'Foundry', d: 'A factory that fabricates other companies\' designs on its own fixed process, described to the designer by a PDK.', c: 'K1' },
  { t: 'PDK', full: 'Process design kit', d: 'The foundry\'s rule-and-device library: mask-layer map, design rules, device cells and their models.', c: 'K1' },
  { t: 'MPW', full: 'Multi-project wafer', d: 'A shared mask set and lot on which many designs each get a small block; cheap access, fixed process, statistics from one lot only.', c: 'K1' },
  { t: 'FEOL / BEOL', full: 'Front end of line / back end of line', d: 'FEOL: the hot steps that make the devices (etches, implants, anneal, Ge epitaxy). BEOL: the metal levels, limited to about 400–450 °C. The contact module in between is the middle of line (MOL).', c: 'K1' },
  { t: 'Thermal budget', full: 'Thermal budget', d: 'The highest temperature a wafer may still see at a given point of the flow. It fixes the order of the steps: implant anneal (≈ 1000 °C), then Ge epitaxy (≈ 600–700 °C), then metals (≈ 400–450 °C).', c: 'K1' },
  { t: 'CMP', full: 'Chemical-mechanical planarisation (polishing)', d: 'Polishing the deposited oxide or metal flat before the next layer. Its removal rate depends on local pattern density, which is why fill tiles are required.', c: 'K1' },
  { t: 'Implant dose', full: 'Ion-implant dose Φ', d: 'Dopant atoms per unit area. For a doping N through a layer of thickness t, Φ ≈ N·t (cm⁻²).', c: 'K1' },
  { t: 'Lattice mismatch', full: 'Lattice mismatch f', d: 'f = (a_Ge − a_Si)/a_Si = 4.2 % for germanium on silicon. The strain relaxes through threading dislocations, the main source of photodiode dark current.', c: 'K1' },
  { t: 'CD', full: 'Critical dimension', d: 'The smallest half-pitch a lithography tool prints: CD = k₁·λ/NA (Rayleigh), with k₁ ≈ 0.3–0.5 in production.', c: 'K1' },
  { t: 'Immersion lithography', full: '193 nm immersion lithography', d: 'Exposure through water (n = 1.44) between lens and wafer, raising NA = n·sin θ to about 1.35 and the resolution to ≈ 57 nm half-pitch at k₁ = 0.4.', c: 'K1' },
  { t: 'Fill tiles', full: 'Dummy fill (tiling)', d: 'Dummy shapes added so the pattern density ρ = A_pattern/A_window stays within the foundry\'s limits everywhere; photonics needs keep-out zones so no tile sits in an optical mode.', c: 'K1' },
  { t: 'Process corner', full: 'Process corner', d: 'The extreme of a fabrication parameter used in design checks; the generic convention is ±10 nm = 3σ for silicon thickness, width and slab.', c: 'K1' },
  { t: 'Monolithic integration', full: 'Monolithic electronic–photonic integration', d: 'Transistors and waveguides made in the same wafer, joined by on-chip metal: lowest parasitics, but the electronics is fixed at the node of the photonics line.', c: 'K1' },
  { t: 'Hybrid bonding', full: 'Cu–Cu hybrid bonding', d: 'Joining an electronic die face to face onto the photonic die with copper pads at a few-µm pitch; near-monolithic parasitics with a free choice of electronics node.', c: 'K1' }
);
