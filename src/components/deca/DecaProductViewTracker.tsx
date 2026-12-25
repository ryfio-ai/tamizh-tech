"use client";

import { useEffect } from "react";
import { trackMarketingEventOnce } from "@/lib/analytics";

export function DecaProductViewTracker() {
  useEffect(() => {
    trackMarketingEventOnce("deca_product_view", "deca_dedicated_page", {
      product: "DECA",
      category: "agricultural_robotics",
      status: "under_rd",
    });
  }, []);

  return null;
}
