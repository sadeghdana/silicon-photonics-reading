window.GLOSSARY.push(
  { t: 'Crosstalk', full: 'Crosstalk', d: 'Noise coupled from a switching line (aggressor) into a quiet neighbour (victim) through mutual capacitance C_m and mutual inductance L_m.', c: 'J3' },
  { t: 'NEXT', full: 'Near-end crosstalk', d: 'Backward-travelling noise seen at the victim end next to the driver: a plateau of height ¼(K_L + K_C)·V lasting 2·t_d, independent of length once saturated.', c: 'J3' },
  { t: 'FEXT', full: 'Far-end crosstalk', d: 'Forward-travelling noise pulse at the far end of the victim: ½(K_C − K_L)·(t_d/t_r)·V, growing with length up to a 50 % ceiling; zero in a uniform dielectric.', c: 'J3' },
  { t: 'Even mode', full: 'Even mode', d: 'Both lines of a pair driven alike. Z_even = √((L_s + L_m)/C_g); common-mode impedance is Z_even/2.', c: 'J3' },
  { t: 'Odd mode', full: 'Odd mode', d: 'The two lines driven equal and opposite. Z_odd = √((L_s − L_m)/(C_g + 2C_m)); differential impedance is 2·Z_odd.', c: 'J3' },
  { t: 'K_L, K_C', full: 'Inductive and capacitive coupling coefficients', d: 'K_L = L_m/L_s and K_C = C_m/(C_g + C_m). NEXT depends on their sum, FEXT on their difference.', c: 'J3' },
  { t: 'Saturation length', full: 'Saturation length', d: 'ℓ_sat = ½·v·t_r, the coupled length beyond which near-end crosstalk stops growing.', c: 'J3' },
  { t: 'Modal skew', full: 'Even–odd mode skew', d: 'Arrival-time difference between the even and odd modes of a pair in a non-uniform dielectric (microstrip); the physical origin of FEXT.', c: 'J3' },
  { t: 'Power sum', full: 'Power-sum crosstalk', d: 'rms total of N independent aggressors, σ = √(Σ v_i²): 10·log₁₀N dB above one aggressor, against 20·log₁₀N for the fully aligned worst case.', c: 'J3' },
  { t: 'ICN', full: 'Integrated crosstalk noise', d: 'One rms noise number: the aggressor spectrum times the power sum of all crosstalk transfer functions times the receiver filter, integrated over frequency.', c: 'J3' },
  { t: 'Mode conversion', full: 'Differential-to-common mode conversion', d: 'Signal leaking between differential and common mode because the two wires of a pair are not identical; measured by S_cd21 and S_dc21.', c: 'J3' },
  { t: 'Intra-pair skew', full: 'Intra-pair skew', d: 'Delay difference Δτ between the two wires of a differential pair. |S_cd21| = |sin(π·f·Δτ)|; the signal nulls at f = 1/(2Δτ).', c: 'J3' },
  { t: 'Mixed-mode S-parameters', full: 'Mixed-mode S-parameters', d: 'S-parameters rewritten in differential and common coordinates: S_dd (signal), S_cc, and the conversion blocks S_cd and S_dc.', c: 'J3' },
  { t: 'Via stub', full: 'Via stub', d: 'Unused part of a plated through-hole below the exit layer: an open line that shorts the signal at f = c/(4·ℓ·√ε_eff). Removed by back-drilling.', c: 'J3' },
  { t: 'Loop inductance (bump field)', full: 'Loop inductance with ground returns', d: 'L_loop = L_SS − L_SG·L_GG⁻¹·L_GS: partial inductances reduced over the ground bumps; diagonal is each lane’s loop inductance, off-diagonal the coupling through the shared return.', c: 'J3' }
);
