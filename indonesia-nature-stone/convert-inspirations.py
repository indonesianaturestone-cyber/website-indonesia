from PIL import Image
from pathlib import Path

source = Path("src/assets/inspirations")
output = Path("src/assets/inspirations-web")

output.mkdir(parents=True, exist_ok=True)

for file in source.glob("*.png"):
    img = Image.open(file)

    img = img.resize((2000, 2667), Image.Resampling.LANCZOS)

    output_file = output / f"{file.stem}.jpg"

    img.save(
        output_file,
        "JPEG",
        quality=92,
        optimize=True
    )

    print(f"Converted: {file.name}")

print("\nDONE!")