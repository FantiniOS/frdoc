import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "FRdoc — Endocrinologia é o corpo inteiro, todos os dias";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(join(process.cwd(), "public/logo-frdoc.png"));
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F8FAFC",
          padding: "56px 72px 60px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            background: "linear-gradient(90deg, #10B981 0%, #0EA5E9 50%, #6366F1 100%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="FRdoc"
              width={268}
              height={52}
              style={{ objectFit: "contain" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "9999px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #CBD5E1",
              fontSize: "13px",
              fontWeight: 700,
              color: "#0F172A",
            }}
          >
            <div style={{ width: "8px", height: "8px", borderRadius: "9999px", backgroundColor: "#10B981" }} />
            <div style={{ width: "8px", height: "8px", borderRadius: "9999px", backgroundColor: "#0EA5E9" }} />
            <div style={{ width: "8px", height: "8px", borderRadius: "9999px", backgroundColor: "#6366F1" }} />
            <span style={{ marginLeft: "4px" }}>ECOSSISTEMA CLÍNICO PARA ENDOCRINOLOGIA</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              color: "#0F172A",
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
            }}
          >
            Endocrinologia é o corpo inteiro, todos os dias.
          </div>
          <div style={{ fontSize: "23px", color: "#475569", lineHeight: 1.45 }}>
            O FRdoc reúne a gestão da sua clínica e a rotina metabólica completa do paciente em uma única central — do consultório ao celular.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid #E2E8F0",
          }}
        >
          <div style={{ display: "flex", gap: "20px", fontSize: "15px", fontWeight: 700 }}>
            <span style={{ color: "#059669" }}>PESO, SONO &amp; BRISTOL</span>
            <span style={{ color: "#CBD5E1" }}>·</span>
            <span style={{ color: "#0284C7" }}>DIETA TABELA TACO</span>
            <span style={{ color: "#CBD5E1" }}>·</span>
            <span style={{ color: "#6366F1" }}>GLICEMIA &amp; INSULINA</span>
          </div>
          <div style={{ fontSize: "16px", fontWeight: 800, color: "#0F172A" }}>
            frdoc.com.br
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
