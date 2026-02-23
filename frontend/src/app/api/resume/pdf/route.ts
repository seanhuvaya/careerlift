import { NextRequest } from "next/server";
import { chromium } from "playwright";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const resumeId = searchParams.get("resumeId");

  if (!resumeId) {
    return new Response("Missing resumeId", { status: 400 });
  }

  // Extract all cookies from the incoming request
  const cookies = req.cookies.getAll();

  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const context = await browser.newContext(); // Use context for cookie management
    const page = await context.newPage();

    // Set all cookies in Playwright context to forward the auth session (including refresh_token cookie)
    const cookieDomain = new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').hostname;
    const playwrightCookies = cookies.map(cookie => ({
      name: cookie.name,
      value: cookie.value,
      domain: cookieDomain, // e.g., 'localhost' or your production domain
      path: '/',
      httpOnly: true, // Assume httpOnly for security tokens; adjust if known otherwise
      secure: process.env.NODE_ENV === 'production', // True in prod for HTTPS
      sameSite: 'Strict', // Adjust if your cookies use 'Lax' or other
    }));

    await context.addCookies(playwrightCookies);

    // Navigate to the preview page
    const previewUrl = `${process.env.NEXT_PUBLIC_APP_URL}/resume/preview?resumeId=${resumeId}`;
    await page.goto(previewUrl, { waitUntil: "networkidle" });

    const pdfBuffer = await page.pdf({
      format: "Letter",
      printBackground: true,
      margin: {
        top: "0.2in",
        right: "0.2in",
        bottom: "0.2in",
        left: "0.2in",
      },
    });

    const body = new Uint8Array(pdfBuffer);
    return new Response(body, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="resume-${resumeId}-${new Date().toISOString()}.pdf"`,
        "cache-control": "no-store",
      },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: `${error}` }), { status: 500 });
  } finally {
    await browser.close();
  }
}