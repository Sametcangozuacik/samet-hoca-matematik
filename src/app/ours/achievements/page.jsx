import { redirect } from "next/navigation";

// Başarılar artık /ours sayfasındaki sekmede gösteriliyor
export default function Achievements() {
    redirect("/ours?tab=achievements");
}
