import React from "react";
import Splash from "@/components/splash/splash";
import MainSection from "@/components/mainsection/mainsection";
import MainTable from "@/components/maintable/maintable";
import Membership from "@/components/membership/membership";
import HomeTests from "@/components/homeTests/homeTests";
import HomeStories from "@/components/homeStories/homeStories";
import TrialBooking from "@/components/trialBooking/trialBooking";

export default function Home() {
  return (
    <>
      <Splash />
      <MainSection />
      <Membership />
      <MainTable />
      <HomeTests />
      <HomeStories />
      <TrialBooking />
    </>
  );
}
