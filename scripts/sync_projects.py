import os
import re
import json
import shutil

def parse_frontmatter(text):
    parts = text.split('---')
    if len(parts) < 3:
        return None
    raw = parts[1]
    data = {}
    current_key = None
    current_sub = None
    current_list = None
    
    for line in raw.split('\n'):
        line_clean = line.rstrip()
        if not line_clean or line_clean.strip().startswith('#'):
            continue
            
        # List item: '  - "item"'
        if line_clean.strip().startswith('- '):
            val = line_clean.strip()[2:].strip().strip('"').strip("'")
            if current_list is not None:
                current_list.append(val)
            continue
            
        # Sub-key: '  key: val'
        if line_clean.startswith('  ') and ':' in line_clean:
            parts_sub = line_clean.strip().split(':', 1)
            k = parts_sub[0].strip()
            v = parts_sub[1].strip().strip('"').strip("'")
            if v == 'true': v = True
            elif v == 'false': v = False
            elif v == '': v = None
            if current_sub is not None:
                current_sub[k] = v
            continue
            
        # Top-level key
        if ':' in line_clean:
            parts_top = line_clean.split(':', 1)
            k = parts_top[0].strip()
            v = parts_top[1].strip()
            if v == '':
                if k in ['techStack', 'architectureHighlights', 'screenshots']:
                    current_list = []
                    data[k] = current_list
                    current_key = k
                    current_sub = None
                else:
                    current_sub = {}
                    data[k] = current_sub
                    current_key = k
                    current_list = None
            else:
                v_clean = v.strip('"').strip("'")
                if v_clean == 'true': v_clean = True
                elif v_clean == 'false': v_clean = False
                data[k] = v_clean
                current_key = k
                current_sub = None
                current_list = None
                
    return data

folder_order = [
    'WebAppStammtisch',
    'Listz',
    'LazyShorts',
    'ColorCheck',
    'TrackDatBaby',
    'SpieletagSystem',
    'Bingo',
    'Binary-Explorer',
    'TwitchTierlistMaker',
]

# Auto-discover any additional repos in C:\Coding with YAML frontmatter in README.md
coding_root = r'C:\Coding'
excluded_folders = set(folder_order) | {'MellowSolutionsHub'}
if os.path.isdir(coding_root):
    for entry in sorted(os.listdir(coding_root)):
        full_dir = os.path.join(coding_root, entry)
        readme_path = os.path.join(full_dir, 'README.md')
        if entry not in excluded_folders and os.path.isdir(full_dir) and os.path.isfile(readme_path):
            with open(readme_path, 'r', encoding='utf-8') as rf:
                if rf.read(4).startswith('---'):
                    folder_order.append(entry)

cat_labels = {
    'extension': 'Chrome Extension',
    'webapp': 'Web App / PWA',
    'tool': 'HTML Tool',
    'automation': 'Automatisierung',
    'other': 'Sonstiges',
}

def _check_icon_visibility(file_path):
    """Warn during sync if a PNG icon has very low average luminance on dark backgrounds."""
    if not file_path.lower().endswith('.png'):
        return
    try:
        from PIL import Image
        with Image.open(file_path).convert('RGBA') as img:
            pixels = [
                (r, g, b)
                for r, g, b, a in img.getdata()
                if a > 40
            ]
            if not pixels:
                return
            avg_lum = sum(0.2126 * r + 0.7152 * g + 0.0722 * b for r, g, b in pixels) / len(pixels)
            if avg_lum < 55:
                print(f"  [WARN] Icon '{os.path.basename(file_path)}' is very dark (avg luminance {avg_lum:.1f}/255) and may have low contrast on dark cards. Consider adding a light variant or setting 'icon:' in README.md.")
    except Exception:
        pass


def resolve_project_icon(folder_path, project_id, frontmatter_icon=None):
    """Find a project icon (explicit frontmatter or auto-discovered), copy it to public/icons/projects, and return its public URL."""
    public_icons_dir = os.path.join(os.path.dirname(__file__), '..', 'public', 'icons', 'projects')
    os.makedirs(public_icons_dir, exist_ok=True)

    # 1. Explicit URL or public path in frontmatter
    if frontmatter_icon:
        if frontmatter_icon.startswith(('http://', 'https://', '/')):
            return frontmatter_icon
        explicit_src = os.path.join(folder_path, frontmatter_icon)
        if os.path.isfile(explicit_src):
            _check_icon_visibility(explicit_src)
            ext = os.path.splitext(explicit_src)[1].lower() or '.png'
            dest_name = f"{project_id}{ext}"
            shutil.copy2(explicit_src, os.path.join(public_icons_dir, dest_name))
            return f"/icons/projects/{dest_name}"

    # 2. Prioritized auto-discovery candidates (light/dark-mode-safe variants first!)
    candidates = [
        # Dedicated light/dark-bg variants first
        os.path.join('public', 'logo-light.svg'),
        os.path.join('public', 'logo-light.png'),
        os.path.join('public', 'icon-light.svg'),
        os.path.join('public', 'icon-light.png'),
        os.path.join('public', 'logo-white.svg'),
        os.path.join('public', 'logo-white.png'),
        os.path.join('apps', 'web', 'public', 'logo-light.svg'),
        os.path.join('apps', 'web', 'public', 'logo-light.png'),
        # App / PWA icons
        os.path.join('public', 'icon-192.png'),
        os.path.join('public', 'icon-512.png'),
        os.path.join('public', 'icon.png'),
        os.path.join('public', 'icon.svg'),
        os.path.join('public', 'logo-mark.svg'),
        os.path.join('public', 'favicon.svg'),
        os.path.join('public', 'favicon.png'),
        os.path.join('public', 'apple-touch-icon.png'),
        os.path.join('public', 'logo-transparent.png'),
        os.path.join('apps', 'web', 'public', 'icon-192.png'),
        os.path.join('apps', 'web', 'public', 'favicon.png'),
        os.path.join('apps', 'web', 'public', 'logo-transparent.png'),
        # Chrome Extension icons
        os.path.join('icons', 'icon128.png'),
        os.path.join('icons', 'icon-128.png'),
        os.path.join('icons', 'logo.svg'),
        os.path.join('icons', 'icon.svg'),
        os.path.join('icons', 'icon48.png'),
        os.path.join('icons', 'icon-48.png'),
        # Root-level fallbacks
        'logo-light.svg',
        'logo-light.png',
        'icon-512.png',
        'icon-192.png',
        'icon.png',
        'icon.svg',
        'logo.svg',
        'logo.png',
    ]

    for rel in candidates:
        src_path = os.path.join(folder_path, rel)
        if os.path.isfile(src_path):
            _check_icon_visibility(src_path)
            ext = os.path.splitext(src_path)[1].lower() or '.png'
            dest_name = f"{project_id}{ext}"
            shutil.copy2(src_path, os.path.join(public_icons_dir, dest_name))
            return f"/icons/projects/{dest_name}"

    return None

flagship_json_path = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'flagship.json')
if os.path.isfile(flagship_json_path):
    with open(flagship_json_path, 'r', encoding='utf-8') as ff:
        featured_ids = set(json.load(ff))
else:
    featured_ids = {'kiniffler-stammtisch-app', 'listz', 'lazyshorts'}

projects = []

for folder in folder_order:
    path = os.path.join(r'C:\Coding', folder, 'README.md')
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8') as f:
            d = parse_frontmatter(f.read())
            if d:
                # Clean up title
                if 'title' in d:
                    d['title'] = d['title'].replace('\ufffd', '—')
                d['categoryLabel'] = cat_labels.get(d.get('category'), 'Web App')
                d['featured'] = d.get('id') in featured_ids
                
                # Format links
                raw_links = d.get('links', {})
                clean_links = {}
                if raw_links.get('chromeWebStore'): clean_links['chromeWebStore'] = raw_links['chromeWebStore']
                if raw_links.get('demoUrl'): clean_links['demoUrl'] = raw_links['demoUrl']
                if raw_links.get('githubUrl'): clean_links['githubUrl'] = raw_links['githubUrl']
                if raw_links.get('docsUrl'): clean_links['docsUrl'] = raw_links['docsUrl']
                d['links'] = clean_links
                
                # Sandbox
                raw_sandbox = d.get('sandbox', {})
                if raw_sandbox.get('enabled') and raw_sandbox.get('embedUrl'):
                    d['sandboxPreview'] = {
                        'enabled': True,
                        'embedUrl': raw_sandbox['embedUrl'],
                        'description': raw_sandbox.get('notes') or f"Interactive sandbox preview of {d['title']}."
                    }
                else:
                    d['sandboxPreview'] = {
                        'enabled': False
                    }
                if 'sandbox' in d:
                    del d['sandbox']

                # Icon: explicit frontmatter or auto-discovered from project repo
                project_folder = os.path.join(r'C:\Coding', folder)
                resolved_icon = resolve_project_icon(
                    project_folder,
                    d.get('id', folder.lower()),
                    d.get('icon'),
                )
                if resolved_icon:
                    d['icon'] = resolved_icon
                elif 'icon' in d:
                    del d['icon']

                projects.append(d)

# Add Mellow Solutions Hub itself as the 8th project
hub_project = {
    "id": "mellow-solutions-hub",
    "title": "Mellow Solutions Hub",
    "tagline": "Curated portfolio & product showcase for developer utilities, Chrome extensions, and web applications.",
    "icon": "/icon-192.png",
    "category": "webapp",
    "categoryLabel": "Fullstack Web App",
    "status": "production",
    "statusLabel": "Live Platform",
    "featured": False,
    "badge": "Portfolio & Hub",
    "problemStatement": "Developer portfolios often suffer from fragmented repositories, buried live demos, and a lack of architectural depth required for technical evaluations.",
    "technicalSolution": "A performance-tuned Next.js 15 web platform featuring viewport-snapping stages, instant client-side catalog filtering, and structured markdown ingestion.",
    "techStack": [
        "Next.js 15 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Lucide Icons",
        "Zod"
    ],
    "architectureHighlights": [
        "3-stage viewport snapping engine with zero-jitter catalog pinning",
        "Bilingual dictionary architecture with instant EN/DE switching",
        "Strict Zod-validated data pipeline for project case studies and live sandbox embeds",
        "Dark Swiss-precision aesthetic with high-resolution 2D vector branding"
    ],
    "links": {
        "githubUrl": "https://github.com/Mello2110/mellow-solutions-hub",
        "demoUrl": "https://mellow-solutions-hub.vercel.app"
    },
    "sandboxPreview": {
        "enabled": True,
        "embedUrl": "https://mellow-solutions-hub.vercel.app",
        "description": "Interactive live preview of the Mellow Solutions Hub platform."
    },
    "stats": {
        "version": "v1.0.0",
        "releaseDate": "2026"
    }
}
projects.append(hub_project)

# Generate src/data/projects.ts
ts_content = '''import { Project, CategoryMeta } from "@/types/project";

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "all",
    label: "Alle Produkte",
    description: "Komplettübersicht aller Extensions, Web-Applikationen und Entwickler-Tools.",
    iconName: "LayoutGrid",
  },
  {
    id: "extension",
    label: "Extensions",
    description: "Browser-Erweiterungen für Google Chrome & Chromium mit Fokus auf Manifest V3, Performance und Datenschutz.",
    iconName: "Puzzle",
  },
  {
    id: "webapp",
    label: "Web Apps",
    description: "Vollwertige moderne Webanwendungen mit reaktiven Benutzeroberflächen und Cloud-Anbindung.",
    iconName: "Globe",
  },
  {
    id: "tool",
    label: "HTML Tools",
    description: "Leichtgewichtige, clientseitige Helferwerkzeuge für Browser, Canvas und Produktivität.",
    iconName: "Wrench",
  },
  {
    id: "automation",
    label: "Automatisierung",
    description: "CLI-Skripte, Hintergrundprozesse und API-Integrationen zur Workflow-Optimierung.",
    iconName: "Cpu",
  },
  {
    id: "other",
    label: "Sonstige & Experimente",
    description: "Bibliotheken, APIs, Templates, Daten-Pipelines und experimentelle Utilities.",
    iconName: "Package",
  },
];

export const INITIAL_PROJECTS: Project[] = ''' + json.dumps(projects, indent=2, ensure_ascii=False) + ';\n'

with open(r'C:\Coding\MellowSolutionsHub\src\data\projects.ts', 'w', encoding='utf-8') as f:
    f.write(ts_content)

print(f"Generated src/data/projects.ts with {len(projects)} REAL projects! Zero mock data.")
for p in projects:
    print(f"[{'FEATURED' if p.get('featured') else 'CATALOG '}] {p['id']}: {p['title']} ({p['categoryLabel']})")
