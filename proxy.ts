import withAuth, { type NextRequestWithAuth } from "next-auth/middleware";
import type { NextFetchEvent } from "next/server";

export default function proxy(req: NextRequestWithAuth, event: NextFetchEvent) {
  return withAuth(req, event);
}

export const config = {
  matcher: ["/issues/new", "/issues/:id/edit"],
};
