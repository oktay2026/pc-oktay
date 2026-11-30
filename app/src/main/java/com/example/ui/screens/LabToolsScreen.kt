package com.example.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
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
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material.icons.filled.Bolt
import androidx.compose.material.icons.filled.Chat
import androidx.compose.material.icons.filled.Email
import androidx.compose.material.icons.filled.Memory
import androidx.compose.material.icons.filled.RequestQuote
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.data.AppLanguage
import com.example.data.NovenixRepository
import com.example.ui.LabToolTab
import com.example.ui.NovenixUiState
import com.example.ui.RfqFormState
import com.example.ui.components.NovenixCircuitBackground
import com.example.ui.components.launchExternalIntent
import com.example.ui.components.openExternalUrl
import java.util.Locale

@Composable
fun LabToolsScreen(
    uiState: NovenixUiState,
    onSelectTab: (LabToolTab) -> Unit,
    onUpdatePcb: (Double, Double, Double, Boolean) -> Unit,
    onUpdateOhms: (String, String, String, Boolean) -> Unit,
    onUpdateRfq: ((RfqFormState) -> RfqFormState) -> Unit,
    onToggleRfqScope: (String) -> Unit,
    buildFormattedRfq: () -> String,
    modifier: Modifier = Modifier,
) {
    val lang = uiState.language

    BoxWithConstraints(modifier = modifier.fillMaxSize()) {
        val isPcWorkbench = maxWidth >= 840.dp
        NovenixCircuitBackground(modifier = Modifier.fillMaxSize())

        if (isPcWorkbench) {
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 1280.dp)
                    .align(Alignment.TopCenter)
                    .padding(horizontal = 16.dp, vertical = 12.dp),
                horizontalArrangement = Arrangement.spacedBy(16.dp),
            ) {
                LazyColumn(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(16.dp),
                    contentPadding = PaddingValues(bottom = 16.dp),
                ) {
                    item {
                        PcbTraceCalculatorCard(
                            uiState = uiState,
                            lang = lang,
                            onUpdatePcb = onUpdatePcb,
                        )
                    }
                    item {
                        OhmsSmdCalculatorCard(
                            uiState = uiState,
                            lang = lang,
                            onUpdateOhms = onUpdateOhms,
                        )
                    }
                }

                LazyColumn(
                    modifier = Modifier.weight(0.95f),
                    verticalArrangement = Arrangement.spacedBy(16.dp),
                    contentPadding = PaddingValues(bottom = 16.dp),
                ) {
                    item {
                        RfqBuilderCard(
                            uiState = uiState,
                            lang = lang,
                            onUpdateRfq = onUpdateRfq,
                            onToggleScope = onToggleRfqScope,
                            buildFormattedRfq = buildFormattedRfq,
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
                SingleChoiceSegmentedButtonRow(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 10.dp),
                ) {
                    val tabs = listOf(
                        LabToolTab.PCB_TRACE to if (lang == AppLanguage.EN) "PCB Trace" else "PCB Yol",
                        LabToolTab.OHMS_SMD to if (lang == AppLanguage.EN) "Ohm & SMD" else "Ohm & SMD",
                        LabToolTab.RFQ_BUILDER to if (lang == AppLanguage.EN) "RFQ Brief" else "Teklif",
                    )
                    tabs.forEachIndexed { index, (tab, title) ->
                        SegmentedButton(
                            selected = uiState.activeLabTab == tab,
                            onClick = { onSelectTab(tab) },
                            shape = SegmentedButtonDefaults.itemShape(index = index, count = tabs.size),
                            modifier = Modifier.testTag("lab_tab_${tab.name}"),
                        ) {
                            Text(
                                text = title,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                            )
                        }
                    }
                }

                LazyColumn(
                    contentPadding = PaddingValues(16.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp),
                ) {
                    when (uiState.activeLabTab) {
                        LabToolTab.PCB_TRACE -> item {
                            PcbTraceCalculatorCard(
                                uiState = uiState,
                                lang = lang,
                                onUpdatePcb = onUpdatePcb,
                            )
                        }
                        LabToolTab.OHMS_SMD -> item {
                            OhmsSmdCalculatorCard(
                                uiState = uiState,
                                lang = lang,
                                onUpdateOhms = onUpdateOhms,
                            )
                        }
                        LabToolTab.RFQ_BUILDER -> item {
                            RfqBuilderCard(
                                uiState = uiState,
                                lang = lang,
                                onUpdateRfq = onUpdateRfq,
                                onToggleScope = onToggleRfqScope,
                                buildFormattedRfq = buildFormattedRfq,
                            )
                        }
                    }
                    item { Spacer(modifier = Modifier.height(12.dp)) }
                }
            }
        }
    }
}

@Composable
private fun PcbTraceCalculatorCard(
    uiState: NovenixUiState,
    lang: AppLanguage,
    onUpdatePcb: (Double, Double, Double, Boolean) -> Unit,
) {
    val res = uiState.pcbTraceResult

    Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
        Surface(
            shape = MaterialTheme.shapes.large,
            color = MaterialTheme.colorScheme.surfaceContainer,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
            modifier = Modifier.fillMaxWidth(),
        ) {
            Column(modifier = Modifier.padding(18.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = Icons.Filled.Memory,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.primary,
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = if (lang == AppLanguage.EN) {
                            "IPC-2221 PCB Trace Width"
                        } else {
                            "IPC-2221 PCB Yol Genişliği"
                        },
                        style = MaterialTheme.typography.titleLarge,
                    )
                }
                Spacer(modifier = Modifier.height(14.dp))

                // Readout telemetry box
                Surface(
                    shape = MaterialTheme.shapes.medium,
                    color = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.5f),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.primary.copy(alpha = 0.4f)),
                    modifier = Modifier.fillMaxWidth(),
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text(
                            text = if (lang == AppLanguage.EN) "REQUIRED TRACE WIDTH" else "GEREKLİ YOL GENİŞLİĞİ",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.primary,
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.Bottom,
                        ) {
                            Text(
                                text = String.format(Locale.US, "%.2f mm", res.widthMm),
                                style = MaterialTheme.typography.displaySmall,
                                color = MaterialTheme.colorScheme.onSurface,
                            )
                            Text(
                                text = String.format(Locale.US, "%.1f mil", res.widthMil),
                                style = MaterialTheme.typography.titleMedium,
                                color = MaterialTheme.colorScheme.secondary,
                            )
                        }
                        Spacer(modifier = Modifier.height(10.dp))
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                        ) {
                            MetricMini("R / 10cm", String.format(Locale.US, "%.3f Ω", res.resistancePer10CmOhm))
                            MetricMini("V-Drop / 10cm", String.format(Locale.US, "%.3f V", res.voltageDrop10CmVolts))
                            MetricMini("Loss / 10cm", String.format(Locale.US, "%.2f W", res.powerLoss10CmWatts))
                        }
                    }
                }

                Spacer(modifier = Modifier.height(14.dp))

                // Cross-section Canvas Preview
                TraceCrossSectionPreview(
                    widthMm = res.widthMm,
                    copperOz = uiState.pcbCopperOz,
                    isExternal = uiState.pcbExternalLayer,
                )

                Spacer(modifier = Modifier.height(16.dp))

                // Current slider
                Text(
                    text = "${if (lang == AppLanguage.EN) "Current" else "Akım"}: ${String.format(Locale.US, "%.1f A", uiState.pcbCurrentAmps)}",
                    style = MaterialTheme.typography.titleSmall,
                )
                Slider(
                    value = uiState.pcbCurrentAmps.toFloat(),
                    onValueChange = {
                        val snapped = (it * 2f).toInt() / 2.0
                        onUpdatePcb(snapped.coerceAtLeast(0.5), uiState.pcbTempRiseC, uiState.pcbCopperOz, uiState.pcbExternalLayer)
                    },
                    valueRange = 0.5f..25.0f,
                    modifier = Modifier.testTag("pcb_current_slider"),
                )

                // Temp rise slider
                Text(
                    text = "${if (lang == AppLanguage.EN) "Allowed Temp Rise (ΔT)" else "İzin Verilen Sıcaklık Artışı (ΔT)"}: ${uiState.pcbTempRiseC.toInt()} °C",
                    style = MaterialTheme.typography.titleSmall,
                )
                Slider(
                    value = uiState.pcbTempRiseC.toFloat(),
                    onValueChange = {
                        onUpdatePcb(uiState.pcbCurrentAmps, it.toInt().toDouble(), uiState.pcbCopperOz, uiState.pcbExternalLayer)
                    },
                    valueRange = 5f..45f,
                    modifier = Modifier.testTag("pcb_temp_slider"),
                )

                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = if (lang == AppLanguage.EN) "Copper Weight" else "Bakır Kalınlığı",
                    style = MaterialTheme.typography.titleSmall,
                )
                Spacer(modifier = Modifier.height(6.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf(0.5, 1.0, 2.0, 3.0).forEach { oz ->
                        FilterChip(
                            selected = uiState.pcbCopperOz == oz,
                            onClick = { onUpdatePcb(uiState.pcbCurrentAmps, uiState.pcbTempRiseC, oz, uiState.pcbExternalLayer) },
                            label = { Text("${oz} oz") },
                        )
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))
                Text(
                    text = if (lang == AppLanguage.EN) "Layer Placement" else "Katman Konumu",
                    style = MaterialTheme.typography.titleSmall,
                )
                Spacer(modifier = Modifier.height(6.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    FilterChip(
                        selected = uiState.pcbExternalLayer,
                        onClick = { onUpdatePcb(uiState.pcbCurrentAmps, uiState.pcbTempRiseC, uiState.pcbCopperOz, true) },
                        label = { Text(if (lang == AppLanguage.EN) "External (Top/Bot)" else "Dış Katman") },
                    )
                    FilterChip(
                        selected = !uiState.pcbExternalLayer,
                        onClick = { onUpdatePcb(uiState.pcbCurrentAmps, uiState.pcbTempRiseC, uiState.pcbCopperOz, false) },
                        label = { Text(if (lang == AppLanguage.EN) "Internal" else "İç Katman") },
                    )
                }
            }
        }
    }
}

@Composable
private fun TraceCrossSectionPreview(
    widthMm: Double,
    copperOz: Double,
    isExternal: Boolean,
) {
    val substrateColor = Color(0xFF0E4D3A)
    val copperColor = Color(0xFFF59E0B)
    val labelColor = MaterialTheme.colorScheme.onSurfaceVariant

    Column {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(66.dp),
            contentAlignment = Alignment.Center,
        ) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                val substrateHeight = size.height * 0.45f
                val substrateTop = (size.height - substrateHeight) / 2f
                // FR4 substrate
                drawRoundRect(
                    color = substrateColor,
                    topLeft = Offset(0f, substrateTop),
                    size = Size(size.width, substrateHeight),
                    cornerRadius = CornerRadius(12f, 12f),
                )
                // Copper trace width scaled cleanly
                val frac = (widthMm / 12.0).coerceIn(0.06, 0.85).toFloat()
                val traceW = size.width * frac
                val traceH = (6.dp.toPx() * copperOz.toFloat().coerceIn(0.5f, 3f)).coerceAtMost(18.dp.toPx())
                val traceLeft = (size.width - traceW) / 2f
                val traceTop = if (isExternal) substrateTop - traceH else (size.height - traceH) / 2f

                drawRoundRect(
                    color = copperColor,
                    topLeft = Offset(traceLeft, traceTop),
                    size = Size(traceW, traceH),
                    cornerRadius = CornerRadius(4f, 4f),
                )
            }
        }
        Text(
            text = "FR-4 Cross-Section • ${if (isExternal) "External" else "Internal"} Copper (${copperOz} oz)",
            style = MaterialTheme.typography.labelSmall,
            color = labelColor,
        )
    }
}

@Composable
private fun OhmsSmdCalculatorCard(
    uiState: NovenixUiState,
    lang: AppLanguage,
    onUpdateOhms: (String, String, String, Boolean) -> Unit,
) {
    val res = uiState.ohmsResult

    Surface(
        shape = MaterialTheme.shapes.large,
        color = MaterialTheme.colorScheme.surfaceContainer,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = Icons.Filled.Bolt,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.secondary,
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = if (lang == AppLanguage.EN) "Ohm's Law & SMD Derating" else "Ohm Kanunu & SMD Güç Seçimi",
                    style = MaterialTheme.typography.titleLarge,
                )
            }

            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                FilterChip(
                    selected = uiState.useResistanceMode,
                    onClick = {
                        onUpdateOhms(uiState.voltageText, uiState.resistanceText, uiState.currentOverrideText, true)
                    },
                    label = { Text(if (lang == AppLanguage.EN) "By Resistance (Ω)" else "Direnç ile (Ω)") },
                )
                FilterChip(
                    selected = !uiState.useResistanceMode,
                    onClick = {
                        onUpdateOhms(uiState.voltageText, uiState.resistanceText, uiState.currentOverrideText.ifEmpty { "0.25" }, false)
                    },
                    label = { Text(if (lang == AppLanguage.EN) "By Current (A)" else "Akım ile (A)") },
                )
            }

            OutlinedTextField(
                value = uiState.voltageText,
                onValueChange = {
                    onUpdateOhms(it, uiState.resistanceText, uiState.currentOverrideText, uiState.useResistanceMode)
                },
                label = { Text(if (lang == AppLanguage.EN) "Supply Voltage (V)" else "Besleme Gerilimi (V)") },
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
                singleLine = true,
                modifier = Modifier.fillMaxWidth(),
            )

            if (uiState.useResistanceMode) {
                OutlinedTextField(
                    value = uiState.resistanceText,
                    onValueChange = {
                        onUpdateOhms(uiState.voltageText, it, uiState.currentOverrideText, true)
                    },
                    label = { Text(if (lang == AppLanguage.EN) "Resistance (Ω)" else "Direnç (Ω)") },
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                )
            } else {
                OutlinedTextField(
                    value = uiState.currentOverrideText,
                    onValueChange = {
                        onUpdateOhms(uiState.voltageText, uiState.resistanceText, it, false)
                    },
                    label = { Text(if (lang == AppLanguage.EN) "Target Current (A)" else "Hedef Akım (A)") },
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                )
            }

            Surface(
                shape = MaterialTheme.shapes.medium,
                color = MaterialTheme.colorScheme.secondaryContainer.copy(alpha = 0.55f),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.secondary.copy(alpha = 0.4f)),
                modifier = Modifier.fillMaxWidth(),
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        text = if (lang == AppLanguage.EN) "RECOMMENDED SMD PACKAGE (2x DERATED)" else "ÖNERİLEN SMD KILIF (2x GÜVENLİ)",
                        style = MaterialTheme.typography.labelSmall,
                        color = MaterialTheme.colorScheme.secondary,
                    )
                    Text(
                        text = res.recommendedPackage,
                        style = MaterialTheme.typography.headlineSmall,
                        color = MaterialTheme.colorScheme.onSurface,
                    )
                    Text(
                        text = res.thermalMarginNote,
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                    ) {
                        MetricMini("Power", String.format(Locale.US, "%.3f W", res.powerWatts))
                        MetricMini("Current", String.format(Locale.US, "%.3f A", res.currentA))
                        MetricMini("Resist.", String.format(Locale.US, "%.1f Ω", res.resistanceOhm))
                    }
                }
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun RfqBuilderCard(
    uiState: NovenixUiState,
    lang: AppLanguage,
    onUpdateRfq: ((RfqFormState) -> RfqFormState) -> Unit,
    onToggleScope: (String) -> Unit,
    buildFormattedRfq: () -> String,
) {
    val context = LocalContext.current
    val form = uiState.rfqForm
    val scopes = listOf(
        "PCB & Schematic",
        "Embedded Firmware",
        "3D CAD / Thermal",
        "SMD/THT Assembly",
        "IoT / Mobile App",
    )
    val timelines = listOf("Urgent (< 4 wks)", "4–8 Weeks", "2–4 Months", "Long-Term R&D")

    Surface(
        shape = MaterialTheme.shapes.large,
        color = MaterialTheme.colorScheme.surfaceContainer,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        modifier = Modifier.fillMaxWidth(),
    ) {
        Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = Icons.Filled.RequestQuote,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.primary,
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = if (lang == AppLanguage.EN) {
                        "Engineering RFQ Brief Builder"
                    } else {
                        "Ar-Ge Proje & Teklif Formu"
                    },
                    style = MaterialTheme.typography.titleLarge,
                )
            }

            OutlinedTextField(
                value = form.companyOrProject,
                onValueChange = { text -> onUpdateRfq { it.copy(companyOrProject = text) } },
                label = { Text(if (lang == AppLanguage.EN) "Company / Project Name" else "Firma / Proje Adı") },
                singleLine = true,
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("rfq_company_input"),
            )

            OutlinedTextField(
                value = form.contactName,
                onValueChange = { text -> onUpdateRfq { it.copy(contactName = text) } },
                label = { Text(if (lang == AppLanguage.EN) "Your Name & Role" else "Adınız & Göreviniz") },
                singleLine = true,
                modifier = Modifier.fillMaxWidth(),
            )

            Text(
                text = if (lang == AppLanguage.EN) "Engineering Scope" else "Mühendislik Kapsamı",
                style = MaterialTheme.typography.titleSmall,
            )
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp),
            ) {
                scopes.forEach { scope ->
                    FilterChip(
                        selected = scope in form.selectedScopes,
                        onClick = { onToggleScope(scope) },
                        label = { Text(scope) },
                    )
                }
            }

            Text(
                text = if (lang == AppLanguage.EN) "Target Timeline" else "Hedef Süre",
                style = MaterialTheme.typography.titleSmall,
            )
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp),
            ) {
                timelines.forEach { tl ->
                    FilterChip(
                        selected = form.timeline == tl,
                        onClick = { onUpdateRfq { it.copy(timeline = tl) } },
                        label = { Text(tl) },
                    )
                }
            }

            OutlinedTextField(
                value = form.notes,
                onValueChange = { text -> onUpdateRfq { it.copy(notes = text) } },
                label = { Text(if (lang == AppLanguage.EN) "Technical Notes / Specs" else "Teknik Notlar / Gereksinimler") },
                minLines = 3,
                maxLines = 5,
                modifier = Modifier.fillMaxWidth(),
            )

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                Button(
                    onClick = {
                        val body = buildFormattedRfq()
                        val mailIntent = Intent(Intent.ACTION_SENDTO).apply {
                            data = Uri.parse("mailto:${NovenixRepository.contactInfo.email}")
                            putExtra(Intent.EXTRA_SUBJECT, "Novenix R&D RFQ: ${form.companyOrProject.ifBlank { "New Project" }}")
                            putExtra(Intent.EXTRA_TEXT, body)
                        }
                        launchExternalIntent(context, mailIntent, "No email app found")
                    },
                    shape = RoundedCornerShape(12.dp),
                    modifier = Modifier
                        .weight(1f)
                        .height(48.dp)
                        .testTag("rfq_send_email_button"),
                ) {
                    Icon(Icons.Filled.Email, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("Email", maxLines = 1)
                }

                OutlinedButton(
                    onClick = {
                        val body = Uri.encode(buildFormattedRfq())
                        openExternalUrl(
                            context,
                            "https://wa.me/${NovenixRepository.contactInfo.whatsappNumber}?text=$body",
                        )
                    },
                    shape = RoundedCornerShape(12.dp),
                    colors = ButtonDefaults.outlinedButtonColors(
                        contentColor = MaterialTheme.colorScheme.primary,
                    ),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.primary),
                    modifier = Modifier
                        .weight(1f)
                        .height(48.dp)
                        .testTag("rfq_send_whatsapp_button"),
                ) {
                    Icon(Icons.Filled.Chat, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("WhatsApp", maxLines = 1)
                }
            }
        }
    }
}

@Composable
private fun MetricMini(label: String, value: String) {
    Column {
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
        Text(
            text = value,
            style = MaterialTheme.typography.titleSmall.copy(fontWeight = FontWeight.Bold),
            color = MaterialTheme.colorScheme.onSurface,
        )
    }
}
