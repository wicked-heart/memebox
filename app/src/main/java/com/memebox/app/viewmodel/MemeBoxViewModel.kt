package com.memebox.app.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.memebox.app.data.MockMemeData
import com.memebox.app.model.MemeCategory
import com.memebox.app.model.MemeCollection
import com.memebox.app.model.MemeTrack
import com.memebox.app.model.PlaybackState
import com.memebox.app.model.RepeatMode
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch

data class UserPlaylist(
    val id: String,
    val name: String,
    val description: String = "Custom MemeBox Playlist",
    val trackIds: List<String> = emptyList(),
    val emoji: String = "📁"
)

data class MemeBoxUiState(
    val allTracks: List<MemeTrack> = MockMemeData.sampleTracks,
    val categories: List<MemeCategory> = MockMemeData.sampleCategories,
    val collections: List<MemeCollection> = MockMemeData.sampleCollections,
    val playback: PlaybackState = PlaybackState(),
    val likedTrackIds: Set<String> = setOf("track_1", "track_2", "track_3", "track_10"),
    val savedTrackIds: Set<String> = setOf("track_4", "track_6", "track_8"),
    val recentlyPlayedIds: List<String> = listOf("track_1", "track_3", "track_10", "track_6", "track_2"),
    val userPlaylists: List<UserPlaylist> = listOf(
        UserPlaylist("pl_1", "My 3 AM Brainrot", "Pure sonic anarchy", listOf("track_1", "track_3", "track_6"), "☣️"),
        UserPlaylist("pl_2", "Discord Troll Arsenal", "To play when someone unmutes", listOf("track_2", "track_5", "track_14"), "🎧"),
        UserPlaylist("pl_3", "Bollywood Climax", "Dramatic aunties only", listOf("track_8", "track_18"), "🍿")
    ),
    val searchQuery: String = "",
    val recentSearches: List<String> = listOf("Vine boom", "Emotional Damage", "Kasautii"),
    val isNowPlayingExpanded: Boolean = false,
    val activeCollection: MemeCollection? = null,
    val trackToAddToPlaylist: MemeTrack? = null
)

class MemeBoxViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(MemeBoxUiState())
    val uiState: StateFlow<MemeBoxUiState> = _uiState.asStateFlow()

    private var playbackJob: Job? = null

    init {
        // Initialize default track for preview
        val initialTrack = MockMemeData.sampleTracks.first()
        _uiState.update { state ->
            state.copy(
                playback = state.playback.copy(
                    currentTrack = initialTrack,
                    durationMs = initialTrack.durationSeconds * 1000L,
                    queue = MockMemeData.sampleTracks
                )
            )
        }
    }

    fun playTrack(track: MemeTrack, contextQueue: List<MemeTrack> = emptyList()) {
        val newQueue = if (contextQueue.isNotEmpty()) contextQueue else _uiState.value.allTracks
        val index = newQueue.indexOfFirst { it.id == track.id }.coerceAtLeast(0)

        _uiState.update { state ->
            val updatedRecent = (listOf(track.id) + state.recentlyPlayedIds.filter { it != track.id }).take(15)
            state.copy(
                recentlyPlayedIds = updatedRecent,
                playback = state.playback.copy(
                    currentTrack = track,
                    isPlaying = true,
                    currentPositionMs = 0L,
                    durationMs = track.durationSeconds * 1000L,
                    queue = newQueue,
                    currentQueueIndex = index
                )
            )
        }
        startPlaybackSimulation()
    }

    fun togglePlayPause() {
        val current = _uiState.value.playback
        if (current.currentTrack == null) {
            _uiState.value.allTracks.firstOrNull()?.let { playTrack(it) }
            return
        }

        if (current.isPlaying) {
            pausePlayback()
        } else {
            resumePlayback()
        }
    }

    private fun resumePlayback() {
        _uiState.update { state ->
            state.copy(playback = state.playback.copy(isPlaying = true))
        }
        startPlaybackSimulation()
    }

    fun pausePlayback() {
        playbackJob?.cancel()
        playbackJob = null
        _uiState.update { state ->
            state.copy(playback = state.playback.copy(isPlaying = false))
        }
    }

    fun seekTo(positionFraction: Float) {
        val duration = _uiState.value.playback.durationMs
        val newPos = (duration * positionFraction).toLong().coerceIn(0L, duration)
        _uiState.update { state ->
            state.copy(playback = state.playback.copy(currentPositionMs = newPos))
        }
    }

    fun skipNext() {
        val state = _uiState.value
        val queue = state.playback.queue
        if (queue.isEmpty()) return

        val nextIndex = if (state.playback.isShuffle) {
            queue.indices.random()
        } else {
            (state.playback.currentQueueIndex + 1) % queue.size
        }
        val nextTrack = queue[nextIndex]
        playTrack(nextTrack, queue)
    }

    fun skipPrevious() {
        val state = _uiState.value
        val queue = state.playback.queue
        if (queue.isEmpty()) return

        // If played more than 2 seconds, restart track
        if (state.playback.currentPositionMs > 2000L) {
            _uiState.update { it.copy(playback = it.playback.copy(currentPositionMs = 0L)) }
            return
        }

        val prevIndex = if (state.playback.currentQueueIndex > 0) {
            state.playback.currentQueueIndex - 1
        } else {
            queue.size - 1
        }
        val prevTrack = queue[prevIndex]
        playTrack(prevTrack, queue)
    }

    fun toggleShuffle() {
        _uiState.update { state ->
            state.copy(playback = state.playback.copy(isShuffle = !state.playback.isShuffle))
        }
    }

    fun toggleRepeatMode() {
        _uiState.update { state ->
            val nextMode = when (state.playback.repeatMode) {
                RepeatMode.OFF -> RepeatMode.ALL
                RepeatMode.ALL -> RepeatMode.ONE
                RepeatMode.ONE -> RepeatMode.OFF
            }
            state.copy(playback = state.playback.copy(repeatMode = nextMode))
        }
    }

    fun toggleLike(trackId: String) {
        _uiState.update { state ->
            val updated = if (state.likedTrackIds.contains(trackId)) {
                state.likedTrackIds - trackId
            } else {
                state.likedTrackIds + trackId
            }
            state.copy(likedTrackIds = updated)
        }
    }

    fun toggleSave(trackId: String) {
        _uiState.update { state ->
            val updated = if (state.savedTrackIds.contains(trackId)) {
                state.savedTrackIds - trackId
            } else {
                state.savedTrackIds + trackId
            }
            state.copy(savedTrackIds = updated)
        }
    }

    fun createPlaylist(name: String, emoji: String = "🎵") {
        if (name.isBlank()) return
        val newPlaylist = UserPlaylist(
            id = "pl_${System.currentTimeMillis()}",
            name = name.trim(),
            description = "Custom MemeBox Mix",
            trackIds = emptyList(),
            emoji = emoji
        )
        _uiState.update { state ->
            state.copy(userPlaylists = state.userPlaylists + newPlaylist)
        }
    }

    fun addTrackToPlaylist(playlistId: String, trackId: String) {
        _uiState.update { state ->
            val updated = state.userPlaylists.map { pl ->
                if (pl.id == playlistId && !pl.trackIds.contains(trackId)) {
                    pl.copy(trackIds = pl.trackIds + trackId)
                } else pl
            }
            state.copy(userPlaylists = updated, trackToAddToPlaylist = null)
        }
    }

    fun setTrackToAddToPlaylist(track: MemeTrack?) {
        _uiState.update { it.copy(trackToAddToPlaylist = track) }
    }

    fun updateSearchQuery(query: String) {
        _uiState.update { it.copy(searchQuery = query) }
    }

    fun addRecentSearch(query: String) {
        if (query.isBlank()) return
        _uiState.update { state ->
            val filtered = listOf(query) + state.recentSearches.filter { !it.equals(query, ignoreCase = true) }
            state.copy(recentSearches = filtered.take(8))
        }
    }

    fun removeRecentSearch(query: String) {
        _uiState.update { state ->
            state.copy(recentSearches = state.recentSearches.filter { it != query })
        }
    }

    fun clearRecentSearches() {
        _uiState.update { it.copy(recentSearches = emptyList()) }
    }

    fun setNowPlayingExpanded(expanded: Boolean) {
        _uiState.update { it.copy(isNowPlayingExpanded = expanded) }
    }

    fun selectCollection(collection: MemeCollection?) {
        _uiState.update { it.copy(activeCollection = collection) }
    }

    private fun startPlaybackSimulation() {
        playbackJob?.cancel()
        playbackJob = viewModelScope.launch {
            val stepMs = 100L
            while (isActive) {
                delay(stepMs)
                val current = _uiState.value.playback
                if (!current.isPlaying) break

                val newPos = current.currentPositionMs + stepMs
                if (newPos >= current.durationMs) {
                    when (current.repeatMode) {
                        RepeatMode.ONE -> {
                            _uiState.update { it.copy(playback = it.playback.copy(currentPositionMs = 0L)) }
                        }
                        RepeatMode.ALL -> {
                            skipNext()
                        }
                        RepeatMode.OFF -> {
                            if (current.currentQueueIndex < current.queue.size - 1) {
                                skipNext()
                            } else {
                                _uiState.update {
                                    it.copy(
                                        playback = it.playback.copy(
                                            isPlaying = false,
                                            currentPositionMs = current.durationMs
                                        )
                                    )
                                }
                                break
                            }
                        }
                    }
                } else {
                    _uiState.update { it.copy(playback = it.playback.copy(currentPositionMs = newPos)) }
                }
            }
        }
    }

    override fun onCleared() {
        super.onCleared()
        playbackJob?.cancel()
    }
}

