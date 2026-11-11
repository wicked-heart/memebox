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
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Casino
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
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
import com.memebox.app.model.MemeCategory
import com.memebox.app.model.MemeCollection
import com.memebox.app.model.MemeTrack
import com.memebox.app.ui.components.CollectionCard
import com.memebox.app.ui.components.FeaturedCarousel
import com.memebox.app.ui.components.MemeArtwork
import com.memebox.app.ui.components.SectionHeader
import com.memebox.app.ui.components.TrackListItem
import com.memebox.app.ui.theme.DarkBackground
import com.memebox.app.ui.theme.DarkBorder
import com.memebox.app.ui.theme.DarkCardSurface
import com.memebox.app.ui.theme.DarkSurface
import com.memebox.app.ui.theme.NeonOrange
import com.memebox.app.ui.theme.NeonPurple
import com.memebox.app.ui.theme.TextMuted
import com.memebox.app.ui.theme.TextPrimary
import com.memebox.app.ui.theme.TextSecondary
import com.memebox.app.viewmodel.MemeBoxUiState
import com.memebox.app.viewmodel.MemeBoxViewModel

@Composable
fun HomeScreen(
    uiState: MemeBoxUiState,
    viewModel: MemeBoxViewModel,
    onNavigateToSearch: () -> Unit,
    onNavigateToExplore: () -> Unit,
    onOpenCollection: (MemeCollection) -> Unit,
    modifier: Modifier = Modifier
) {
    val greetings = remember {
        listOf(
            "Ready for some brainrot? 🧠",
            "What's cooking in Ohio? 🍳",
            "Your daily dose of chaos ⚡",
            "Dopamine levels dangerously low 📉",
            "Sounds that live rent free 🏠"
        )
    }
    val currentGreeting = remember { greetings.random() }

    val trendingTracks = remember(uiState.allTracks) {
        uiState.allTracks.filter { it.isTrending }.take(6)
    }

    val recentlyPlayedTracks = remember(uiState.recentlyPlayedIds, uiState.allTracks) {
        uiState.recentlyPlayedIds.mapNotNull { id -> uiState.allTracks.find { it.id == id } }
    }

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(DarkBackground),
        contentPadding = PaddingValues(bottom = 120.dp)
    ) {
        // App Header & Branding
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 16.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                // MemeBox Logo & Name
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .size(36.dp)
                            .clip(RoundedCornerShape(10.dp))
                            .background(
                                Brush.linearGradient(
                                    colors = listOf(NeonPurple, NeonOrange)
                                )
                            ),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(text = "📦", fontSize = 18.sp)
                    }

                    Spacer(modifier = Modifier.width(10.dp))

                    Column {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(
                                text = "MEME",
                                color = TextPrimary,
                                fontSize = 19.sp,
                                fontWeight = FontWeight.Black,
                                letterSpacing = 0.5.sp
                            )
                            Text(
                                text = "BOX",
                                color = NeonPurple,
                                fontSize = 19.sp,
                                fontWeight = FontWeight.Black,
                                letterSpacing = 0.5.sp
                            )
                        }
                    }
                }

                // Top Actions (Search & Random Chaos)
                Row(verticalAlignment = Alignment.CenterVertically) {
                    IconButton(
                        onClick = {
                            // Instant Chaos Button: play random sound
                            uiState.allTracks.randomOrNull()?.let { viewModel.playTrack(it) }
                        },
                        modifier = Modifier
                            .size(38.dp)
                            .clip(CircleShape)
                            .background(DarkCardSurface)
                            .border(1.dp, DarkBorder, CircleShape)
                    ) {
                        Icon(
                            imageVector = Icons.Default.Casino,
                            contentDescription = "Random Chaos",
                            tint = NeonOrange,
                            modifier = Modifier.size(18.dp)
                        )
                    }

                    Spacer(modifier = Modifier.width(8.dp))

                    IconButton(
                        onClick = onNavigateToSearch,
                        modifier = Modifier
                            .size(38.dp)
                            .clip(CircleShape)
                            .background(DarkCardSurface)
                            .border(1.dp, DarkBorder, CircleShape)
                    ) {
                        Icon(
                            imageVector = Icons.Default.Search,
                            contentDescription = "Search",
                            tint = TextPrimary,
                            modifier = Modifier.size(18.dp)
                        )
                    }
                }
            }
        }

        // Greeting
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 6.dp)
            ) {
                Text(
                    text = currentGreeting,
                    style = MaterialTheme.typography.headlineSmall.copy(
                        fontSize = 20.sp,
                        fontWeight = FontWeight.Bold,
                        color = TextPrimary
                    )
                )
                Text(
                    text = "Stream the loudest corners of internet culture",
                    style = MaterialTheme.typography.bodySmall.copy(
                        color = TextMuted
                    ),
                    modifier = Modifier.padding(top = 2.dp)
                )
            }
            Spacer(modifier = Modifier.height(14.dp))
        }

        // Featured Collections Carousel
        item {
            FeaturedCarousel(
                collections = uiState.collections,
                onCollectionClick = onOpenCollection,
                onPlayCollection = { col ->
                    val tracks = col.trackIds.mapNotNull { id -> uiState.allTracks.find { it.id == id } }
                    tracks.firstOrNull()?.let { viewModel.playTrack(it, tracks) }
                }
            )
            Spacer(modifier = Modifier.height(20.dp))
        }

        // Quick Categories Chip Row
        item {
            SectionHeader(
                title = "Vibe Check",
                subtitle = "Browse by audio mood",
                actionText = "See All",
                onActionClick = onNavigateToExplore
            )

            LazyRow(
                contentPadding = PaddingValues(horizontal = 20.dp),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                modifier = Modifier.padding(vertical = 4.dp)
            ) {
                items(uiState.categories) { cat ->
                    QuickCategoryChip(
                        category = cat,
                        onClick = onNavigateToExplore
                    )
                }
            }
            Spacer(modifier = Modifier.height(18.dp))
        }

        // Trending Now Section
        item {
            SectionHeader(
                title = "Trending Sounds 🔥",
                subtitle = "Most played clips this week",
                actionText = "More",
                onActionClick = onNavigateToExplore
            )
        }

        itemsIndexed(trendingTracks) { index, track ->
            val isCurrent = uiState.playback.currentTrack?.id == track.id
            val isPlaying = isCurrent && uiState.playback.isPlaying
            val isLiked = uiState.likedTrackIds.contains(track.id)

            TrackListItem(
                track = track,
                isCurrentTrack = isCurrent,
                isPlaying = isPlaying,
                isLiked = isLiked,
                rank = index + 1,
                onTrackClick = { viewModel.playTrack(track, trendingTracks) },
                onLikeClick = { viewModel.toggleLike(track.id) },
                onMoreClick = { viewModel.setTrackToAddToPlaylist(track) },
                modifier = Modifier.padding(horizontal = 14.dp)
            )
        }

        // Recently Played
        if (recentlyPlayedTracks.isNotEmpty()) {
            item {
                Spacer(modifier = Modifier.height(18.dp))
                SectionHeader(
                    title = "Recently Played 🕒",
                    subtitle = "Jump back into your recent sounds"
                )

                LazyRow(
                    contentPadding = PaddingValues(horizontal = 20.dp),
                    horizontalArrangement = Arrangement.spacedBy(14.dp),
                    modifier = Modifier.padding(vertical = 4.dp)
                ) {
                    items(recentlyPlayedTracks) { track ->
                        RecentlyPlayedCard(
                            track = track,
                            isPlaying = uiState.playback.currentTrack?.id == track.id && uiState.playback.isPlaying,
                            onClick = { viewModel.playTrack(track) }
                        )
                    }
                }
            }
        }

        // Recommended Curated Collections
        item {
            Spacer(modifier = Modifier.height(20.dp))
            SectionHeader(
                title = "Curated Collections 📦",
                subtitle = "Handcrafted by the Meme Council"
            )

            LazyRow(
                contentPadding = PaddingValues(horizontal = 20.dp),
                horizontalArrangement = Arrangement.spacedBy(14.dp),
                modifier = Modifier.padding(vertical = 4.dp)
            ) {
                items(uiState.collections.drop(2)) { collection ->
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
        }
    }
}

@Composable
private fun QuickCategoryChip(
    category: MemeCategory,
    onClick: () -> Unit
) {
    Row(
        modifier = Modifier
            .clip(RoundedCornerShape(20.dp))
            .background(DarkCardSurface)
            .border(1.dp, DarkBorder, RoundedCornerShape(20.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(text = category.emoji, fontSize = 16.sp)
        Spacer(modifier = Modifier.width(6.dp))
        Text(
            text = category.name,
            color = TextPrimary,
            fontSize = 12.sp,
            fontWeight = FontWeight.SemiBold
        )
    }
}

@Composable
private fun RecentlyPlayedCard(
    track: MemeTrack,
    isPlaying: Boolean,
    onClick: () -> Unit
) {
    Column(
        modifier = Modifier
            .width(110.dp)
            .clip(RoundedCornerShape(16.dp))
            .background(DarkCardSurface)
            .border(1.dp, DarkBorder, RoundedCornerShape(16.dp))
            .clickable(onClick = onClick)
            .padding(10.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        MemeArtwork(
            emoji = track.emoji,
            accentColor = track.accentColor,
            size = 64.dp,
            cornerRadius = 14.dp,
            fontSize = 28,
            showGlow = isPlaying
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = track.title,
            color = TextPrimary,
            fontSize = 12.sp,
            fontWeight = FontWeight.SemiBold,
            maxLines = 1,
            modifier = Modifier.fillMaxWidth()
        )

        Text(
            text = track.category,
            color = TextMuted,
            fontSize = 10.sp,
            maxLines = 1,
            modifier = Modifier.fillMaxWidth()
        )
    }
}
