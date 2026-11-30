package com.example

import com.example.data.NovenixRepository
import com.example.domain.EngineeringCalculators
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class NovenixUnitTest {

    @Test
    fun `ipc2221 external trace is narrower than internal trace for same current`() {
        val ext = EngineeringCalculators.calculateIpc2221Trace(
            currentAmps = 5.0,
            tempRiseC = 10.0,
            copperWeightOz = 1.0,
            isExternalLayer = true,
        )
        val internal = EngineeringCalculators.calculateIpc2221Trace(
            currentAmps = 5.0,
            tempRiseC = 10.0,
            copperWeightOz = 1.0,
            isExternalLayer = false,
        )
        assertTrue(ext.widthMm > 0.5)
        assertTrue(internal.widthMm > ext.widthMm)
    }

    @Test
    fun `ohms law recommends appropriate smd package with derating`() {
        val lowPower = EngineeringCalculators.calculatePowerAndPackage(
            voltageV = 5.0,
            resistanceOhm = 1000.0,
            currentA = null,
        )
        assertEquals(0.025, lowPower.powerWatts, 0.001)
        assertTrue(lowPower.recommendedPackage.startsWith("0402"))

        val higherPower = EngineeringCalculators.calculatePowerAndPackage(
            voltageV = 24.0,
            resistanceOhm = 1000.0,
            currentA = null,
        )
        assertEquals(0.576, higherPower.powerWatts, 0.001)
        assertTrue(higherPower.recommendedPackage.contains("THT") || higherPower.recommendedPackage.contains("2512"))
    }

    @Test
    fun `repository contains authentic novenix solutions and contact`() {
        assertTrue(NovenixRepository.solutions.size >= 6)
        assertEquals("info@novenix.tech", NovenixRepository.contactInfo.email)
    }
}
