import React from "react";
import { Path, Svg } from "react-native-svg";

type Variant = "linear" | "bulk";

interface IconProps {
  size?: number;
  color?: string;
  variant?: Variant;
}

const Linear = ({ color }: { color: string }) => (
  <>
    <Path
      stroke={color}
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-miterlimit={10}
      stroke-width={1.5}
      d="M15 19.92L8.48 13.4c-.77-.77-.77-2.03 0-2.8L15 4.08"
    ></Path>
  </>
);

const Bulk = ({ color }: { color: string }) => (
  <>
    <Path
      fill={color}
      d="M10.77 8.52l5.05 3.79v5.61c0 .96-1.16 1.44-1.84.76L8.8 13.51a2.13 2.13 0 010-3.01l1.97-1.98z"
      opacity={0.4}
    ></Path>
    <Path
      fill={color}
      d="M15.82 6.08v6.23l-5.05-3.79 3.21-3.21c.68-.67 1.84-.19 1.84.77z"
    ></Path>
  </>
);

const ArrowLeft = ({
  size = 24,
  color = "#FF8A65",
  variant = "linear",
}: IconProps) => {
  const renderVariant = () => {
    switch (variant) {
      case "bulk":
        return <Bulk color={color} />;
      case "linear":
      default:
        return <Linear color={color} />;
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {renderVariant()}
    </Svg>
  );
};

export default ArrowLeft;
