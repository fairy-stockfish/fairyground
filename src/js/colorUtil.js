export function CSSColorToHex(
  input,
  fallback = "#000000",
  context = document.body,
) {
  if (typeof input != "string") {
    throw TypeError();
  }
  const probe = document.createElement("span");
  probe.style.color = input;

  if (!probe.style.color) {
    return fallback;
  }

  context.appendChild(probe);

  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = getComputedStyle(probe).color;
    ctx.fillRect(0, 0, 1, 1);

    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;

    return (
      "#" +
      [r, g, b]
        .map((v) => v.toString(16).padStart(2, "0"))
        .join("")
        .toLowerCase()
    );
  } finally {
    probe.remove();
  }
}
