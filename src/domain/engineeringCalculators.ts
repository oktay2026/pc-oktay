export interface PcbTraceResult {
  widthMil: number;
  widthMm: number;
  crossSectionSqMil: number;
  resistancePer10CmOhm: number;
  voltageDrop10CmVolts: number;
  powerLoss10CmWatts: number;
}

export interface OhmsLawResult {
  voltageV: number;
  currentA: number;
  resistanceOhm: number;
  powerWatts: number;
  recommendedPackage: string;
  thermalMarginNote: string;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function calculateIpc2221Trace(
  currentAmps: number,
  tempRiseC: number,
  copperWeightOz: number,
  isExternalLayer: boolean,
): PcbTraceResult {
  const safeCurrent = clamp(currentAmps, 0.05, 100.0);
  const safeTempRise = clamp(tempRiseC, 1.0, 100.0);
  const safeCopperOz = clamp(copperWeightOz, 0.25, 6.0);

  const k = isExternalLayer ? 0.048 : 0.024;
  const areaSqMil = Math.pow(safeCurrent / (k * Math.pow(safeTempRise, 0.44)), 1.0 / 0.725);

  const thicknessMil = safeCopperOz * 1.378;
  const widthMil = areaSqMil / thicknessMil;
  const widthMm = widthMil * 0.0254;

  const rho = 1.724e-6 * (1.0 + 0.00393 * safeTempRise);
  const areaCm2 = areaSqMil * 6.4516e-6;
  const lengthCm = 10.0;
  const resistance10Cm = (rho * lengthCm) / areaCm2;
  const voltageDrop = safeCurrent * resistance10Cm;
  const powerLoss = safeCurrent * safeCurrent * resistance10Cm;

  return {
    widthMil,
    widthMm,
    crossSectionSqMil: areaSqMil,
    resistancePer10CmOhm: resistance10Cm,
    voltageDrop10CmVolts: voltageDrop,
    powerLoss10CmWatts: powerLoss,
  };
}

export function calculatePowerAndPackage(
  voltageV: number,
  resistanceOhm: number | null,
  currentA: number | null,
): OhmsLawResult {
  const v = Math.max(0.0, voltageV);
  let resolvedR: number;
  let resolvedI: number;

  if (resistanceOhm !== null && resistanceOhm > 0.0) {
    resolvedR = resistanceOhm;
    resolvedI = v / resistanceOhm;
  } else if (currentA !== null && currentA > 0.0) {
    resolvedR = v / currentA;
    resolvedI = currentA;
  } else {
    resolvedR = 1000.0;
    resolvedI = v / 1000.0;
  }

  const power = v * resolvedI;
  const deratedRequired = power * 2.0;

  let recommendedPackage: string;
  let thermalMarginNote: string;

  if (deratedRequired <= 0.0625) {
    recommendedPackage = '0402 (1/16 W)';
    thermalMarginNote = '2x derated safe (< 31 mW)';
  } else if (deratedRequired <= 0.1) {
    recommendedPackage = '0603 (1/10 W)';
    thermalMarginNote = '2x derated safe (< 50 mW)';
  } else if (deratedRequired <= 0.125) {
    recommendedPackage = '0805 (1/8 W)';
    thermalMarginNote = '2x derated safe (< 62.5 mW)';
  } else if (deratedRequired <= 0.25) {
    recommendedPackage = '1206 (1/4 W)';
    thermalMarginNote = '2x derated safe (< 125 mW)';
  } else if (deratedRequired <= 0.5) {
    recommendedPackage = '1210 (1/2 W)';
    thermalMarginNote = '2x derated safe (< 250 mW)';
  } else if (deratedRequired <= 1.0) {
    recommendedPackage = '2512 (1 W)';
    thermalMarginNote = 'Use thermal vias & wide pads';
  } else {
    recommendedPackage = 'THT Power / Chassis';
    thermalMarginNote = 'Requires heatsink or wirewound';
  }

  return {
    voltageV: v,
    currentA: resolvedI,
    resistanceOhm: resolvedR,
    powerWatts: power,
    recommendedPackage,
    thermalMarginNote,
  };
}
