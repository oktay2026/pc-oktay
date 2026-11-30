package com.example

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.data.UserPreferencesRepository
import com.example.ui.NovenixApp
import com.example.ui.NovenixViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        val prefsRepository = UserPreferencesRepository(applicationContext)
        setContent {
            val vm: NovenixViewModel = viewModel(
                factory = NovenixViewModel.factory(prefsRepository),
            )
            NovenixApp(viewModel = vm)
        }
    }
}
