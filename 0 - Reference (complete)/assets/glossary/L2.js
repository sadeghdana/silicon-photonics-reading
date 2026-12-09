window.GLOSSARY.push(
  { t: 'Energy per bit', full: 'Energy per bit (E_bit)', d: 'Power of everything that serves a link divided by the bit rate it carries: E_bit = P/R. 1 pJ/bit = 1 mW per Gb/s = 1 W per Tb/s.', c: 'L2' },
  { t: 'Static power', full: 'Static power (per lane)', d: 'Power a lane draws whether or not bits flow: laser, thermal tuning, bias, clocks. Its cost per bit is P_static/R, so it falls as the lane gets faster.', c: 'L2' },
  { t: 'Per-bit energy', full: 'Per-bit energy', d: 'Energy spent for every bit or symbol: conversion, equalisation, coding. It stays constant or grows with lane rate.', c: 'L2' },
  { t: 'Slow-and-wide', full: 'Slow-and-wide architecture', d: 'Many simple lanes (4–50 Gb/s NRZ) on many wavelengths, with CMOS drivers and little or no equalisation or FEC. Energy is dominated by static power per lane.', c: 'L2' },
  { t: 'Fast-and-narrow', full: 'Fast-and-narrow architecture', d: 'A few lanes at 100–400 Gb/s PAM4, each with DAC, ADC, equaliser and FEC. Energy is dominated by per-bit electronics.', c: 'L2' },
  { t: 'Optimum lane rate', full: 'Optimum lane rate (R_opt)', d: 'Lane rate of minimum energy per bit. For E = P_static/R + a·R^γ: R_opt = (P_static/(γ·a))^(1/(1+γ)); for γ = 1, R_opt = √(P_static/a) and E_min = 2·P_static/R_opt.', c: 'L2' },
  { t: 'Electronics exponent', full: 'Electronics exponent (γ, lane-rate model)', d: 'Empirical exponent of this chapter\'s model: electronics energy per bit grows as R^γ. Not a physical law; larger for lossy channels that need heavy equalisation.', c: 'L2' },
  { t: '¼CV²', full: 'Capacitive drive energy per bit', d: 'Average supply energy per bit when a capacitance C is switched by random NRZ data over a swing V: CV² on each 0→1 transition, which happens for one bit in four.', c: 'L2' },
  { t: 'Edge density', full: 'Edge (shoreline) bandwidth density', d: 'One-direction bandwidth per millimetre of chip edge for a single row of fibres: D = n_λ·R_lane/p, with p the fibre pitch.', c: 'L2' },
  { t: 'FEC latency', full: 'FEC decode latency', d: 'Delay added by forward error correction, about 100–200 ns per hop for Reed–Solomon codes. 150 ns equals the flight time of 30.6 m of fibre.', c: 'L2' },
  { t: 'Receiverless detection', full: 'Receiverless (amplifier-free) detection', d: 'Miller\'s argument: a photodiode on a node of capacitance C reaches a logic swing ΔV with optical energy C·ΔV·(hν/q)/η, about 1 fJ for 1 fF and 1 V at 1310 nm, with no amplifier.', c: 'L2' },
  { t: 'OCI', full: 'Optical compute interconnect (Intel)', d: 'Intel\'s optical I/O chiplet shown in 2024: 64 lanes of 32 Gb/s per direction, eight wavelengths on each of eight fibre pairs, at a stated 5 pJ/bit.', c: 'L2' },
  { t: 'OIF', full: 'Optical Internetworking Forum', d: 'Industry body that writes the CEI electrical interface agreements; its CEI-112G work quotes a power target of 1.8 pJ/bit for a short-reach SerDes.', c: 'L2' }
);
