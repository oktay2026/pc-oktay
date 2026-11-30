package com.example.ui.theme

import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp

private val NovenixDarkColorScheme = darkColorScheme(
    primary = NovenixCyan,
    onPrimary = NovenixOnCyan,
    primaryContainer = NovenixCyanContainer,
    onPrimaryContainer = NovenixCyan,
    secondary = NovenixSky,
    onSecondary = NovenixNavyDeep,
    secondaryContainer = NovenixSkyContainer,
    onSecondaryContainer = NovenixIceText,
    tertiary = NovenixAmber,
    onTertiary = NovenixNavyDeep,
    tertiaryContainer = NovenixAmberContainer,
    onTertiaryContainer = Color(0xFFFDE68A),
    background = NovenixNavyDeep,
    onBackground = NovenixIceText,
    surface = NovenixNavySurface,
    onSurface = NovenixIceText,
    surfaceVariant = NovenixSlateContainer,
    onSurfaceVariant = NovenixMutedText,
    surfaceContainerLowest = NovenixNavyDeep,
    surfaceContainerLow = NovenixNavySurface,
    surfaceContainer = NovenixSlateContainer,
    surfaceContainerHigh = NovenixSlateElevated,
    outline = NovenixOutlineDark,
    outlineVariant = Color(0xFF1E2D4A),
    error = NovenixErrorDark,
    onError = NovenixNavyDeep,
)

private val NovenixLightColorScheme = lightColorScheme(
    primary = NovenixTealPrimary,
    onPrimary = Color.White,
    primaryContainer = NovenixTealContainer,
    onPrimaryContainer = Color(0xFF00211B),
    secondary = NovenixBlueSecondary,
    onSecondary = Color.White,
    secondaryContainer = NovenixBlueContainer,
    onSecondaryContainer = Color(0xFF001E30),
    tertiary = NovenixAmberLight,
    onTertiary = Color.White,
    tertiaryContainer = Color(0xFFFEF3C7),
    onTertiaryContainer = Color(0xFF451A03),
    background = NovenixLightBg,
    onBackground = NovenixDarkText,
    surface = NovenixLightSurface,
    onSurface = NovenixDarkText,
    surfaceVariant = NovenixLightContainer,
    onSurfaceVariant = NovenixLightMuted,
    surfaceContainerLowest = Color.White,
    surfaceContainerLow = NovenixLightBg,
    surfaceContainer = NovenixLightContainer,
    surfaceContainerHigh = NovenixLightElevated,
    outline = NovenixOutlineLight,
    outlineVariant = Color(0xFFE2E8F0),
    error = NovenixErrorLight,
    onError = Color.White,
)

val NovenixShapes = Shapes(
    small = RoundedCornerShape(10.dp),
    medium = RoundedCornerShape(16.dp),
    large = RoundedCornerShape(22.dp),
    extraLarge = RoundedCornerShape(28.dp),
)

@Composable
fun NovenixTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    dynamicColor: Boolean = false,
    content: @Composable () -> Unit,
) {
    val colorScheme = when {
        dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
            val context = LocalContext.current
            if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
        }
        darkTheme -> NovenixDarkColorScheme
        else -> NovenixLightColorScheme
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = NovenixTypography,
        shapes = NovenixShapes,
        content = content,
    )
}
