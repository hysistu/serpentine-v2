"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export function GalleryRedirect() {
  const params = useParams<{ locale: string }>();
  const router = useRouter();

  useEffect(() => {
    const locale = params.locale === "en" ? "en" : "sq";
    const hash = window.location.hash || "#photos";
    router.replace(`/${locale}/media${hash}`);
  }, [params.locale, router]);

  return null;
}
