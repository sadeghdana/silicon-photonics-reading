window.GLOSSARY.push(
  { t: 'IM-DD', full: 'Intensity modulation, direct detection', d: 'The transmitter puts the bits on the optical power and the receiver measures power with a photodiode: I = ℛ·P. Phase is lost. The format of links inside the data centre.', c: 'G1' },
  { t: 'OMA', full: 'Optical modulation amplitude', d: 'P₁ − P₀, the optical swing between the one and zero levels. OMA = 2·P_avg·(ER−1)/(ER+1). For PAM4 the outer OMA is P₃ − P₀.', c: 'G1' },
  { t: 'Extinction ratio', full: 'Extinction ratio ER', d: 'ER = P₁/P₀, the ratio of the one level to the zero level, usually in dB. Silicon modulators typically run at 3–6 dB.', c: 'G1' },
  { t: 'ER penalty', full: 'Extinction-ratio power penalty', d: 'Extra average power needed, relative to ER = ∞, for the same OMA: (ER+1)/(ER−1). 0.87 dB at 10 dB ER, 2.2 dB at 6 dB, 4.2 dB at 3.5 dB.', c: 'G1' },
  { t: 'Responsivity', full: 'Photodiode responsivity ℛ', d: 'Photocurrent per unit optical power, ℛ = η·q/hν = η·λ[µm]/1.24 A/W. Ceiling 1.06 A/W at 1310 nm and 1.25 A/W at 1550 nm.', c: 'G1' },
  { t: 'TIA', full: 'Transimpedance amplifier', d: 'The amplifier that turns photocurrent into voltage, V = Z_T·I. Its input-referred rms noise current sets the receiver sensitivity.', c: 'G1' },
  { t: 'Personick Q', full: 'Personick Q factor', d: 'Signal swing over twice the rms noise for two levels with equal noise: Q = i_pp/(2·i_n). Q = 7.03 gives BER 10⁻¹².', c: 'G1' },
  { t: 'Sensitivity', full: 'Receiver sensitivity', d: 'The received power (average or OMA) that just meets the target BER with an ideal signal.', c: 'G1' },
  { t: 'Link budget', full: 'Link (power) budget', d: 'In dB: P_rx = P_tx − Σ losses, and margin = P_rx − P_sens − Σ penalties.', c: 'G1' },
  { t: 'Power penalty', full: 'Power penalty', d: 'The extra received power needed to restore the target BER when an impairment is present: PP = P_sens(with)/P_sens(without), quoted in dB.', c: 'G1' },
  { t: 'Modulation loss', full: 'Modulation loss', d: 'The gap in dB between the CW power entering a modulator (after insertion loss) and the OMA that leaves it, caused by finite drive swing. Typically 1–4 dB.', c: 'G1' },
  { t: 'TDECQ', full: 'Transmitter and dispersion eye closure, quaternary', d: 'The PAM4 transmitter quality metric: the eye imperfection expressed as an equivalent power loss in dB. 400GBASE-DR4 allows up to 3.4 dB and budgets in OMA − TDECQ.', c: 'G1' },
  { t: 'DR4 / FR4', full: 'Parallel-fibre and WDM four-lane links', d: 'DR4: four lanes at one wavelength (1310 nm) on four parallel single-mode fibres each way, 500 m. FR4: four wavelengths multiplexed onto one fibre each way, 2 km.', c: 'G1' },
  { t: 'Coherent detection', full: 'Coherent detection', d: 'Mixing the signal with a local-oscillator laser so the photocurrent contains 2ℛ·√(P_s·P_LO)·cos(φ_s − φ_LO): amplitude and phase on both polarisations are recovered.', c: 'G1' }
);
