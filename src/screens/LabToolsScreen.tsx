import { Cpu, FileText, Mail, MessageCircle, Zap } from 'lucide-react';
import { NOVENIX_CONTACT_INFO } from '../data/novenixRepository';
import type { NovenixStore } from '../store/useNovenixStore';
import type { AppLanguage, LabToolTab } from '../types/novenix';

const SCOPES = [
  'PCB & Schematic',
  'Embedded Firmware',
  '3D CAD / Thermal',
  'SMD/THT Assembly',
  'IoT / Mobile App',
];

const TIMELINES = ['Urgent (< 4 wks)', '4–8 Weeks', '2–4 Months', 'Long-Term R&D'];

export function LabToolsScreen({ store }: { store: NovenixStore }) {
  const lang = store.language;

  const tabs: { id: LabToolTab; label: string }[] = [
    { id: 'PCB_TRACE', label: lang === 'EN' ? 'PCB Trace' : 'PCB Yol' },
    { id: 'OHMS_SMD', label: 'Ohm & SMD' },
    { id: 'RFQ_BUILDER', label: lang === 'EN' ? 'RFQ Brief' : 'Teklif' },
  ];

  return (
    <div className="h-full overflow-y-auto novenix-circuit-bg">
      <div className="hidden lg:grid grid-cols-[1fr_0.95fr] gap-4 max-w-[1280px] mx-auto p-4 items-start">
        <div className="space-y-4">
          <PcbTraceCalculatorCard store={store} lang={lang} />
          <OhmsSmdCalculatorCard store={store} lang={lang} />
        </div>
        <div>
          <RfqBuilderCard store={store} lang={lang} />
        </div>
      </div>

      <div className="lg:hidden max-w-[840px] mx-auto p-4 space-y-4">
        <div className="grid grid-cols-3 rounded-xl bg-[var(--nvx-surface)] border border-[var(--nvx-outline)] p-1 gap-1">
          {tabs.map((t) => {
            const active = store.activeLabTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => store.setActiveLabTab(t.id)}
                data-testid={`lab_tab_${t.id}`}
                className={`py-2 px-2 rounded-lg text-xs font-semibold truncate transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)]'
                    : 'text-[var(--nvx-muted)] hover:text-[var(--nvx-text)]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {store.activeLabTab === 'PCB_TRACE' && <PcbTraceCalculatorCard store={store} lang={lang} />}
        {store.activeLabTab === 'OHMS_SMD' && <OhmsSmdCalculatorCard store={store} lang={lang} />}
        {store.activeLabTab === 'RFQ_BUILDER' && <RfqBuilderCard store={store} lang={lang} />}
      </div>
    </div>
  );
}

function PcbTraceCalculatorCard({
  store,
  lang,
}: {
  store: NovenixStore;
  lang: AppLanguage;
}) {
  const res = store.pcbTraceResult;
  const widthFraction = Math.min(0.85, Math.max(0.06, res.widthMm / 12.0));
  const traceHeightPx = Math.min(18, Math.max(4, 6 * Math.min(3, Math.max(0.5, store.pcbCopperOz))));

  return (
    <div className="rounded-[22px] bg-[var(--nvx-container)] border border-[var(--nvx-outline)] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Cpu className="w-5 h-5 text-[var(--nvx-primary)]" />
        <h2 className="font-display text-lg font-semibold text-[var(--nvx-text)]">
          {lang === 'EN' ? 'IPC-2221 PCB Trace Width' : 'IPC-2221 PCB Yol Genişliği'}
        </h2>
      </div>

      <div className="rounded-2xl bg-[var(--nvx-primary-container)]/55 border border-[var(--nvx-primary)]/40 p-4">
        <div className="font-mono-tech text-[11px] font-medium text-[var(--nvx-primary)]">
          {lang === 'EN' ? 'REQUIRED TRACE WIDTH' : 'GEREKLİ YOL GENİŞLİĞİ'}
        </div>
        <div className="flex items-baseline justify-between mt-1">
          <span className="font-display text-3xl font-bold text-[var(--nvx-text)]">
            {res.widthMm.toFixed(2)} mm
          </span>
          <span className="text-base font-semibold text-[var(--nvx-secondary)]">
            {res.widthMil.toFixed(1)} mil
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-[var(--nvx-primary)]/20">
          <MetricMini label="R / 10cm" value={`${res.resistancePer10CmOhm.toFixed(3)} Ω`} />
          <MetricMini label="V-Drop / 10cm" value={`${res.voltageDrop10CmVolts.toFixed(3)} V`} />
          <MetricMini label="Loss / 10cm" value={`${res.powerLoss10CmWatts.toFixed(2)} W`} />
        </div>
      </div>

      <div>
        <div className="h-[66px] w-full flex items-center justify-center relative">
          <svg
            viewBox="0 0 400 66"
            className="w-full h-full overflow-visible"
            role="img"
            aria-label="FR-4 Copper Trace Cross-Section"
          >
            <rect x="0" y="18" width="400" height="30" rx="6" fill="#0E4D3A" />
            <rect
              x={200 - (400 * widthFraction) / 2}
              y={store.pcbExternalLayer ? 18 - traceHeightPx : 33 - traceHeightPx / 2}
              width={400 * widthFraction}
              height={traceHeightPx}
              rx="2"
              fill="#F59E0B"
            />
          </svg>
        </div>
        <div className="font-mono-tech text-[11px] text-[var(--nvx-muted)] mt-1">
          FR-4 Cross-Section • {store.pcbExternalLayer ? 'External' : 'Internal'} Copper (
          {store.pcbCopperOz} oz)
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm font-semibold text-[var(--nvx-text)] mb-1">
            <span>{lang === 'EN' ? 'Current' : 'Akım'}</span>
            <span className="font-mono-tech text-[var(--nvx-primary)]">
              {store.pcbCurrentAmps.toFixed(1)} A
            </span>
          </div>
          <input
            type="range"
            min={0.5}
            max={25}
            step={0.5}
            value={store.pcbCurrentAmps}
            onChange={(e) =>
              store.updatePcbInputs(
                Number.parseFloat(e.target.value),
                store.pcbTempRiseC,
                store.pcbCopperOz,
                store.pcbExternalLayer,
              )
            }
            data-testid="pcb_current_slider"
            className="w-full accent-[var(--nvx-primary)] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm font-semibold text-[var(--nvx-text)] mb-1">
            <span>
              {lang === 'EN'
                ? 'Allowed Temp Rise (ΔT)'
                : 'İzin Verilen Sıcaklık Artışı (ΔT)'}
            </span>
            <span className="font-mono-tech text-[var(--nvx-primary)]">
              {Math.round(store.pcbTempRiseC)} °C
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={45}
            step={1}
            value={store.pcbTempRiseC}
            onChange={(e) =>
              store.updatePcbInputs(
                store.pcbCurrentAmps,
                Number.parseInt(e.target.value, 10),
                store.pcbCopperOz,
                store.pcbExternalLayer,
              )
            }
            data-testid="pcb_temp_slider"
            className="w-full accent-[var(--nvx-primary)] cursor-pointer"
          />
        </div>
      </div>

      <div>
        <div className="text-sm font-semibold text-[var(--nvx-text)] mb-2">
          {lang === 'EN' ? 'Copper Weight' : 'Bakır Kalınlığı'}
        </div>
        <div className="flex flex-wrap gap-2">
          {[0.5, 1.0, 2.0, 3.0].map((oz) => {
            const active = store.pcbCopperOz === oz;
            return (
              <button
                key={oz}
                type="button"
                onClick={() =>
                  store.updatePcbInputs(
                    store.pcbCurrentAmps,
                    store.pcbTempRiseC,
                    oz,
                    store.pcbExternalLayer,
                  )
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] border-[var(--nvx-primary)]/40'
                    : 'bg-[var(--nvx-surface)] text-[var(--nvx-muted)] border-[var(--nvx-outline-variant)] hover:text-[var(--nvx-text)]'
                }`}
              >
                {oz} oz
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="text-sm font-semibold text-[var(--nvx-text)] mb-2">
          {lang === 'EN' ? 'Layer Placement' : 'Katman Konumu'}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              store.updatePcbInputs(
                store.pcbCurrentAmps,
                store.pcbTempRiseC,
                store.pcbCopperOz,
                true,
              )
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              store.pcbExternalLayer
                ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] border-[var(--nvx-primary)]/40'
                : 'bg-[var(--nvx-surface)] text-[var(--nvx-muted)] border-[var(--nvx-outline-variant)] hover:text-[var(--nvx-text)]'
            }`}
          >
            {lang === 'EN' ? 'External (Top/Bot)' : 'Dış Katman'}
          </button>
          <button
            type="button"
            onClick={() =>
              store.updatePcbInputs(
                store.pcbCurrentAmps,
                store.pcbTempRiseC,
                store.pcbCopperOz,
                false,
              )
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              !store.pcbExternalLayer
                ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] border-[var(--nvx-primary)]/40'
                : 'bg-[var(--nvx-surface)] text-[var(--nvx-muted)] border-[var(--nvx-outline-variant)] hover:text-[var(--nvx-text)]'
            }`}
          >
            {lang === 'EN' ? 'Internal' : 'İç Katman'}
          </button>
        </div>
      </div>
    </div>
  );
}

function OhmsSmdCalculatorCard({
  store,
  lang,
}: {
  store: NovenixStore;
  lang: AppLanguage;
}) {
  const res = store.ohmsResult;

  return (
    <div className="rounded-[22px] bg-[var(--nvx-container)] border border-[var(--nvx-outline)] p-5 space-y-3.5">
      <div className="flex items-center gap-2">
        <Zap className="w-5 h-5 text-[var(--nvx-secondary)]" />
        <h2 className="font-display text-lg font-semibold text-[var(--nvx-text)]">
          {lang === 'EN' ? "Ohm's Law & SMD Derating" : 'Ohm Kanunu & SMD Güç Seçimi'}
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() =>
            store.updateOhmsInputs(
              store.voltageText,
              store.resistanceText,
              store.currentOverrideText,
              true,
            )
          }
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
            store.useResistanceMode
              ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] border-[var(--nvx-primary)]/40'
              : 'bg-[var(--nvx-surface)] text-[var(--nvx-muted)] border-[var(--nvx-outline-variant)]'
          }`}
        >
          {lang === 'EN' ? 'By Resistance (Ω)' : 'Direnç ile (Ω)'}
        </button>
        <button
          type="button"
          onClick={() =>
            store.updateOhmsInputs(
              store.voltageText,
              store.resistanceText,
              store.currentOverrideText || '0.25',
              false,
            )
          }
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
            !store.useResistanceMode
              ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] border-[var(--nvx-primary)]/40'
              : 'bg-[var(--nvx-surface)] text-[var(--nvx-muted)] border-[var(--nvx-outline-variant)]'
          }`}
        >
          {lang === 'EN' ? 'By Current (A)' : 'Akım ile (A)'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block space-y-1">
          <span className="text-xs font-medium text-[var(--nvx-muted)]">
            {lang === 'EN' ? 'Supply Voltage (V)' : 'Besleme Gerilimi (V)'}
          </span>
          <input
            type="number"
            step="any"
            value={store.voltageText}
            onChange={(e) =>
              store.updateOhmsInputs(
                e.target.value,
                store.resistanceText,
                store.currentOverrideText,
                store.useResistanceMode,
              )
            }
            className="w-full rounded-xl bg-[var(--nvx-surface)] border border-[var(--nvx-outline)] focus:border-[var(--nvx-primary)] outline-none px-3 py-2 text-sm text-[var(--nvx-text)]"
          />
        </label>

        {store.useResistanceMode ? (
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[var(--nvx-muted)]">
              {lang === 'EN' ? 'Resistance (Ω)' : 'Direnç (Ω)'}
            </span>
            <input
              type="number"
              step="any"
              value={store.resistanceText}
              onChange={(e) =>
                store.updateOhmsInputs(
                  store.voltageText,
                  e.target.value,
                  store.currentOverrideText,
                  true,
                )
              }
              className="w-full rounded-xl bg-[var(--nvx-surface)] border border-[var(--nvx-outline)] focus:border-[var(--nvx-primary)] outline-none px-3 py-2 text-sm text-[var(--nvx-text)]"
            />
          </label>
        ) : (
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[var(--nvx-muted)]">
              {lang === 'EN' ? 'Target Current (A)' : 'Hedef Akım (A)'}
            </span>
            <input
              type="number"
              step="any"
              value={store.currentOverrideText}
              onChange={(e) =>
                store.updateOhmsInputs(
                  store.voltageText,
                  store.resistanceText,
                  e.target.value,
                  false,
                )
              }
              className="w-full rounded-xl bg-[var(--nvx-surface)] border border-[var(--nvx-outline)] focus:border-[var(--nvx-primary)] outline-none px-3 py-2 text-sm text-[var(--nvx-text)]"
            />
          </label>
        )}
      </div>

      <div className="rounded-2xl bg-[var(--nvx-secondary-container)]/55 border border-[var(--nvx-secondary)]/40 p-4 space-y-2">
        <div className="font-mono-tech text-[11px] font-medium text-[var(--nvx-secondary)]">
          {lang === 'EN'
            ? 'RECOMMENDED SMD PACKAGE (2x DERATED)'
            : 'ÖNERİLEN SMD KILIF (2x GÜVENLİ)'}
        </div>
        <div className="font-display text-xl font-semibold text-[var(--nvx-text)]">
          {res.recommendedPackage}
        </div>
        <div className="text-xs text-[var(--nvx-muted)]">{res.thermalMarginNote}</div>
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--nvx-secondary)]/20">
          <MetricMini label="Power" value={`${res.powerWatts.toFixed(3)} W`} />
          <MetricMini label="Current" value={`${res.currentA.toFixed(3)} A`} />
          <MetricMini label="Resist." value={`${res.resistanceOhm.toFixed(1)} Ω`} />
        </div>
      </div>
    </div>
  );
}

function RfqBuilderCard({
  store,
  lang,
}: {
  store: NovenixStore;
  lang: AppLanguage;
}) {
  const form = store.rfqForm;
  const formattedBody = store.buildFormattedRfqMessage();
  const mailtoHref = `mailto:${NOVENIX_CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Novenix R&D RFQ: ${form.companyOrProject.trim() || 'New Project'}`,
  )}&body=${encodeURIComponent(formattedBody)}`;
  const whatsappHref = `https://wa.me/${NOVENIX_CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    formattedBody,
  )}`;

  return (
    <div className="rounded-[22px] bg-[var(--nvx-container)] border border-[var(--nvx-outline)] p-5 space-y-3.5">
      <div className="flex items-center gap-2">
        <FileText className="w-5 h-5 text-[var(--nvx-primary)]" />
        <h2 className="font-display text-lg font-semibold text-[var(--nvx-text)]">
          {lang === 'EN' ? 'Engineering RFQ Brief Builder' : 'Ar-Ge Proje & Teklif Formu'}
        </h2>
      </div>

      <label className="block space-y-1">
        <span className="text-xs font-medium text-[var(--nvx-muted)]">
          {lang === 'EN' ? 'Company / Project Name' : 'Firma / Proje Adı'}
        </span>
        <input
          type="text"
          value={form.companyOrProject}
          onChange={(e) =>
            store.setRfqForm((prev) => ({ ...prev, companyOrProject: e.target.value }))
          }
          data-testid="rfq_company_input"
          className="w-full rounded-xl bg-[var(--nvx-surface)] border border-[var(--nvx-outline)] focus:border-[var(--nvx-primary)] outline-none px-3 py-2.5 text-sm text-[var(--nvx-text)]"
        />
      </label>

      <label className="block space-y-1">
        <span className="text-xs font-medium text-[var(--nvx-muted)]">
          {lang === 'EN' ? 'Your Name & Role' : 'Adınız & Göreviniz'}
        </span>
        <input
          type="text"
          value={form.contactName}
          onChange={(e) => store.setRfqForm((prev) => ({ ...prev, contactName: e.target.value }))}
          className="w-full rounded-xl bg-[var(--nvx-surface)] border border-[var(--nvx-outline)] focus:border-[var(--nvx-primary)] outline-none px-3 py-2.5 text-sm text-[var(--nvx-text)]"
        />
      </label>

      <div>
        <div className="text-sm font-semibold text-[var(--nvx-text)] mb-2">
          {lang === 'EN' ? 'Engineering Scope' : 'Mühendislik Kapsamı'}
        </div>
        <div className="flex flex-wrap gap-2">
          {SCOPES.map((scope) => {
            const active = form.selectedScopes.includes(scope);
            return (
              <button
                key={scope}
                type="button"
                onClick={() => store.toggleRfqScope(scope)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] border-[var(--nvx-primary)]/40'
                    : 'bg-[var(--nvx-surface)] text-[var(--nvx-muted)] border-[var(--nvx-outline-variant)]'
                }`}
              >
                {scope}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="text-sm font-semibold text-[var(--nvx-text)] mb-2">
          {lang === 'EN' ? 'Target Timeline' : 'Hedef Süre'}
        </div>
        <div className="flex flex-wrap gap-2">
          {TIMELINES.map((tl) => {
            const active = form.timeline === tl;
            return (
              <button
                key={tl}
                type="button"
                onClick={() => store.setRfqForm((prev) => ({ ...prev, timeline: tl }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--nvx-primary-container)] text-[var(--nvx-primary)] border-[var(--nvx-primary)]/40'
                    : 'bg-[var(--nvx-surface)] text-[var(--nvx-muted)] border-[var(--nvx-outline-variant)]'
                }`}
              >
                {tl}
              </button>
            );
          })}
        </div>
      </div>

      <label className="block space-y-1">
        <span className="text-xs font-medium text-[var(--nvx-muted)]">
          {lang === 'EN' ? 'Technical Notes / Specs' : 'Teknik Notlar / Gereksinimler'}
        </span>
        <textarea
          rows={4}
          value={form.notes}
          onChange={(e) => store.setRfqForm((prev) => ({ ...prev, notes: e.target.value }))}
          className="w-full rounded-xl bg-[var(--nvx-surface)] border border-[var(--nvx-outline)] focus:border-[var(--nvx-primary)] outline-none px-3 py-2.5 text-sm text-[var(--nvx-text)] resize-y"
        />
      </label>

      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <a
          href={mailtoHref}
          data-testid="rfq_send_email_button"
          className="h-12 rounded-xl bg-[var(--nvx-primary)] text-[var(--nvx-on-primary)] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Mail className="w-[18px] h-[18px]" />
          <span>Email</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="rfq_send_whatsapp_button"
          className="h-12 rounded-xl border border-[var(--nvx-primary)] text-[var(--nvx-primary)] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[var(--nvx-primary)]/10 transition-colors"
        >
          <MessageCircle className="w-[18px] h-[18px]" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

function MetricMini({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono-tech text-[11px] text-[var(--nvx-muted)]">{label}</div>
      <div className="text-sm font-bold text-[var(--nvx-text)]">{value}</div>
    </div>
  );
}
