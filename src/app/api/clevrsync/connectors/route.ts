import { NextResponse } from "next/server";

import { auth } from "@/lib/auth/auth";
import { requireBuiltinUserRecord } from "@/lib/auth/builtin-user-store";
import { clevrSyncSessionExpired } from "@/services/clevrsync/google-errors";
import { getGoogleSheetsConnectionState, resolveOwnedGoogleSheetsConnector } from "@/services/clevrsync/google-auth-store";
import { getClevrSyncDatasetLink } from "@/services/clevrsync/sync-engine";
import {
  clevrSyncAccessErrorPayload,
  requireClevrSyncAccess,
} from "@/services/clevrsync/access";
import {
  createClevrSyncConnector,
  isClevrSyncConnectorType,
  isConnectorTypeAvailable,
  listClevrSyncConnectors,
} from "@/services/clevrsync";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return clevrSyncSessionExpired();
    }

    await requireBuiltinUserRecord(session.user.id);
    await requireClevrSyncAccess(session.user);
    const userId = session.user.id;
    const requestedId = new URL(request.url).searchParams.get("connectorId");
    const connector = await resolveOwnedGoogleSheetsConnector(userId, requestedId)
      ?? await resolveOwnedGoogleSheetsConnector(userId);
    const [connectors, connectionState, legacyLink] = await Promise.all([
      listClevrSyncConnectors(userId),
      connector ? getGoogleSheetsConnectionState(connector) : "disconnected",
      connector && !connector.sourceMeta.datasetId
        ? getClevrSyncDatasetLink(userId, connector.id)
        : null,
    ]);
    const results = legacyLink && connector
      ? connectors.map((item) => item.id === connector.id ? {
          ...item,
          sourceMeta: { ...item.sourceMeta, ...legacyLink },
        } : item)
      : connectors;
    return NextResponse.json({ connectors: results, connectionState, googleConnectorId: connector?.id });
  } catch (error) {
    const accessError = clevrSyncAccessErrorPayload(error);
    if (accessError) {
      return NextResponse.json(accessError, { status: accessError.status });
    }
    console.error("[ClevrSync] Connector list failed");
    return NextResponse.json({ error: "Unable to load data connections" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return clevrSyncSessionExpired();
    }

    await requireBuiltinUserRecord(session.user.id);
    await requireClevrSyncAccess(session.user);
    const body = await request.json().catch(() => null);
    const type = body?.type;

    if (!isClevrSyncConnectorType(type)) {
      return NextResponse.json({ error: "Unsupported connector type" }, { status: 400 });
    }

    if (type === "google_sheets") {
      return NextResponse.json(
        { error: "Google Sheets must be connected through OAuth" },
        { status: 400 },
      );
    }

    if (type === "excel") {
      return NextResponse.json(
        { error: "Excel is not a ClevrSync connector. Upload local Excel files through the normal UseClevr upload." },
        { status: 400 },
      );
    }

    if (!isConnectorTypeAvailable(type)) {
      return NextResponse.json({ error: "Connector type is coming soon" }, { status: 400 });
    }

    const connector = await createClevrSyncConnector({
      userId: session.user.id,
      organizationId: typeof body?.organizationId === "string" ? body.organizationId : null,
      type,
      displayName: typeof body?.displayName === "string" ? body.displayName : null,
      sourceMeta: sanitizeSourceMeta(body?.sourceMeta),
    });

    return NextResponse.json({ connector }, { status: 201 });
  } catch (error) {
    const accessError = clevrSyncAccessErrorPayload(error);
    if (accessError) {
      return NextResponse.json(accessError, { status: accessError.status });
    }
    console.error("[ClevrSync] Connector create failed");
    const message =
      error instanceof Error && error.message === "Database is not configured"
        ? error.message
        : "Unable to create data connection";
    const status = message === "Database is not configured" ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

function sanitizeSourceMeta(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const meta = value as Record<string, unknown>;
  return {
    fileName: typeof meta.fileName === "string" ? meta.fileName.slice(0, 255) : undefined,
    worksheet: typeof meta.worksheet === "string" ? meta.worksheet.slice(0, 255) : undefined,
  };
}
