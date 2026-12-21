import { http, HttpResponse } from "msw";

export const enquiriesHandlers = [
  http.post("/api/pentest-enquiries", () =>
    HttpResponse.json({ status: "received" }, { status: 201 }),
  ),
];
