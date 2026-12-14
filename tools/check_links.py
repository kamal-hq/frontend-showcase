"""Verify every project manifest path, study note path, and local asset reference in frontend-showcase."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT / "web" / "public"
PROJECTS_JSON = ROOT / "web" / "src" / "data" / "projects.json"
KNOWN_GAPS_FILE = Path(__file__).resolve().parent / "known_gaps.json"

REQUIRED_NOTES = [
    "html-elements-cheat-sheet.txt",
    "html-attributes-cheat-sheet.txt",
    "css-cheat-sheet.txt",
    "css-properties-cheat-sheet.txt",
    "css-notes.txt",
    "javascript-notes.txt",
    "js-cheat-sheet.txt",
    "html-css-js-python-cheat-sheet.txt",
    "boilerplate-and-links.txt",
    "boilerplate-website/index-Boiler.html",
]

REF_RE = re.compile(
    r"""(?:src|href)\s*=\s*["']([^"']+)["']|url\(\s*["']?([^"')]+)["']?\s*\)""",
    re.IGNORECASE,
)

SKIP_PREFIXES = ("http://", "https://", "data:", "#", "mailto:", "//", "tel:", "javascript:")


def load_manifest() -> list[dict]:
    return json.loads(PROJECTS_JSON.read_text(encoding="utf-8"))


def load_known_gaps() -> set[tuple[str, str]]:
    if not KNOWN_GAPS_FILE.is_file():
        return set()
    data = json.loads(KNOWN_GAPS_FILE.read_text(encoding="utf-8"))
    return {(item["file"], item["ref"]) for item in data}


def _is_migrated_assets_ref(ref: str) -> bool:
    """Guard against baselining broken rewritten assets/ refs (except original mega-project paths)."""
    normalized = ref.replace("\\", "/")
    if normalized.startswith(("assets/courses/", "assets/logo/", "assets/notes/", "../assets/logo/")):
        return False
    return normalized.startswith(("assets/", "../assets/"))


def _exact_case_exists(base_dir: Path, rel_ref: str) -> bool:
    """Verify each path segment matches exact filesystem casing (catches Windows/Linux mismatches)."""
    cur = base_dir.resolve()
    for part in Path(rel_ref).parts:
        if part in (".", ""):
            continue
        if part == "..":
            cur = cur.parent
            continue
        if not cur.is_dir():
            return False
        names = {child.name for child in cur.iterdir()}
        if part not in names:
            return False
        cur = cur / part
    return cur.exists()


def scan_missing_refs() -> tuple[list[str], list[str], list[tuple[str, str]], list[tuple[str, str]], int]:
    manifest = load_manifest()
    missing_entries = []
    for item in manifest:
        rel = item["path"].lstrip("/")
        if not _exact_case_exists(PUBLIC_DIR, rel):
            missing_entries.append(item["path"])

    missing_notes = []
    for note_rel in REQUIRED_NOTES:
        if not _exact_case_exists(PUBLIC_DIR / "notes", note_rel):
            missing_notes.append(f"/notes/{note_rel}")

    all_missing: list[tuple[str, str]] = []
    case_mismatches: list[tuple[str, str]] = []
    projects_root = PUBLIC_DIR / "projects"
    for file_path in sorted(projects_root.rglob("*")):
        if not file_path.is_file() or file_path.suffix.lower() not in {".html", ".css", ".js"}:
            continue
        text = file_path.read_text(encoding="utf-8", errors="surrogateescape")
        rel_file = file_path.relative_to(PUBLIC_DIR).as_posix()

        for match in REF_RE.finditer(text):
            ref = (match.group(1) or match.group(2) or "").strip()
            if not ref or ref.startswith(SKIP_PREFIXES) or "${" in ref:
                continue
            ref_clean = ref.split("#")[0].split("?")[0]
            if not ref_clean:
                continue
            target = (file_path.parent / ref_clean).resolve()
            if not target.exists():
                all_missing.append((rel_file, ref))
            elif not _exact_case_exists(file_path.parent, ref_clean):
                case_mismatches.append((rel_file, ref))

    return missing_entries, missing_notes, all_missing, case_mismatches, len(manifest)


def main() -> int:
    parser = argparse.ArgumentParser(description="Check frontend-showcase manifest, notes, and asset links.")
    parser.add_argument("--write-baseline", action="store_true", help="Write current missing refs to tools/known_gaps.json.")
    parser.add_argument("--verbose", action="store_true", help="Print each baselined known gap.")
    args = parser.parse_args()

    missing_entries, missing_notes, all_missing, case_mismatches, manifest_count = scan_missing_refs()

    if args.write_baseline:
        disallowed = [(f, r) for f, r in all_missing if _is_migrated_assets_ref(r)]
        if disallowed:
            print("Refusing to baseline migrated assets/ refs:", disallowed, file=sys.stderr)
            return 1
        baseline = [{"file": f, "ref": r} for f, r in all_missing]
        KNOWN_GAPS_FILE.write_text(json.dumps(baseline, indent=2) + "\n", encoding="utf-8")
        print(f"Wrote {len(baseline)} entries to {KNOWN_GAPS_FILE}")
        return 0

    known_gaps = load_known_gaps()
    known_hits: list[tuple[str, str]] = []
    unexpected: list[tuple[str, str]] = []

    for pair in all_missing:
        if pair in known_gaps and not _is_migrated_assets_ref(pair[1]):
            known_hits.append(pair)
        else:
            unexpected.append(pair)

    print(f"Manifest entries checked: {manifest_count}")
    print(f"Missing manifest paths: {len(missing_entries)}")
    for p in missing_entries:
        print("  MISSING ENTRY:", p)

    print(f"Missing study notes: {len(missing_notes)}")
    for n in missing_notes:
        print("  MISSING NOTE:", n)

    print(f"Known legacy gaps: {len(known_hits)}")
    if args.verbose:
        for f, r in known_hits:
            print(f"  KNOWN GAP: {f} -> {r}")

    print(f"Unexpected missing asset refs: {len(unexpected)}")
    for f, r in unexpected:
        print(f"  BROKEN: {f} -> {r}")

    print(f"Case mismatches: {len(case_mismatches)}")
    for f, r in case_mismatches:
        print(f"  CASE MISMATCH: {f} -> {r}")

    if missing_entries or missing_notes or unexpected or case_mismatches:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
