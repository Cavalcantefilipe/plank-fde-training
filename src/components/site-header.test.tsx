import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import { SiteHeader } from "./site-header";

test("shows the WorkBot brand and links to home and settings", () => {
  const html = renderToStaticMarkup(<SiteHeader />);

  expect(html).toContain("WorkBot");
  expect(html).toContain('href="/"');
  expect(html).toContain('href="/settings"');
});
