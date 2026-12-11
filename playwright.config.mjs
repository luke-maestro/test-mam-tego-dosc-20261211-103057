// Testy strony w Chromium w dwóch rozdzielczościach: komputera i telefonu.
// Strona jest otwierana wprost z pliku (file://): aplikacja nie ma serwera i nie słucha na żadnym porcie.
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "testy",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { browserName: "chromium", trace: "off" },
  projects: [
    { name: "komputer-1280x800", use: { viewport: { width: 1280, height: 800 } } },
    { name: "telefon-390x844", use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
  ],
});
