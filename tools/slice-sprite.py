#!/usr/bin/env python3
"""
Reusable sprite-sheet slicer, cleaner, vectorizer, and favicon generator
for Dexter P. Dimatao's portfolio.

Usage:
  python tools/slice-sprite.py                # Full pipeline (inspect, slice, export, favicons, contact sheet)
  python tools/slice-sprite.py --inspect-only # Only detect bounding boxes and write detection-preview.png
"""

import argparse
import json
import os
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import binary_dilation, label
import vtracer

# =============================================================================
# REUSABLE CONFIG (Edit grid, source path, and naming map here)
# =============================================================================
ROOT = Path(__file__).resolve().parent.parent

CONFIG = {
    "source_image": ROOT / "tools" / "sprite-sheet.png",
    "debug_dir": ROOT / "tools" / "debug",
    "public_dir": ROOT / "public",
    "rows": 6,
    "cols": 6,
    "fg_threshold": 240,       # Pixels with min(R,G,B) < threshold count as foreground
    "merge_radius": 12,        # Dilation radius (px) to group disconnected parts of one icon
    "min_component_px": 40,    # Ignore stray dust smaller than this
    "padding_ratio": 0.08,     # ~8% padding around each item
    "icon_size": 512,          # Normalized square size for icons
    "logo_max_long_side": 1024,# Max long side for Row 1 logos (natural aspect ratio)
    "split_row1_col6": True,   # Split mark-crosshair-hazard into mark-crosshair & mark-hazard-stripe
    "manifest": {
        "name": "Dexter P. Dimatao",
        "short_name": "DEXTER",
        "theme_color": "#000000",
        "background_color": "#F4F4F2",
    },
    # 6x6 naming grid: (relative_folder_under_src_assets, name, mode)
    # modes:
    #   "logo_cutout"  -> keep natural aspect ratio, transparent background + transparent cutouts
    #   "logo_inverted"-> keep natural aspect ratio, invert dark ink to #F4F4F2 while preserving purple
    #   "logo_app_icon"-> square 512x512, flood-fill exterior white only (keep inner white DD opaque)
    #   "mark"         -> natural aspect ratio, transparent background
    #   "icon"         -> 512x512 square, transparent background, SVG uses currentColor + var(--accent)
    "grid": [
        # Row 1: Logos & Marks
        [
            ("logo", "logo-primary", "logo_cutout"),
            ("logo", "logo-inverted", "logo_inverted"),
            ("logo", "logo-wordmark", "logo_wordmark"),
            ("logo", "logo-app-icon", "logo_app_icon"),
            ("logo", "mark-ink-splatter", "mark"),
            ("logo", "mark-crosshair-hazard", "mark_split"),
        ],
        # Row 2: Social / Contact
        [
            ("icons/social", "github", "icon"),
            ("icons/social", "facebook", "icon"),
            ("icons/social", "linkedin", "icon"),
            ("icons/social", "email", "icon"),
            ("icons/social", "phone", "icon"),
            ("icons/social", "location", "icon"),
        ],
        # Row 3: Skills
        [
            ("icons/skills", "pc-tower", "icon"),
            ("icons/skills", "cpu", "icon"),
            ("icons/skills", "gpu", "icon"),
            ("icons/skills", "ram", "icon"),
            ("icons/skills", "tools-troubleshoot", "icon"),
            ("icons/skills", "motherboard", "icon"),
        ],
        # Row 4: Skills continued
        [
            ("icons/skills", "ssd", "icon"),
            ("icons/skills", "psu", "icon"),
            ("icons/skills", "thermal-paste", "icon"),
            ("icons/skills", "cable-management", "icon"),
            ("icons/skills", "code", "icon"),
            ("icons/skills", "git-branch", "icon"),
        ],
        # Row 5: UI
        [
            ("icons/ui", "arrow-up-right", "icon"),
            ("icons/ui", "menu", "icon"),
            ("icons/ui", "close", "icon"),
            ("icons/ui", "sun", "icon"),
            ("icons/ui", "moon", "icon"),
            ("icons/ui", "chevron-down", "icon"),
        ],
        # Row 6: Sections / Misc
        [
            ("icons/sections", "home", "icon"),
            ("icons/sections", "user", "icon"),
            ("icons/sections", "projects", "icon"),
            ("icons/sections", "education", "icon"),
            ("icons/sections", "send", "icon"),
            ("icons/sections", "download", "icon"),
        ],
    ],
}


# =============================================================================
# STEP 1: INSPECT & BOUNDING-BOX DETECTION
# =============================================================================
def detect_items(rgb_arr: np.ndarray):
    fg = np.min(rgb_arr, axis=2) < CONFIG["fg_threshold"]
    r = CONFIG["merge_radius"]
    dilated = binary_dilation(fg, structure=np.ones((2 * r + 1, 2 * r + 1), dtype=bool))
    lbl, num = label(dilated)
    orig_lbl = np.where(fg, lbl, 0)

    boxes = []
    for comp_id in range(1, num + 1):
        ys, xs = np.where(orig_lbl == comp_id)
        if len(xs) < CONFIG["min_component_px"]:
            continue
        x0, y0, x1, y1 = int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())
        cx, cy = (x0 + x1) / 2.0, (y0 + y1) / 2.0
        boxes.append({
            "x0": x0, "y0": y0, "x1": x1, "y1": y1,
            "cx": cx, "cy": cy,
            "area": int(len(xs)),
        })

    # Sort into rows by cy, then columns by cx within each row
    rows, cols = CONFIG["rows"], CONFIG["cols"]
    boxes.sort(key=lambda b: b["cy"])
    if len(boxes) == rows * cols:
        ordered = []
        for r_idx in range(rows):
            row_slice = sorted(boxes[r_idx * cols:(r_idx + 1) * cols], key=lambda b: b["cx"])
            for c_idx, b in enumerate(row_slice):
                b["row"] = r_idx
                b["col"] = c_idx
                ordered.append(b)
        return ordered
    return boxes


def save_detection_preview(img: Image.Image, boxes, out_path: Path):
    out_path.parent.mkdir(parents=True, exist_ok=True)
    preview = img.copy().convert("RGB")
    draw = ImageDraw.Draw(preview)
    try:
        font = ImageFont.truetype("arial.ttf", 18)
    except Exception:
        font = ImageFont.load_default()

    for idx, b in enumerate(boxes, start=1):
        x0, y0, x1, y1 = b["x0"], b["y0"], b["x1"], b["y1"]
        draw.rectangle([x0 - 2, y0 - 2, x1 + 2, y1 + 2], outline="#CC47FE", width=3)
        label_text = f"{idx}"
        if "row" in b:
            _, name, _ = CONFIG["grid"][b["row"]][b["col"]]
            label_text = f"{idx}: {name}"
        tw = len(label_text) * 8 + 10
        ty = max(0, y0 - 24)
        draw.rectangle([x0 - 2, ty, x0 - 2 + tw, ty + 20], fill="#000000")
        draw.text((x0 + 3, ty + 2), label_text, fill="#F3D3FF", font=font)

    preview.save(out_path)


# =============================================================================
# STEP 2: ANTI-ALIASED WHITE BACKGROUND REMOVAL & NORMALIZATION
# =============================================================================
def remove_white_bg_rgba(crop_rgb: np.ndarray, exterior_only: bool = False) -> np.ndarray:
    """
    Remove #FFFFFF background with smooth anti-aliased edges and zero white halos.
    When exterior_only=True (e.g. logo-app-icon), white pixels enclosed inside dark
    shapes remain opaque white while exterior white is cleanly matted out.
    """
    rgb = crop_rgb.astype(np.float32)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    max_c = np.maximum(np.maximum(r, g), b)
    min_c = np.minimum(np.minimum(r, g), b)
    chroma = max_c - min_c
    lum = 0.299 * r + 0.587 * g + 0.114 * b

    # Compute smooth alpha and un-premultiplied foreground colors
    alpha = np.ones(rgb.shape[:2], dtype=np.float32)
    out_rgb = rgb.copy()

    # Near-neutral pixels (black ink blended over white)
    neutral = chroma <= 20.0
    a_neutral = np.clip((255.0 - lum) / 255.0, 0.0, 1.0)
    # Kill faint near-white background noise (lum > 246)
    a_neutral = np.where(lum > 246.0, 0.0, a_neutral)
    # Slightly boost contrast on crisp edge AA while keeping smooth alpha
    a_neutral = np.where(a_neutral > 0.88, 1.0, a_neutral)

    alpha = np.where(neutral, a_neutral, alpha)
    # Neutral foreground ink is pure black (0, 0, 0)
    out_rgb[neutral] = 0.0

    # Chromatic (purple) pixels blended over white
    colored = ~neutral
    # Purple in this sheet has min channel (green) rising toward 255 at edges.
    # For solid purple (~194, 62, 248), chroma ~186; edge AA has chroma < 145 and min_c > 120.
    soft_color = colored & (chroma < 145.0) & (min_c > 110.0)
    a_color = np.clip(chroma / 145.0, 0.0, 1.0)
    a_color = np.where(max_c > 250.0, np.minimum(a_color, np.clip((255.0 - min_c) / 130.0, 0.0, 1.0)), a_color)
    alpha = np.where(soft_color, a_color, alpha)

    # Un-premultiply soft color edge pixels against #FFFFFF
    safe_a = np.maximum(alpha, 0.08)[:, :, None]
    unpremult = np.clip((rgb - (1.0 - alpha[:, :, None]) * 255.0) / safe_a, 0.0, 255.0)
    out_rgb = np.where(soft_color[:, :, None], unpremult, out_rgb)

    # Snap pure white pixels to alpha 0
    pure_white = (min_c >= 248.0) & (chroma <= 8.0)
    alpha = np.where(pure_white, 0.0, alpha)

    if exterior_only:
        # Flood-fill from image border through white/near-white pixels so enclosed white stays opaque
        bg_seed = (min_c >= 240.0) & (chroma <= 18.0)
        lbl, _ = label(bg_seed)
        border_labels = set(np.unique(lbl[0, :])) | set(np.unique(lbl[-1, :])) | set(np.unique(lbl[:, 0])) | set(np.unique(lbl[:, -1]))
        border_labels.discard(0)
        is_exterior_bg = np.isin(lbl, list(border_labels))
        # Expand exterior mask by 1px to catch the exterior AA ring, keeping interior holes untouched
        ext_zone = binary_dilation(is_exterior_bg, structure=np.ones((3, 3), dtype=bool))
        alpha = np.where(ext_zone, alpha, 1.0)
        out_rgb = np.where(ext_zone[:, :, None], out_rgb, rgb)

    rgba = np.zeros((rgb.shape[0], rgb.shape[1], 4), dtype=np.uint8)
    rgba[:, :, :3] = np.clip(np.round(out_rgb), 0, 255).astype(np.uint8)
    rgba[:, :, 3] = np.clip(np.round(alpha * 255.0), 0, 255).astype(np.uint8)
    return rgba


def invert_monochrome_preserve_purple(rgba: np.ndarray) -> np.ndarray:
    """Invert black/dark ink to #F4F4F2 while preserving purple accent & alpha."""
    out = rgba.copy()
    r = out[:, :, 0].astype(np.int16)
    g = out[:, :, 1].astype(np.int16)
    b = out[:, :, 2].astype(np.int16)
    chroma = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)
    is_neutral = (chroma <= 24) & (out[:, :, 3] > 0)
    out[is_neutral, 0] = 244
    out[is_neutral, 1] = 244
    out[is_neutral, 2] = 242
    return out


def frame_asset(rgba: np.ndarray, mode: str) -> Image.Image:
    """Trim transparent edges, apply ~8% padding, and resize/center cleanly."""
    pil_img = Image.fromarray(rgba, mode="RGBA")
    bbox = pil_img.getbbox()
    if bbox:
        pil_img = pil_img.crop(bbox)

    w, h = pil_img.size
    pad_ratio = CONFIG["padding_ratio"]

    if mode in ("logo_cutout", "logo_inverted", "logo_wordmark", "mark"):
        # Natural aspect ratio with ~8% padding, max 1024px on long side
        pad = int(round(max(w, h) * pad_ratio))
        canvas_w = w + 2 * pad
        canvas_h = h + 2 * pad
        canvas = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
        canvas.paste(pil_img, (pad, pad), pil_img)

        max_side = CONFIG["logo_max_long_side"]
        long_side = max(canvas_w, canvas_h)
        if long_side > max_side:
            scale = max_side / long_side
            canvas = canvas.resize(
                (int(round(canvas_w * scale)), int(round(canvas_h * scale))),
                Image.Resampling.LANCZOS,
            )
        else:
            # Upscale cleanly for crisp high-res logos (2x up to max_side)
            target_scale = min(3.0, max_side / long_side)
            if target_scale > 1.05:
                canvas = canvas.resize(
                    (int(round(canvas_w * target_scale)), int(round(canvas_h * target_scale))),
                    Image.Resampling.LANCZOS,
                )
        return canvas

    # Square 512x512 canvas with ~8% padding on the longest side
    target = CONFIG["icon_size"]
    inner_max = int(round(target * (1.0 - 2.0 * pad_ratio)))
    scale = inner_max / max(w, h)
    new_w = max(1, int(round(w * scale)))
    new_h = max(1, int(round(h * scale)))
    resized = pil_img.resize((new_w, new_h), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (target, target), (0, 0, 0, 0))
    offset_x = (target - new_w) // 2
    offset_y = (target - new_h) // 2
    canvas.paste(resized, (offset_x, offset_y), resized)
    return canvas


def split_crosshair_and_hazard(crop_rgb: np.ndarray):
    """Split Row 1 Col 6 into mark-crosshair (top) and mark-hazard-stripe (bottom)."""
    row_fg = np.any(np.min(crop_rgb, axis=2) < CONFIG["fg_threshold"], axis=1)
    # Find largest contiguous empty horizontal band inside the crop
    in_fg = np.where(row_fg)[0]
    if len(in_fg) == 0:
        return crop_rgb, None
    first, last = in_fg[0], in_fg[-1]
    best_gap = (0, -1, -1)
    cur_start = None
    for y in range(first, last + 1):
        if not row_fg[y]:
            if cur_start is None:
                cur_start = y
        else:
            if cur_start is not None:
                gap_len = y - cur_start
                if gap_len > best_gap[0]:
                    best_gap = (gap_len, cur_start, y)
                cur_start = None

    if best_gap[0] < 6:
        return crop_rgb, None

    split_y = (best_gap[1] + best_gap[2]) // 2
    top_crop = crop_rgb[:split_y, :]
    bot_crop = crop_rgb[split_y:, :]
    return top_crop, bot_crop


# =============================================================================
# STEP 4: VECTORIZATION (vtracer + svgo + currentColor theming)
# =============================================================================
def make_clean_trace_png(framed_im: Image.Image, mode: str, tmp_path: Path):
    """
    Create a crisp quantized PNG solely for vtracer vectorization so anti-aliased
    border pixels don't generate dozens of intermediate dark-purple sliver paths.
    The exported .png and .webp retain full smooth anti-aliasing.
    """
    arr = np.array(framed_im.convert("RGBA"))
    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)
    a = arr[:, :, 3]

    chroma = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)
    # Keep alpha >= 110 for crisp vector edges
    solid = a >= 110
    is_purple = solid & (chroma > 35) & (r > 100) & (b > 130) & ((r - g) > 30)

    out = np.zeros_like(arr)
    if mode == "logo_app_icon":
        is_white = solid & (~is_purple) & (np.minimum(np.minimum(r, g), b) > 180)
        is_black = solid & (~is_purple) & (~is_white)
        out[is_black] = [0, 0, 0, 255]
        out[is_white] = [255, 255, 255, 255]
        out[is_purple] = [204, 71, 254, 255]
    elif mode == "logo_inverted":
        is_light = solid & (~is_purple)
        out[is_light] = [244, 244, 242, 255]
        out[is_purple] = [204, 71, 254, 255]
    else:
        is_ink = solid & (~is_purple)
        out[is_ink] = [0, 0, 0, 255]
        out[is_purple] = [204, 71, 254, 255]

    Image.fromarray(out, mode="RGBA").save(tmp_path, format="PNG")


def trace_to_svg(png_path: Path, svg_path: Path):
    cfg = vtracer.Config(
        clustering="color-cluster",
        hierarchical="stacked",
        mode="spline",
        filter_speckle=6,
        color_precision=6,
        layer_difference=48,
        corner_threshold=60,
        length_threshold=4.0,
        max_iterations=10,
        splice_threshold=45,
        simplify=True,
        path_precision=2,
        max_colors=3,
        optimize=1,
    )
    vtracer.convert_file(str(png_path), str(svg_path), config=cfg)


def is_purple_hex(hex_color: str) -> bool:
    h = hex_color.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        return False
    try:
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    except ValueError:
        return False
    return (r > 105 and b > 140 and (r - g) > 35 and (b - g) > 45)


def is_dark_hex(hex_color: str) -> bool:
    h = hex_color.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        return False
    try:
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    except ValueError:
        return False
    return max(r, g, b) < 90 and (max(r, g, b) - min(r, g, b)) < 30


def is_light_hex(hex_color: str) -> bool:
    h = hex_color.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        return False
    try:
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    except ValueError:
        return False
    return min(r, g, b) > 220 and (max(r, g, b) - min(r, g, b)) < 25


def theme_svg(svg_path: Path, mode: str):
    """
    Post-process SVG:
      - Ensure clean viewBox, remove fixed pixel width/height or keep responsive viewBox
      - Normalize purple fills to #CC47FE (or var(--accent, #CC47FE) for themed icons/wordmark)
      - For icons & wordmark & marks: map dark ink fills to currentColor
    """
    ET.register_namespace("", "http://www.w3.org/2000/svg")
    tree = ET.parse(svg_path)
    root = tree.getroot()

    w = root.attrib.get("width")
    h = root.attrib.get("height")
    if "viewBox" not in root.attrib and w and h:
        wn = re.sub(r"[^0-9.]", "", w)
        hn = re.sub(r"[^0-9.]", "", h)
        if wn and hn:
            root.attrib["viewBox"] = f"0 0 {wn} {hn}"

    # Remove hard width/height so Tailwind/React size props scale cleanly
    root.attrib.pop("width", None)
    root.attrib.pop("height", None)

    use_current_color = mode in ("icon", "logo_wordmark", "mark")
    if use_current_color:
        root.attrib["fill"] = "currentColor"

    for elem in root.iter():
        if elem is root:
            continue
        fill = elem.attrib.get("fill")
        if fill and fill.startswith("#"):
            if is_purple_hex(fill):
                elem.attrib["fill"] = "var(--accent, #CC47FE)" if use_current_color else "#CC47FE"
            elif use_current_color and is_dark_hex(fill):
                # Inherit currentColor from <svg fill="currentColor">
                elem.attrib.pop("fill", None)
            elif mode == "logo_inverted" and is_light_hex(fill):
                elem.attrib["fill"] = "#F4F4F2"
            elif mode in ("logo_cutout", "logo_app_icon") and is_dark_hex(fill):
                elem.attrib["fill"] = "#000000"
        elif use_current_color and elem.tag.endswith("path") and not fill:
            # Explicit currentColor safety is inherited from root fill="currentColor"
            pass

    tree.write(svg_path, encoding="utf-8", xml_declaration=False)


def run_svgo(svg_paths):
    svgo_bin = ROOT / "node_modules" / ".bin" / ("svgo.cmd" if os.name == "nt" else "svgo")
    if not svgo_bin.exists():
        print("[warn] svgo not found at", svgo_bin)
        return
    # Batch in chunks so Windows command line stays short
    chunk_size = 15
    for i in range(0, len(svg_paths), chunk_size):
        batch = [str(p) for p in svg_paths[i:i + chunk_size]]
        res = subprocess.run([str(svgo_bin), "--quiet", *batch], capture_output=True, text=True)
        if res.returncode != 0:
            print("[warn] svgo batch error:", res.stderr.strip())


# =============================================================================
# STEP 5: FAVICONS, OG IMAGE & WEB MANIFEST
# =============================================================================
def generate_public_icons(app_icon_png: Path, app_icon_svg: Path, primary_logo_png: Path):
    pub = CONFIG["public_dir"]
    pub.mkdir(parents=True, exist_ok=True)

    app_im = Image.open(app_icon_png).convert("RGBA")

    # Trim padding slightly for favicons so the app icon fills browser tabs crisply
    bbox = app_im.getbbox()
    tight_app = app_im.crop(bbox) if bbox else app_im

    # favicon.ico (16, 32, 48)
    ico_base = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
    resized_256 = tight_app.resize((240, 240), Image.Resampling.LANCZOS)
    ico_base.paste(resized_256, (8, 8), resized_256)
    ico_base.save(pub / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])

    # favicon.svg
    (pub / "favicon.svg").write_text(app_icon_svg.read_text(encoding="utf-8"), encoding="utf-8")

    # apple-touch-icon.png (180x180)
    apple_bg = Image.new("RGBA", (180, 180), (244, 244, 242, 255))
    r180 = tight_app.resize((156, 156), Image.Resampling.LANCZOS)
    apple_bg.paste(r180, (12, 12), r180)
    apple_bg.convert("RGB").save(pub / "apple-touch-icon.png", format="PNG")

    # icon-192.png & icon-512.png
    for sz in (192, 512):
        bg = Image.new("RGBA", (sz, sz), (244, 244, 242, 255))
        pad = int(round(sz * 0.08))
        inner = sz - 2 * pad
        r_im = tight_app.resize((inner, inner), Image.Resampling.LANCZOS)
        bg.paste(r_im, (pad, pad), r_im)
        bg.save(pub / f"icon-{sz}.png", format="PNG")

    # og-image.png (1200x630 on #F4F4F2 paper off-white with centered primary logo)
    og = Image.new("RGBA", (1200, 630), (244, 244, 242, 255))
    draw = ImageDraw.Draw(og)
    # Subtle crosshair grid on OG card (kept clear of center logo/text area)
    for gx in range(60, 1200, 80):
        for gy in range(45, 630, 80):
            if 330 <= gx <= 870 and 120 <= gy <= 545:
                continue
            draw.line([(gx - 5, gy), (gx + 5, gy)], fill=(212, 212, 210, 255), width=1)
            draw.line([(gx, gy - 5), (gx, gy + 5)], fill=(212, 212, 210, 255), width=1)
    # Top and bottom accent stripes
    draw.rectangle([0, 0, 1200, 10], fill=(0, 0, 0, 255))
    draw.rectangle([0, 620, 1200, 630], fill=(204, 71, 254, 255))

    prim = Image.open(primary_logo_png).convert("RGBA")
    pb = prim.getbbox()
    if pb:
        prim = prim.crop(pb)
    pw, ph = prim.size
    scale = min(460 / pw, 280 / ph)
    nw, nh = int(round(pw * scale)), int(round(ph * scale))
    prim_resized = prim.resize((nw, nh), Image.Resampling.LANCZOS)
    og.paste(prim_resized, ((1200 - nw) // 2, (630 - nh) // 2 - 24), prim_resized)

    try:
        og_font = ImageFont.truetype("arialbd.ttf", 28)
        og_sub = ImageFont.truetype("arial.ttf", 18)
    except Exception:
        og_font = ImageFont.load_default()
        og_sub = ImageFont.load_default()

    title = "DEXTER P. DIMATAO"
    subtitle = "PC BUILDER  //  HARDWARE TROUBLESHOOTER  //  DEVELOPER"
    tb = draw.textbbox((0, 0), title, font=og_font)
    sb = draw.textbbox((0, 0), subtitle, font=og_sub)
    draw.text(((1200 - (tb[2] - tb[0])) // 2, 470), title, fill=(0, 0, 0, 255), font=og_font)
    draw.text(((1200 - (sb[2] - sb[0])) // 2, 512), subtitle, fill=(100, 100, 100, 255), font=og_sub)
    og.convert("RGB").save(pub / "og-image.png", format="PNG")

    # site.webmanifest
    m = CONFIG["manifest"]
    manifest_data = {
        "name": m["name"],
        "short_name": m["short_name"],
        "start_url": "/",
        "display": "standalone",
        "theme_color": m["theme_color"],
        "background_color": m["background_color"],
        "icons": [
            {"src": "/icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png"},
        ],
    }
    (pub / "site.webmanifest").write_text(json.dumps(manifest_data, indent=2) + "\n", encoding="utf-8")


# =============================================================================
# STEP 7: CONTACT SHEET FOR VISUAL QA
# =============================================================================
def generate_contact_sheet(assets, out_path: Path):
    cell_w, cell_h = 160, 150
    cols = 6
    rows = (len(assets) + cols - 1) // cols
    pad = 16
    sheet_w = cols * cell_w + pad * 2
    sheet_h = rows * cell_h + pad * 2

    sheet = Image.new("RGB", (sheet_w, sheet_h), (235, 235, 233))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype("arial.ttf", 12)
    except Exception:
        font = ImageFont.load_default()

    for idx, item in enumerate(assets):
        r = idx // cols
        c = idx % cols
        x = pad + c * cell_w
        y = pad + r * cell_h

        # Split cell vertically: left half white, right half ink-black to expose any halos
        half_w = (cell_w - 8) // 2
        box_h = cell_h - 32
        draw.rectangle([x + 4, y + 4, x + 4 + half_w, y + 4 + box_h], fill=(255, 255, 255))
        draw.rectangle([x + 4 + half_w, y + 4, x + cell_w - 4, y + 4 + box_h], fill=(0, 0, 0))

        im = Image.open(item["png"]).convert("RGBA")
        # Composite twice: once centered on left white square, once on right black square
        thumb_sz = min(half_w - 10, box_h - 10)
        iw, ih = im.size
        scale = thumb_sz / max(iw, ih)
        tw, th = max(1, int(iw * scale)), max(1, int(ih * scale))
        thumb = im.resize((tw, th), Image.Resampling.LANCZOS)

        lx = x + 4 + (half_w - tw) // 2
        ly = y + 4 + (box_h - th) // 2
        rx = x + 4 + half_w + (half_w - tw) // 2
        sheet.paste(thumb, (lx, ly), thumb)
        sheet.paste(thumb, (rx, ly), thumb)

        draw.rectangle([x + 4, y + 4, x + cell_w - 4, y + 4 + box_h], outline=(160, 160, 160), width=1)
        draw.text((x + 6, y + box_h + 9), item["name"][:22], fill=(20, 20, 20), font=font)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path)


# =============================================================================
# MAIN PIPELINE
# =============================================================================
def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--inspect-only", action="store_true")
    args = parser.parse_args()

    src_path = CONFIG["source_image"]
    if not src_path.exists():
        print(f"ERROR: Source sprite sheet not found: {src_path}")
        sys.exit(1)

    img = Image.open(src_path)
    print(f"Source: {src_path.name} | Format: {img.format} | Mode: {img.mode} | Dimensions: {img.size[0]}x{img.size[1]}")

    rgb_arr = np.array(img.convert("RGB"))
    boxes = detect_items(rgb_arr)
    preview_path = CONFIG["debug_dir"] / "detection-preview.png"
    save_detection_preview(img, boxes, preview_path)
    print(f"Detected items: {len(boxes)} (expected {CONFIG['rows'] * CONFIG['cols']})")
    print(f"Saved detection preview -> {preview_path}")

    if len(boxes) != CONFIG["rows"] * CONFIG["cols"]:
        print("STOPPING: Detected count does not match expected 36 items. Inspect detection-preview.png.")
        sys.exit(2)

    if args.inspect_only:
        return

    exported = []
    svg_paths = []
    asset_lookup = {}

    for b in boxes:
        r_idx, c_idx = b["row"], b["col"]
        folder, name, mode = CONFIG["grid"][r_idx][c_idx]
        x0, y0, x1, y1 = b["x0"], b["y0"], b["x1"], b["y1"]
        # Give a 4px margin around raw bbox so edge AA isn't clipped
        mx0 = max(0, x0 - 4)
        my0 = max(0, y0 - 4)
        mx1 = min(rgb_arr.shape[1], x1 + 5)
        my1 = min(rgb_arr.shape[0], y1 + 5)
        crop_rgb = rgb_arr[my0:my1, mx0:mx1]

        items_to_process = []
        if mode == "mark_split" and CONFIG["split_row1_col6"]:
            top_c, bot_c = split_crosshair_and_hazard(crop_rgb)
            items_to_process.append((folder, "mark-crosshair", "mark", top_c))
            if bot_c is not None:
                items_to_process.append((folder, "mark-hazard-stripe", "mark", bot_c))
        else:
            items_to_process.append((folder, name, mode, crop_rgb))

        for sub_folder, item_name, item_mode, sub_rgb in items_to_process:
            out_dir = ROOT / "src" / "assets" / sub_folder
            out_dir.mkdir(parents=True, exist_ok=True)

            exterior_only = item_mode == "logo_app_icon"
            rgba = remove_white_bg_rgba(sub_rgb, exterior_only=exterior_only)
            if item_mode == "logo_inverted":
                rgba = invert_monochrome_preserve_purple(rgba)

            framed = frame_asset(rgba, item_mode)
            png_path = out_dir / f"{item_name}.png"
            webp_path = out_dir / f"{item_name}.webp"
            svg_path = out_dir / f"{item_name}.svg"

            framed.save(png_path, format="PNG", optimize=True)
            framed.save(webp_path, format="WEBP", quality=90, method=6)
            trace_tmp = out_dir / f".{item_name}.trace.png"
            make_clean_trace_png(framed, item_mode, trace_tmp)
            try:
                trace_to_svg(trace_tmp, svg_path)
            finally:
                trace_tmp.unlink(missing_ok=True)

            svg_paths.append((svg_path, item_mode))
            exported.append({"name": item_name, "png": png_path, "webp": webp_path, "svg": svg_path, "mode": item_mode})
            asset_lookup[item_name] = {"png": png_path, "svg": svg_path}

    # Optimize all SVGs with svgo first, then apply clean currentColor / CSS variable theming
    run_svgo([p for p, _ in svg_paths])
    for svg_p, item_mode in svg_paths:
        theme_svg(svg_p, item_mode)

    # Generate favicons, og-image, and manifest from logo-app-icon & logo-primary
    generate_public_icons(
        asset_lookup["logo-app-icon"]["png"],
        asset_lookup["logo-app-icon"]["svg"],
        asset_lookup["logo-primary"]["png"],
    )

    # Generate contact sheet
    contact_sheet_path = CONFIG["debug_dir"] / "contact-sheet.png"
    generate_contact_sheet(exported, contact_sheet_path)
    print(f"Exported {len(exported)} assets (.png, .webp, .svg)")
    print(f"Generated public/ favicons, og-image.png, site.webmanifest")
    print(f"Saved contact sheet -> {contact_sheet_path}")


if __name__ == "__main__":
    main()
