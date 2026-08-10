export type ApiResult<T> =
    | { ok: true; data: T }
    | { ok: false; data: { error: string } };

export default async function Request<T>(
    httpMethod: string,
    url: string,
    content?: object
): Promise<ApiResult<T>> {
    const response = await fetch(url, {
        method: httpMethod,
        body: JSON.stringify(content),
        headers: { "content-type": "application/json" },
    });
    const data = await response.json();
    return { ok: data.ok, data: data.body }
}
