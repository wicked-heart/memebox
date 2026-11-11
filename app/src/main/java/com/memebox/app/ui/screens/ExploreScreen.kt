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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Icon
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.memebox.app.model.MemeCategory
import com.memebox.app.model.MemeCollection
import com.memebox.app.ui.components.CategoryCard
import com.memebox.app.ui.components.CollectionCard
import com.memebox.app.ui.components.SectionHeader
import com.memebox.app.ui.components.TrackListItem
import com.memebox.app.ui.theme.DarkBackground
import com.memebox.app.ui.theme.DarkBorder
import com.memebox.app.ui.theme.DarkCardSurface
import com.memebox.app.ui.theme.NeonPurple
import com.memebox.app.ui.theme.TextMuted
import com.memebox.app.ui.theme.TextPrimary
import com.memebox.app.ui.theme.TextSecondary
import com.memebox.app.viewmodel.MemeBoxUiState
import com.memebox.app.viewmodel.MemeBoxViewModel

@Composable
fun ExploreScreen(
    uiState: MemeBoxUiState,
    viewModel: MemeBoxViewModel,
    onNavigateToSearch: () -> Unit,
    onOpenCollection: (MemeCollection) -> Unit,
    modifier: Modifier = Modifier
) {
    var selectedCategoryFilter by remember { mutableStateOf<String?>(null) }

    val displayedTracks = remember(selectedCategoryFilter, uiState.allTracks) {
        if (selectedCategoryFilter == null) {
            uiState.allTracks.take(10)
        } else {
            uiState.allTracks.filter { it.category.contains(selectedCategoryFilter!!, ignoreCase = true) }
        }
    }

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(DarkBackground),
        contentPadding = PaddingValues(bottom = 120.dp)
    ) {
        // Top Title
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 16.dp)
            ) {
                Text(
                    text = "Explore",
                    style = MaterialTheme.typography.headlineLarge.copy(
                        color = TextPrimary,
                        fontWeight = FontWeight.Black
                    )
                )
                Text(
                    text = "Discover memes, soundboards & viral frequencies",
                    style = MaterialTheme.typography.bodySmall.copy(color = TextMuted),
                    modifier = Modifier.padding(top = 2.dp)
                )

                Spacer(modifier = Modifier.height(14.dp))

                // Search Shortcut Bar
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(16.dp))
                        .background(DarkCardSurface)
                        .border(1.dp, DarkBorder, RoundedCornerShape(16.dp))
                        .clickable(onClick = onNavigateToSearch)
                        .padding(horizontal = 16.dp, vertical = 14.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        imageVector = Icons.Default.Search,
                        contentDescription = "Search",
                        tint = NeonPurple,
                        modifier = Modifier.size(20.dp)
                    )
                    Spacer(modifier = Modifier.width(12.dp))
                    Text(
                        text = "Search memes, dialogues, vine booms...",
                        color = TextMuted,
                        fontSize = 14.sp
                    )
                }
            }
        }

        // Browse Categories Grid
        item {
            SectionHeader(
                title = "Categories",
                subtitle = "Browse the internet audio spectrum"
            )

            // 2-column layout for categories
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 18.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                uiState.categories.chunked(2).forEach { pair ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        CategoryCard(
                            category = pair[0],
                            onClick = {
                                selectedCategoryFilter = if (selectedCategoryFilter == pair[0].name) null else pair[0].name
                            },
                            modifier = Modifier.weight(1f)
                        )
                        if (pair.size > 1) {
                            CategoryCard(
                                category = pair[1],
                                onClick = {
                                    selectedCategoryFilter = if (selectedCategoryFilter == pair[1].name) null else pair[1].name
                                },
                                modifier = Modifier.weight(1f)
                            )
                        } else {
                            Spacer(modifier = Modifier.weight(1f))
                        }
                    }
                }
            }
            Spacer(modifier = Modifier.height(20.dp))
        }

        // Trending Collections Spotlight
        item {
            SectionHeader(
                title = "Trending Playlists 💥",
                subtitle = "Handpicked meme soundscapes"
            )

            LazyRow(
                contentPadding = PaddingValues(horizontal = 20.dp),
                horizontalArrangement = Arrangement.spacedBy(14.dp),
                modifier = Modifier.padding(vertical = 4.dp)
            ) {
                items(uiState.collections) { collection ->
                    CollectionCard(
                        collection = collection,
                        onClick = { onOpenCollection(collection) },
                        onPlayClick = {
                            val tracks = collection.trackIds.mapNotNull { id -> uiState.allTracks.find { it.id == id } }
                            tracks.firstOrNull()?.let { viewModel.playTrack(it, tracks) }
                        }
                    )
                }
            }
            Spacer(modifier = Modifier.height(20.dp))
        }

        // Popular Meme Sounds List
        item {
            val title = if (selectedCategoryFilter != null) {
                "Sounds in ${selectedCategoryFilter} (${displayedTracks.size})"
            } else {
                "Popular Audio Clips 🎧"
            }

            SectionHeader(
                title = title,
                subtitle = "Tap to stream instant brain dopamine",
                actionText = if (selectedCategoryFilter != null) "Show All" else null,
                onActionClick = { selectedCategoryFilter = null }
            )
        }

        items(displayedTracks) { track ->
            val isCurrent = uiState.playback.currentTrack?.id == track.id
            val isPlaying = isCurrent && uiState.playback.isPlaying
            val isLiked = uiState.likedTrackIds.contains(track.id)

            TrackListItem(
                track = track,
                isCurrentTrack = isCurrent,
                isPlaying = isPlaying,
                isLiked = isLiked,
                onTrackClick = { viewModel.playTrack(track, displayedTracks) },
                onLikeClick = { viewModel.toggleLike(track.id) },
                onMoreClick = { viewModel.setTrackToAddToPlaylist(track) },
                modifier = Modifier.padding(horizontal = 14.dp)
            )
        }
    }
}

