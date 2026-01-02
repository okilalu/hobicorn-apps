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
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      strokeWidth={1.5}
      d="M19.92 8.95l-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95"
    ></Path>
  </>
);

const Bulk = ({ color }: { color: string }) => (
  <>
    <Path
      fill={color}
      d="M15.48 13.23l-3.79-5.05H6.08c-.96 0-1.44 1.16-.76 1.84l5.18 5.18c.83.83 2.18.83 3.01 0l1.97-1.97z"
      opacity={0.4}
    ></Path>
    <Path
      fill={color}
      d="M17.92 8.18h-6.23l3.79 5.05 3.21-3.21c.67-.68.19-1.84-.77-1.84z"
    ></Path>
  </>
);

const ArrowDown2 = ({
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

export default ArrowDown2;
