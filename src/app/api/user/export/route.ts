import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const exportPackage = {
      exportTimestamp: new Date().toISOString(),
      user: {
        id: "usr_admin_01",
        email: "jane.doe@acmecorp.com",
        name: "Jane Doe",
        organization: "Acme Corp (Production)",
      },
      datasets: [
        { name: "transactions.csv", rowCount: 14250 },
        { name: "inventory.csv", rowCount: 3200 },
      ],
      auditLogsCount: 42,
    };

    return new NextResponse(JSON.stringify(exportPackage, null, 2), {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="insightflow_export_${Date.now()}.json"`,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to generate export package." }, { status: 500 });
  }
}
