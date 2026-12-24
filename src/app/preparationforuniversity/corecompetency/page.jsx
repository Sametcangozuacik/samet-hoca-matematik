import React from "react";
import CoreCompetencyPage from "@/components/corecompetencyPage/corecompetencyPage";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata({
  title: "TYT Matematik ve Geometri Konuları | Lokasyon Matematik",
  description:
    "TYT matematik ve geometri konularının tam listesi: temel kavramlar, problemler, fonksiyonlar, üçgenler, çember ve katı cisimler.",
  path: "/preparationforuniversity/corecompetency",
});

export default function CoreCompetency() {
    return (
        <CoreCompetencyPage />
    );
}
