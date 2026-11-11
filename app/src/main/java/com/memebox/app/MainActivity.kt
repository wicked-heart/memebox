package com.memebox.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.viewModels
import androidx.core.view.WindowCompat
import com.memebox.app.ui.screens.MainContainerScreen
import com.memebox.app.ui.theme.MemeBoxTheme
import com.memebox.app.viewmodel.MemeBoxViewModel

class MainActivity : ComponentActivity() {

    private val viewModel: MemeBoxViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Enable edge-to-edge window insets
        WindowCompat.setDecorFitsSystemWindows(window, false)

        setContent {
            MemeBoxTheme {
                MainContainerScreen(viewModel = viewModel)
            }
        }
    }
}

