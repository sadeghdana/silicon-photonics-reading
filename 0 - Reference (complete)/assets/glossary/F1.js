window.GLOSSARY.push(
  { t: 'dB', full: 'Decibel', d: 'A ratio on a log scale: 10·log₁₀(P₂/P₁) for powers, 20·log₁₀(V₂/V₁) for amplitudes. 3 dB is a factor 2 in power, 10 dB a factor 10; gains and losses in a chain add.', c: 'F1' },
  { t: 'dBm', full: 'Decibels relative to 1 mW', d: 'Absolute power on a log scale: P[dBm] = 10·log₁₀(P / 1 mW). 0 dBm = 1 mW, +13 dBm = 20 mW, −10 dBm = 100 µW. dBm ± dB = dBm.', c: 'F1' },
  { t: 'dB(o), dB(e)', full: 'Optical and electrical decibels', d: 'dB(o) = 10·log of the optical power ratio; dB(e) = 20·log of the photocurrent ratio. A photodiode converts optical power to current, so 1 dB(o) = 2 dB(e).', c: 'F1' },
  { t: 'α', full: 'Attenuation coefficient', d: 'Power decays as P(z) = P₀·exp(−αz), with α in cm⁻¹ (chip) or km⁻¹ (fibre). In decibels: α_dB = 4.343·α, in dB/cm or dB/km.', c: 'F1' },
  { t: 'Np', full: 'Neper', d: 'Natural-log unit of amplitude attenuation used for RF lines: V(z) = V₀·exp(−α_Np·z). 1 Np = 8.686 dB.', c: 'F1' },
  { t: 'Photon energy', full: 'Photon energy E_ph', d: 'E_ph = hf = hc/λ ≈ 1.24 eV / λ[µm]. 0.95 eV at 1310 nm, 0.80 eV at 1550 nm.', c: 'F1' },
  { t: 'Δf–Δλ', full: 'Frequency–wavelength interval conversion', d: 'Δf = (c/λ²)·Δλ. 1 nm is 175 GHz at 1310 nm and 125 GHz at 1550 nm; 100 GHz is 0.8 nm at 1550 nm.', c: 'F1' },
  { t: 'Bd', full: 'Baud (symbol rate)', d: 'Symbols per second, R_s. Bit rate R_b = R_s·log₂M for M levels: 53.125 GBd PAM4 carries 106.25 Gb/s.', c: 'F1' },
  { t: 'pJ/bit', full: 'Energy per bit', d: 'E_bit = P/R_b. 1 pJ/bit = 1 mW per Gb/s = 1 W per Tb/s. Always ask what the power includes (laser, SerDes, cooling).', c: 'F1' },
  { t: 'V_T', full: 'Thermal voltage', d: 'V_T = kT/q = 25.9 mV at 300 K; kT = 4.14·10⁻²¹ J = 25.9 meV.', c: 'F1' },
  { t: 'dBΩ', full: 'Decibel-ohms', d: 'Transimpedance on a log scale: 20·log₁₀(Z_T / 1 Ω). 60 dBΩ = 1 kΩ.', c: 'F1' }
);
