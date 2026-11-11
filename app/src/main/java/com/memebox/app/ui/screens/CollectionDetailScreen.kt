package com.memebox.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Shuffle
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.memebox.app.model.MemeCollection
import com.memebox.app.ui.components.TrackListItem
import com.memebox.app.ui.theme.DarkBackground
import com.memebox.app.ui.theme.DarkBorder
import com.memebox.app.ui.theme.DarkCardSurface
import com.memebox.app.ui.theme.GlassBorder
import com.memebox.app.ui.theme.NeonOrange
import com.memebox.app.ui.theme.NeonPurple
import com.memebox.app.ui.theme.TextMuted
import com.memebox.app.ui.theme.TextPrimary
import com.memebox.app.ui.theme.TextSecondary
import com.memebox.app.viewmodel.MemeBoxUiState
import com.memebox.app.viewmodel.MemeBoxViewModel

@Composable
fun CollectionDetailScreen(
    collection: MemeCollection,
    uiState: MemeBoxUiState,
    viewModel: MemeBoxViewModel,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    val collectionTracks = remember(collection.trackIds, uiState.allTracks) {
        collection.trackIds.mapNotNull { id -> uiState.allTracks.find { it.id == id } }
    }

    val gradient = Brush.linearGradient(
        colors = listOf(
            Color(collection.startColor),
            Color(collection.endColor).copy(alpha = 0.6f)
        )
    )

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(DarkBackground),
        contentPadding = PaddingValues(bottom = 120.dp)
    ) {
        // Top Back Bar
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                IconButton(
                    onClick = onBack,
                    modifier = Modifier
                        .size(40.dp)
                        .clip(CircleShape)
                        .background(DarkCardSurface)
                ) {
                    Icon(
                        imageVector = Icons.Default.ArrowBack,
                        contentDescription = "Back",
                        tint = TextPrimary,
                        modifier = Modifier.size(22.dp)
                    )
                }

                Spacer(modifier = Modifier.width(12.dp))

                Text(
                    text = "Playlist",
                    color = TextPrimary,
                    fontSize = 17.sp,
                    fontWeight = FontWeight.Bold
                )
            }
        }

        // Header Artwork & Details
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 24.dp, vertical = 8.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                // Large Artwork Box
                Box(
                    modifier = Modifier
                        .size(180.dp)
                        .clip(RoundedCornerShape(26.dp))
                        .background(gradient)
                        .border(1.5.dp, GlassBorder, RoundedCornerShape(26.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = collection.emoji,
                        fontSize = 80.sp
                    )
                }

                Spacer(modifier = Modifier.height(18.dp))

                Text(
                    text = collection.name,
                    color = TextPrimary,
                    fontSize = 22.sp,
                    fontWeight = FontWeight.Black
                )

                Spacer(modifier = Modifier.height(6.dp))

                Text(
                    text = collection.description,
                    color = TextSecondary,
                    fontSize = 13.sp,
                    lineHeight = 18.sp
                )

                Spacer(modifier = Modifier.height(8.dp))

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.Center
                ) {
                    Text(
                        text = "Curated by ${collection.curator}",
                        color = NeonPurple,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                    Text(text = " • ", color = TextMuted)
                    Text(
                        text = "${collectionTracks.size} sounds",
                        color = TextMuted,
                        fontSize = 12.sp
                    )
                    Text(text = " • ", color = TextMuted)
                    Icon(
                        imageVector = Icons.Default.Favorite,
                        contentDescription = null,
                        tint = NeonOrange,
                        modifier = Modifier.size(13.dp)
                    )
                    Spacer(modifier = Modifier.width(3.dp))
                    Text(
                        text = collection.likesCount,
                        color = TextMuted,
                        fontSize = 12.sp
                    )
                }

                Spacer(modifier = Modifier.height(20.dp))

                // Play All & Shuffle Action Buttons
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Button(
                        onClick = {
                            collectionTracks.firstOrNull()?.let {
                                viewModel.playTrack(it, collectionTracks)
                            }
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = NeonPurple),
                        shape = RoundedCornerShape(16.dp),
                        modifier = Modifier
                            .weight(1f)
                            .height(48.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Default.PlayArrow,
                            contentDescription = null,
                            tint = Color.White,
                            modifier = Modifier.size(20.dp)
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(
                            text = "Play All",
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color.White
                        )
                    }

                    Button(
                        onClick = {
                            if (collectionTracks.isNotEmpty()) {
                                val randomTrack = collectionTracks.random()
                                viewModel.playTrack(randomTrack, collectionTracks)
                                viewModel.toggleShuffle()
                            }
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = DarkCardSurface),
                        shape = RoundedCornerShape(16.dp),
                        modifier = Modifier
                            .weight(1f)
                            .height(48.dp)
                            .border(1.dp, DarkBorder, RoundedCornerShape(16.dp))
                    ) {
                        Icon(
                            imageVector = Icons.Default.Shuffle,
                            contentDescription = null,
                            tint = NeonOrange,
                            modifier = Modifier.size(18.dp)
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(
                            text = "Shuffle",
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Bold,
                            color = TextPrimary
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.height(14.dp))
        }

        // Track List
        itemsIndexed(collectionTracks) { index, track ->
            val isCurrent = uiState.playback.currentTrack?.id == track.id
            val isPlaying = isCurrent && uiState.playback.isPlaying
            val isLiked = uiState.likedTrackIds.contains(track.id)

            TrackListItem(
                track = track,
                isCurrentTrack = isCurrent,
                isPlaying = isPlaying,
                isLiked = isLiked,
                rank = index + 1,
                onTrackClick = { viewModel.playTrack(track, collectionTracks) },
                onLikeClick = { viewModel.toggleLike(track.id) },
                onMoreClick = { viewModel.setTrackToAddToPlaylist(track) },
                modifier = Modifier.padding(horizontal = 14.dp)
            )
        }
    }
}

