import { NextResponse } from 'next/server'

export default class Response extends NextResponse {
  static toJson<JsonBody>(
    ok: boolean,
    body: JsonBody,
    init?: ResponseInit,
  ): NextResponse<{ ok: boolean; body: JsonBody }> {
    return NextResponse.json({ ok, body }, init)
  }
}
