window.GLOSSARY.push(
  { t: 'NRZ', full: 'Non-return-to-zero', d: 'Two-level signalling: one bit per symbol, one threshold, one eye as tall as the swing. First spectral null at the bit rate.', c: 'G2' },
  { t: 'PAM4', full: 'Four-level pulse-amplitude modulation', d: 'Four levels, two bits per symbol, three thresholds and three eyes each one third of the swing. Half the baud of NRZ for the same bit rate.', c: 'G2' },
  { t: 'Baud', full: 'Symbol rate (Bd)', d: 'Symbols per second: f_baud = R_b / log₂M. The analogue bandwidth of a link follows the baud, not the bit rate.', c: 'G2' },
  { t: 'Unit interval', full: 'Unit interval (UI)', d: 'One symbol period, T = 1/f_baud. 18.8 ps at 53.125 GBd.', c: 'G2' },
  { t: 'Gray code', full: 'Gray coding of PAM4', d: 'Bit mapping 00, 01, 11, 10 from the lowest to the highest level, so neighbouring levels differ in one bit and one symbol error costs one bit error.', c: 'G2' },
  { t: 'Eye diagram', full: 'Eye diagram', d: 'Every symbol of a long sequence overlaid on one or two symbol periods. Eye height is the vertical opening at the sampling instant, eye width the horizontal opening at the threshold.', c: 'G2' },
  { t: 'PAM penalty', full: 'Amplitude penalty of PAM-M', d: 'M levels leave M − 1 eyes in one swing: 20·log₁₀(M − 1) electrical dB = 10·log₁₀(M − 1) optical dB. PAM4: 9.54 dB electrical, 4.77 dB optical.', c: 'G2' },
  { t: 'SER', full: 'Symbol-error ratio', d: 'Fraction of symbols decided wrongly. For PAM-M with equal Gaussian noise, SER = 2(1 − 1/M)·Q(d/2σ); with Gray coding BER ≈ SER / log₂M.', c: 'G2' },
  { t: 'Pre-FEC BER', full: 'Bit-error ratio before error correction', d: 'The raw BER the link must deliver to the FEC decoder: 2.4×10⁻⁴ for KP4 RS(544,514) optical links, 5×10⁻⁵ for KR4 RS(528,514).', c: 'G2' },
  { t: 'R_LM', full: 'Level separation mismatch ratio', d: 'PAM4 linearity metric: min(3·ES₁, 3·ES₂, 2 − 3·ES₁, 2 − 3·ES₂), equal to 1 for equally spaced levels. IEEE 802.3 Annex 120D requires ≥ 0.95. A compressed outer eye is (1 + R_LM)/2 of ideal.', c: 'G2' },
  { t: 'Switching jitter', full: 'Transition-dependent eye closure of PAM4', d: 'The 12 PAM4 transitions have three step sizes and cross a threshold at different times, narrowing the eye by up to two thirds of the edge duration even with a perfect clock.', c: 'G2' },
  { t: 'Nyquist frequency', full: 'Nyquist frequency', d: 'Half the symbol rate, f_N = f_baud/2: the fundamental of the fastest alternating pattern. 26.56 GHz for 53.125 GBd.', c: 'G2' },
  { t: 'RIN floor', full: 'Relative-intensity-noise BER floor', d: 'Noise proportional to optical power cannot be outrun with more light. With RIN alone the top PAM4 eye reaches Q = 1/(5·r_I), five times worse than NRZ.', c: 'G2' },
  { t: 'PAM6 / PAM8', full: 'Six- and eight-level PAM', d: 'Candidates beyond PAM4: at most 2.58 and exactly 3 bits per symbol, with 5 and 7 eyes; amplitude penalties 13.98 dB and 16.90 dB electrical against NRZ.', c: 'G2' }
);
