package com.example.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.outlined.Inventory2
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.VerticalDivider
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import com.example.data.AppLanguage
import com.example.data.NovenixRepository
import com.example.data.NovenixSolution
import com.example.data.SolutionCategory
import com.example.ui.NovenixUiState
import com.example.ui.components.NovenixCircuitBackground
import com.example.ui.components.SolutionCard

@Composable
fun SolutionsScreen(
    uiState: NovenixUiState,
    onSearchChange: (String) -> Unit,
    onCategorySelect: (SolutionCategory) -> Unit,
    onToggleBookmark: (String) -> Unit,
    onSolutionClick: (String) -> Unit,
    onRequestRfq: (NovenixSolution) -> Unit,
    modifier: Modifier = Modifier,
) {
    val lang = uiState.language
    val filtered = uiState.filteredSolutions
    var desktopSelectedId by rememberSaveable {
        mutableStateOf(NovenixRepository.solutions.firstOrNull()?.id ?: "")
    }

    BoxWithConstraints(modifier = modifier.fillMaxSize()) {
        val isTwoPane = maxWidth >= 840.dp
        val activeDetailId = if (filtered.any { it.id == desktopSelectedId }) {
            desktopSelectedId
        } else {
            filtered.firstOrNull()?.id ?: desktopSelectedId
        }

        NovenixCircuitBackground(modifier = Modifier.fillMaxSize())

        if (isTwoPane) {
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 1280.dp)
                    .align(Alignment.TopCenter),
            ) {
                Column(
                    modifier = Modifier
                        .weight(0.45f)
                        .fillMaxHeight(),
                ) {
                    SolutionsSearchAndFilters(
                        uiState = uiState,
                        lang = lang,
                        onSearchChange = onSearchChange,
                        onCategorySelect = onCategorySelect,
                    )
                    SolutionsListContent(
                        filtered = filtered,
                        lang = lang,
                        bookmarkedIds = uiState.preferences.bookmarkedIds,
                        selectedId = activeDetailId,
                        onToggleBookmark = onToggleBookmark,
                        onItemClick = { id -> desktopSelectedId = id },
                    )
                }

                VerticalDivider(color = MaterialTheme.colorScheme.outlineVariant)

                Box(
                    modifier = Modifier
                        .weight(0.55f)
                        .fillMaxHeight(),
                ) {
                    if (activeDetailId.isNotEmpty()) {
                        SolutionDetailScreen(
                            solutionId = activeDetailId,
                            language = lang,
                            isBookmarked = activeDetailId in uiState.preferences.bookmarkedIds,
                            onBack = {},
                            onToggleBookmark = { onToggleBookmark(activeDetailId) },
                            onRequestRfq = onRequestRfq,
                            showBackButton = false,
                        )
                    }
                }
            }
        } else {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 840.dp)
                    .align(Alignment.TopCenter),
            ) {
                SolutionsSearchAndFilters(
                    uiState = uiState,
                    lang = lang,
                    onSearchChange = onSearchChange,
                    onCategorySelect = onCategorySelect,
                )
                SolutionsListContent(
                    filtered = filtered,
                    lang = lang,
                    bookmarkedIds = uiState.preferences.bookmarkedIds,
                    selectedId = null,
                    onToggleBookmark = onToggleBookmark,
                    onItemClick = onSolutionClick,
                )
            }
        }
    }
}

@Composable
private fun SolutionsSearchAndFilters(
    uiState: NovenixUiState,
    lang: AppLanguage,
    onSearchChange: (String) -> Unit,
    onCategorySelect: (SolutionCategory) -> Unit,
) {
    OutlinedTextField(
        value = uiState.searchQuery,
        onValueChange = onSearchChange,
        placeholder = {
            Text(
                text = if (lang == AppLanguage.EN) {
                    "Search GPU, Data Logger, Novxlockers, PCB..."
                } else {
                    "GPU, Data Logger, Novxlockers, PCB ara..."
                },
                style = MaterialTheme.typography.bodyMedium,
            )
        },
        leadingIcon = {
            Icon(
                imageVector = Icons.Filled.Search,
                contentDescription = null,
            )
        },
        trailingIcon = {
            if (uiState.searchQuery.isNotEmpty()) {
                IconButton(onClick = { onSearchChange("") }) {
                    Icon(
                        imageVector = Icons.Filled.Close,
                        contentDescription = "Clear search",
                    )
                }
            }
        },
        singleLine = true,
        shape = MaterialTheme.shapes.medium,
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 10.dp)
            .testTag("solutions_search_input"),
    )

    LazyRow(
        contentPadding = PaddingValues(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        items(SolutionCategory.entries) { category ->
            val selected = uiState.selectedCategory == category
            FilterChip(
                selected = selected,
                onClick = { onCategorySelect(category) },
                label = { Text(category.label.get(lang)) },
                colors = FilterChipDefaults.filterChipColors(
                    selectedContainerColor = MaterialTheme.colorScheme.primaryContainer,
                    selectedLabelColor = MaterialTheme.colorScheme.primary,
                ),
                modifier = Modifier.testTag("category_chip_${category.name}"),
            )
        }
    }
    Spacer(modifier = Modifier.height(8.dp))
    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.5f))
}

@Composable
private fun SolutionsListContent(
    filtered: List<NovenixSolution>,
    lang: AppLanguage,
    bookmarkedIds: Set<String>,
    selectedId: String?,
    onToggleBookmark: (String) -> Unit,
    onItemClick: (String) -> Unit,
) {
    if (filtered.isEmpty()) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(32.dp),
            contentAlignment = Alignment.Center,
        ) {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Icon(
                    imageVector = Icons.Outlined.Inventory2,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.size(56.dp),
                )
                Spacer(modifier = Modifier.height(12.dp))
                Text(
                    text = if (lang == AppLanguage.EN) {
                        "No matching Novenix solutions"
                    } else {
                        "Eşleşen Novenix çözümü bulunamadı"
                    },
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onSurface,
                )
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = if (lang == AppLanguage.EN) {
                        "Try clearing filters or searching another sector."
                    } else {
                        "Filtreleri temizleyin veya farklı bir sektör arayın."
                    },
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
        }
    } else {
        LazyColumn(
            contentPadding = PaddingValues(horizontal = 16.dp, vertical = 10.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            items(filtered, key = { it.id }) { solution ->
                SolutionCard(
                    solution = solution,
                    language = lang,
                    isBookmarked = solution.id in bookmarkedIds,
                    isSelected = selectedId == solution.id,
                    onBookmarkToggle = { onToggleBookmark(solution.id) },
                    onClick = { onItemClick(solution.id) },
                )
            }
            item { Spacer(modifier = Modifier.height(12.dp)) }
        }
    }
}
