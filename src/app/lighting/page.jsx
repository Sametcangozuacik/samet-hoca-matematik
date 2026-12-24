import React from "react";
import LightingPage from "@/components/lightingPage/lightingPage";
import { pageMetadata } from "@/data/site";


export const metadata = pageMetadata({
  title: "Aydınlatma Metni | Lokasyon Matematik",
  description:
    "Lokasyon Matematik kişisel verilerin korunması (KVKK) aydınlatma metni.",
  path: "/lighting",
});

export default function Lighting() {
    return (
        <div>
            <LightingPage />
        </div>
    );
}