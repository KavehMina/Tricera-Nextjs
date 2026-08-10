import { clearSession } from "./session"

export default async function logout() {
    await clearSession();
}