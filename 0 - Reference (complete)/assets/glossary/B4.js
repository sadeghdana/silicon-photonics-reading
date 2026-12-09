window.GLOSSARY.push(
  { t: 'Ring resonator', full: 'Microring resonator', d: 'A waveguide closed on itself and coupled to a bus. It is on resonance when the round trip is a whole number of wavelengths: n_eff·L = m·λ.', c: 'B4' },
  { t: 'All-pass ring', full: 'All-pass (single-bus) ring resonator', d: 'A ring coupled to one bus waveguide. Its through-port spectrum has a dip at each resonance; described completely by r, a and φ.', c: 'B4' },
  { t: 'Add-drop ring', full: 'Add-drop (two-bus) ring resonator', d: 'A ring coupled to two bus waveguides. On-resonance light leaves at the drop port; the rest continues to the through port. Critical when r₁ = a·r₂.', c: 'B4' },
  { t: 'FSR', full: 'Free spectral range', d: 'Spacing between neighbouring resonances: FSR = λ²/(n_g·L) in wavelength, c/(n_g·L) in frequency. 9.1 nm for R = 10 µm at 1550 nm.', c: 'B4' },
  { t: 'FWHM', full: 'Full width at half maximum', d: 'Linewidth of a resonance: FWHM = (1 − ra)·λ²/(π·n_g·L·√(ra)) for an all-pass ring.', c: 'B4' },
  { t: 'Q', full: 'Quality factor', d: 'Q = λ/FWHM = ω₀·τ_p: how many optical cycles (× 2π) the stored energy survives. The optical bandwidth is f₀/Q.', c: 'B4' },
  { t: 'Loaded Q', full: 'Loaded quality factor Q_L', d: 'Q of the ring including the coupler: 1/Q_L = 1/Q_i + 1/Q_c. At critical coupling Q_L = Q_i/2.', c: 'B4' },
  { t: 'Intrinsic Q', full: 'Intrinsic quality factor Q_i', d: 'Q set by waveguide loss alone: Q_i = 2π·n_g/(λ·α), with α the power loss in m⁻¹.', c: 'B4' },
  { t: 'Finesse', full: 'Finesse', d: 'F = FSR/FWHM = π·√(ra)/(1 − ra). Depends only on the total round-trip loss, not on the ring length.', c: 'B4' },
  { t: 'Self-coupling r', full: 'Self-coupling amplitude', d: 'Fraction of the field that stays in its own waveguide at the coupler; r² + κ² = 1, where κ² is the power coupled across.', c: 'B4' },
  { t: 'Round-trip amplitude a', full: 'Round-trip amplitude transmission', d: 'Field amplitude left after one lap of the ring: a² = exp(−α·L).', c: 'B4' },
  { t: 'Critical coupling', full: 'Critical coupling', d: 'r = a (κ² = 1 − a²): the power coupled in per pass equals the power lost per round trip, so the on-resonance transmission is zero.', c: 'B4' },
  { t: 'Under-coupling', full: 'Under-coupled ring', d: 'r > a: the coupler is weaker than the round-trip loss. The output phase returns to its starting value across the resonance.', c: 'B4' },
  { t: 'Over-coupling', full: 'Over-coupled ring', d: 'r < a: the coupler is stronger than the round-trip loss. The output phase winds a full 2π across the resonance.', c: 'B4' },
  { t: 'Field build-up', full: 'Intracavity power build-up', d: 'B = P_ring/P_in = κ²/(1 − ra)² on resonance; ≈ F/π at critical coupling.', c: 'B4' }
);
