window.GLOSSARY.push(
  { t: 'TIA', full: 'Transimpedance amplifier', d: 'Current-in, voltage-out amplifier that follows the photodiode: v_out = −R_T·i_p. Usually an inverting amplifier with a feedback resistor R_F (shunt feedback).', c: 'H1' },
  { t: 'Transimpedance', full: 'Transimpedance R_T (Ω or dBΩ)', d: 'Output voltage per unit input current, Z_T = v_out/i_p. For a shunt-feedback TIA R_T = A·R_F/(A+1) ≈ R_F. In dBΩ: 20·log₁₀(R_T/1 Ω); 500 Ω = 54 dBΩ.', c: 'H1' },
  { t: 'Shunt feedback', full: 'Shunt-feedback TIA', d: 'A resistor R_F from output to input of an inverting amplifier of gain −A. Input resistance R_F/(A+1), bandwidth (A+1)/(2πR_F·C_T) for an ideal amplifier, noise still that of R_F.', c: 'H1' },
  { t: 'C_T', full: 'Total input capacitance', d: 'C_T = C_D + C_I: photodiode (plus pads) and amplifier input capacitance at the TIA input node. A TIA is tuned for one value of C_T.', c: 'H1' },
  { t: 'Input resistance (TIA)', full: 'Input resistance R_I', d: 'R_I = R_F/(A+1) for a shunt-feedback TIA; the resistance the photodiode capacitance charges through.', c: 'H1' },
  { t: 'Transimpedance limit', full: 'Transimpedance limit', d: 'For a flat (Q ≤ 0.707) shunt-feedback TIA, R_T ≤ A₀f_A/(2π·C_T·BW²): achievable gain falls with the square of bandwidth.', c: 'H1' },
  { t: 'Gain-bandwidth product', full: 'Gain-bandwidth product A₀·f_A', d: 'Low-frequency gain times pole frequency of the single-pole amplifier inside the TIA; roughly proportional to the transistor f_T.', c: 'H1' },
  { t: 'Butterworth response', full: 'Butterworth (maximally flat) response', d: 'Second-order response with Q = 1/√2: no amplitude peaking, 4.3 % step overshoot. A shunt-feedback TIA reaches it when f_A = 2A₀/(2πR_F·C_T).', c: 'H1' },
  { t: 'Bessel–Thomson response', full: 'Bessel–Thomson response', d: 'Second-order response with Q = 0.577: flattest group delay, 0.43 % overshoot, a little less bandwidth than Butterworth.', c: 'H1' },
  { t: 'Overload current', full: 'Input overload current (peak-to-peak)', d: 'Largest input current swing a TIA tolerates before distortion or jitter becomes unacceptable; the smaller of (A+1)·v_I,ovl/R_F and v_O,ovl/R_T.', c: 'H1' },
  { t: 'Dynamic range (TIA)', full: 'Input dynamic range', d: 'Ratio of overload current (NRZ, limiting) or maximum linear current (PAM4, equalised) to the sensitivity current.', c: 'H1' },
  { t: 'Regulated cascode', full: 'Regulated-cascode input stage', d: 'Common-gate input transistor whose gate is driven by a booster amplifier of gain B₀; input pole (B₀+1)·g_m/C_T, two real poles, no peaking for any detector capacitance.', c: 'H1' },
  { t: 'AGC', full: 'Automatic gain control', d: 'Slow loop that lowers the transimpedance (e.g. R_F) or the gain of a variable-gain amplifier at high optical power so the output stays in the linear range.', c: 'H1' },
  { t: 'Offset control', full: 'Offset (DC) control loop', d: 'Slow loop that subtracts the average photocurrent at the TIA input so the signal swings symmetrically.', c: 'H1' },
  { t: 'Inductive broadbanding', full: 'Series-inductor broadbanding', d: 'An inductor L_S = (2/3)·R_I²·C_T between photodiode and TIA (with C_D = 3C_I) gives a maximally flat response with twice the single-pole bandwidth.', c: 'H1' }
);
