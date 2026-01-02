import React from "react";
import { Path, Svg, Text as SvgText } from "react-native-svg";

type Variant = "linear" | "bulk";

interface IconProps {
  size?: number;
  color?: string;
  variant?: Variant;
  day?: number; // tanggal yang akan ditampilkan
}

const Linear = ({ color }: { color: string }) => (
  <>
    <Path
      d="M8 2v3M16 2v3M16 3.5c3.33.18 5 1.45 5 6.15v6.18c0 4.12-1 6.18-6 6.18H9c-5 0-6-2.06-6-6.18V9.65c0-4.7 1.67-5.96 5-6.15h8ZM20.75 17.6H3.25"
      stroke={color}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
);

const Bulk = ({ color }: { color: string }) => (
  <>
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 1.25a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0V2A.75.75 0 0 1 8 1.25ZM16 1.25a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0V2a.75.75 0 0 1 .75-.75Z"
      fill={color}
    />
    <Path
      opacity={0.4}
      d="M21.5 8.37v8.76c0 .16-.01.32-.02.47H2.52c-.01-.15-.02-.31-.02-.47V8.37A4.87 4.87 0 0 1 7.37 3.5h9.26a4.87 4.87 0 0 1 4.87 4.87Z"
      fill={color}
    />
  </>
);

const Calendar1 = ({
  size = 24,
  color = "#FF8A65",
  variant = "linear",
  day = new Date().getDate(),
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

      {/* Tanggal */}
      <SvgText
        x="12" // posisi horizontal tengah
        y="14" // posisi vertical (sesuaikan)
        fontSize="6" // ukuran font
        fontWeight="bold"
        textAnchor="middle"
        fill={color}
      >
        {day}
      </SvgText>
    </Svg>
  );
};

export default Calendar1;
