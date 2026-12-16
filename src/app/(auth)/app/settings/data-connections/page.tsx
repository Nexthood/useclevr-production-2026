"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Database,
  FileSpreadsheet,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n/language-context";
import { googleSheetsCopy, type GoogleSheetsCopy } from "./google-sheets-copy";
import type { ClevrSyncPreview } from "@/services/clevrsync/types";

type Connector = {
  id: string;
  type: string;
  status: string;
  displayName: string;
  sourceMeta?: Record<string, unknown>;
  updatedAt?: string;
};

type ConnectorType = "google_sheets";
type ConnectionState = "connected" | "reconnect_required" | "disconnected" | "connecting" | "temporary_error";
type OperationMessage = "worksheetsFailed" | "previewFailed" | "syncFailed" | "previewReady" | "syncInProgress";
type GoogleApiError = { code?: string };


type SpreadsheetSummary = {
  id: string;
  name: string;
  modifiedTime: string | null;
  shared: boolean;
  ownedByMe: boolean;
};

type WorksheetSummary = {
  id: number | null;
  title: string;
  index: number;
};

type ClevrSyncAccess = {
  enabled: boolean;
  tier: string;
  upgradeRequired: boolean;
  upgradeHref: string;
  connectors: {
    googleSheets: boolean;
    scheduledSync: boolean;
  };
};

type ClevrSyncSyncPayload = {
  datasetId?: string | null;
  redirectUrl?: string | null;
  redirectTo?: string | null;
  upload?: {
    datasetId?: string | null;
    redirectUrl?: string | null;
    redirectTo?: string | null;
    error?: string | null;
  };
  error?: string | null;
};

type ResourceItem = { id: string; name: string; meta: string | null };

const connectorOptions: Array<{
  type: ConnectorType;
  label: string;
  status: string;
  description: string;
  icon: typeof Database;
}> = [
  { type: "google_sheets", label: "Google Sheets", status: "Available", description: "Connect Google Sheets", icon: Database },
];

export default function DataConnectionsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { language } = useLanguage();
  const copy = googleSheetsCopy[language];
  const [selectedGoogleConnector, setSelectedGoogleConnector] = useState<Connector | null>(null);
  const [connectionState, setConnectionState] = useState<ConnectionState>("connecting");
  const [sessionExpired, setSessionExpired] = useState(false);
  const [discoveryScopeRequired, setDiscoveryScopeRequired] = useState(false);
  const [accessLoaded, setAccessLoaded] = useState(false);
  const [googlePreview, setGooglePreview] = useState<ClevrSyncPreview | null>(null);
  const [googleSpreadsheet, setGoogleSpreadsheet] = useState("");
  const [googleWorksheet, setGoogleWorksheet] = useState("");
  const [googleMessage, setGoogleMessage] = useState<OperationMessage | null>(null);
  const [access, setAccess] = useState<ClevrSyncAccess | null>(null);
  const [isGooglePreviewing, setIsGooglePreviewing] = useState(false);
  const [isGoogleSyncing, setIsGoogleSyncing] = useState(false);
  const [spreadsheets, setSpreadsheets] = useState<SpreadsheetSummary[]>([]);
  const [spreadsheetSearch, setSpreadsheetSearch] = useState("");
  const [isListingSpreadsheets, setIsListingSpreadsheets] = useState(false);
  const [spreadsheetsError, setSpreadsheetsError] = useState(false);
  const [nextPageToken, setNextPageToken] = useState<string | null>(null);
  const [worksheets, setWorksheets] = useState<WorksheetSummary[]>([]);
  const [isListingWorksheets, setIsListingWorksheets] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerActiveIndex, setPickerActiveIndex] = useState(0);
  const [manualEntryOpen, setManualEntryOpen] = useState(false);
  const [selectedSpreadsheetName, setSelectedSpreadsheetName] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<ConnectorType>("google_sheets");
  const loadAbortRef = useRef<AbortController | null>(null);
  const worksheetAbortRef = useRef<AbortController | null>(null);
  const manualUrlTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initializedConnectorRef = useRef<string | null>(null);

  const googleConnectorId = selectedGoogleConnector?.id ?? null;
  const googleAuthorized = access?.enabled === true && connectionState === "connected" && !sessionExpired;
  const canGooglePreview = Boolean(googleAuthorized && googleConnectorId && googleSpreadsheet.trim() && !isListingWorksheets);
  const pickerLabel =
    spreadsheets.find((sheet) => sheet.id === googleSpreadsheet)?.name ||
    selectedSpreadsheetName ||
    (googleSpreadsheet ? copy.selectedSpreadsheet : copy.chooseSpreadsheet);
  const requestedConnectorId = searchParams.get("connectorId");
  const oauthFailed = searchParams.get("google") === "error";

  useEffect(() => {
    void loadAccess();
    void loadConnectors(oauthFailed);
  }, [requestedConnectorId, oauthFailed]);

  useEffect(() => {
    if (!googleConnectorId || initializedConnectorRef.current === googleConnectorId) return;
    initializedConnectorRef.current = googleConnectorId;
    setSpreadsheets([]);
    setNextPageToken(null);
    setSpreadsheetsError(false);
    setDiscoveryScopeRequired(false);
    setPickerOpen(false);
    const meta = selectedGoogleConnector?.sourceMeta;
    setGoogleSpreadsheet(readMetaString(meta?.spreadsheetId) ?? "");
    setSelectedSpreadsheetName(readMetaString(meta?.spreadsheetName));
    setGoogleWorksheet(readMetaString(meta?.worksheetName) ?? "");
    setWorksheets([]);
  }, [googleConnectorId]);

  useEffect(() => {
    if (!googleAuthorized || !googleConnectorId) return;
    const spreadsheetValue = googleSpreadsheet || readMetaString(selectedGoogleConnector?.sourceMeta?.spreadsheetId);
    if (spreadsheetValue && looksLikeSpreadsheetValue(spreadsheetValue)) void fetchWorksheets(spreadsheetValue);
    return () => {
      worksheetAbortRef.current?.abort();
      loadAbortRef.current?.abort();
      if (manualUrlTimerRef.current) clearTimeout(manualUrlTimerRef.current);
    };
  }, [googleAuthorized, googleConnectorId]);

  useEffect(() => {
    if (!pickerOpen) return;
    const handle = setTimeout(() => {
      void loadSpreadsheets({ search: spreadsheetSearch.trim() || null });
    }, 300);
    return () => clearTimeout(handle);
  }, [spreadsheetSearch, pickerOpen]);

  function handleConnectionError(payload: GoogleApiError | null, status: number) {
    switch (payload?.code) {
      case "session_expired":
        setSessionExpired(true);
        setConnectionState("disconnected");
        break;
      case "reconnect_required":
      case "google_scope_required":
        setConnectionState((current) => current === "disconnected" ? current : "reconnect_required");
        break;
      case "google_not_connected":
        setConnectionState("disconnected");
        break;
      default:
        if (status < 500) return false;
        setConnectionState((current) => current === "connected" ? "temporary_error" : current);
    }
    setGoogleMessage(null);
    setPickerOpen(false);
    return true;
  }

  async function loadConnectors(afterOAuthError = false) {
    try {
      const params = new URLSearchParams();
      if (requestedConnectorId) params.set("connectorId", requestedConnectorId);
      const response = await fetch(`/api/clevrsync/connectors?${params}`, { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) {
        if (response.status === 401) handleConnectionError(payload, 401);
        else setConnectionState(response.status === 403 ? "disconnected" : "temporary_error");
        return;
      }
      const connector = (payload.connectors as Connector[]).find((item) => item.id === payload.googleConnectorId) ?? null;
      setSelectedGoogleConnector(connector);
      setConnectionState(afterOAuthError && payload.connectionState !== "reconnect_required"
        ? "temporary_error"
        : payload.connectionState);
    } catch {
      setConnectionState("temporary_error");
    }
  }

  async function loadAccess() {
    try {
      const response = await fetch("/api/clevrsync/access", { cache: "no-store" });
      if (response.status === 401) handleConnectionError({ code: "session_expired" }, 401);
      if (response.ok) setAccess((await response.json()).access);
    } catch {
      setConnectionState("temporary_error");
    } finally {
      setAccessLoaded(true);
    }
  }

  async function loadSpreadsheets(options?: {
    search?: string | null;
    pageToken?: string | null;
    append?: boolean;
  }) {
    if (!googleAuthorized || !selectedGoogleConnector) return;
    loadAbortRef.current?.abort();
    const controller = new AbortController();
    loadAbortRef.current = controller;
    if (!options?.append) {
      setIsListingSpreadsheets(true);
      setSpreadsheetsError(false);
    }

    try {
      const params = new URLSearchParams({ connectorId: selectedGoogleConnector.id });
      if (options?.search) params.set("search", options.search);
      if (options?.pageToken) params.set("pageToken", options.pageToken);
      const response = await fetch(`/api/clevrsync/google/spreadsheets?${params.toString()}`, {
        signal: controller.signal,
        cache: "no-store",
      });
      const payload = await response.json().catch(() => null);
      if (controller.signal.aborted) return;
      if (!response.ok) {
        if (payload?.code === "google_discovery_scope_required") {
          setDiscoveryScopeRequired(true);
          setPickerOpen(false);
          setManualEntryOpen(true);
        } else if (!handleConnectionError(payload, response.status)) {
          setSpreadsheetsError(true);
        }
        setSpreadsheets([]);
        setNextPageToken(null);
        return;
      }
      setDiscoveryScopeRequired(false);
      const list = Array.isArray(payload?.spreadsheets) ? payload.spreadsheets : [];
      setSpreadsheets((current) => (options?.append ? [...current, ...list] : list));
      setNextPageToken(typeof payload?.nextPageToken === "string" ? payload.nextPageToken : null);
    } catch {
      if (controller.signal.aborted) return;
      handleConnectionError(null, 503);
    } finally {
      if (!controller.signal.aborted) setIsListingSpreadsheets(false);
    }
  }

  async function fetchWorksheets(spreadsheetValue: string) {
    const connectorId = googleConnectorId;
    const trimmed = spreadsheetValue.trim();
    if (!googleAuthorized || !connectorId || !trimmed) return;
    worksheetAbortRef.current?.abort();
    const controller = new AbortController();
    worksheetAbortRef.current = controller;
    setIsListingWorksheets(true);

    try {
      const params = new URLSearchParams({ spreadsheetId: trimmed });
      params.set("connectorId", connectorId);
      const response = await fetch(`/api/clevrsync/google/worksheets?${params.toString()}`, {
        signal: controller.signal,
        cache: "no-store",
      });
      const payload = await response.json().catch(() => null);
      if (controller.signal.aborted) return;
      if (!response.ok) {
        setWorksheets([]);
        if (!handleConnectionError(payload, response.status)) setGoogleMessage("worksheetsFailed");
        return;
      }
      const list: WorksheetSummary[] = Array.isArray(payload?.worksheets)
        ? payload.worksheets.map((item: { id?: unknown; title?: unknown; index?: unknown }, index: number) => ({
            id: typeof item?.id === "number" ? item.id : null,
            title: typeof item?.title === "string" && item.title ? item.title : `Sheet ${index + 1}`,
            index: typeof item?.index === "number" ? item.index : index,
          }))
        : [];
      setWorksheets(list);
      if (typeof payload?.spreadsheetName === "string" && payload.spreadsheetName) {
        setSelectedSpreadsheetName(payload.spreadsheetName);
      }
      const titles = list.map((item) => item.title);
      setGoogleWorksheet((current) => current || titles[0] || "");
    } catch {
      if (!controller.signal.aborted) handleConnectionError(null, 503);
    } finally {
      if (!controller.signal.aborted) setIsListingWorksheets(false);
    }
  }

  function selectSpreadsheet(sheet: SpreadsheetSummary) {
    if (manualUrlTimerRef.current) clearTimeout(manualUrlTimerRef.current);
    setPickerOpen(false);
    setGoogleSpreadsheet(sheet.id);
    setSelectedSpreadsheetName(sheet.name);
    setGooglePreview(null);
    setGoogleWorksheet("");
    setWorksheets([]);
    setGoogleMessage(null);
    void fetchWorksheets(sheet.id);
  }

  function handleManualSpreadsheetChange(value: string) {
    worksheetAbortRef.current?.abort();
    setIsListingWorksheets(false);
    setSelectedSpreadsheetName(null);
    setGoogleMessage(null);
    setGoogleSpreadsheet(value);
    setGooglePreview(null);
    setWorksheets([]);
    setGoogleWorksheet("");
    if (manualUrlTimerRef.current) clearTimeout(manualUrlTimerRef.current);
    const trimmed = value.trim();
    if (!looksLikeSpreadsheetValue(trimmed)) return;
    manualUrlTimerRef.current = setTimeout(() => {
      void fetchWorksheets(trimmed);
    }, 500);
  }

  function handleGoogleConnect() {
    if (!access?.enabled) return;
    setConnectionState("connecting");
    setGoogleMessage(null);
    const params = new URLSearchParams({ returnTo: "/app/settings/data-connections" });
    if (googleConnectorId) params.set("connectorId", googleConnectorId);
    window.location.assign(`/api/clevrsync/google/oauth/start?${params}`);
  }

  async function handleGooglePreview() {
    if (!access?.enabled) return;
    if (!selectedGoogleConnector || !canGooglePreview) return;
    setIsGooglePreviewing(true);
    setGoogleMessage(null);

    try {
      const response = await fetch("/api/clevrsync/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          connectorId: selectedGoogleConnector.id,
          spreadsheetId: googleSpreadsheet,
          worksheetName: googleWorksheet || null,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        if (!handleConnectionError(payload, response.status)) setGoogleMessage("previewFailed");
        return;
      }
      setGooglePreview(payload.preview);
      setGoogleWorksheet(payload.preview?.googleSheets?.worksheetName || "");
      setGoogleMessage("previewReady");
    } catch {
      handleConnectionError(null, 503);
    } finally {
      setIsGooglePreviewing(false);
    }
  }

  async function handleGoogleSync() {
    if (!access?.enabled) return;
    if (!selectedGoogleConnector || !canGooglePreview) return;
    setIsGoogleSyncing(true);
    setGoogleMessage(null);

    try {
      const response = await fetch("/api/clevrsync/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          connectorId: selectedGoogleConnector.id,
          spreadsheetId: googleSpreadsheet,
          worksheetName: googleWorksheet || null,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        if (!handleConnectionError(payload, response.status)) {
          setGoogleMessage(payload.code === "sync_in_progress" ? "syncInProgress" : "syncFailed");
        }
        return;
      }

      const nextHref = getClevrSyncDatasetHref(payload);
      if (!nextHref) {
        setGoogleMessage("syncFailed");
        return;
      }

      router.push(nextHref);
    } catch {
      handleConnectionError(null, 503);
    } finally {
      setIsGoogleSyncing(false);
    }
  }

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-border bg-card p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Data Connections
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Connect business data sources that feed UseClevr datasets. Local Excel and CSV files
              are uploaded through the normal UseClevr upload.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {connectorOptions.map((option) => {
          const Icon = option.icon;
          const available = true;
          const connector = selectedGoogleConnector;
          const locked = accessLoaded && access?.enabled === false;
          const isActive = activePanel === option.type;
          return (
            <Card key={option.type} className="border-border bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background">
                      <Icon className="h-5 w-5 text-primary" />
                    </span>
                    <CardTitle className="text-base">{option.label}</CardTitle>
                  </div>
                  <span className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium text-muted-foreground">
                    {locked ? "Premium" : option.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                {locked ? (
                  <Link href={access?.upgradeHref || "/app/settings/checkout?plan=pro_monthly&discount=auto"}>
                    <Button type="button" className="w-full">
                      Upgrade to Pro
                    </Button>
                  </Link>
                ) : (
                  <Button
                    type="button"
                    variant={connector ? "outline" : "secondary"}
                    className="w-full"
                    disabled={!access?.enabled}
                    onClick={() => setActivePanel(option.type)}
                  >
                    {option.type === "google_sheets" ? (
                      <Database className="mr-2 h-4 w-4" />
                    ) : null}
                    {connector ? "Configure" : "Connect"}
                  </Button>
                )}
                {isActive && available ? (
                  <p className="mt-2 text-center text-xs text-muted-foreground">
                    {connector ? "Connection configured below" : option.description}
                  </p>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </section>

      {activePanel === "google_sheets" ? (
        <Card className="border-border bg-card">
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <CardTitle>Google Sheets</CardTitle>
                <CardDescription>
                  {copy.description}
                </CardDescription>
              </div>
              <span role="status" className="rounded-md border border-border bg-background px-3 py-2 text-sm font-medium text-muted-foreground">
                {copy[connectionState]}
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {accessLoaded && access?.enabled === false ? <PremiumLock access={access} /> : null}
            {sessionExpired ? (
              <Link href="/login?callbackUrl=/app/settings/data-connections" className="text-sm text-primary underline">
                {copy.signIn}
              </Link>
            ) : null}
            {access?.enabled && !sessionExpired && (connectionState === "reconnect_required" || connectionState === "disconnected" || (googleAuthorized && discoveryScopeRequired)) ? (
              <div className="flex flex-wrap items-center gap-3">
                <Button type="button" onClick={handleGoogleConnect}>
                  <Database className="mr-2 h-4 w-4" />
                  {selectedGoogleConnector ? copy.reconnect : copy.connect}
                </Button>
                {googleAuthorized && discoveryScopeRequired ? <p className="text-sm text-muted-foreground">{copy.discoveryScope}</p> : null}
              </div>
            ) : null}
            {connectionState === "temporary_error" && !sessionExpired ? (
              <Button type="button" variant="outline" onClick={() => {
                setConnectionState("connecting");
                setGoogleMessage(null);
                setIsListingWorksheets(false);
                setIsListingSpreadsheets(false);
                void loadAccess();
                void loadConnectors();
              }}>
                {copy.retry}
              </Button>
            ) : null}

            {selectedGoogleConnector ? (
              <>
                <div className="space-y-4 rounded-md border border-border bg-background/70 p-4">
                  <div className="grid gap-3 lg:grid-cols-2">
                    <div className="space-y-1">
                      <label
                        htmlFor="clevrsync-spreadsheet-picker"
                        className="text-sm font-medium text-foreground"
                      >
                        {copy.spreadsheet}
                      </label>
                      <SpreadsheetPicker
                        id="clevrsync-spreadsheet-picker"
                        spreadsheets={spreadsheets}
                        isLoading={isListingSpreadsheets}
                        copy={copy}
                        disabled={!googleAuthorized || discoveryScopeRequired}
                        error={spreadsheetsError ? copy.spreadsheetsFailed : null}
                        open={pickerOpen}
                        activeIndex={pickerActiveIndex}
                        hasMore={Boolean(nextPageToken)}
                        search={spreadsheetSearch}
                        selectedId={googleSpreadsheet}
                        selectedLabel={pickerLabel}
                        onOpenChange={(open) => {
                          setPickerOpen(open);
                          setPickerActiveIndex(0);
                        }}
                        onSearchChange={setSpreadsheetSearch}
                        onSelect={selectSpreadsheet}
                        onLoadMore={() => {
                          void loadSpreadsheets({ pageToken: nextPageToken, append: true });
                        }}
                        onActiveIndexChange={setPickerActiveIndex}
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="clevrsync-worksheet-select"
                        className="text-sm font-medium text-foreground"
                      >
                        {copy.worksheet}
                      </label>
                      <div className="relative">
                        <select
                          id="clevrsync-worksheet-select"
                          value={googleWorksheet}
                          disabled={!googleAuthorized || isListingWorksheets}
                          onChange={(event) => {
                            setGoogleWorksheet(event.target.value);
                            setGooglePreview(null);
                          }}
                          className="h-11 w-full appearance-none rounded-md border border-input bg-background px-3 pr-9 text-sm text-foreground outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <option value="">
                            {isListingWorksheets ? copy.loading : copy.firstWorksheet}
                          </option>
                          {googleWorksheet && !worksheets.some((sheet) => sheet.title === googleWorksheet) ? (
                            <option value={googleWorksheet}>{googleWorksheet}</option>
                          ) : null}
                          {worksheets.map((worksheet) => (
                            <option key={worksheet.title} value={worksheet.title}>
                              {worksheet.title}
                            </option>
                          ))}
                        </select>
                        {isListingWorksheets ? (
                          <Loader2 className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
                        ) : (
                          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleGooglePreview}
                      disabled={!canGooglePreview || isGooglePreviewing || isGoogleSyncing}
                    >
                      {isGooglePreviewing ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <FileSpreadsheet className="mr-2 h-4 w-4" />
                      )}
                      {copy.preview}
                    </Button>
                    <Button
                      type="button"
                      onClick={handleGoogleSync}
                      disabled={!canGooglePreview || isGoogleSyncing || isGooglePreviewing}
                    >
                      {isGoogleSyncing ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Database className="mr-2 h-4 w-4" />
                      )}
                      {selectedGoogleConnector.sourceMeta?.datasetId ? copy.syncNow : copy.connectAndAnalyze}
                    </Button>
                  </div>

                  <div className="space-y-2 border-t border-border pt-3">
                    <button
                      type="button"
                      className="text-sm text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                      aria-expanded={manualEntryOpen}
                      onClick={() => setManualEntryOpen((open) => !open)}
                    >
                      {manualEntryOpen ? copy.hideManual : copy.pasteUrl}
                    </button>
                    {manualEntryOpen ? (
                      <input
                        type="text"
                        value={googleSpreadsheet}
                        disabled={!googleAuthorized}
                        onChange={(event) => handleManualSpreadsheetChange(event.target.value)}
                        placeholder={copy.urlPlaceholder}
                        aria-label={copy.urlPlaceholder}
                        className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    ) : null}
                  </div>
                </div>

                {googleAuthorized && googleMessage ? (
                  <p role="status" className="text-sm text-muted-foreground">{copy[googleMessage]}</p>
                ) : null}
                <div className="space-y-1 text-sm text-muted-foreground">
                  {selectedGoogleConnector.sourceMeta?.datasetId ? (
                    <p>
                      {copy.linkedSheet} {readMetaString(selectedGoogleConnector.sourceMeta?.spreadsheetName) || readMetaString(selectedGoogleConnector.sourceMeta?.spreadsheetId)}
                      {readMetaString(selectedGoogleConnector.sourceMeta?.worksheetName) ? ` · ${copy.worksheet} ${selectedGoogleConnector.sourceMeta?.worksheetName}` : ""}
                    </p>
                  ) : null}
                  {selectedGoogleConnector.sourceMeta?.lastSuccessfulSync ? (
                    <p>
                      {copy.lastSynced}{" "}
                      {new Date(
                        String(selectedGoogleConnector.sourceMeta.lastSuccessfulSync),
                      ).toLocaleString(language)}
                    </p>
                  ) : null}
                </div>

                {googlePreview ? <PreviewTable preview={googlePreview} copy={copy} /> : null}
              </>
            ) : null}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function looksLikeSpreadsheetValue(value: string) {
  if (value.includes("/spreadsheets/d/")) return true;
  return /^[a-zA-Z0-9-_]{20,}$/.test(value);
}

function readMetaString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function formatSpreadsheetMeta(sheet: SpreadsheetSummary) {
  const parts: string[] = [];
  if (sheet.modifiedTime) {
    const date = new Date(sheet.modifiedTime);
    if (!Number.isNaN(date.getTime())) parts.push(`Modified ${date.toLocaleDateString()}`);
  }
  if (sheet.shared) parts.push("Shared with me");
  return parts.join(" · ");
}

function getClevrSyncDatasetHref(payload: ClevrSyncSyncPayload) {
  const directHref =
    readSyncString(payload.redirectTo) ||
    readSyncString(payload.redirectUrl) ||
    readSyncString(payload.upload?.redirectTo) ||
    readSyncString(payload.upload?.redirectUrl);
  if (directHref?.startsWith("/app/")) {
    return directHref;
  }

  const datasetId = readSyncString(payload.datasetId) || readSyncString(payload.upload?.datasetId);
  return datasetId ? `/app/dashboard?datasetId=${encodeURIComponent(datasetId)}` : null;
}

function readSyncString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function PremiumLock({ access }: { access: ClevrSyncAccess }) {
  return (
    <div className="rounded-md border border-primary/20 bg-primary/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-foreground">ClevrSync requires Pro or Business</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Free users can upload CSV and XLSX files directly through the Datasets page. Upgrade to
            sync cloud data sources like Google Sheets.
          </p>
        </div>
        <Link href={access.upgradeHref}>
          <Button type="button">Upgrade to Pro</Button>
        </Link>
      </div>
    </div>
  );
}

function SpreadsheetPicker(props: {
  copy: GoogleSheetsCopy;
  disabled: boolean;
  id: string;
  spreadsheets: SpreadsheetSummary[];
  isLoading: boolean;
  error: string | null;
  open: boolean;
  activeIndex: number;
  hasMore: boolean;
  search: string;
  selectedId: string;
  selectedLabel: string;
  onOpenChange: (open: boolean) => void;
  onSearchChange: (value: string) => void;
  onSelect: (sheet: SpreadsheetSummary) => void;
  onLoadMore: () => void;
  onActiveIndexChange: (index: number) => void;
}) {
  return (
    <ResourcePicker
      id={props.id}
      disabled={props.disabled}
      copy={props.copy}
      items={props.spreadsheets.map((sheet) => ({
        id: sheet.id,
        name: sheet.name,
        meta: formatSpreadsheetMeta(sheet),
      }))}
      isLoading={props.isLoading}
      error={props.error}
      open={props.open}
      activeIndex={props.activeIndex}
      hasMore={props.hasMore}
      search={props.search}
      selectedId={props.selectedId}
      selectedLabel={props.selectedLabel}
      searchPlaceholder={props.copy.search}
      listLabel={props.copy.spreadsheets}
      emptyMessage={props.copy.empty}
      onOpenChange={props.onOpenChange}
      onSearchChange={props.onSearchChange}
      onSelect={(item) => {
        const sheet = props.spreadsheets.find((entry) => entry.id === item.id);
        if (sheet) props.onSelect(sheet);
      }}
      onLoadMore={props.onLoadMore}
      onActiveIndexChange={props.onActiveIndexChange}
    />
  );
}

function ResourcePicker(props: {
  copy: GoogleSheetsCopy;
  id: string;
  items: ResourceItem[];
  isLoading: boolean;
  error: string | null;
  open: boolean;
  activeIndex: number;
  hasMore: boolean;
  search: string;
  selectedId: string;
  selectedLabel: string;
  searchPlaceholder: string;
  listLabel: string;
  emptyMessage: string;
  disabled?: boolean;
  onOpenChange: (open: boolean) => void;
  onSearchChange: (value: string) => void;
  onSelect: (item: ResourceItem) => void;
  onLoadMore: () => void;
  onActiveIndexChange: (index: number) => void;
}) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (props.open) searchInputRef.current?.focus();
  }, [props.open]);

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      props.onActiveIndexChange(Math.min(props.activeIndex + 1, Math.max(props.items.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      props.onActiveIndexChange(Math.max(props.activeIndex - 1, 0));
    } else if (event.key === "Enter") {
      const item = props.items[props.activeIndex];
      if (item) {
        event.preventDefault();
        props.onSelect(item);
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      props.onOpenChange(false);
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        id={props.id}
        role="combobox"
        aria-expanded={props.open}
        aria-haspopup="listbox"
        aria-controls={`${props.id}-listbox`}
        disabled={props.disabled}
        onClick={() => props.onOpenChange(!props.open)}
        onKeyDown={(event) => {
          if (!props.open && (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            props.onOpenChange(true);
          }
        }}
        className="flex h-11 w-full items-center justify-between rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
      >
        <span className="truncate">{props.selectedLabel}</span>
        {props.isLoading ? (
          <Loader2 className="h-4 w-4 shrink-0 animate-spin text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
        )}
      </button>

      {props.open ? (
        <>
          <div className="fixed inset-0 z-20" onClick={() => props.onOpenChange(false)} aria-hidden="true" />
          <div className="absolute z-30 mt-1 w-full rounded-md border border-border bg-background shadow-lg">
            <div className="border-b border-border p-2">
              <input
                ref={searchInputRef}
                type="text"
                role="combobox"
                aria-expanded={props.open}
                aria-controls={`${props.id}-listbox`}
                aria-autocomplete="list"
                value={props.search}
                onChange={(event) => props.onSearchChange(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={props.searchPlaceholder}
                aria-label={props.searchPlaceholder.trim()}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div
              id={`${props.id}-listbox`}
              role="listbox"
              aria-label={props.listLabel}
              className="max-h-64 overflow-y-auto"
            >
              {props.isLoading && props.items.length === 0 ? (
                <p className="px-3 py-4 text-sm text-muted-foreground">{props.copy.loading}</p>
              ) : null}
              {!props.isLoading && props.items.length === 0 ? (
                <p className="px-3 py-4 text-sm text-muted-foreground">{props.emptyMessage}</p>
              ) : null}
              {props.items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={item.id === props.selectedId}
                  onMouseEnter={() => props.onActiveIndexChange(index)}
                  onClick={() => props.onSelect(item)}
                  className={`w-full px-3 py-2 text-left text-sm hover:bg-muted ${index === props.activeIndex ? "bg-muted" : ""}`}
                >
                  <span className="block truncate font-medium text-foreground">{item.name}</span>
                  <span className="block text-xs text-muted-foreground">{item.meta}</span>
                </button>
              ))}
            </div>
            {props.hasMore ? (
              <div className="border-t border-border p-2">
                <Button type="button" variant="outline" className="w-full" onClick={props.onLoadMore}>
                  {props.copy.loadMore}
                </Button>
              </div>
            ) : null}
            {props.error ? (
              <p className="border-t border-border px-3 py-2 text-sm text-red-600 dark:text-red-400">
                {props.error}
              </p>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}

function PreviewTable({ preview, copy }: { preview: ClevrSyncPreview; copy: GoogleSheetsCopy }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <PreviewMetric label={copy.worksheet} value={preview.activeWorksheet || "—"} />
        <PreviewMetric label={copy.rows} value={preview.rowCount.toLocaleString()} />
        <PreviewMetric label={copy.columns} value={preview.columnCount.toLocaleString()} />
      </div>

      <div className="overflow-hidden rounded-md border border-border">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-sm">
            <thead className="bg-muted/50">
              <tr>
                {preview.columns.map((column) => (
                  <th
                    key={column.name}
                    scope="col"
                    className="whitespace-nowrap px-3 py-2 text-left font-medium text-foreground"
                  >
                    {column.name}
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      {column.type}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-background">
              {preview.rows.slice(0, 8).map((row, index) => (
                <tr key={index}>
                  {preview.columns.map((column) => (
                    <td
                      key={column.name}
                      className="max-w-56 truncate px-3 py-2 text-muted-foreground"
                    >
                      {String(row[column.name] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PreviewMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-background/70 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 truncate text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}
