const ENV: "development" | "production" = "development";

// export const url = "https://beatune-backend.adaptable.app";
export const url =
  ENV === "development"
    ? "http://localhost:4000"
    : "https://beatune-backend.adaptable.app";
// https://adaptable.io/app/appstatus?appId=c3aeddcb-402a-43cd-a21f-55f930d6174d#status

export function IsEmpty(obj: object) {
  for (var _ in obj) return false;
  return true;
}

export function generateUUID() {
  return (
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15)
  );
}

export function getLightness(color: string) {
  const extract = (n: number, steps: number) => (n >> steps) & 0xff;
  const rgb = parseInt(color.substring(1), 16);
  const [r, g, b] = [extract(rgb, 16), extract(rgb, 8), extract(rgb, 0)];
  return Math.round((r * 299 + g * 587 + b * 114) / 1000);
}
