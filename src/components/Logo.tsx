import React from "react";
import logo from "../assets/cryptic.png";

interface LogoProps {
  className?: string;
  title?: string;
  /** width in px or any CSS unit (e.g. '48px' or '3rem'), or a number for pixels */
  width?: string | number;
  /** height in px or any CSS unit (e.g. '48px' or '3rem'), or a number for pixels */
  height?: string | number;
}

export function Logo({
  className,
  title = "CRyptic",
  width,
  height,
}: LogoProps) {
  // Render imported image. Use className for Tailwind sizing or width/height props for inline sizing.
  const style: React.CSSProperties = {};
  if (width !== undefined)
    style.width = typeof width === "number" ? `${width}px` : width;
  if (height !== undefined)
    style.height = typeof height === "number" ? `${height}px` : height;

  return <img src={logo} alt={title} className={className} style={style} />;
}

export default Logo;
