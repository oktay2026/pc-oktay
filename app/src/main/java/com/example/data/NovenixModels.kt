package com.example.data

import androidx.annotation.DrawableRes

enum class AppLanguage(val code: String, val label: String) {
    EN("EN", "English"),
    TR("TR", "Türkçe"),
}

enum class ThemeMode {
    DARK,
    LIGHT,
    SYSTEM,
}

data class LocalizedText(
    val en: String,
    val tr: String,
) {
    fun get(language: AppLanguage): String = when (language) {
        AppLanguage.EN -> en
        AppLanguage.TR -> tr
    }
}

enum class SolutionCategory(val label: LocalizedText) {
    ALL(LocalizedText("All", "Tümü")),
    DEFENSE_AVIATION(LocalizedText("Defense & Aviation", "Savunma & Havacılık")),
    SMART_SYSTEMS(LocalizedText("Smart Systems", "Akıllı Sistemler")),
    BIOMEDICAL(LocalizedText("Biomedical", "Biyomedikal")),
    CUSTOM_RD(LocalizedText("Custom R&D", "Özel Ar-Ge")),
}

data class SpecItem(
    val key: LocalizedText,
    val value: LocalizedText,
)

enum class SolutionIcon {
    BOLT,
    LOCKER,
    MEDICAL,
    CIRCUIT,
    ANALYTICS,
    LAYERS,
}

data class NovenixSolution(
    val id: String,
    val code: String,
    val title: LocalizedText,
    val subtitle: LocalizedText,
    val category: SolutionCategory,
    val sector: LocalizedText,
    val summary: LocalizedText,
    val highlights: List<LocalizedText>,
    val specs: List<SpecItem>,
    @DrawableRes val imageRes: Int? = null,
    val icon: SolutionIcon,
    val isFlagship: Boolean = false,
)

data class EngineeringCapability(
    val id: String,
    val title: LocalizedText,
    val description: LocalizedText,
    val deliverables: List<LocalizedText>,
    val icon: SolutionIcon,
)

data class ContactChannelInfo(
    val companyName: LocalizedText,
    val address: String,
    val phoneDisplay: String,
    val phoneUri: String,
    val whatsappNumber: String,
    val email: String,
    val websiteUrl: String,
    val latitude: Double,
    val longitude: Double,
)
