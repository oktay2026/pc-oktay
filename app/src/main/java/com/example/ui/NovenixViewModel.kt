package com.example.ui

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.example.data.AppLanguage
import com.example.data.NovenixRepository
import com.example.data.NovenixSolution
import com.example.data.SolutionCategory
import com.example.data.ThemeMode
import com.example.data.UserPreferences
import com.example.data.UserPreferencesRepository
import com.example.domain.EngineeringCalculators
import com.example.domain.OhmsLawResult
import com.example.domain.PcbTraceResult
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

enum class LabToolTab {
    PCB_TRACE,
    OHMS_SMD,
    RFQ_BUILDER,
}

data class RfqFormState(
    val companyOrProject: String = "",
    val contactName: String = "",
    val sector: String = "Industrial / IoT",
    val timeline: String = "4–8 Weeks",
    val selectedScopes: Set<String> = setOf("PCB & Schematic", "Embedded Firmware"),
    val notes: String = "",
)

data class NovenixUiState(
    val preferences: UserPreferences = UserPreferences(),
    val selectedCategory: SolutionCategory = SolutionCategory.ALL,
    val searchQuery: String = "",
    val activeLabTab: LabToolTab = LabToolTab.PCB_TRACE,
    // IPC-2221 Calculator
    val pcbCurrentAmps: Double = 3.0,
    val pcbTempRiseC: Double = 10.0,
    val pcbCopperOz: Double = 1.0,
    val pcbExternalLayer: Boolean = true,
    val pcbTraceResult: PcbTraceResult = EngineeringCalculators.calculateIpc2221Trace(3.0, 10.0, 1.0, true),
    // Ohm's & SMD Calculator
    val voltageText: String = "24.0",
    val resistanceText: String = "470",
    val currentOverrideText: String = "",
    val useResistanceMode: Boolean = true,
    val ohmsResult: OhmsLawResult = EngineeringCalculators.calculatePowerAndPackage(24.0, 470.0, null),
    // RFQ Form
    val rfqForm: RfqFormState = RfqFormState(),
) {
    val language: AppLanguage get() = preferences.language

    val filteredSolutions: List<NovenixSolution>
        get() = NovenixRepository.solutions.filter { item ->
            val matchesCat = selectedCategory == SolutionCategory.ALL || item.category == selectedCategory
            val q = searchQuery.trim().lowercase()
            val matchesQuery = q.isEmpty() ||
                item.title.en.lowercase().contains(q) ||
                item.title.tr.lowercase().contains(q) ||
                item.subtitle.en.lowercase().contains(q) ||
                item.subtitle.tr.lowercase().contains(q) ||
                item.sector.en.lowercase().contains(q) ||
                item.sector.tr.lowercase().contains(q) ||
                item.code.lowercase().contains(q)
            matchesCat && matchesQuery
        }

    val bookmarkedSolutions: List<NovenixSolution>
        get() = NovenixRepository.solutions.filter { it.id in preferences.bookmarkedIds }
}

class NovenixViewModel(
    private val prefsRepo: UserPreferencesRepository,
) : ViewModel() {

    private val _uiState = MutableStateFlow(NovenixUiState())
    val uiState: StateFlow<NovenixUiState> = _uiState.asStateFlow()

    private var initializedFromPrefs = false

    init {
        viewModelScope.launch {
            prefsRepo.preferencesFlow.collect { prefs ->
                _uiState.update { current ->
                    if (!initializedFromPrefs) {
                        initializedFromPrefs = true
                        val trace = EngineeringCalculators.calculateIpc2221Trace(
                            currentAmps = prefs.lastPcbCurrentAmps,
                            tempRiseC = prefs.lastPcbTempRiseC,
                            copperWeightOz = prefs.lastPcbCopperOz,
                            isExternalLayer = current.pcbExternalLayer,
                        )
                        current.copy(
                            preferences = prefs,
                            pcbCurrentAmps = prefs.lastPcbCurrentAmps,
                            pcbTempRiseC = prefs.lastPcbTempRiseC,
                            pcbCopperOz = prefs.lastPcbCopperOz,
                            pcbTraceResult = trace,
                        )
                    } else {
                        current.copy(preferences = prefs)
                    }
                }
            }
        }
    }

    fun toggleLanguage() {
        val next = if (_uiState.value.preferences.language == AppLanguage.EN) {
            AppLanguage.TR
        } else {
            AppLanguage.EN
        }
        viewModelScope.launch { prefsRepo.setLanguage(next) }
    }

    fun setLanguage(language: AppLanguage) {
        viewModelScope.launch { prefsRepo.setLanguage(language) }
    }

    fun setThemeMode(mode: ThemeMode) {
        viewModelScope.launch { prefsRepo.setThemeMode(mode) }
    }

    fun toggleBookmark(solutionId: String) {
        viewModelScope.launch { prefsRepo.toggleBookmark(solutionId) }
    }

    fun selectCategory(category: SolutionCategory) {
        _uiState.update { it.copy(selectedCategory = category) }
    }

    fun updateSearchQuery(query: String) {
        _uiState.update { it.copy(searchQuery = query) }
    }

    fun selectLabTab(tab: LabToolTab) {
        _uiState.update { it.copy(activeLabTab = tab) }
    }

    fun updatePcbInputs(
        currentAmps: Double = _uiState.value.pcbCurrentAmps,
        tempRiseC: Double = _uiState.value.pcbTempRiseC,
        copperOz: Double = _uiState.value.pcbCopperOz,
        isExternal: Boolean = _uiState.value.pcbExternalLayer,
    ) {
        val result = EngineeringCalculators.calculateIpc2221Trace(
            currentAmps = currentAmps,
            tempRiseC = tempRiseC,
            copperWeightOz = copperOz,
            isExternalLayer = isExternal,
        )
        _uiState.update {
            it.copy(
                pcbCurrentAmps = currentAmps,
                pcbTempRiseC = tempRiseC,
                pcbCopperOz = copperOz,
                pcbExternalLayer = isExternal,
                pcbTraceResult = result,
            )
        }
        viewModelScope.launch {
            prefsRepo.savePcbPreset(currentAmps, tempRiseC, copperOz)
        }
    }

    fun updateOhmsInputs(
        voltageText: String = _uiState.value.voltageText,
        resistanceText: String = _uiState.value.resistanceText,
        currentText: String = _uiState.value.currentOverrideText,
        useResistanceMode: Boolean = _uiState.value.useResistanceMode,
    ) {
        val v = voltageText.toDoubleOrNull() ?: 0.0
        val r = if (useResistanceMode) resistanceText.toDoubleOrNull()?.coerceAtLeast(0.01) else null
        val i = if (!useResistanceMode) currentText.toDoubleOrNull()?.coerceAtLeast(0.001) else null
        val result = EngineeringCalculators.calculatePowerAndPackage(v, r, i)
        _uiState.update {
            it.copy(
                voltageText = voltageText,
                resistanceText = resistanceText,
                currentOverrideText = currentText,
                useResistanceMode = useResistanceMode,
                ohmsResult = result,
            )
        }
    }

    fun updateRfqField(transform: (RfqFormState) -> RfqFormState) {
        _uiState.update { it.copy(rfqForm = transform(it.rfqForm)) }
    }

    fun toggleRfqScope(scope: String) {
        _uiState.update { state ->
            val current = state.rfqForm.selectedScopes
            val updated = if (scope in current && current.size > 1) current - scope else current + scope
            state.copy(rfqForm = state.rfqForm.copy(selectedScopes = updated))
        }
    }

    fun prefillRfqForSolution(solution: NovenixSolution) {
        val lang = _uiState.value.language
        val title = solution.title.get(lang)
        val sector = solution.sector.get(lang)
        val notePrefix = if (lang == AppLanguage.EN) {
            "Inquiry regarding ${solution.code} ($title). Please share technical datasheet, customization options, and lead time."
        } else {
            "${solution.code} ($title) çözümü hakkında teknik doküman, özelleştirme seçenekleri ve teslim süresi bilgisi talep ediyorum."
        }
        _uiState.update {
            it.copy(
                activeLabTab = LabToolTab.RFQ_BUILDER,
                rfqForm = it.rfqForm.copy(
                    sector = sector,
                    notes = notePrefix,
                ),
            )
        }
    }

    fun buildFormattedRfqMessage(): String {
        val state = _uiState.value
        val form = state.rfqForm
        val scopes = form.selectedScopes.joinToString(", ")
        return buildString {
            appendLine("=== NOVENIX R&D PROJECT BRIEF ===")
            appendLine("Company / Project: ${form.companyOrProject.ifBlank { "Not specified" }}")
            appendLine("Contact Name: ${form.contactName.ifBlank { "Not specified" }}")
            appendLine("Sector: ${form.sector}")
            appendLine("Target Timeline: ${form.timeline}")
            appendLine("Requested Scopes: $scopes")
            if (form.notes.isNotBlank()) {
                appendLine("Engineering Notes:")
                appendLine(form.notes.trim())
            }
            appendLine("--- Sent via Novenix Android App ---")
        }
    }

    companion object {
        fun factory(prefsRepo: UserPreferencesRepository): ViewModelProvider.Factory =
            object : ViewModelProvider.Factory {
                @Suppress("UNCHECKED_CAST")
                override fun <T : ViewModel> create(modelClass: Class<T>): T {
                    return NovenixViewModel(prefsRepo) as T
                }
            }
    }
}
