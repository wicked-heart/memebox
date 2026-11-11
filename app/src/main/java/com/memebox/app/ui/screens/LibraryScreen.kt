package com.memebox.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.CloudDownload
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.memebox.app.model.MemeCollection
import com.memebox.app.model.MemeTrack
import com.memebox.app.ui.components.MemeArtwork
import com.memebox.app.ui.components.SectionHeader
import com.memebox.app.ui.components.TrackListItem
import com.memebox.app.ui.theme.DarkBackground
import com.memebox.app.ui.theme.DarkBorder
import com.memebox.app.ui.theme.DarkCardSurface
import com.memebox.app.ui.theme.NeonGreen
import com.memebox.app.ui.theme.NeonOrange
import com.memebox.app.ui.theme.NeonPurple
import com.memebox.app.ui.theme.TextMuted
import com.memebox.app.ui.theme.TextPrimary
import com.memebox.app.ui.theme.TextSecondary
import com.memebox.app.viewmodel.MemeBoxUiState
import com.memebox.app.viewmodel.MemeBoxViewModel
import com.memebox.app.viewmodel.UserPlaylist

@Composable
fun LibraryScreen(
    uiState: MemeBoxUiState,
    viewModel: MemeBoxViewModel,
    onOpenCollection: (MemeCollection) -> Unit,
    modifier: Modifier = Modifier
) {
    var selectedFilter by remember { mutableStateOf("All") }
    val filters = listOf("All", "Playlists", "Liked Sounds", "Saved")

    val likedTracks = remember(uiState.likedTrackIds, uiState.allTracks) {
        uiState.likedTrackIds.mapNotNull { id -> uiState.allTracks.find { it.id == id } }
    }

    val savedTracks = remember(uiState.savedTrackIds, uiState.allTracks) {
        uiState.savedTrackIds.mapNotNull { id -> uiState.allTracks.find { it.id == id } }
    }

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(DarkBackground),
        contentPadding = PaddingValues(bottom = 120.dp)
    ) {
        // Library Header
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 16.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text(
                        text = "Your Library",
                        style = MaterialTheme.typography.headlineLarge.copy(
                            color = TextPrimary,
                            fontWeight = FontWeight.Black
                        )
                    )
                    Text(
                        text = "Saved memes, custom playlists & liked clips",
                        style = MaterialTheme.typography.bodySmall.copy(color = TextMuted),
                        modifier = Modifier.padding(top = 2.dp)
                    )
                }

                // Add Playlist Button
                IconButton(
                    onClick = {
                        viewModel.createPlaylist("Chaos Mix #${uiState.userPlaylists.size + 1}")
                    },
                    modifier = Modifier
                        .size(40.dp)
                        .clip(CircleShape)
                        .background(NeonPurple)
                ) {
                    Icon(
                        imageVector = Icons.Default.Add,
                        contentDescription = "New Playlist",
                        tint = Color.White,
                        modifier = Modifier.size(22.dp)
                    )
                }
            }
        }

        // Filter Chips Row
        item {
            LazyRow(
                contentPadding = PaddingValues(horizontal = 20.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier.padding(bottom = 12.dp)
            ) {
                items(filters) { filter ->
                    val isSelected = selectedFilter == filter
                    FilterChip(
                        selected = isSelected,
                        onClick = { selectedFilter = filter },
                        label = {
                            Text(
                                text = filter,
                                color = if (isSelected) Color.White else TextSecondary,
                                fontSize = 12.sp,
                                fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium
                            )
                        },
                        colors = FilterChipDefaults.filterChipColors(
                            containerColor = DarkCardSurface,
                            selectedContainerColor = NeonPurple
                        ),
                        border = FilterChipDefaults.filterChipBorder(
                            borderColor = DarkBorder,
                            selectedBorderColor = NeonPurple
                        ),
                        shape = RoundedCornerShape(20.dp)
                    )
                }
            }
        }

        // Liked Sounds Banner (if All or Liked Sounds selected)
        if (selectedFilter == "All" || selectedFilter == "Liked Sounds") {
            item {
                LikedSoundsBanner(
                    likedCount = likedTracks.size,
                    onPlayAll = {
                        likedTracks.firstOrNull()?.let { viewModel.playTrack(it, likedTracks) }
                    },
                    modifier = Modifier.padding(horizontal = 20.dp, vertical = 8.dp)
                )
            }
        }

        // Offline Downloads Placeholder Card
        if (selectedFilter == "All") {
            item {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 20.dp, vertical = 6.dp)
                        .clip(RoundedCornerShape(16.dp))
                        .background(DarkCardSurface)
                        .border(1.dp, DarkBorder, RoundedCornerShape(16.dp))
                        .padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(44.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(NeonGreen.copy(alpha = 0.15f)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = Icons.Default.CloudDownload,
                            contentDescription = "Downloads",
                            tint = NeonGreen,
                            modifier = Modifier.size(24.dp)
                        )
                    }

                    Spacer(modifier = Modifier.width(14.dp))

                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Downloaded Sounds",
                            color = TextPrimary,
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = "Auto-cached for offline troll operations",
                            color = TextMuted,
                            fontSize = 11.sp
                        )
                    }

                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(8.dp))
                            .background(DarkBorder)
                            .padding(horizontal = 8.dp, vertical = 4.dp)
                    ) {
                        Text(
                            text = "Offline Ready",
                            color = NeonGreen,
                            fontSize = 10.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }
        }

        // User Playlists Section
        if (selectedFilter == "All" || selectedFilter == "Playlists") {
            item {
                Spacer(modifier = Modifier.height(14.dp))
                SectionHeader(
                    title = "Your Playlists (${uiState.userPlaylists.size})",
                    subtitle = "Custom meme configurations"
                )
            }

            items(uiState.userPlaylists) { playlist ->
                UserPlaylistItem(
                    playlist = playlist,
                    allTracks = uiState.allTracks,
                    onPlayPlaylist = {
                        val tracks = playlist.trackIds.mapNotNull { id -> uiState.allTracks.find { it.id == id } }
                        tracks.firstOrNull()?.let { viewModel.playTrack(it, tracks) }
                    }
                )
            }
        }

        // Liked Sounds Track List
        if (selectedFilter == "Liked Sounds") {
            item {
                Spacer(modifier = Modifier.height(10.dp))
                SectionHeader(
                    title = "All Liked Clips (${likedTracks.size})",
                    subtitle = "Your hall of fame"
                )
            }

            items(likedTracks) { track ->
                val isCurrent = uiState.playback.currentTrack?.id == track.id
                val isPlaying = isCurrent && uiState.playback.isPlaying

                TrackListItem(
                    track = track,
                    isCurrentTrack = isCurrent,
                    isPlaying = isPlaying,
                    isLiked = true,
                    onTrackClick = { viewModel.playTrack(track, likedTracks) },
                    onLikeClick = { viewModel.toggleLike(track.id) },
                    onMoreClick = { viewModel.setTrackToAddToPlaylist(track) },
                    modifier = Modifier.padding(horizontal = 14.dp)
                )
            }
        }

        // Saved Tracks List
        if (selectedFilter == "Saved") {
            item {
                Spacer(modifier = Modifier.height(10.dp))
                SectionHeader(
                    title = "Saved For Later (${savedTracks.size})",
                    subtitle = "Audio bookmarks"
                )
            }

            items(savedTracks) { track ->
                val isCurrent = uiState.playback.currentTrack?.id == track.id
                val isPlaying = isCurrent && uiState.playback.isPlaying
                val isLiked = uiState.likedTrackIds.contains(track.id)

                TrackListItem(
                    track = track,
                    isCurrentTrack = isCurrent,
                    isPlaying = isPlaying,
                    isLiked = isLiked,
                    onTrackClick = { viewModel.playTrack(track, savedTracks) },
                    onLikeClick = { viewModel.toggleLike(track.id) },
                    onMoreClick = { viewModel.setTrackToAddToPlaylist(track) },
                    modifier = Modifier.padding(horizontal = 14.dp)
                )
            }
        }
    }
}

@Composable
private fun LikedSoundsBanner(
    likedCount: Int,
    onPlayAll: () -> Unit,
    modifier: Modifier = Modifier
) {
    val gradient = Brush.linearGradient(
        colors = listOf(
            NeonOrange,
            Color(0xFF7C3AED)
        )
    )

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(130.dp)
            .clip(RoundedCornerShape(22.dp))
            .background(gradient)
            .padding(18.dp)
    ) {
        Column(
            modifier = Modifier.fillMaxSize(),
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.Top
            ) {
                Column {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(
                            imageVector = Icons.Default.Favorite,
                            contentDescription = null,
                            tint = Color.White,
                            modifier = Modifier.size(20.dp)
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = "Liked Sounds",
                            color = Color.White,
                            fontSize = 20.sp,
                            fontWeight = FontWeight.Black
                        )
                    }
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "$likedCount favorite memes saved",
                        color = Color.White.copy(alpha = 0.85f),
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Medium
                    )
                }

                Box(
                    modifier = Modifier
                        .size(44.dp)
                        .clip(CircleShape)
                        .background(Color.White)
                        .clickable(onClick = onPlayAll),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.Default.PlayArrow,
                        contentDescription = "Play Liked",
                        tint = Color.Black,
                        modifier = Modifier.size(24.dp)
                    )
                }
            }

            Text(
                text = "Auto-synced with heart taps",
                color = Color.White.copy(alpha = 0.7f),
                fontSize = 11.sp
            )
        }
    }
}

@Composable
private fun UserPlaylistItem(
    playlist: UserPlaylist,
    allTracks: List<MemeTrack>,
    onPlayPlaylist: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onPlayPlaylist)
            .padding(horizontal = 20.dp, vertical = 10.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                modifier = Modifier
                    .size(50.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(DarkCardSurface)
                    .border(1.dp, DarkBorder, RoundedCornerShape(14.dp)),
                contentAlignment = Alignment.Center
            ) {
                Text(text = playlist.emoji, fontSize = 24.sp)
            }

            Spacer(modifier = Modifier.width(14.dp))

            Column {
                Text(
                    text = playlist.name,
                    color = TextPrimary,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold
                )
                Spacer(modifier = Modifier.height(2.dp))
                Text(
                    text = "Playlist • ${playlist.trackIds.size} sounds",
                    color = TextSecondary,
                    fontSize = 12.sp
                )
            }
        }

        IconButton(
            onClick = onPlayPlaylist,
            modifier = Modifier
                .size(36.dp)
                .clip(CircleShape)
                .background(DarkCardSurface)
        ) {
            Icon(
                imageVector = Icons.Default.PlayArrow,
                contentDescription = "Play Playlist",
                tint = NeonPurple,
                modifier = Modifier.size(20.dp)
            )
        }
    }
}
