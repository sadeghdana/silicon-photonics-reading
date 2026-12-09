window.GLOSSARY.push(
  { t: 'Stimulated emission', full: '', d: 'A photon makes an excited electron drop and emit a second, identical photon. It is the source of optical gain; it beats absorption when E_Fc − E_Fv > hν.', c: 'C1' },
  { t: 'Spontaneous emission', full: '', d: 'An electron and a hole recombine at random and emit a photon of random direction and phase: LED light, the seed of lasing and the source of laser noise.', c: 'C1' },
  { t: 'Transparency carrier density', full: 'N_tr', d: 'Carrier density at which the material gain is zero: below it the active layer absorbs, above it it amplifies. About 1–2 × 10¹⁸ cm⁻³.', c: 'C1' },
  { t: 'Differential gain', full: 'a = ∂g/∂N', d: 'Gain added per extra carrier, in cm². For the logarithmic fit g = g₀N·ln(N/N_tr) it is g₀N/N.', c: 'C1' },
  { t: 'Confinement factor', full: 'Γ', d: 'Share of the optical mode power that overlaps the active layer, Γ = V/V_p. Modal gain = Γ·g. About 0.03 for a single 8 nm quantum well.', c: 'C1' },
  { t: 'Double heterostructure', full: '', d: 'A narrow-gap, high-index active layer between wide-gap claddings: it traps the carriers and guides the light in the same place.', c: 'C1' },
  { t: 'Mirror loss', full: 'α_m', d: 'Light leaving through the facets, written as a loss per length: α_m = (1/2L)·ln(1/R₁R₂). It is the useful output.', c: 'C1' },
  { t: 'Threshold gain', full: 'g_th', d: 'Gain at which round-trip gain equals round-trip loss: Γ·g_th = α_i + α_m.', c: 'C1' },
  { t: 'Photon lifetime', full: 'τ_p', d: 'Time a photon survives in the cold cavity: 1/τ_p = v_g(α_i + α_m). A few picoseconds for a cleaved 250 µm laser.', c: 'C1' },
  { t: 'Carrier clamping', full: '', d: 'Above threshold the carrier density and the gain stay fixed at N_th and g_th; extra current becomes photons.', c: 'C1' },
  { t: 'Threshold current', full: 'I_th', d: 'Current that brings the carrier density to N_th: I_th = (qV/η_i)(A·N_th + B·N_th² + C·N_th³).', c: 'C1' },
  { t: 'Differential quantum efficiency', full: 'η_d', d: 'Photons out per extra electron in above threshold: η_d = η_i·α_m/(α_i + α_m). Slope of the L–I curve = η_d·hν/q.', c: 'C1' },
  { t: 'Wall-plug efficiency', full: 'η_wp', d: 'Optical power out divided by electrical power in. Always below η_d because of the threshold current and I²R_s heating.', c: 'C1' },
  { t: 'DFB laser', full: 'Distributed-feedback laser', d: 'Single-mode laser whose feedback comes from a grating along the gain section, period Λ = λ_B/2n̄, usually with a quarter-wave shift.', c: 'C1' },
  { t: 'MSR', full: 'Mode-suppression ratio', d: 'Power of the main mode over the strongest side mode, MSR ≈ (Δα + Δg)/δ_G + 1. Single-frequency links need at least 30 dB.', c: 'C1' }
);
