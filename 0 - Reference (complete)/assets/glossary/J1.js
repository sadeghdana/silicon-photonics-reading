window.GLOSSARY.push(
  { t: 'Transmission line', full: '', d: 'An interconnect whose one-way delay T_D exceeds about 20 % of the rise time (length ≳ λ/10), so voltage differs along it and it carries forward and reflected waves.', c: 'J1' },
  { t: 'RLGC', full: 'Resistance, inductance, conductance, capacitance per unit length', d: 'The four per-metre parameters of a uniform line: R conductor loss, L magnetic energy, G dielectric loss, C electric energy.', c: 'J1' },
  { t: 'Z₀', full: 'Characteristic impedance', d: 'Ratio V/I of a single travelling wave: Z₀ = √((R + jωL)/(G + jωC)), which is √(L/C) for a lossless line.', c: 'J1' },
  { t: 'γ', full: 'Propagation constant', d: 'γ = α + jβ = √((R + jωL)(G + jωC)); α is attenuation in Np/m, β is phase in rad/m.', c: 'J1' },
  { t: 'Γ', full: 'Reflection coefficient', d: 'Reflected / incident voltage at a load: Γ = (Z_L − Z₀)/(Z_L + Z₀).', c: 'J1' },
  { t: 'Return loss', full: '', d: 'RL = −20·log₁₀|Γ| = −20·log₁₀|S₁₁| in dB; larger means less reflection.', c: 'J1' },
  { t: 'S-parameters', full: 'Scattering parameters', d: 'S_ij = b_i/a_j with all other ports matched: outgoing wave at port i per incident wave at port j, referred to Z₀ (50 Ω).', c: 'J1' },
  { t: 'S_dd21', full: 'Differential insertion loss (mixed-mode S-parameter)', d: 'Differential output per differential input of a four-port pair: ½(S₂₁ + S₄₃ − S₂₃ − S₄₁) with ports 1, 3 on one side and 2, 4 on the other.', c: 'J1' },
  { t: 'ABCD matrix', full: 'Chain (transmission) matrix', d: 'Relates (V₁, I₁) to (V₂, I₂); matrices of cascaded blocks multiply. For a line: [cosh γℓ, Z_c sinh γℓ; sinh γℓ / Z_c, cosh γℓ].', c: 'J1' },
  { t: 'Bounce diagram', full: 'Lattice diagram', d: 'Time-domain bookkeeping of a step bouncing between the ends of a line, multiplied by Γ_L and Γ_S at each reflection.', c: 'J1' },
  { t: 'Skin depth', full: '', d: 'δ = 1/√(π f μ σ): depth to which current penetrates a conductor; 2.09 µm in copper at 1 GHz, scaling as 1/√f.', c: 'J1' },
  { t: 'Surface resistance', full: 'R_s', d: 'R_s = 1/(σδ) = √(ωμ/2σ) in Ω per square; 8.25 mΩ/sq for copper at 1 GHz, rising as √f.', c: 'J1' },
  { t: 'Loss tangent', full: 'tan δ, dissipation factor D_f', d: 'tan δ = ε″/ε′ of a dielectric; gives attenuation α_d = π f √ε_eff · tan δ / c, proportional to frequency.', c: 'J1' },
  { t: 'Microstrip', full: '', d: 'Strip over a ground plane with dielectric between and air above; field in two media, so ε_eff < ε_r.', c: 'J1' },
  { t: 'CPW / CPS', full: 'Coplanar waveguide / coplanar strip', d: 'Lines with signal and return on the same metal layer: ground–signal–ground (CPW) or one signal and one ground strip (CPS, the usual modulator electrode).', c: 'J1' }
);
