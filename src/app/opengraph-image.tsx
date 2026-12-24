import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Trần Viết Đức | Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  // Đọc ảnh từ public/ lúc build, không tải từ site đang chạy
  // (máy build của Cloudflare có thể bị chặn hoặc site đang chuyển domain).
  const avatar = await readFile(join(process.cwd(), "public/avatar.jpg"));
  const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`;
  const logo = await readFile(join(process.cwd(), "src/app/icon.svg"));
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;
  const techs = ["Landing pages", "Web applications", "SaaS platforms"];

  return new ImageResponse(
    (
      <div
        style={{
          background: "#0c1512",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 80px",
          gap: "64px",
          position: "relative",
        }}
      >
        {/* Left: text content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            position: "relative",
          }}
        >
          {/* Logo + domain */}
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 44, fontSize: 28, color: "#dfe9dc" }}>
            {/* The tile blends into the background, so pull the visible "D" to the text edge */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} alt="" width={96} height={96} style={{ margin: "-16px -20px -16px -21px" }} />
            ductv.dev
          </div>

          {/* Name */}
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 900,
              color: "#f8fafc",
              lineHeight: 1,
              letterSpacing: "-0.035em",
              marginBottom: "16px",
            }}
          >
            Trần Viết Đức
          </div>

          {/* Title */}
          <div
            style={{
              display: "flex",
              fontSize: 34,
              color: "#b8f34a",
              fontWeight: 500,
              marginBottom: "36px",
            }}
          >
            Software Engineer
          </div>

          {/* Tech tags */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "32px",
            }}
          >
            {techs.map((tech) => (
              <div
                key={tech}
                style={{
                  padding: "10px 22px",
                  background: "#b8f34a",
                  color: "#0c1512",
                  fontSize: 21,
                  display: "flex",
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          {/* Location */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: 22,
              color: "#94a59c",
            }}
          >
            Da Nang, Vietnam
          </div>
        </div>

        {/* Right: avatar card */}
        <div
          style={{
            width: 260,
            height: 330,
            overflow: "hidden",
            border: "2px solid #2b3b34",
            flexShrink: 0,
            display: "flex",
            boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            alt="Trần Viết Đức"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 20%",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
