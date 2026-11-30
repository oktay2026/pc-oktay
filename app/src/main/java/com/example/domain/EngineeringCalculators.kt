package com.example.domain

import kotlin.math.pow

data class PcbTraceResult(
    val widthMil: Double,
    val widthMm: Double,
    val crossSectionSqMil: Double,
    val resistancePer10CmOhm: Double,
    val voltageDrop10CmVolts: Double,
    val powerLoss10CmWatts: Double,
)

data class OhmsLawResult(
    val voltageV: Double,
    val currentA: Double,
    val resistanceOhm: Double,
    val powerWatts: Double,
    val recommendedPackage: String,
    val thermalMarginNote: String,
)

object EngineeringCalculators {

    /**
     * Computes PCB trace width using IPC-2221 standard empirical formula:
     * I = k * (dT ^ 0.44) * (A ^ 0.725)
     * k = 0.048 for external layers, 0.024 for internal layers.
     */
    fun calculateIpc2221Trace(
        currentAmps: Double,
        tempRiseC: Double,
        copperWeightOz: Double,
        isExternalLayer: Boolean,
    ): PcbTraceResult {
        val safeCurrent = currentAmps.coerceIn(0.05, 100.0)
        val safeTempRise = tempRiseC.coerceIn(1.0, 100.0)
        val safeCopperOz = copperWeightOz.coerceIn(0.25, 6.0)

        val k = if (isExternalLayer) 0.048 else 0.024
        val areaSqMil = (safeCurrent / (k * safeTempRise.pow(0.44))).pow(1.0 / 0.725)

        // 1 oz copper thickness = 1.378 mil (35 µm)
        val thicknessMil = safeCopperOz * 1.378
        val widthMil = areaSqMil / thicknessMil
        val widthMm = widthMil * 0.0254

        // Copper resistivity at ~25C + tempRise (alpha = 0.00393/C)
        val rho = 1.724e-6 * (1.0 + 0.00393 * safeTempRise) // ohm-cm
        val areaCm2 = areaSqMil * 6.4516e-6
        val lengthCm = 10.0
        val resistance10Cm = (rho * lengthCm) / areaCm2
        val voltageDrop = safeCurrent * resistance10Cm
        val powerLoss = safeCurrent * safeCurrent * resistance10Cm

        return PcbTraceResult(
            widthMil = widthMil,
            widthMm = widthMm,
            crossSectionSqMil = areaSqMil,
            resistancePer10CmOhm = resistance10Cm,
            voltageDrop10CmVolts = voltageDrop,
            powerLoss10CmWatts = powerLoss,
        )
    }

    /**
     * Solves Ohm's law & power dissipation from Voltage and Resistance or Voltage and Current.
     */
    fun calculatePowerAndPackage(
        voltageV: Double,
        resistanceOhm: Double?,
        currentA: Double?,
    ): OhmsLawResult {
        val v = voltageV.coerceAtLeast(0.0)
        val (resolvedR, resolvedI) = when {
            resistanceOhm != null && resistanceOhm > 0.0 -> {
                val i = v / resistanceOhm
                resistanceOhm to i
            }
            currentA != null && currentA > 0.0 -> {
                val r = v / currentA
                r to currentA
            }
            else -> 1000.0 to (v / 1000.0)
        }

        val power = v * resolvedI
        // Recommend 2x derated standard resistor package
        val deratedRequired = power * 2.0
        val (pkg, note) = when {
            deratedRequired <= 0.0625 -> "0402 (1/16 W)" to "2x derated safe (< 31 mW)"
            deratedRequired <= 0.1 -> "0603 (1/10 W)" to "2x derated safe (< 50 mW)"
            deratedRequired <= 0.125 -> "0805 (1/8 W)" to "2x derated safe (< 62.5 mW)"
            deratedRequired <= 0.25 -> "1206 (1/4 W)" to "2x derated safe (< 125 mW)"
            deratedRequired <= 0.5 -> "1210 (1/2 W)" to "2x derated safe (< 250 mW)"
            deratedRequired <= 1.0 -> "2512 (1 W)" to "Use thermal vias & wide pads"
            else -> "THT Power / Chassis" to "Requires heatsink or wirewound"
        }

        return OhmsLawResult(
            voltageV = v,
            currentA = resolvedI,
            resistanceOhm = resolvedR,
            powerWatts = power,
            recommendedPackage = pkg,
            thermalMarginNote = note,
        )
    }
}
