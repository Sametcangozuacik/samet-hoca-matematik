import React from "react";
import ProgramPage from "@/components/programPage/programPage";
import TopicList from "@/components/programPage/topicList";
import FourClass from "@/components/fourclassPage/fourclassPage";
import NinthGradePage from "@/components/ninthgradePage/ninthgradePage";
import CoreCompetencyPage from "@/components/corecompetencyPage/corecompetencyPage";
import AlesExamPage from "@/components/alesexamPage/alesexamPage";
import {
  PROGRAMS,
  GRADE_5_TOPICS,
  GRADE_6_TOPICS,
  GRADE_7_TOPICS,
  GRADE_10_TOPICS,
  GRADE_11_TOPICS,
  GRADE_12_TOPICS,
  LGS_TOPICS,
  AYT_TOPICS,
  UNIVERSITY_TOPICS,
} from "@/data/programs";
import { pageMetadata } from "@/data/site";

// Only the slugs in PROGRAMS are served, anything else returns 404
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PROGRAMS).map((program) => ({ program }));
}

export async function generateMetadata({ params }) {
  const { program } = await params;
  const { metaTitle, metaDescription } = PROGRAMS[program];
  return pageMetadata({
    title: metaTitle,
    description: metaDescription,
    path: `/${program}`,
  });
}

const TOPICS = {
  ilkokul: <FourClass />,
  ortaokul: (
    <>
      <TopicList title="5. Sınıf Matematik Konuları" topics={GRADE_5_TOPICS} />
      <TopicList title="6. Sınıf Matematik Konuları" topics={GRADE_6_TOPICS} />
      <TopicList title="7. Sınıf Matematik Konuları" topics={GRADE_7_TOPICS} />
      <TopicList title="8. Sınıf (LGS) Matematik Konuları" topics={LGS_TOPICS} />
    </>
  ),
  "liseye-hazirlik": (
    <>
      <NinthGradePage />
      <TopicList title="10. Sınıf Matematik Konuları" topics={GRADE_10_TOPICS} />
      <TopicList title="11. Sınıf Matematik Konuları" topics={GRADE_11_TOPICS} />
      <TopicList title="12. Sınıf Matematik Konuları" topics={GRADE_12_TOPICS} />
    </>
  ),
  "universite-hazirlik": (
    <>
      <CoreCompetencyPage />
      <TopicList title="AYT Matematik Konuları" topics={AYT_TOPICS} />
      <TopicList
        id="university-courses"
        title="Üniversite Matematik Dersleri"
        topics={UNIVERSITY_TOPICS}
        open
      />
    </>
  ),
  "kpss-ales": <AlesExamPage />,
};

export default async function Program({ params }) {
  const { program } = await params;
  return (
    <ProgramPage slug={program} {...PROGRAMS[program]}>
      {TOPICS[program]}
    </ProgramPage>
  );
}
