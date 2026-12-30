"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import VehicleSearch from "./VehicleSearch";
import { loadVehicles } from "@/lib/client-vehicles";
import type { FinderVehicle } from "@/lib/labels";

/** First-screen search: straight from a car name to its battery page. */
export default function HeroSearch() {
  const router = useRouter();
  const [all, setAll] = useState<FinderVehicle[] | null>(null);
  return (
    <div className="hero__search" onFocus={(e) => { if (innerWidth < 860) e.currentTarget.scrollIntoView({ block: "start" }); /* leaves room for results above the keyboard */ }}>
      <VehicleSearch id="hs" label="Find the battery for your car" all={all} load={() => { loadVehicles().then(setAll).catch(() => {}); }} choose={(v) => router.push(v.url)} />
    </div>
  );
}
