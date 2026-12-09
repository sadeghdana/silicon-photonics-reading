window.GLOSSARY.push(
  { t: 'CPO', full: 'Co-packaged optics', d: 'Optical engines mounted on the same package substrate as the switch or accelerator chip, a few millimetres from its edge, so the electrical channel is a short substrate trace.', c: 'K4' },
  { t: 'Optical engine', full: 'Optical engine', d: 'The assembled PIC + EIC (with its fibre interface) that converts between electrical lanes and light; the unit that is placed around the ASIC in co-packaged optics.', c: 'K4' },
  { t: 'Shoreline', full: 'Shoreline (package edge)', d: 'The perimeter of the chip or package through which signals must escape. Capacity per edge = engines per edge × fibres per engine × wavelengths per fibre × lane rate.', c: 'K4' },
  { t: 'Wirebond', full: 'Wirebond', d: 'A thin wire loop (0.5–1.5 mm) from a chip pad to the substrate or a neighbouring chip. About 1 nH per mm, which with tens of fF of pad capacitance resonates near 20 GHz.', c: 'K4' },
  { t: 'B5', full: 'Controlled-collapse chip connection (solder bump)', d: 'Flip-chip solder bump joining a die to its package substrate at about 130–150 µm pitch; tens of pH of series inductance.', c: 'K4' },
  { t: 'Micro-bump', full: 'Copper pillar / micro-bump', d: 'Copper pillar with a solder cap at about 25–50 µm pitch; typically 10–30 pH and 5–15 fF. Used for EIC-on-PIC and die-on-interposer.', c: 'K4' },
  { t: 'Hybrid bonding', full: 'Hybrid (Cu–Cu) bonding', d: 'Direct copper-to-copper and dielectric-to-dielectric bonding without solder, at 10 µm pitch or less; far below 1 pH and under 1 fF per joint, built at wafer level with no rework.', c: 'K4' },
  { t: 'TSV', full: 'Through-silicon via', d: 'A copper via through a thinned die (about 5–10 µm wide, 50–100 µm deep) that carries power and signals vertically; tens of pH and tens of fF.', c: 'K4' },
  { t: 'TIM', full: 'Thermal interface material', d: 'The compliant layer between a die and its cold plate or lid; k ≈ 3–10 W/(m·K). Its resistance R = t/(k·A) usually dominates the stack.', c: 'K4' },
  { t: 'Thermal resistance', full: 'Thermal resistance', d: 'R_th = t/(k·A) in K/W for one-dimensional conduction. Junction temperature T_j = T_coolant + P·ΣR_th.', c: 'K4' },
  { t: 'CTE', full: 'Coefficient of thermal expansion', d: 'Fractional growth per kelvin (silicon 2.6, organic substrate 12–17, copper 17 ppm/K). Mismatch displacement ΔL = (α₁ − α₂)·ΔT·L.', c: 'K4' },
  { t: 'Expanded-beam connector', full: 'Expanded-beam connector', d: 'A fibre interface that collimates the light to a wide beam with micro-lenses. It relaxes lateral tolerance and gap sensitivity but tightens tilt: d₁dB·θ₁dB = 0.073·λ.', c: 'K4' },
  { t: 'Photonic wire bond', full: 'Photonic wire bond', d: 'A polymer waveguide written in place between two optical facets after the parts are placed, so the waveguide adapts to the placement error.', c: 'K4' },
  { t: 'ELSFP', full: 'External laser small form-factor pluggable', d: 'A front-panel pluggable module that holds the continuous-wave lasers for co-packaged optics, keeping the part most likely to wear out cool and replaceable.', c: 'K4' },
  { t: 'Coffin–Manson', full: 'Coffin–Manson acceleration model', d: 'Temperature-cycling acceleration factor AF = (ΔT_test/ΔT_use)ⁿ, with n ≈ 1–3 for solder fatigue.', c: 'K4' }
);
