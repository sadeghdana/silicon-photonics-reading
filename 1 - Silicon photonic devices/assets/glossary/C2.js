window.GLOSSARY.push(
  { t: 'Relaxation oscillation', full: '', d: 'The damped ringing of carrier and photon densities after any disturbance of a laser above threshold. The two stores refill each other like an LC tank.', c: 'C2' },
  { t: 'Relaxation-resonance frequency', full: 'f_R = ω_R/2π', d: 'Natural frequency of the carrier–photon pair: ω_R² ≈ v_g·a·N_p/τ_p = v_g·a·η_i(I − I_th)/(qV_p). Grows as √(I − I_th).', c: 'C2' },
  { t: 'Damping factor', full: 'γ', d: 'Decay rate of the relaxation oscillation (the envelope falls as e^(−γt/2)): γ = K·f_R² + γ₀. Widest bandwidth at γ = √2·ω_R.', c: 'C2' },
  { t: 'K-factor', full: 'K', d: 'Slope of damping versus f_R²: K = 4π²τ_p(1 + Γa_p/a). It alone sets the intrinsic bandwidth ceiling 2π√2/K ≈ 8.9/K (K in ns, result in GHz).', c: 'C2' },
  { t: 'D-factor', full: '', d: 'Slope of f_R versus √(I − I_th), in GHz/√mA: D = (1/2π)√(η_i v_g a/qV_p). MCEF ≈ 1.55·D is the same for the 3 dB bandwidth.', c: 'C2' },
  { t: 'Gain compression', full: 'ε', d: 'Fall of gain at high photon density, g ∝ 1/(1 + εN_p), from spectral and spatial hole burning and carrier heating. ε ≈ 10⁻¹⁷ cm³. Raises the K-factor.', c: 'C2' },
  { t: 'Differential carrier lifetime', full: 'τ_ΔN', d: 'Lifetime of a small change of carrier density: 1/τ_ΔN = dR/dN ≈ A + 2BN + 3CN². Two to three times shorter than the total lifetime τ.', c: 'C2' },
  { t: 'Modulation response', full: 'H(f)', d: 'Small-signal transfer from current to light: H = f_R²/(f_R² − f² + j f γ/2π). Flat, a peak near f_R, then −40 dB/decade. f₃dB ≈ 1.55 f_R at low damping.', c: 'C2' },
  { t: 'Turn-on delay', full: 't_d', d: 'Time for the carriers to fill up to threshold after a current step from below threshold: t_d = τ·ln[(I_f − I_i)/(I_f − I_th)] for a constant lifetime. Nanoseconds from zero bias.', c: 'C2' },
  { t: 'Pattern effect', full: '', d: 'Data-dependent edge timing and amplitude of a directly modulated laser: the carrier density remembers the previous bits, so a "1" after many "0"s turns on later.', c: 'C2' },
  { t: 'Parasitic pole', full: 'f_RC', d: 'Low-pass formed by series resistance and pad, junction and package capacitance in front of the active layer: H_RC = 1/(1 + jf/f_RC). Bias current does not move it.', c: 'C2' },
  { t: 'Transport factor', full: 'χ', d: 'χ ≈ 1 + τ_s/τ_e in quantum-well lasers with separate-confinement layers: carrier capture time adds an RC-like roll-off and lowers the effective differential gain to a/χ.', c: 'C2' },
  { t: 'DML', full: 'Directly modulated laser', d: 'A laser whose drive current carries the data. Cheapest transmitter, but limited by √(I − I_th) scaling of f_R, damping (K-factor), chirp and a "0" level kept above threshold.', c: 'C2' }
);
