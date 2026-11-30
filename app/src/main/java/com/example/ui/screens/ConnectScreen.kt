package com.example.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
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
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Call
import androidx.compose.material.icons.filled.Chat
import androidx.compose.material.icons.filled.DarkMode
import androidx.compose.material.icons.filled.Email
import androidx.compose.material.icons.filled.Language
import androidx.compose.material.icons.filled.LocationOn
import androidx.compose.material.icons.filled.Public
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.data.AppLanguage
import com.example.data.NovenixRepository
import com.example.data.ThemeMode
import com.example.ui.NovenixUiState
import com.example.ui.components.NovenixCircuitBackground
import com.example.ui.components.launchExternalIntent
import com.example.ui.components.openExternalUrl

@Composable
fun ConnectScreen(
    uiState: NovenixUiState,
    onSetLanguage: (AppLanguage) -> Unit,
    onSetThemeMode: (ThemeMode) -> Unit,
    onOpenWebPortal: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val context = LocalContext.current
    val lang = uiState.language
    val info = NovenixRepository.contactInfo

    BoxWithConstraints(modifier = modifier.fillMaxSize()) {
        val isPcWide = maxWidth >= 840.dp
        NovenixCircuitBackground(modifier = Modifier.fillMaxSize())

        if (isPcWide) {
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 1160.dp)
                    .align(Alignment.TopCenter)
                    .padding(16.dp),
                horizontalArrangement = Arrangement.spacedBy(16.dp),
            ) {
                LazyColumn(
                    modifier = Modifier.weight(1.2f),
                    verticalArrangement = Arrangement.spacedBy(16.dp),
                ) {
                    item {
                        HeadquartersCard(
                            info = info,
                            lang = lang,
                            onOpenWebPortal = onOpenWebPortal,
                        )
                    }
                }
                LazyColumn(
                    modifier = Modifier.weight(0.8f),
                    verticalArrangement = Arrangement.spacedBy(16.dp),
                ) {
                    item {
                        PreferencesCard(
                            uiState = uiState,
                            lang = lang,
                            onSetLanguage = onSetLanguage,
                            onSetThemeMode = onSetThemeMode,
                        )
                    }
                }
            }
        } else {
            LazyColumn(
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 840.dp)
                    .align(Alignment.TopCenter),
                contentPadding = PaddingValues(16.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp),
            ) {
                item {
                    HeadquartersCard(
                        info = info,
                        lang = lang,
                        onOpenWebPortal = onOpenWebPortal,
                    )
                }
                item {
                    PreferencesCard(
                        uiState = uiState,
                        lang = lang,
                        onSetLanguage = onSetLanguage,
                        onSetThemeMode = onSetThemeMode,
                    )
                }
                item { Spacer(modifier = Modifier.height(12.dp)) }
            }
        }
    }
}

@Composable
private fun HeadquartersCard(
    info: com.example.data.ContactChannelInfo,
    lang: AppLanguage,
    onOpenWebPortal: () -> Unit,
) {
    val context = LocalContext.current
    Surface(
        shape = MaterialTheme.shapes.large,
        color = MaterialTheme.colorScheme.surfaceContainer,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            Text(
                text = info.companyName.get(lang),
                style = MaterialTheme.typography.headlineSmall,
                color = MaterialTheme.colorScheme.onSurface,
            )
            Text(
                text = if (lang == AppLanguage.EN) {
                    "Electronic R&D Laboratory, Embedded Systems, Mechanical Prototyping & Turnkey Production."
                } else {
                    "Elektronik Ar-Ge Laboratuvarı, Gömülü Sistemler, Mekanik Tasarım ve Anahtar Teslim Üretim."
                },
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )

            Surface(
                shape = MaterialTheme.shapes.medium,
                color = MaterialTheme.colorScheme.surfaceContainerHigh,
                modifier = Modifier.fillMaxWidth(),
            ) {
                Row(
                    modifier = Modifier.padding(14.dp),
                    verticalAlignment = Alignment.Top,
                ) {
                    Icon(
                        imageVector = Icons.Filled.LocationOn,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.padding(top = 2.dp),
                    )
                    Spacer(modifier = Modifier.width(10.dp))
                    Column {
                        Text(
                            text = if (lang == AppLanguage.EN) "Headquarters & Lab" else "Genel Merkez & Ar-Ge Lab",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.primary,
                        )
                        Spacer(modifier = Modifier.height(2.dp))
                        Text(
                            text = info.address,
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurface,
                        )
                    }
                }
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                Button(
                    onClick = {
                        val dialIntent = Intent(Intent.ACTION_DIAL, Uri.parse(info.phoneUri))
                        launchExternalIntent(context, dialIntent, "No dialer found")
                    },
                    shape = RoundedCornerShape(12.dp),
                    modifier = Modifier
                        .weight(1f)
                        .height(48.dp)
                        .testTag("contact_call_button"),
                ) {
                    Icon(Icons.Filled.Call, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(if (lang == AppLanguage.EN) "Call" else "Ara", maxLines = 1)
                }
                OutlinedButton(
                    onClick = {
                        openExternalUrl(context, "https://wa.me/${info.whatsappNumber}")
                    },
                    shape = RoundedCornerShape(12.dp),
                    modifier = Modifier
                        .weight(1f)
                        .height(48.dp)
                        .testTag("contact_whatsapp_button"),
                ) {
                    Icon(Icons.Filled.Chat, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("WhatsApp", maxLines = 1)
                }
            }

            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                ContactActionRow(
                    icon = Icons.Filled.Email,
                    label = "E-Mail",
                    value = info.email,
                    onClick = {
                        val mail = Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:${info.email}"))
                        launchExternalIntent(context, mail, "No email client found")
                    },
                )
                ContactActionRow(
                    icon = Icons.Filled.Call,
                    label = if (lang == AppLanguage.EN) "Phone" else "Telefon",
                    value = info.phoneDisplay,
                    onClick = {
                        val dialIntent = Intent(Intent.ACTION_DIAL, Uri.parse(info.phoneUri))
                        launchExternalIntent(context, dialIntent, "No dialer found")
                    },
                )
                ContactActionRow(
                    icon = Icons.Filled.LocationOn,
                    label = if (lang == AppLanguage.EN) "Directions" else "Yol Tarifi",
                    value = "Ataşehir / İstanbul (Maps)",
                    onClick = {
                        val geo = Uri.parse("geo:${info.latitude},${info.longitude}?q=${Uri.encode(info.address)}")
                        launchExternalIntent(context, Intent(Intent.ACTION_VIEW, geo), "No maps app found")
                    },
                )
                ContactActionRow(
                    icon = Icons.Filled.Public,
                    label = if (lang == AppLanguage.EN) "Website" else "Web Sitesi",
                    value = info.websiteUrl,
                    onClick = onOpenWebPortal,
                )
            }
        }
    }
}

@Composable
private fun PreferencesCard(
    uiState: NovenixUiState,
    lang: AppLanguage,
    onSetLanguage: (AppLanguage) -> Unit,
    onSetThemeMode: (ThemeMode) -> Unit,
) {
    Surface(
        shape = MaterialTheme.shapes.large,
        color = MaterialTheme.colorScheme.surfaceContainer,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            Text(
                text = if (lang == AppLanguage.EN) "App Preferences" else "Uygulama Tercihleri",
                style = MaterialTheme.typography.titleLarge,
            )

            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = Icons.Filled.Language,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(18.dp),
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = if (lang == AppLanguage.EN) "Language" else "Dil",
                    style = MaterialTheme.typography.titleSmall,
                )
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                AppLanguage.entries.forEach { option ->
                    FilterChip(
                        selected = lang == option,
                        onClick = { onSetLanguage(option) },
                        label = { Text(option.label) },
                        modifier = Modifier.testTag("pref_lang_${option.code}"),
                    )
                }
            }

            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = Icons.Filled.DarkMode,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.secondary,
                    modifier = Modifier.size(18.dp),
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = if (lang == AppLanguage.EN) "Appearance" else "Görünüm",
                    style = MaterialTheme.typography.titleSmall,
                )
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                val labels = mapOf(
                    ThemeMode.DARK to if (lang == AppLanguage.EN) "Dark Lab" else "Koyu Lab",
                    ThemeMode.LIGHT to if (lang == AppLanguage.EN) "Light" else "Açık",
                    ThemeMode.SYSTEM to if (lang == AppLanguage.EN) "System" else "Sistem",
                )
                ThemeMode.entries.forEach { mode ->
                    FilterChip(
                        selected = uiState.preferences.themeMode == mode,
                        onClick = { onSetThemeMode(mode) },
                        label = { Text(labels[mode] ?: mode.name) },
                        modifier = Modifier.testTag("pref_theme_${mode.name}"),
                    )
                }
            }
        }
    }
}

@Composable
private fun ContactActionRow(
    icon: ImageVector,
    label: String,
    value: String,
    onClick: () -> Unit,
) {
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(12.dp),
        color = MaterialTheme.colorScheme.surfaceContainerHigh,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Icon(
                imageVector = icon,
                contentDescription = label,
                tint = MaterialTheme.colorScheme.primary,
                modifier = Modifier.size(20.dp),
            )
            Spacer(modifier = Modifier.width(12.dp))
            Column {
                Text(
                    text = label,
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
                Text(
                    text = value,
                    style = MaterialTheme.typography.bodyMedium.copy(fontWeight = FontWeight.Medium),
                    color = MaterialTheme.colorScheme.onSurface,
                )
            }
        }
    }
}
