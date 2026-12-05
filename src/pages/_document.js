import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  const preview = process.env.NEXT_PUBLIC_SITE_PREVIEW === "true";
  const previewAssets = preview ? Object.fromEntries(["2.png", "brush.png", "brush2.png", "lined-paper-2.png"].map(
    (name) => [`--asset-${name.split(".")[0]}`, `url("/imbarber-preview/assets/${name}")`]
  )) : undefined;
  return (
    <Html lang="he">
      <Head>
        {process.env.NEXT_PUBLIC_SITE_PREVIEW === "true" && <meta name="robots" content="noindex, nofollow" />}
      </Head>
      <body style={previewAssets}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
