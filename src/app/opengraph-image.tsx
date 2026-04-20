import { ImageResponse } from "next/og";
import { OAB_SP_LABEL } from "@/lib/contact";

export const runtime = "edge";
export const alt =
  "Marcia Matias — Advocacia com Excelência e Sensibilidade";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "linear-gradient(135deg, #0E2A24 0%, #143A31 55%, #1C4A3E 100%)",
          color: "#F5F0E6",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 18,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#C9A961",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 40,
              height: 2,
              background: "#C9A961",
            }}
          />
          Advocacia · {OAB_SP_LABEL}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 96,
              lineHeight: 1.02,
              fontWeight: 600,
              letterSpacing: -1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Defesa que escuta.</span>
            <span style={{ fontStyle: "italic", color: "#D9BE7C" }}>
              Estratégia que resolve.
            </span>
          </div>
          <div
            style={{
              fontSize: 26,
              color: "rgba(245, 240, 230, 0.82)",
              maxWidth: 900,
              fontFamily: "sans-serif",
              lineHeight: 1.35,
            }}
          >
            Direito de Família, Civil, Contratos, Trabalhista e Assessoria
            Jurídica — +25 anos de atuação.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: "sans-serif",
          }}
        >
          <div
            style={{
              fontSize: 44,
              fontFamily: "serif",
              fontWeight: 600,
              letterSpacing: -0.5,
            }}
          >
            Marcia Matias
          </div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "rgba(245, 240, 230, 0.6)",
            }}
          >
            marciamatias.adv.br
          </div>
        </div>
      </div>
    ),
    size,
  );
}
