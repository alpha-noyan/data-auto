
import { NextResponse } from "next/server";
import { chromium } from "playwright";

export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { success: false, message: "Development only." },
      { status: 403 }
    );
  }

  let browser;

  try {
    const adminUrl = process.env.WORDPRESS_ADMIN_URL;

    if (!adminUrl) {
      throw new Error("WordPress URL is missing.");
    }

    browser = await chromium.connectOverCDP(
      "http://127.0.0.1:9222"
    );

    const contexts = browser.contexts();

    if (!contexts.length) {
      throw new Error("No Chrome browser context found.");
    }

    const context = contexts[0];

    const page = context.pages()[0] || await context.newPage();

    await page.goto(adminUrl, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    const currentUrl = page.url();

    const isLoggedIn =
      !currentUrl.includes("wp-login.php") &&
      (await page.locator("#wpadminbar").count()) > 0;

    return NextResponse.json({
      success: true,
      isLoggedIn,
      currentUrl,
      message: isLoggedIn
        ? "Connected to your logged-in WordPress session."
        : "Chrome connected, but WordPress login is required.",
    });

  } catch (error) {
    console.error("Playwright connection error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error
          ? error.message
          : "Connection failed.",
      },
      { status: 500 }
    );
  }
}
