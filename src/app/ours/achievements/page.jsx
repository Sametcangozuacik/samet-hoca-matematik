import { redirect } from "next/navigation";

// Achievements now live in a tab on the /ours page
export default function Achievements() {
    redirect("/ours?tab=achievements");
}
