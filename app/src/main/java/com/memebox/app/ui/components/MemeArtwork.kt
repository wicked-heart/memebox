package com.memebox.app.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.memebox.app.ui.theme.GlassBorder

@Composable
fun MemeArtwork(
    emoji: String,
    accentColor: Long,
    modifier: Modifier = Modifier,
    size: Dp = 48.dp,
    cornerRadius: Dp = 12.dp,
    fontSize: Int = 22,
    showGlow: Boolean = false
) {
    val primaryColor = Color(accentColor)
    val secondaryColor = Color(accentColor).copy(alpha = 0.35f)
    val gradient = Brush.linearGradient(
        colors = listOf(primaryColor, secondaryColor)
    )

    Box(
        modifier = modifier
            .size(size)
            .then(
                if (showGlow) {
                    Modifier.shadow(
                        elevation = 16.dp,
                        shape = RoundedCornerShape(cornerRadius),
                        ambientColor = primaryColor,
                        spotColor = primaryColor
                    )
                } else Modifier
            )
            .clip(RoundedCornerShape(cornerRadius))
            .background(gradient)
            .border(
                width = 1.dp,
                color = GlassBorder,
                shape = RoundedCornerShape(cornerRadius)
            ),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = emoji,
            fontSize = fontSize.sp
        )
    }
}

