package com.memebox.app.model

data class MemeTrack(
    val id: String,
    val title: String,
    val category: String,
    val origin: String,
    val description: String,
    val durationSeconds: Int,
    val playCount: String,
    val tagline: String,
    val accentColor: Long,
    val emoji: String,
    val isTrending: Boolean = false,
    val isBrainrot: Boolean = false
) {
    val formattedDuration: String
        get() {
            val minutes = durationSeconds / 60
            val seconds = durationSeconds % 60
            return String.format("%d:%02d", minutes, seconds)
        }
}

