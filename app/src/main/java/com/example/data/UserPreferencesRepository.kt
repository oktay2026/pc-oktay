package com.example.data

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.doublePreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.dataStore: DataStore<Preferences> by preferencesDataStore(name = "novenix_prefs")

data class UserPreferences(
    val language: AppLanguage = AppLanguage.EN,
    val themeMode: ThemeMode = ThemeMode.DARK,
    val bookmarkedIds: Set<String> = emptySet(),
    val lastPcbCurrentAmps: Double = 3.0,
    val lastPcbTempRiseC: Double = 10.0,
    val lastPcbCopperOz: Double = 1.0,
)

class UserPreferencesRepository(private val context: Context) {

    private object Keys {
        val LANGUAGE = stringPreferencesKey("language")
        val THEME_MODE = stringPreferencesKey("theme_mode")
        val BOOKMARKS = stringSetPreferencesKey("bookmarked_ids")
        val PCB_CURRENT = doublePreferencesKey("pcb_current_amps")
        val PCB_TEMP_RISE = doublePreferencesKey("pcb_temp_rise_c")
        val PCB_COPPER_OZ = doublePreferencesKey("pcb_copper_oz")
    }

    val preferencesFlow: Flow<UserPreferences> = context.dataStore.data.map { prefs ->
        val defaultLang = if (java.util.Locale.getDefault().language.equals("tr", ignoreCase = true)) {
            AppLanguage.TR
        } else {
            AppLanguage.EN
        }
        val lang = prefs[Keys.LANGUAGE]?.let { code ->
            AppLanguage.entries.find { it.code == code }
        } ?: defaultLang

        val theme = prefs[Keys.THEME_MODE]?.let { mode ->
            ThemeMode.entries.find { it.name == mode }
        } ?: ThemeMode.DARK

        UserPreferences(
            language = lang,
            themeMode = theme,
            bookmarkedIds = prefs[Keys.BOOKMARKS] ?: emptySet(),
            lastPcbCurrentAmps = prefs[Keys.PCB_CURRENT] ?: 3.0,
            lastPcbTempRiseC = prefs[Keys.PCB_TEMP_RISE] ?: 10.0,
            lastPcbCopperOz = prefs[Keys.PCB_COPPER_OZ] ?: 1.0,
        )
    }

    suspend fun setLanguage(language: AppLanguage) {
        context.dataStore.edit { it[Keys.LANGUAGE] = language.code }
    }

    suspend fun setThemeMode(themeMode: ThemeMode) {
        context.dataStore.edit { it[Keys.THEME_MODE] = themeMode.name }
    }

    suspend fun toggleBookmark(solutionId: String) {
        context.dataStore.edit { prefs ->
            val current = prefs[Keys.BOOKMARKS] ?: emptySet()
            prefs[Keys.BOOKMARKS] = if (solutionId in current) {
                current - solutionId
            } else {
                current + solutionId
            }
        }
    }

    suspend fun savePcbPreset(currentAmps: Double, tempRiseC: Double, copperOz: Double) {
        context.dataStore.edit { prefs ->
            prefs[Keys.PCB_CURRENT] = currentAmps
            prefs[Keys.PCB_TEMP_RISE] = tempRiseC
            prefs[Keys.PCB_COPPER_OZ] = copperOz
        }
    }
}
