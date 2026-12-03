const AVATAR_COLORS = [
  { bg: "#e3f2fd", fg: "#1565c0" }, // modrá
  { bg: "#f3e5f5", fg: "#7b1fa2" }, // fialová
  { bg: "#e8f5e9", fg: "#2e7d32" }, // zelená
  { bg: "#fff3e0", fg: "#e65100" }, // oranžová
  { bg: "#fce4ec", fg: "#c2185b" }, // ružová
  { bg: "#e0f2f1", fg: "#00695c" }, // tyrkysová
];

function hashString(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

export function avatarProps(firstName: string, lastName: string) {
  const color =
    AVATAR_COLORS[hashString(firstName + lastName) % AVATAR_COLORS.length];
  return {
    children: `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase(),
    sx: {
      bgcolor: color.bg,
      color: color.fg,
      width: 36,
      height: 36,
      fontSize: 14,
      fontWeight: 600,
    },
  };
}
