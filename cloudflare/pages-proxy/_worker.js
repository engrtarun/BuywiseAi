const TARGET_ORIGIN = "https://buywiseai.engrtarun.workers.dev";
const TARGET_HOST = new URL(TARGET_ORIGIN).host;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = new URL(url.pathname + url.search, TARGET_ORIGIN);

    const headers = new Headers(request.headers);
    headers.set("x-forwarded-host", url.host);
    headers.set("x-forwarded-proto", url.protocol.replace(":", ""));
    // Next.js Server Actions compare Origin with the Worker host; rewrite only actions.
    if (headers.get("next-action")) {
      headers.set("origin", TARGET_ORIGIN);
    }

    const init = {
      method: request.method,
      headers,
      redirect: "manual",
    };
    if (request.method !== "GET" && request.method !== "HEAD") {
      init.body = request.body;
    }

    const response = await fetch(target, init);
    const responseHeaders = new Headers(response.headers);

    const location = responseHeaders.get("location");
    if (location) {
      try {
        const locUrl = new URL(location, TARGET_ORIGIN);
        if (locUrl.host === TARGET_HOST) {
          responseHeaders.set("location", url.origin + locUrl.pathname + locUrl.search + locUrl.hash);
        }
      } catch {}
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
  },
};
