"use client"

import { useEffect } from "react"

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

// adsbygoogle.js 本体は app/layout.tsx で読み込み済み
export default function ArticleAd() {
  useEffect(() => {
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      // 同じ枠への二重 push（Strict Mode 等）は無視
    }
  }, [])

  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block", textAlign: "center", margin: "2rem 0" }}
      data-ad-layout="in-article"
      data-ad-format="fluid"
      data-ad-client="ca-pub-6542845006087970"
      data-ad-slot="4625326006"
    />
  )
}
