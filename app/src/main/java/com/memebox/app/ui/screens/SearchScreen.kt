package com.memebox.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.History
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.TrendingUp
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.memebox.app.data.MockMemeData
import com.memebox.app.model.MemeCollection
import com.memebox.app.ui.components.SectionHeader
import com.memebox.app.ui.components.TrackListItem
import com.memebox.app.ui.theme.DarkBackground
import com.memebox.app.ui.theme.DarkBorder
import com.memebox.app.ui.theme.DarkCardSurface
import com.memebox.app.ui.theme.NeonOrange
import com.memebox.app.ui.theme.NeonPurple
import com.memebox.app.ui.theme.TextMuted
import com.memebox.app.ui.theme.TextPrimary
import com.memebox.app.ui.theme.TextSecondary
import com.memebox.app.viewmodel.MemeBoxUiState
import com.memebox.app.viewmodel.MemeBoxViewModel

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun SearchScreen(
    uiState: MemeBoxUiState,
    viewModel: MemeBoxViewModel,
    onOpenCollection: (MemeCollection) -> Unit,
    modifier: Modifier = Modifier
) {
    val query = uiState.searchQuery

    val filteredTracks = remember(query, uiState.allTracks) {
        if (query.isBlank()) {
            emptyList()
        } else {
            uiState.allTracks.filter { track ->
                track.title.contains(query, ignoreCase = true) ||
                        track.category.contains(query, ignoreCase = true) ||
                        track.origin.contains(query, ignoreCase = true) ||
                        track.description.contains(query, ignoreCase = true)
            }
        }
    }

    val filteredCollections = remember(query, uiState.collections) {
        if (query.isBlank()) {
            emptyList()
        } else {
            uiState.collections.filter { col ->
                col.name.contains(query, ignoreCase = true) ||
                        col.description.contains(query, ignoreCase = true)
            }
        }
    }

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(DarkBackground),
        contentPadding = PaddingValues(bottom = 120.dp)
    ) {
        // Search Header and Input
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 16.dp)
            ) {
                Text(
                    text = "Search",
                    style = MaterialTheme.typography.headlineLarge.copy(
                        color = TextPrimary,
                        fontWeight = FontWeight.Black
                    )
                )

                Spacer(modifier = Modifier.height(14.dp))

                OutlinedTextField(
                    value = query,
                    onValueChange = {
                        viewModel.updateSearchQuery(it)
                    },
                    placeholder = {
                        Text(
                            text = "Search memes, sounds, dialogues...",
                            color = TextMuted,
                            fontSize = 14.sp
                        )
                    },
                    leadingIcon = {
                        Icon(
                            imageVector = Icons.Default.Search,
                            contentDescription = "Search",
                            tint = NeonPurple,
                            modifier = Modifier.size(22.dp)
                        )
                    },
                    trailingIcon = {
                        if (query.isNotEmpty()) {
                            IconButton(onClick = { viewModel.updateSearchQuery("") }) {
                                Icon(
                                    imageVector = Icons.Default.Close,
                                    contentDescription = "Clear search",
                                    tint = TextMuted,
                                    modifier = Modifier.size(18.dp)
                                )
                            }
                        }
                    },
                    singleLine = true,
                    shape = RoundedCornerShape(18.dp),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedContainerColor = DarkCardSurface,
                        unfocusedContainerColor = DarkCardSurface,
                        focusedBorderColor = NeonPurple,
                        unfocusedBorderColor = DarkBorder,
                        focusedTextColor = TextPrimary,
                        unfocusedTextColor = TextPrimary,
                        cursorColor = NeonPurple
                    ),
                    modifier = Modifier.fillMaxWidth()
                )
            }
        }

        // When Query is empty: Show Recent Searches & Trending Searches
        if (query.isBlank()) {
            // Recent Searches
            if (uiState.recentSearches.isNotEmpty()) {
                item {
                    SectionHeader(
                        title = "Recent Searches",
                        actionText = "Clear all",
                        onActionClick = { viewModel.clearRecentSearches() }
                    )
                }

                items(uiState.recentSearches) { recent ->
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable {
                                viewModel.updateSearchQuery(recent)
                            }
                            .padding(horizontal = 20.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(
                                imageVector = Icons.Default.History,
                                contentDescription = null,
                                tint = TextMuted,
                                modifier = Modifier.size(18.dp)
                            )
                            Spacer(modifier = Modifier.width(14.dp))
                            Text(
                                text = recent,
                                color = TextPrimary,
                                fontSize = 14.sp,
                                fontWeight = FontWeight.Medium
                            )
                        }

                        IconButton(
                            onClick = { viewModel.removeRecentSearch(recent) },
                            modifier = Modifier.size(24.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Default.Close,
                                contentDescription = "Remove",
                                tint = TextMuted,
                                modifier = Modifier.size(14.dp)
                            )
                        }
                    }
                }
            }

            // Trending Searches Tags
            item {
                Spacer(modifier = Modifier.height(16.dp))
                SectionHeader(
                    title = "Trending Searches 🚀",
                    subtitle = "What the internet is listening to"
                )

                FlowRow(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 20.dp, vertical = 8.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    MockMemeData.trendingSearches.forEach { tag ->
                        Row(
                            modifier = Modifier
                                .clip(RoundedCornerShape(20.dp))
                                .background(DarkCardSurface)
                                .border(1.dp, DarkBorder, RoundedCornerShape(20.dp))
                                .clickable {
                                    viewModel.updateSearchQuery(tag)
                                    viewModel.addRecentSearch(tag)
                                }
                                .padding(horizontal = 14.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Icon(
                                imageVector = Icons.Default.TrendingUp,
                                contentDescription = null,
                                tint = NeonOrange,
                                modifier = Modifier.size(14.dp)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                text = tag,
                                color = TextPrimary,
                                fontSize = 12.sp,
                                fontWeight = FontWeight.SemiBold
                            )
                        }
                    }
                }
            }
        } else {
            // When Query is not empty: Show Results
            val hasResults = filteredTracks.isNotEmpty() || filteredCollections.isNotEmpty()

            if (!hasResults) {
                // Empty state
                item {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 48.dp, horizontal = 24.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Text(text = "🗿", fontSize = 56.sp)
                        Spacer(modifier = Modifier.height(12.dp))
                        Text(
                            text = "No memes found in this timeline",
                            color = TextPrimary,
                            fontSize = 17.sp,
                            fontWeight = FontWeight.Bold
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            text = "Try searching for 'Vine Boom', 'Bruh', or 'Emotional Damage'",
                            color = TextMuted,
                            fontSize = 13.sp,
                            lineHeight = 18.sp
                        )
                    }
                }
            } else {
                // Matching Collections
                if (filteredCollections.isNotEmpty()) {
                    item {
                        SectionHeader(
                            title = "Playlists (${filteredCollections.size})",
                            subtitle = "Curated collections matching '$query'"
                        )
                    }

                    items(filteredCollections) { col ->
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable { onOpenCollection(col) }
                                .padding(horizontal = 20.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(46.dp)
                                    .clip(RoundedCornerShape(12.dp))
                                    .background(NeonPurple.copy(alpha = 0.2f))
                                    .border(1.dp, DarkBorder, RoundedCornerShape(12.dp)),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(text = col.emoji, fontSize = 22.sp)
                            }
                            Spacer(modifier = Modifier.width(12.dp))
                            Column {
                                Text(
                                    text = col.name,
                                    color = TextPrimary,
                                    fontSize = 14.sp,
                                    fontWeight = FontWeight.Bold
                                )
                                Text(
                                    text = "${col.trackIds.size} sounds • By ${col.curator}",
                                    color = TextSecondary,
                                    fontSize = 12.sp
                                )
                            }
                        }
                    }
                }

                // Matching Sounds
                if (filteredTracks.isNotEmpty()) {
                    item {
                        SectionHeader(
                            title = "Sounds (${filteredTracks.size})",
                            subtitle = "Audio clips matching '$query'"
                        )
                    }

                    items(filteredTracks) { track ->
                        val isCurrent = uiState.playback.currentTrack?.id == track.id
                        val isPlaying = isCurrent && uiState.playback.isPlaying
                        val isLiked = uiState.likedTrackIds.contains(track.id)

                        TrackListItem(
                            track = track,
                            isCurrentTrack = isCurrent,
                            isPlaying = isPlaying,
                            isLiked = isLiked,
                            onTrackClick = {
                                viewModel.playTrack(track, filteredTracks)
                                viewModel.addRecentSearch(query)
                            },
                            onLikeClick = { viewModel.toggleLike(track.id) },
                            onMoreClick = { viewModel.setTrackToAddToPlaylist(track) },
                            modifier = Modifier.padding(horizontal = 14.dp)
                        )
                    }
                }
            }
        }
    }
}
