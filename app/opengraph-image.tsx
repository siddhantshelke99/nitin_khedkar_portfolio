import { ImageResponse } from "next/og";

export const alt =
  "Dr. Nitin K. Khedkar — Dean – Integrated Education & Upskilling and Director – School of Polytechnic, MIT-WPU Pune";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          padding: "68px 76px",
          background: "linear-gradient(135deg, #07142e 0%, #0b3d91 58%, #0a2f73 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-150px",
            width: "520px",
            height: "520px",
            borderRadius: "999px",
            border: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-20px",
            top: "-50px",
            width: "320px",
            height: "320px",
            borderRadius: "999px",
            border: "2px solid rgba(245,166,35,0.35)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "14px",
            background: "linear-gradient(180deg, #f5a623 0%, #2e67c8 100%)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "999px",
                backgroundColor: "#f5a623",
                display: "flex",
              }}
            />
            <div
              style={{
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "3px",
                color: "#ffd58a",
                display: "flex",
              }}
            >
              MIT WORLD PEACE UNIVERSITY · PUNE
            </div>
          </div>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "2px",
              color: "rgba(255,255,255,0.55)",
              display: "flex",
            }}
          >
            PORTFOLIO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "86px",
              fontWeight: 800,
              letterSpacing: "-3px",
              lineHeight: 1.02,
              display: "flex",
            }}
          >
            Dr. Nitin K. <span style={{ color: "#ffd58a" }}>Khedkar</span>
          </div>
          <div
            style={{
              marginTop: "18px",
              fontSize: "29px",
              fontWeight: 700,
              lineHeight: 1.25,
              color: "#ffffff",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Dean – Integrated Education &amp; Upskilling</span>
            <span>Director – School of Polytechnic</span>
          </div>
          <div
            style={{
              marginTop: "24px",
              fontSize: "25px",
              fontWeight: 500,
              color: "rgba(219,234,254,0.9)",
              display: "flex",
            }}
          >
            Academic leader shaping integrated, industry-ready education
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "30px",
            paddingTop: "22px",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            width: "100%",
            fontSize: "21px",
            fontWeight: 600,
            color: "#dbeafe",
          }}
        >
          <span style={{ color: "#ffd58a", fontWeight: 800 }}>26+</span>
          <span>Years of Experience</span>
          <span style={{ color: "#ffd58a", fontWeight: 800 }}>70</span>
          <span>Research Papers</span>
          <span style={{ color: "#ffd58a", fontWeight: 800 }}>8</span>
          <span>Patents</span>
          <span style={{ color: "#ffd58a", fontWeight: 800 }}>200+</span>
          <span>Industry Conclaves</span>
        </div>
      </div>
    ),
    size
  );
}
