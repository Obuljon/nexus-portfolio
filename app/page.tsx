import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isLocale } from "@/lib/content";

export default async function Home() {
  const savedLocale = (await cookies()).get("nexus-locale")?.value;
  redirect(savedLocale && isLocale(savedLocale) ? `/${savedLocale}` : "/en");
}
