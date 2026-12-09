window.GLOSSARY.push(
  { t: 'Responsivity', full: 'Responsivity ℛ', d: 'Photocurrent per optical watt, ℛ = I_ph/P_opt = η·λ[µm]/1.24 A/W. Ceiling (η = 1): 1.06 A/W at 1310 nm, 1.25 A/W at 1550 nm.', c: 'E1' },
  { t: 'Quantum efficiency', full: 'Quantum efficiency η', d: 'Collected electrons per incoming photon, ≤ 1 without gain. For a waveguide photodiode η = η_c·(1 − e^(−α_m·L))·η_coll.', c: 'E1' },
  { t: 'PIN photodiode', full: 'p-i-n photodiode', d: 'Reverse-biased junction with an undoped (intrinsic) absorber between p and n contacts; the bias drops across the intrinsic layer and sweeps out the photo-generated carriers.', c: 'E1' },
  { t: 'Ge-on-Si', full: 'Germanium on silicon', d: 'Germanium grown epitaxially on silicon in a CMOS line. A 4 % lattice mismatch gives dislocations (dark current); about 0.2 % tensile strain moves the direct absorption edge to ≈ 1.6 µm.', c: 'E1' },
  { t: 'Modal absorption', full: 'Modal absorption coefficient α_m', d: 'Absorption seen by the guided mode: material absorption × overlap of the mode with the germanium. 0.12–0.22 µm⁻¹ measured for Ge-on-Si waveguide photodiodes at 1550 nm.', c: 'E1' },
  { t: 'Waveguide photodiode', full: 'Waveguide-coupled photodiode', d: 'Light is absorbed along the length L while carriers cross the thin dimension d, so efficiency and transit time are set by different dimensions.', c: 'E1' },
  { t: 'Transit-time bandwidth', full: 'Transit-time-limited bandwidth f_tr', d: 'Limit set by how long carriers take to drift across the intrinsic layer: f_tr = 3.5·v̄/(2πd) ≈ 0.56·v̄/d. The constant varies between texts (0.38–0.56).', c: 'E1' },
  { t: 'RC bandwidth', full: 'Capacitance-limited bandwidth f_RC', d: 'f_RC = 1/(2π(R_s + R_L)(C_j + C_p)) with C_j = ε_s·A/d. Combines with transit time as 1/f² = 1/f_RC² + 1/f_tr².', c: 'E1' },
  { t: 'Saturation velocity', full: 'Saturation velocity v_sat', d: 'Field-independent drift speed reached at high field. Germanium: 0.70×10⁵ m/s for electrons, 0.63×10⁵ m/s for holes.', c: 'E1' },
  { t: 'Dark current', full: 'Dark current I_dark', d: 'Reverse current with no light, I_dark = J_bulk·A + J_surf·√(4πA). Matters through its shot noise √(2q·I_dark·BW_n), mainly at high temperature.', c: 'E1' },
  { t: 'Space-charge screening', full: 'Space-charge screening (photodiode saturation)', d: 'At high optical power the carriers in transit lower the field in the middle of the junction; carriers slow and the photocurrent compresses. Order of magnitude J_sat ~ ε_s·v_sat·(V_R + V_bi)/d².', c: 'E1' },
  { t: 'UTC photodiode', full: 'Uni-travelling-carrier photodiode', d: 'Design in which only the fast electrons cross the drift layer, raising speed and saturation power.', c: 'E1' },
  { t: 'Lateral PIN', full: 'Lateral versus vertical PIN', d: 'Vertical: field across the Ge thickness (set by epitaxy), current crosses the Si/Ge interface. Lateral: field across the gap between implants (set by lithography), current stays in the Ge.', c: 'E1' }
);
