package com.memebox.app.model

data class MemeCategory(
    val id: String,
    val name: String,
    val subtitle: String,
    val emoji: String,
    val startColor: Long,
    val endColor: Long,
    val soundCount: Int
)

