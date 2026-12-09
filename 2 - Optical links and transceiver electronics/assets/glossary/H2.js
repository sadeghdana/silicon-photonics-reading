window.GLOSSARY.push(
  { t: 'Input-referred noise current', full: 'Input-referred noise current I_n,TIA', d: 'Fictitious current source at the TIA input that reproduces the output noise: I_n,TIA²(f) = V_n,out²(f)/|Z_T(f)|², in A²/Hz. Compares directly with the photocurrent.', c: 'H2' },
  { t: 'RMS noise current', full: 'Input-referred rms noise current i_n,TIA^rms', d: 'Output rms noise voltage divided by the midband transimpedance; typically 0.5–5 µA. The quantity that sets receiver sensitivity.', c: 'H2' },
  { t: 'Averaged noise density', full: 'Averaged input-referred noise current density', d: 'I_n^avg = i_n^rms/√BW_3dB, in pA/√Hz. Used to compare TIAs of different speed; larger than the low-frequency density because of the f² noise.', c: 'H2' },
  { t: 'f² noise', full: 'f² (induced) noise', d: 'Part of the input-referred noise PSD that rises as f²: the amplifier\'s white input voltage noise acting on the input capacitance, 4kTΓ·(2πC_T)²·f²/g_m for a FET.', c: 'H2' },
  { t: 'Channel noise', full: 'FET channel thermal noise', d: 'Drain-current noise 4kTΓ·g_m; referred to the gate it is a white voltage noise 4kTΓ/g_m.', c: 'H2' },
  { t: 'Γ (channel-noise factor)', full: 'Channel-noise factor Γ', d: 'Multiplier in the FET channel noise 4kTΓ·g_m: about 0.7 for long-channel devices, 1–2 for short-channel FETs.', c: 'H2' },
  { t: 'f² corner', full: 'f² corner frequency', d: 'Frequency where the f² noise equals the feedback-resistor floor: f_c = √(g_m/(Γ·R_F))/(2πC_T).', c: 'H2' },
  { t: 'Noise bandwidth', full: 'Noise bandwidths BW_n and BW_n2', d: 'Equivalent brick-wall bandwidths for white and for f² noise; they depend only on the shape of |Z_T(f)|. Butterworth: 1.11 and 1.49 × BW_3dB.', c: 'H2' },
  { t: 'Personick integrals', full: 'Personick integrals', d: 'Normalised noise-bandwidth integrals for white and f² noise introduced by S. D. Personick (1973) for receiver noise calculations.', c: 'H2' },
  { t: 'B³ law', full: 'Cubic noise–bandwidth law', d: 'In a fixed technology, with R_F at the transimpedance limit, mean-square TIA noise ∝ C_T·BW³: doubling bandwidth costs 9 dB electrical = 4.5 dB optical sensitivity.', c: 'H2' },
  { t: 'Capacitance matching', full: 'Optimum input-transistor size', d: 'The f² noise ∝ (C_D + C_I)²/g_m is minimum when the input FET capacitance equals the detector capacitance, C_I = C_D; the minimum is ∝ C_D/f_T.', c: 'H2' },
  { t: 'Gate leakage noise', full: 'Gate-leakage shot noise', d: 'White shot noise 2qI_G of the input FET gate current; usually small compared with the feedback-resistor noise 4kT/R_F.', c: 'H2' },
  { t: 'Shot-noise crossover', full: 'Shot-noise crossover photocurrent', d: 'Photocurrent at which 2qI_p equals the TIA averaged density squared: I = (I_n^avg)²/2q; 15 pA/√Hz ↔ 0.70 mA.', c: 'H2' }
);
