package com.example.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Build
import androidx.compose.material.icons.filled.Call
import androidx.compose.material.icons.filled.Computer
import androidx.compose.material.icons.filled.DarkMode
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.LightMode
import androidx.compose.material.icons.filled.Memory
import androidx.compose.material.icons.filled.Public
import androidx.compose.material.icons.outlined.Build
import androidx.compose.material.icons.outlined.Call
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Memory
import androidx.compose.material.icons.outlined.Public
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationDrawerItem
import androidx.compose.material3.NavigationDrawerItemDefaults
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.material3.VerticalDivider
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.isCtrlPressed
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onPreviewKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavDestination.Companion.hierarchy
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavHostController
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.example.data.AppLanguage
import com.example.data.LocalizedText
import com.example.data.ThemeMode
import com.example.ui.components.LanguageToggleChip
import com.example.ui.components.NovenixBrandMark
import com.example.ui.screens.ConnectScreen
import com.example.ui.screens.HomeScreen
import com.example.ui.screens.LabToolsScreen
import com.example.ui.screens.SolutionDetailScreen
import com.example.ui.screens.SolutionsScreen
import com.example.ui.screens.WebPortalScreen
import com.example.ui.theme.NovenixTheme

object NovenixRoutes {
    const val HOME = "home"
    const val SOLUTIONS = "solutions"
    const val LAB = "lab"
    const val WEB = "web"
    const val CONNECT = "connect"
    const val DETAIL = "solution_detail/{solutionId}"
    fun detailRoute(id: String) = "solution_detail/$id"
}

private data class NavTab(
    val route: String,
    val label: LocalizedText,
    val selectedIcon: ImageVector,
    val unselectedIcon: ImageVector,
    val shortcutHint: String,
)

private val TopLevelTabs = listOf(
    NavTab(
        route = NovenixRoutes.HOME,
        label = LocalizedText("Home", "Ana Sayfa"),
        selectedIcon = Icons.Filled.Home,
        unselectedIcon = Icons.Outlined.Home,
        shortcutHint = "Ctrl+1",
    ),
    NavTab(
        route = NovenixRoutes.SOLUTIONS,
        label = LocalizedText("Solutions", "Çözümler"),
        selectedIcon = Icons.Filled.Memory,
        unselectedIcon = Icons.Outlined.Memory,
        shortcutHint = "Ctrl+2",
    ),
    NavTab(
        route = NovenixRoutes.LAB,
        label = LocalizedText("R&D Lab", "Ar-Ge Lab"),
        selectedIcon = Icons.Filled.Build,
        unselectedIcon = Icons.Outlined.Build,
        shortcutHint = "Ctrl+3",
    ),
    NavTab(
        route = NovenixRoutes.WEB,
        label = LocalizedText("Web Portal", "Web Portalı"),
        selectedIcon = Icons.Filled.Public,
        unselectedIcon = Icons.Outlined.Public,
        shortcutHint = "Ctrl+4",
    ),
    NavTab(
        route = NovenixRoutes.CONNECT,
        label = LocalizedText("Connect", "İletişim"),
        selectedIcon = Icons.Filled.Call,
        unselectedIcon = Icons.Outlined.Call,
        shortcutHint = "Ctrl+5",
    ),
)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun NovenixApp(
    viewModel: NovenixViewModel,
) {
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()
    val systemDark = isSystemInDarkTheme()
    val useDark = when (uiState.preferences.themeMode) {
        ThemeMode.DARK -> true
        ThemeMode.LIGHT -> false
        ThemeMode.SYSTEM -> systemDark
    }

    NovenixTheme(darkTheme = useDark) {
        val navController = rememberNavController()
        val backStackEntry by navController.currentBackStackEntryAsState()
        val currentDestination = backStackEntry?.destination
        val isDetailRoute = currentDestination?.route?.startsWith("solution_detail") == true
        val lang = uiState.language

        BoxWithConstraints(
            modifier = Modifier
                .fillMaxSize()
                .onPreviewKeyEvent { event ->
                    if (event.type == KeyEventType.KeyDown && event.isCtrlPressed) {
                        when (event.key) {
                            Key.One -> { navigateToTab(navController, NovenixRoutes.HOME); true }
                            Key.Two -> { navigateToTab(navController, NovenixRoutes.SOLUTIONS); true }
                            Key.Three -> { navigateToTab(navController, NovenixRoutes.LAB); true }
                            Key.Four -> { navigateToTab(navController, NovenixRoutes.WEB); true }
                            Key.Five -> { navigateToTab(navController, NovenixRoutes.CONNECT); true }
                            else -> false
                        }
                    } else if (event.type == KeyEventType.KeyDown && event.key == Key.Escape && isDetailRoute) {
                        navController.popBackStack()
                        true
                    } else {
                        false
                    }
                },
        ) {
            val isPcDesktop = maxWidth >= 840.dp
            val useRail = maxWidth in 600.dp..839.dp

            Scaffold(
                modifier = Modifier.fillMaxSize(),
                contentWindowInsets = WindowInsets(0, 0, 0, 0),
                topBar = {
                    if (!isDetailRoute && !isPcDesktop) {
                        TopAppBar(
                            title = { NovenixBrandMark() },
                            actions = {
                                LanguageToggleChip(
                                    language = lang,
                                    onToggle = viewModel::toggleLanguage,
                                    modifier = Modifier.padding(end = 12.dp),
                                )
                            },
                            colors = TopAppBarDefaults.topAppBarColors(
                                containerColor = MaterialTheme.colorScheme.surface,
                            ),
                            windowInsets = WindowInsets.statusBars,
                        )
                    }
                },
                bottomBar = {
                    if (!useRail && !isPcDesktop && !isDetailRoute) {
                        NavigationBar(
                            containerColor = MaterialTheme.colorScheme.surface,
                            windowInsets = WindowInsets.navigationBars,
                        ) {
                            TopLevelTabs.forEach { tab ->
                                val selected = currentDestination?.hierarchy?.any { it.route == tab.route } == true
                                NavigationBarItem(
                                    selected = selected,
                                    onClick = { navigateToTab(navController, tab.route) },
                                    icon = {
                                        Icon(
                                            imageVector = if (selected) tab.selectedIcon else tab.unselectedIcon,
                                            contentDescription = tab.label.get(lang),
                                        )
                                    },
                                    label = {
                                        Text(
                                            text = tab.label.get(lang),
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis,
                                        )
                                    },
                                    modifier = Modifier.testTag("nav_tab_${tab.route}"),
                                )
                            }
                        }
                    }
                },
            ) { innerPadding ->
                Row(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(innerPadding)
                        .let { mod ->
                            if (isDetailRoute || isPcDesktop) {
                                mod.windowInsetsPadding(WindowInsets.statusBars)
                                    .windowInsetsPadding(WindowInsets.navigationBars)
                            } else {
                                mod
                            }
                        },
                ) {
                    if (isPcDesktop && !isDetailRoute) {
                        PcDesktopSidebar(
                            tabs = TopLevelTabs,
                            currentRoute = currentDestination?.route,
                            language = lang,
                            useDark = useDark,
                            onSelectTab = { route -> navigateToTab(navController, route) },
                            onToggleLanguage = viewModel::toggleLanguage,
                            onToggleTheme = {
                                viewModel.setThemeMode(if (useDark) ThemeMode.LIGHT else ThemeMode.DARK)
                            },
                        )
                        VerticalDivider(color = MaterialTheme.colorScheme.outlineVariant)
                    } else if (useRail && !isDetailRoute) {
                        NavigationRail(
                            containerColor = MaterialTheme.colorScheme.surface,
                        ) {
                            Spacer(modifier = Modifier.weight(0.2f))
                            TopLevelTabs.forEach { tab ->
                                val selected = currentDestination?.hierarchy?.any { it.route == tab.route } == true
                                NavigationRailItem(
                                    selected = selected,
                                    onClick = { navigateToTab(navController, tab.route) },
                                    icon = {
                                        Icon(
                                            imageVector = if (selected) tab.selectedIcon else tab.unselectedIcon,
                                            contentDescription = tab.label.get(lang),
                                        )
                                    },
                                    label = {
                                        Text(
                                            text = tab.label.get(lang),
                                            maxLines = 1,
                                        )
                                    },
                                    modifier = Modifier.testTag("rail_tab_${tab.route}"),
                                )
                            }
                            Spacer(modifier = Modifier.weight(1f))
                        }
                    }

                    Column(modifier = Modifier.weight(1f).fillMaxHeight()) {
                        if (isPcDesktop && !isDetailRoute) {
                            val activeTitle = TopLevelTabs.find { it.route == currentDestination?.route }
                                ?.label?.get(lang) ?: "Novenix"
                            PcDesktopTopHeader(
                                activeTitle = activeTitle,
                                language = lang,
                                onToggleLanguage = viewModel::toggleLanguage,
                            )
                            HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
                        }

                        NavHost(
                            navController = navController,
                            startDestination = NovenixRoutes.HOME,
                            modifier = Modifier.weight(1f).fillMaxWidth(),
                        ) {
                            composable(NovenixRoutes.HOME) {
                                HomeScreen(
                                    uiState = uiState,
                                    onOpenSolutions = { navigateToTab(navController, NovenixRoutes.SOLUTIONS) },
                                    onOpenSolutionDetail = { id ->
                                        navController.navigate(NovenixRoutes.detailRoute(id))
                                    },
                                    onOpenRfq = {
                                        viewModel.selectLabTab(LabToolTab.RFQ_BUILDER)
                                        navigateToTab(navController, NovenixRoutes.LAB)
                                    },
                                    onOpenWebPortal = { navigateToTab(navController, NovenixRoutes.WEB) },
                                )
                            }

                            composable(NovenixRoutes.SOLUTIONS) {
                                SolutionsScreen(
                                    uiState = uiState,
                                    onSearchChange = viewModel::updateSearchQuery,
                                    onCategorySelect = viewModel::selectCategory,
                                    onToggleBookmark = viewModel::toggleBookmark,
                                    onSolutionClick = { id ->
                                        navController.navigate(NovenixRoutes.detailRoute(id))
                                    },
                                    onRequestRfq = { solution ->
                                        viewModel.prefillRfqForSolution(solution)
                                        navigateToTab(navController, NovenixRoutes.LAB)
                                    },
                                )
                            }

                            composable(NovenixRoutes.LAB) {
                                LabToolsScreen(
                                    uiState = uiState,
                                    onSelectTab = viewModel::selectLabTab,
                                    onUpdatePcb = viewModel::updatePcbInputs,
                                    onUpdateOhms = viewModel::updateOhmsInputs,
                                    onUpdateRfq = viewModel::updateRfqField,
                                    onToggleRfqScope = viewModel::toggleRfqScope,
                                    buildFormattedRfq = viewModel::buildFormattedRfqMessage,
                                )
                            }

                            composable(NovenixRoutes.WEB) {
                                WebPortalScreen(language = lang)
                            }

                            composable(NovenixRoutes.CONNECT) {
                                ConnectScreen(
                                    uiState = uiState,
                                    onSetLanguage = viewModel::setLanguage,
                                    onSetThemeMode = viewModel::setThemeMode,
                                    onOpenWebPortal = { navigateToTab(navController, NovenixRoutes.WEB) },
                                )
                            }

                            composable(
                                route = NovenixRoutes.DETAIL,
                                arguments = listOf(navArgument("solutionId") { type = NavType.StringType }),
                            ) { entry ->
                                val solutionId = entry.arguments?.getString("solutionId") ?: ""
                                SolutionDetailScreen(
                                    solutionId = solutionId,
                                    language = lang,
                                    isBookmarked = solutionId in uiState.preferences.bookmarkedIds,
                                    onBack = { navController.popBackStack() },
                                    onToggleBookmark = { viewModel.toggleBookmark(solutionId) },
                                    onRequestRfq = { solution ->
                                        viewModel.prefillRfqForSolution(solution)
                                        navController.popBackStack()
                                        navigateToTab(navController, NovenixRoutes.LAB)
                                    },
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun PcDesktopSidebar(
    tabs: List<NavTab>,
    currentRoute: String?,
    language: AppLanguage,
    useDark: Boolean,
    onSelectTab: (String) -> Unit,
    onToggleLanguage: () -> Unit,
    onToggleTheme: () -> Unit,
) {
    Surface(
        color = MaterialTheme.colorScheme.surface,
        modifier = Modifier
            .width(248.dp)
            .fillMaxHeight(),
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 12.dp, vertical = 16.dp),
            verticalArrangement = Arrangement.SpaceBetween,
        ) {
            Column {
                NovenixBrandMark(modifier = Modifier.padding(horizontal = 8.dp, vertical = 6.dp))
                Spacer(modifier = Modifier.height(14.dp))
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.45f),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.primary.copy(alpha = 0.35f)),
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 4.dp),
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 7.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Icon(
                            imageVector = Icons.Filled.Computer,
                            contentDescription = null,
                            tint = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.size(15.dp),
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = if (language == AppLanguage.EN) "PC WORKSPACE" else "PC ÇALIŞMA ALANI",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.primary,
                        )
                    }
                }

                Spacer(modifier = Modifier.height(16.dp))

                tabs.forEach { tab ->
                    val selected = currentRoute == tab.route
                    NavigationDrawerItem(
                        selected = selected,
                        onClick = { onSelectTab(tab.route) },
                        icon = {
                            Icon(
                                imageVector = if (selected) tab.selectedIcon else tab.unselectedIcon,
                                contentDescription = tab.label.get(language),
                            )
                        },
                        label = {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                Text(
                                    text = tab.label.get(language),
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                )
                                Text(
                                    text = tab.shortcutHint,
                                    style = MaterialTheme.typography.labelSmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.7f),
                                )
                            }
                        },
                        colors = NavigationDrawerItemDefaults.colors(
                            selectedContainerColor = MaterialTheme.colorScheme.primaryContainer,
                            selectedIconColor = MaterialTheme.colorScheme.primary,
                            selectedTextColor = MaterialTheme.colorScheme.primary,
                        ),
                        modifier = Modifier
                            .padding(vertical = 2.dp)
                            .testTag("pc_sidebar_${tab.route}"),
                    )
                }
            }

            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 4.dp, vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                ) {
                    LanguageToggleChip(
                        language = language,
                        onToggle = onToggleLanguage,
                    )
                    IconButton(
                        onClick = onToggleTheme,
                        modifier = Modifier.testTag("pc_theme_toggle"),
                    ) {
                        Icon(
                            imageVector = if (useDark) Icons.Filled.LightMode else Icons.Filled.DarkMode,
                            contentDescription = "Toggle Theme",
                            tint = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                }
                Text(
                    text = "Ataşehir, İstanbul • R&D Lab",
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(horizontal = 8.dp),
                )
            }
        }
    }
}

@Composable
private fun PcDesktopTopHeader(
    activeTitle: String,
    language: AppLanguage,
    onToggleLanguage: () -> Unit,
) {
    Surface(
        color = MaterialTheme.colorScheme.surface,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    text = activeTitle,
                    style = MaterialTheme.typography.titleLarge,
                    color = MaterialTheme.colorScheme.onSurface,
                )
                Spacer(modifier = Modifier.width(12.dp))
                Surface(
                    shape = CircleShape,
                    color = MaterialTheme.colorScheme.surfaceContainerHigh,
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(
                            modifier = Modifier
                                .size(7.dp)
                                .clip(CircleShape)
                                .background(MaterialTheme.colorScheme.primary),
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(
                            text = "http://novenix.tech/",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                }
            }

            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                Text(
                    text = if (language == AppLanguage.EN) "Ctrl+1..5 Quick Nav" else "Ctrl+1..5 Hızlı Geçiş",
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
                LanguageToggleChip(
                    language = language,
                    onToggle = onToggleLanguage,
                )
            }
        }
    }
}

private fun navigateToTab(navController: NavHostController, route: String) {
    navController.navigate(route) {
        popUpTo(navController.graph.findStartDestination().id) {
            saveState = true
        }
        launchSingleTop = true
        restoreState = true
    }
}
