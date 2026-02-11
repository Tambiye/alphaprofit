import { NextResponse } from "next/server";

export async function GET() {
  try {
    const url = "https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=5";

    const res = await fetch(url, { cache: "no-store" });
    const text = await res.text();

    if (!res.ok) {
      return NextResponse.json(
        { error: "Upstream error", status: res.status, body: text },
        { status: 502 }
      );
    }

    return new NextResponse(text, {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "fetch failed";

    return NextResponse.json(
      { error: "Server error", message },
      { status: 500 }
    );
  }
}
