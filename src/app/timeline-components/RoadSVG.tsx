export default function RoadSVG() {
return ( <svg
   className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-[350px] pointer-events-none"
   viewBox="0 0 350 2600"
   preserveAspectRatio="none"
 >
{/* Road */} <path
     d="
     M175 0
     C320 150, 30 250, 175 450
     C320 650, 30 750, 175 950
     C320 1150, 30 1250, 175 1450
     C320 1650, 30 1750, 175 1950
     C320 2150, 30 2250, 175 2500
     "
     stroke="#404040"
     strokeWidth="90"
     fill="none"
     strokeLinecap="round"
   />

```
  {/* Center road line */}
  <path
    d="
    M175 0
    C320 150, 30 250, 175 450
    C320 650, 30 750, 175 950
    C320 1150, 30 1250, 175 1450
    C320 1650, 30 1750, 175 1950
    C320 2150, 30 2250, 175 2500
    "
    stroke="white"
    strokeWidth="8"
    fill="none"
    strokeDasharray="25 20"
    strokeLinecap="round"
  />
</svg>


);
}
