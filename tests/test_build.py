import json, os, shutil, subprocess, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent

def test_home_pl_lang(page, site_url):
    page.goto(site_url + "/")
    assert page.get_attribute("html", "lang") == "pl"

def test_home_en_lang(page, site_url):
    page.goto(site_url + "/en/")
    assert page.get_attribute("html", "lang") == "en"

def test_lang_switch_href(page, site_url):
    page.goto(site_url + "/")
    assert page.get_attribute(".lang", "href") == "/en/"
    page.goto(site_url + "/en/")
    assert page.get_attribute(".lang", "href") == "/"

def test_missing_key_fails(tmp_path):
    content = tmp_path / "content"
    shutil.copytree(ROOT / "content", content)
    site = json.loads((content / "site.json").read_text())
    del site["en"]["nav"]["contact"]
    (content / "site.json").write_text(json.dumps(site))
    r = subprocess.run(["node", "src/build.mjs"], cwd=ROOT, capture_output=True, text=True,
                       env={**os.environ, "CONTENT_DIR": str(content), "OUT_DIR": str(tmp_path / "out")})
    assert r.returncode != 0
    assert "Missing translation: en.nav.contact" in r.stderr

def test_theme_defaults_light_and_toggles(page, site_url):
    # Redesign (Dec 2026): light paper is the default, dark stays one click away and is remembered.
    page.goto(site_url + "/")
    assert page.get_attribute("html", "data-theme") == "light"
    page.click(".theme-toggle")
    assert page.get_attribute("html", "data-theme") == "dark"
    page.reload()
    assert page.get_attribute("html", "data-theme") == "dark"

def test_hero_name_two_lines_fits(page, site_url):
    for w in (375, 768, 1440):
        page.set_viewport_size({"width": w, "height": 900})
        page.goto(site_url + "/")
        page.wait_for_timeout(150)
        assert page.locator("#hero-title").count() == 1
        assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth"), w
        over = page.evaluate("[...document.querySelectorAll('#hero-title')].some(e => e.scrollWidth > e.clientWidth + 1)")
        assert not over, w
