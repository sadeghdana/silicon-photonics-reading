window.GLOSSARY.push(
  { t: 'SOI', full: 'Silicon-on-insulator', d: 'Wafer with a thin crystalline silicon device layer (typically 220 nm) on a buried oxide (≈ 2 µm) on a silicon handle. The standard silicon-photonics substrate.', c: 'B1' },
  { t: 'BOX', full: 'Buried oxide', d: 'The SiO₂ layer under the silicon device layer of an SOI wafer; the lower cladding of the waveguide, typically 2 µm thick.', c: 'B1' },
  { t: 'Effective index', full: 'Effective index n_eff', d: 'n_eff = β/k₀, the index a guided mode sees along the guide; always between cladding and core index. 2.44 for a 500 × 220 nm strip, TE, 1550 nm. Sets phase.', c: 'B1' },
  { t: 'Group index', full: 'Group index n_g', d: 'n_g = n_eff − λ·dn_eff/dλ; a pulse travels at c/n_g. ≈ 4.2 for a 500 × 220 nm strip. Sets delay and every spectral spacing.', c: 'B1' },
  { t: 'Propagation constant', full: 'Propagation constant β', d: 'Phase advance of a mode per unit length along the guide, β = k₀·n_eff.', c: 'B1' },
  { t: 'Guided mode', full: 'Guided mode', d: 'A field pattern E(x)·exp(i(βz − ωt)) that travels along the waveguide without changing shape: standing wave in the core, evanescent tails in the cladding.', c: 'B1' },
  { t: 'Evanescent field', full: 'Evanescent field (tail)', d: 'Exponentially decaying field outside the core, exp(−γx) with γ = k₀·√(n_eff² − n₂²). Tail length 1/γ ≈ 100 nm for TE and ≈ 170 nm for TM in a 220 nm slab.', c: 'B1' },
  { t: 'TE / TM', full: 'Transverse-electric / transverse-magnetic polarisation', d: 'TE: electric field parallel to the chip surface (slab index 2.845 at 220 nm, 1550 nm). TM: mostly perpendicular to it (2.051), weakly confined.', c: 'B1' },
  { t: 'Slab waveguide', full: 'Slab (planar) waveguide', d: 'A high-index layer between two lower-index layers; confines light in one dimension. Modes satisfy κd = mπ + arctan(ρ_s·γ_s/κ) + arctan(ρ_c·γ_c/κ).', c: 'B1' },
  { t: 'EIM', full: 'Effective-index method', d: 'Approximates a 2-D waveguide by two 1-D slab problems: the vertical slab index becomes the core of a horizontal slab. Gives 2.489 against 2.443 full-vector for a 500 × 220 nm strip.', c: 'B1' },
  { t: 'Strip waveguide', full: 'Strip (wire) waveguide', d: 'Fully etched silicon core, typically 500 × 220 nm, clad in SiO₂. 2–3 dB/cm, bends down to 5–10 µm. Used for routing, rings and couplers.', c: 'B1' },
  { t: 'Rib waveguide', full: 'Rib (ridge) waveguide', d: 'Partially etched core on a thin silicon slab (typically 90 nm). The slab carries current to the core, so modulators use it; bend radius ≈ 25 µm.', c: 'B1' },
  { t: 'Propagation loss', full: 'Propagation loss α', d: 'P(z) = P₀·exp(−αz); α[cm⁻¹] = α[dB/cm]/4.34. In silicon wires it is dominated by sidewall-roughness scattering.', c: 'B1' },
  { t: 'Bend loss', full: 'Bend loss', d: 'Loss of a curved waveguide: mode mismatch at the straight-to-bend joints plus radiation, plus propagation loss along the arc. ≈ 0.01 dB per 90° at 5 µm radius for a strip.', c: 'B1' },
  { t: 'TPA', full: 'Two-photon absorption', d: 'Two photons together cross the silicon band gap; loss coefficient β_TPA·P/A_eff with β_TPA ≈ 0.5–0.9 cm/GW near 1550 nm. The carriers it creates absorb more (free-carrier absorption).', c: 'B1' }
);
