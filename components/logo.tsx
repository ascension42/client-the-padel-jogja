import Image from "next/image";

export default function Logo({
  className = "",
  white = true,
}: {
  className?: string;
  white?: boolean;
}) {
  return (
    <Image
      src="/images/logo.png"
      alt="The Padel Jogja"
      width={160}
      height={50}
      className={className}
      style={white ? { filter: "brightness(0) invert(1)" } : undefined}
    />
  );
}
