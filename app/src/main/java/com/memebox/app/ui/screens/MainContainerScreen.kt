package com.memebox.app.ui.screens

import androidx.activity.compose.BackHandler
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import com.memebox.app.model.MemeCollection
import com.memebox.app.navigation.Screen
import com.memebox.app.ui.components.AddToPlaylistDialog
import com.memebox.app.ui.components.BottomNavBar
import com.memebox.app.ui.components.MiniPlayer
import com.memebox.app.ui.theme.DarkBackground
import com.memebox.app.viewmodel.MemeBoxViewModel

@Composable
fun MainContainerScreen(
    viewModel: MemeBoxViewModel
) {
    val uiState by viewModel.uiState.collectAsState()
    var currentTab by remember { mutableStateOf<Screen>(Screen.Home) }

    // Intercept back button when Now Playing is open or Collection Detail is open
    BackHandler(enabled = uiState.isNowPlayingExpanded || uiState.activeCollection != null) {
        if (uiState.isNowPlayingExpanded) {
            viewModel.setNowPlayingExpanded(false)
        } else if (uiState.activeCollection != null) {
            viewModel.selectCollection(null)
        }
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(DarkBackground)
    ) {
        // Base Content & Navigation Scaffold
        Scaffold(
            bottomBar = {
                Column(modifier = Modifier.fillMaxWidth()) {
                    // Mini Player (Visible above Bottom Nav when a track is active)
                    if (uiState.playback.currentTrack != null && !uiState.isNowPlayingExpanded) {
                        MiniPlayer(
                            playbackState = uiState.playback,
                            onExpandClick = { viewModel.setNowPlayingExpanded(true) },
                            onPlayPauseClick = { viewModel.togglePlayPause() },
                            onSkipNextClick = { viewModel.skipNext() }
                        )
                    }

                    // Persistent Bottom Navigation Bar
                    BottomNavBar(
                        currentRoute = currentTab.route,
                        onNavigate = { screen ->
                            viewModel.selectCollection(null)
                            currentTab = screen
                        }
                    )
                }
            },
            containerColor = DarkBackground
        ) { paddingValues ->
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(bottom = paddingValues.calculateBottomPadding())
            ) {
                // Check if a Collection Detail is open
                val activeCol = uiState.activeCollection
                if (activeCol != null) {
                    CollectionDetailScreen(
                        collection = activeCol,
                        uiState = uiState,
                        viewModel = viewModel,
                        onBack = { viewModel.selectCollection(null) }
                    )
                } else {
                    // Current Tab Screen
                    when (currentTab) {
                        Screen.Home -> HomeScreen(
                            uiState = uiState,
                            viewModel = viewModel,
                            onNavigateToSearch = { currentTab = Screen.Search },
                            onNavigateToExplore = { currentTab = Screen.Explore },
                            onOpenCollection = { col -> viewModel.selectCollection(col) }
                        )

                        Screen.Explore -> ExploreScreen(
                            uiState = uiState,
                            viewModel = viewModel,
                            onNavigateToSearch = { currentTab = Screen.Search },
                            onOpenCollection = { col -> viewModel.selectCollection(col) }
                        )

                        Screen.Search -> SearchScreen(
                            uiState = uiState,
                            viewModel = viewModel,
                            onOpenCollection = { col -> viewModel.selectCollection(col) }
                        )

                        Screen.Library -> LibraryScreen(
                            uiState = uiState,
                            viewModel = viewModel,
                            onOpenCollection = { col -> viewModel.selectCollection(col) }
                        )
                    }
                }
            }
        }

        // Full-screen Now Playing Overlay (Slide-up modal inspired by Mochy Music)
        AnimatedVisibility(
            visible = uiState.isNowPlayingExpanded && uiState.playback.currentTrack != null,
            enter = slideInVertically(initialOffsetY = { it }) + fadeIn(),
            exit = slideOutVertically(targetOffsetY = { it }) + fadeOut(),
            modifier = Modifier.fillMaxSize()
        ) {
            val currentTrack = uiState.playback.currentTrack
            if (currentTrack != null) {
                NowPlayingScreen(
                    playbackState = uiState.playback,
                    isLiked = uiState.likedTrackIds.contains(currentTrack.id),
                    viewModel = viewModel,
                    onCollapse = { viewModel.setNowPlayingExpanded(false) }
                )
            }
        }

        // Add to Playlist Dialog
        uiState.trackToAddToPlaylist?.let { targetTrack ->
            AddToPlaylistDialog(
                track = targetTrack,
                playlists = uiState.userPlaylists,
                onDismiss = { viewModel.setTrackToAddToPlaylist(null) },
                onAddToPlaylist = { playlistId ->
                    viewModel.addTrackToPlaylist(playlistId, targetTrack.id)
                },
                onCreatePlaylist = { name ->
                    viewModel.createPlaylist(name)
                    uiState.userPlaylists.lastOrNull()?.let {
                        viewModel.addTrackToPlaylist(it.id, targetTrack.id)
                    }
                }
            )
        }
    }
}
