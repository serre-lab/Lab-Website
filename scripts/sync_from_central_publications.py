#!/usr/bin/env python3
"""
Update lab website publications_by_year.json from central publications_structured.json
Preserves existing PDF paths from the lab website file
"""

import argparse
import json
import subprocess
import sys
from pathlib import Path


def normalize_title(title):
    """Normalize title for matching (strip whitespace, handle special chars)"""
    if not title:
        return ""
    return title.strip().replace('  ', ' ')


def find_publication_by_title(publications_list, target_title):
    """Find a publication in a list by matching normalized title"""
    normalized_target = normalize_title(target_title)
    for pub in publications_list:
        if normalize_title(pub.get('title', '')) == normalized_target:
            return pub
    return None


def publication_key(pub):
    """Match a publication across files. Title alone is not unique."""
    title = normalize_title(pub.get('title', ''))
    url = (pub.get('url') or '').strip().rstrip('/').lower()
    authors = (pub.get('authors') or '').strip().lower()
    return (title, url, authors)


def load_existing_pdf_paths():
    """Load existing PDF paths from lab website file to preserve them"""
    lab_file = Path(__file__).parent.parent / 'src' / 'data' / 'publications_by_year.json'
    
    pdf_paths = {}
    
    if lab_file.exists():
        with open(lab_file, 'r', encoding='utf-8') as f:
            lab_data = json.load(f)
        
        for year, publications in lab_data.items():
            for pub in publications:
                pdf_path = pub.get('pdfPath')
                if pdf_path:
                    pdf_paths[publication_key(pub)] = pdf_path
    
    return pdf_paths


def lab_publication(pub, existing_pdf_paths):
    """Build one lab-website publication record, preserving a known PDF path."""
    title = pub.get('title', '')
    lab_pub = {
        "title": title,
        "authors": pub.get('authors', ''),
        "journal": pub.get('journal', ''),
        "url": pub.get('url', ''),
        "pdfPath": pub.get('pdfPath') or pub.get('pdf_path') or existing_pdf_paths.get(publication_key(pub), '')
    }
    return lab_pub


def load_website_sections():
    """Map publications to website_section from the source of truth."""
    central_file = Path("/Users/tserre/Work/personal/cv/data/publications_central.json")
    if not central_file.exists():
        return {}
    with open(central_file, encoding='utf-8') as f:
        central = json.load(f)
    return {
        publication_key(pub): str(pub.get('website_section') or '').strip()
        for pub in central.get('publications', [])
    }


def website_year(pub):
    """Return a year bucket when the record asks to be listed under that year."""
    section = str(pub.get('website_section') or '').strip()
    if section.isdigit():
        return section
    year = str(pub.get('year') or '').strip()
    return year if year.isdigit() else ''


def convert_to_lab_website_format(central_data, existing_pdf_paths, website_sections=None):
    """Convert central publications_structured.json to lab website format"""

    website_sections = website_sections or {}

    # Keep the committed section order: special sections, then years newest first.
    lab_data = {
        "Work in progress": [],
        "In press": [],
    }

    def place(pub, default_section):
        lab_pub = lab_publication(pub, existing_pdf_paths)
        section_override = website_sections.get(publication_key(pub), '')
        section = section_override if section_override.isdigit() else default_section
        if section not in lab_data:
            lab_data[section] = []
        lab_data[section].append(lab_pub)

    for pub in central_data.get('under_review', []):
        place(pub, "Work in progress")

    for pub in central_data.get('in_press', []):
        place(pub, "In press")

    for pub in central_data.get('peer_reviewed', []):
        year = website_year(pub)
        if year:
            place(pub, year)

    for pub in central_data.get('unpublished_preprints', []):
        year = website_year(pub)
        if year:
            place(pub, year)

    years = sorted((key for key in lab_data if str(key).isdigit()), reverse=True)
    ordered = {
        "Work in progress": lab_data["Work in progress"],
        "In press": lab_data["In press"],
    }
    for year in years:
        if lab_data[year]:
            ordered[year] = lab_data[year]
    if not ordered["Work in progress"]:
        ordered.pop("Work in progress")
    if not ordered["In press"]:
        ordered.pop("In press")
    return ordered


def main():
    """Main function to sync lab website from central file"""
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fetch-pdfs", action="store_true", help="Download missing PDFs; inspect content and accessibility before publishing")
    args = parser.parse_args()
    print("🔄 Syncing lab website publications from central file...\n")
    
    # Load central file
    central_file = Path("/Users/tserre/Work/personal/cv/data/publications_structured.json")
    if not central_file.exists():
        print(f"❌ Error: Central file not found: {central_file}")
        return
    
    with open(central_file, 'r', encoding='utf-8') as f:
        central_data = json.load(f)
    
    print(f"✓ Loaded central file: {central_file}")
    
    # Load existing PDF paths to preserve them
    existing_pdf_paths = load_existing_pdf_paths()
    print(f"✓ Loaded {len(existing_pdf_paths)} existing PDF paths to preserve")
    
    # Convert to lab website format
    lab_data = convert_to_lab_website_format(central_data, existing_pdf_paths, load_website_sections())
    
    # Write to lab website file
    lab_file = Path(__file__).parent.parent / 'src' / 'data' / 'publications_by_year.json'
    lab_file.parent.mkdir(parents=True, exist_ok=True)
    
    with open(lab_file, 'w', encoding='utf-8') as f:
        json.dump(lab_data, f, indent=2, ensure_ascii=False)
    
    print(f"✓ Updated lab website file: {lab_file}")
    
    # Print summary
    print(f"\n📊 Summary:")
    print(f"  - Work in progress: {len(lab_data.get('Work in progress', []))}")
    print(f"  - In press: {len(lab_data.get('In press', []))}")
    
    # Count publications by year (excluding special sections)
    year_counts = {k: len(v) for k, v in lab_data.items() 
                   if k not in ['Work in progress', 'In press'] and v}
    
    if year_counts:
        print(f"  - Years with publications: {len(year_counts)}")
        # Show recent years
        recent_years = sorted([int(y) for y in year_counts.keys() if y.isdigit()], reverse=True)[:5]
        for year in recent_years:
            print(f"    {year}: {year_counts[str(year)]} publications")
    
    print(f"\n✅ Lab website publications synced successfully!")

    # Metadata sync must not silently publish unreviewed or untagged downloads.
    if args.fetch_pdfs:
        fetch_missing_pdfs()

    print(f"\nNext steps:")
    print(f"  1. Review the updated file: {lab_file}")
    print(f"  2. Test the publications page on the lab website")
    print(f"  3. If the website is deployed, rebuild and redeploy")


def fetch_missing_pdfs():
    """Run download_publication_pdfs.py so new pubs get a local PDF."""
    downloader = Path(__file__).parent / "download_publication_pdfs.py"
    if not downloader.exists():
        return
    print("\n🔽 Fetching PDFs for publications missing a local copy...")
    try:
        subprocess.run([sys.executable, str(downloader)], check=False)
    except Exception as e:  # pragma: no cover - best-effort convenience step
        print(f"  ⚠️  PDF download step failed (non-fatal): {e}")


if __name__ == "__main__":
    main()

