package com.memebox.app.ui.theme

import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color

// MemeBox Core Colors - Dark, Punchy, Cyber Internet Culture
val DarkBackground = Color(0xFF0B0E14)
val DarkSurface = Color(0xFF131722)
val DarkCardSurface = Color(0xFF1B2234)
val DarkCardHover = Color(0xFF242C42)
val DarkBorder = Color(0xFF273148)

// Accent Neons
val NeonPurple = Color(0xFF8B5CF6)
val NeonPurpleLight = Color(0xFFA78BFA)
val NeonPurpleDark = Color(0xFF6D28D9)
val NeonOrange = Color(0xFFFF5E3A)
val NeonCyan = Color(0xFF00F5D4)
val NeonAmber = Color(0xFFFBBF24)
val NeonPink = Color(0xFFEC4899)
val NeonGreen = Color(0xFF10B981)

// Typography Colors
val TextPrimary = Color(0xFFF8FAFC)
val TextSecondary = Color(0xFF94A3B8)
val TextMuted = Color(0xFF64748B)

// Glass surfaces
val GlassSurface = Color(0xCC131722)
val GlassSurfaceLight = Color(0x1FFFFFFF)
val GlassBorder = Color(0x33A78BFA)

// Gradients
val PurpleOrangeGradient = Brush.horizontalGradient(
    colors = listOf(NeonPurple, NeonOrange)
)
val CyanPurpleGradient = Brush.linearGradient(
    colors = listOf(NeonCyan, NeonPurple)
)
val PinkOrangeGradient = Brush.linearGradient(
    colors = listOf(NeonPink, NeonOrange)
)
val DarkSurfaceGradient = Brush.verticalGradient(
    colors = listOf(Color(0xFF192030), DarkSurface)
)
val PlayerBackdropGradient = Brush.verticalGradient(
    colors = listOf(
        Color(0xFF221538),
        Color(0xFF111422),
        DarkBackground
    )
)

