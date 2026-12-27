"""Publish only the static entry points from reviewed GitHub commits."""
from concurrent.futures import ThreadPoolExecutor
from html import escape
import json
import os
from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZipFile

root = Path(__file__).resolve().parents[1]
output = root / "dist" / "demos"
manifest = json.loads((root / "src/demos.json").read_text())
public_dirs = {"styles", "scripts", "data", "images", "css", "fonts", "js"}
public_types = {".html", ".js", ".css", ".png", ".svg", ".webp", ".jpg", ".jpeg",
                ".woff", ".woff2", ".ttf", ".eot", ".ico", ".avif"}


def build(project):
    repo, commit = project["repo"], project["commit"]
    slug = project["path"].split("/")[0]
    target = output / slug
    target.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory() as temp:
        work = Path(temp)
        if os.getenv("DEMO_ARCHIVES"):
            archive = Path(os.environ["DEMO_ARCHIVES"]) / (repo + ".zip")
        else:
            archive = work / "source.zip"
            url = f"https://codeload.github.com/rushi-3333/{repo}/zip/{commit}"
            subprocess.run(["curl", "-fsSL", "--retry", "3", "--max-time", "90",
                            "--proto", "=https", url, "-o", archive], check=True)
        with ZipFile(archive) as source:
            if source.comment != commit.encode():
                raise ValueError(f"Unexpected revision for {repo}")
            for entry in source.infolist():
                if entry.is_dir():
                    continue
                path = Path(entry.filename.partition("/")[2])
                if path.is_absolute() or ".." in path.parts or not path.name:
                    raise ValueError("Invalid archive path")
                if project["kind"] == "Static app":
                    if path.suffix.lower() not in public_types:
                        continue
                    if len(path.parts) > 1 and path.parts[0] not in public_dirs:
                        continue
                    dest = target / path
                elif slug == "alumni":
                    if path.parts[0] not in {"src", "demo.html", "tsconfig.json", "vite.config.ts",
                            "package-lock.json", "package.json", "postcss.config.js", "tailwind.config.ts",
                            "tsconfig.app.json", "tsconfig.node.json"} and str(path) != "public/placeholder.svg":
                        continue
                    dest = work / path
                elif str(path) == "demo/index.html":
                    dest = target / "index.html"
                else:
                    continue
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_bytes(source.read(entry))
        if slug == "alumni":
            subprocess.run(["npm", "ci", "--ignore-scripts", "--no-audit", "--no-fund"], cwd=work, check=True)
            subprocess.run(["npm", "run", "build", "--", "--mode", "directory", "--base", "./"],
                           cwd=work, check=True)
            shutil.copytree(work / "dist", target, dirs_exist_ok=True)
            (target / "demo.html").rename(target / "index.html")
        page = output / project["path"]
        if not (page / "index.html" if page.is_dir() else page).is_file():
            raise FileNotFoundError(project["path"])
        print(f"Built {repo} at {commit[:8]}")


def card(project):
    item = {k: escape(v) for k, v in project.items()}
    return """<article><small>{kind}</small><h2><a href="{path}">{name} ↗</a></h2>
    <p>{summary}</p><a class="source" href="https://github.com/rushi-3333/{repo}/tree/{commit}">View source</a></article>""".format(**item)


if __name__ == "__main__":
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(build, manifest))
    template = (root / "scripts/gallery.html").read_text()
    (output / "index.html").write_text(template.replace("<!--cards-->", "\n".join(map(card, manifest))))
