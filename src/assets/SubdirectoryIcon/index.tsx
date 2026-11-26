export default function SubdirectoryIcon({
  size = 40,
  fill = "#575757",
}: {
  size?: number;
  fill?: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ width: size, height: size, flexShrink: 0 }}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", height: "100%" }}
      >
        <path
          d="M23.333 35.0001L20.958 32.6251L26.958 26.6667H8.33301V6.66675H11.6663V23.3334H26.958L20.958 17.3334L23.2913 14.9584L33.333 25.0001L23.333 35.0001Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
