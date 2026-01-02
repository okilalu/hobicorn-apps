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
      d="M15.58 12c0 1.98-1.6 3.58-3.58 3.58S8.42 13.98 8.42 12s1.6-3.58 3.58-3.58 3.58 1.6 3.58 3.58Z"
      stroke={color}
      stroke-width={1.5}
      stroke-linecap="round"
      stroke-linejoin="round"
    ></Path>
    <Path
      d="M12 20.27c3.53 0 6.82-2.08 9.11-5.68.9-1.41.9-3.78 0-5.19-2.29-3.6-5.58-5.68-9.11-5.68-3.53 0-6.82 2.08-9.11 5.68-.9 1.41-.9 3.78 0 5.19 2.29 3.6 5.58 5.68 9.11 5.68Z"
      stroke={color}
      stroke-width={1.5}
      stroke-linecap="round"
      stroke-linejoin="round"
    ></Path>
  </>
);

const Bulk = ({ color }: { color: string }) => (
  <>
    <Path
      opacity=".4"
      d="M21.25 9.15C18.94 5.52 15.56 3.43 12 3.43c-1.78 0-3.51.52-5.09 1.49-1.58.98-3 2.41-4.16 4.23-1 1.57-1 4.12 0 5.69 2.31 3.64 5.69 5.72 9.25 5.72 1.78 0 3.51-.52 5.09-1.49 1.58-.98 3-2.41 4.16-4.23 1-1.56 1-4.12 0-5.69ZM12 16.04c-2.24 0-4.04-1.81-4.04-4.04S9.76 7.96 12 7.96s4.04 1.81 4.04 4.04-1.8 4.04-4.04 4.04Z"
      fill={color}
    ></Path>
    <Path
      d="M11.998 9.14a2.855 2.855 0 0 0 0 5.71c1.57 0 2.86-1.28 2.86-2.85s-1.29-2.86-2.86-2.86Z"
      fill={color}
    ></Path>
  </>
);

const Eye = ({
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

export default Eye;
