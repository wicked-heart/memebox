package com.memebox.app.model

data class MemeCollection(
    val id: String,
    val name: String,
    val description: String,
    val curator: String,
    val emoji: String,
    val startColor: Long,
    val endColor: Long,
    val likesCount: String,
    val trackIds: List<String>
)

