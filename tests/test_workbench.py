"""The workbench page: self-contained, complete, and consistent with the Python arithmetic."""
import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

from syncstress import design, workbench

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "src" / "syncstress" / "assets"
NODE = shutil.which("node")
PAGE_SCRIPTS = workbench.scripts()


def _page_js(include_calc: bool = False) -> dict[str, str]:
    return {p.name: p.read_text() for p in PAGE_SCRIPTS if include_calc or p.name != "calc.js"}


def test_markdown_subset():
    html = workbench.markdown_to_html(
        "# Title\n\nA **bold** claim [C-LAN-01] with `code`.\n\n<!-- generated:x -->\n| a | b |\n|---|---|\n| 1 | 2 |\n<!-- /generated -->\n\n"
        "1. one\n2. two\n   continued\n\n- x\n\n> quoted\n\n```\nraw <tag>\n```\n"
    )
    assert "<h1>Title</h1>" in html
    assert 'data-claim="C-LAN-01" aria-label="Read the evidence for C-LAN-01">C-LAN-01</button>' in html
    assert "<strong>bold</strong>" in html and "<code>code</code>" in html
    assert "<th>a</th>" in html and "<td>2</td>" in html
    assert "<ol><li>one</li><li>two continued</li></ol>" in html
    assert "<ul><li>x</li></ul>" in html and "<blockquote>quoted</blockquote>" in html
    assert "raw &lt;tag&gt;" in html and "generated" not in html


def test_markdown_escapes_html_in_prose():
    assert "<script>" not in workbench.markdown_to_html("a <script>alert(1)</script> b")


@pytest.fixture(scope="module")
def page(tmp_path_factory):
    out = workbench.build(tmp_path_factory.mktemp("wb") / "index.html")
    return out.read_text()


def _data(page: str) -> dict:
    raw = re.search(r'<script type="application/json" id="data">(.*?)</script>', page, re.S).group(1)
    return json.loads(raw.replace("<\\/", "</"))


def test_page_is_self_contained(page):
    assert not re.search(r'<(script|img|link|iframe)[^>]+(src|href)="https?://', page)
    assert "@import" not in page and "fetch(" not in page and "XMLHttpRequest" not in page
    assert "__DATA__" not in page and "/*__" not in page and "<!--__" not in page


def test_page_loads_every_script_once_in_order(page):
    """The formulas, then the kit, then every figure file by name, then the views that place the figures."""
    names = [p.name for p in PAGE_SCRIPTS]
    assert names[:2] == ["calc.js", "kit.js"] and names[-1] == "views.js"
    assert names[2:-1] == sorted(n for n in names if n.startswith("fig_")) and len(names) > 3
    loaded = re.findall(r"<script>/\* (\S+\.js) \*/", page)
    assert loaded == names


def test_page_says_the_data_are_synthetic(page):
    assert "Simulations use synthetic data only." in page


def test_page_carries_every_claim_source_and_check(page):
    data = _data(page)
    claims = json.loads((ROOT / "evidence" / "claims.json").read_text())
    assert [c["id"] for c in data["claims"]] == [c["id"] for c in claims]
    for c in claims:
        for source in c.get("sources", []):
            assert source in data["sources"]
        if c["kind"] == "finding":
            assert data["log"][c["id"]]["status"] == "match"
    assert all(v["status"] == "match" for v in data["published"]["values"])


def test_every_citation_button_in_the_page_points_to_a_claim(page):
    """Any claim id quoted in a page script is a citation, as is every cite button in the documents."""
    data = _data(page)
    known = {c["id"] for c in data["claims"]}
    in_docs = set(re.findall(r'data-claim=\\?"(C-[A-Z0-9-]+)', json.dumps(data["docs"])))
    in_js = {cid for js in _page_js().values() for cid in re.findall(r"[\"'`](C-[A-Z]+-[A-Z0-9-]+)[\"'`]", js)}
    dag = {c for e in data["dag"]["edges"] for c in e["claims"]}
    assert in_docs and in_js
    assert (in_docs | in_js | dag) <= known, sorted((in_docs | in_js | dag) - known)


@pytest.mark.skipif(NODE is None, reason="node is not installed")
@pytest.mark.parametrize("name", [p.name for p in PAGE_SCRIPTS])
def test_scripts_parse(name):
    subprocess.run([NODE, "--check", str(ASSETS / name)], check=True)


# Conventional levels a script may write as a percentage: the residual-variance bound, the nominal test level,
# the planning power targets, the confidence levels, and full width. Anything else is a result and must come from DATA.
CONVENTIONAL_PERCENTAGES = {"1", "5", "50", "80", "90", "95", "100"}


@pytest.mark.parametrize("name", [n for n in _page_js()])
def test_no_page_script_types_a_result(name):
    """Rule: in every page script except calc.js, a number written directly before a % sign is a typed result unless it
    is one of the conventional levels above. Modulo is written with spaces (`i % 2`), so it never matches."""
    typed = [m for m in re.findall(r"(?<![\w.])(\d+(?:\.\d+)?)%", _page_js()[name]) if m not in CONVENTIONAL_PERCENTAGES]
    assert not typed, f"{name} types these percentages instead of reading them from DATA: {typed}"


@pytest.mark.skipif(NODE is None, reason="node is not installed")
def test_browser_calculator_agrees_with_python():
    script = """
    const c = require(process.argv[1]);
    const out = [];
    for (const T of [12, 40, 120, 481]) out.push(c.slopeReliability(T, 0.09, 0.7, 0.55), c.scoreReliability(T, 0.09, 0.7, 0.55));
    for (const v of [[24, 0.05, 1.0, 0.4], [6, 0.2, 0.5, 0.9], [4, 0.09, 0.7, 0.55]]) out.push(c.scoreReliability(...v));
    for (const t of [0.3, 0.5, 0.8]) out.push(c.epochsForReliability(t, 0.09, 0.7, 0.55));
    for (const [n, r] of [[115, 0.105], [450, 0.6], [90, 0.15]]) { const se = c.interactionSe(n, r, 0.04); out.push(se, c.power(0.15, se)); }
    for (const [e, r] of [[0.15, 0.105], [0.15, 0.5], [0.1, 0.61], [0.25, 0.9]]) out.push(c.nForPower(e, r), c.nForPower(e, r, 0.8, 0.05, 0.04));
    for (const [e, se] of [[-0.15, 0.166], [-0.5, 0.166], [0.05, 0.3]]) { const r = c.retrodesign(e, se); out.push(r.power, r.wrongSign, r.exaggeration); }
    console.log(JSON.stringify(out));
    """
    got = json.loads(subprocess.run([NODE, "-e", script, str(ASSETS / "calc.js")], capture_output=True, text=True, check=True).stdout)
    want = []
    for T in (12, 40, 120, 481):
        want += [design.slope_reliability(T, 0.09, 0.7, 0.55), design.score_reliability(T, 0.09, 0.7, 0.55)]
    want += [design.score_reliability(*v) for v in ((24, 0.05, 1.0, 0.4), (6, 0.2, 0.5, 0.9), (4, 0.09, 0.7, 0.55))]
    want += [design.epochs_for_reliability(t, 0.09, 0.7, 0.55) for t in (0.3, 0.5, 0.8)]
    for n, r in ((115, 0.105), (450, 0.6), (90, 0.15)):
        se = design.interaction_se(n, r, 0.04)
        want += [se, design.power(0.15, se)]
    for e, r in ((0.15, 0.105), (0.15, 0.5), (0.1, 0.61), (0.25, 0.9)):
        want += [design.n_for_power(e, r), design.n_for_power(e, r, other_r2=0.04)]
    for e, se in ((-0.15, 0.166), (-0.5, 0.166), (0.05, 0.3)):
        r = design.retrodesign(e, se)
        want += [r.power, r.wrong_sign, r.exaggeration]
    assert got == pytest.approx(want, rel=2e-5, abs=2e-6)


def test_the_page_uses_one_definition_of_reliability():
    """Power on the page must come from the score reliability, as in the Python package."""
    scripts = _page_js()
    assert any("C.scoreReliability(" in js for js in scripts.values())
    assert not [name for name, js in scripts.items() if "C.slopeReliability(" in js]


def test_the_page_uses_the_audits_constants(page):
    """The calculator reads its residual variance and planning variances from DATA, which holds the audit's own values."""
    from syncstress.audit import OTHER_R2, PLANNING
    from syncstress.simulate import REFUTATION_BOUND

    constants = _data(page)["constants"]
    assert constants["other_r2"] == OTHER_R2
    assert constants["planning"] == PLANNING
    assert constants["refutation_bound"] == REFUTATION_BOUND


def test_the_page_designs_are_the_scenarios(page):
    from syncstress.scenarios import PROPOSED, PUBLISHED

    designs = _data(page)["designs"]
    for name, params in (("published", PUBLISHED), ("proposed", PROPOSED)):
        assert designs[name] == {
            "n_dyads": params.n_dyads, "n_epochs": params.n_epochs, "attrition_rate": params.attrition_rate,
            "epoch_seconds": workbench.EPOCH_SECONDS,
        }


def test_the_page_carries_the_example_cohort_and_first_stage_check(page):
    import csv

    data = _data(page)
    dyads = data["example"]["dyads"]
    with (ROOT / "examples" / "SYNTHETIC_dyads.csv").open(newline="") as f:
        rows = list(csv.DictReader(f))
    with (ROOT / "examples" / "SYNTHETIC_epochs.csv").open(newline="") as f:
        first = [r for r in csv.DictReader(f) if r["dyad_id"] == rows[0]["dyad_id"]]
    assert [d["id"] for d in dyads] == [r["dyad_id"] for r in rows]
    assert dyads[0]["mother"] == [float(r["mother_rsa"]) for r in sorted(first, key=lambda r: int(r["epoch"]))]
    assert all(len(d["mother"]) == len(d["infant"]) == data["designs"]["published"]["n_epochs"] for d in dyads)
    missing = [d for d in dyads if d["outcome"] is None]
    assert len(missing) == sum(1 for r in rows if not r["child_internalizing"])
    assert data["first_stage_error_check"] == json.loads((ROOT / "results" / "first_stage_error_check.json").read_text())


def test_the_page_data_is_strict_json_even_when_a_result_is_missing():
    """A rate that could not be computed is NaN in Python. A browser's JSON.parse rejects NaN and the page would be blank."""
    from syncstress import workbench

    cleaned = workbench._finite({"a": float("nan"), "b": [1.0, float("inf"), {"c": -float("inf"), "d": 2}], "e": "NaN"})
    assert cleaned == {"a": None, "b": [1.0, None, {"c": None, "d": 2}], "e": "NaN"}
    json.dumps(cleaned, allow_nan=False)


def test_reading_guides_and_source_links(page):
    data = _data(page)
    assert set(data["docs"]) == {p.stem for p in (ROOT / "docs").glob("*.md")}
    for name, doc in data["docs"].items():
        assert doc["title"] and "<h2>" in doc["html"], name
        original = (ROOT / "docs" / f"{name}.md").read_text()
        assert doc["html"] != workbench.markdown_to_html(original)
        for claim in re.findall(r"\[(C-[A-Z0-9-]+)\]", original):
            assert f'data-claim="{claim}"' in doc["html"], (name, claim)
    assert "https://github.com/samuelkahessay/sync-stress" in page
    assert "github.com/samuelkahessay/syncstress" not in page


def test_student_copy_preserves_records_and_citations(page):
    data = _data(page)
    for filename, fields in (("claims", {"statement", "uncertainty", "basis"}),
                             ("sources", {"design", "sample", "limitations"})):
        originals = json.loads((ROOT / "evidence" / f"{filename}.json").read_text())
        shown = data[filename] if filename == "sources" else {c["id"]: c for c in data["claims"]}
        assert set(shown) == {item["id"] for item in originals}
        for record in originals:
            current = shown[record["id"]]
            assert current.keys() == record.keys()
            for key, value in record.items():
                if key in fields:
                    assert current[key] or not value
                else:
                    assert current[key] == value
    dag = json.loads((ROOT / "evidence" / "dag.json").read_text())
    for before, after in zip(dag["nodes"], data["dag"]["nodes"], strict=True):
        for key in ("id", "col", "row"):
            assert before[key] == after[key]
        assert after["indirect"] == bool(re.search(r"latent|unmeasured", before["status"]))
    for before, after in zip(dag["edges"], data["dag"]["edges"], strict=True):
        assert {**before, "note": after["note"]} == after


def test_student_copy_preserves_numbers(page):
    data = _data(page)
    values = json.loads((ROOT / "evidence" / "published_values.json").read_text())["values"]
    for before, after in zip(values, data["published"]["values"], strict=True):
        assert after["label"] and "_" not in after["label"]
        assert {k: after[k] for k in before} == before
    audit = json.loads((ROOT / "results" / "published_audit.json").read_text())
    assert audit["derived"] == data["audit"]["derived"]
    for before, after in zip(audit["checks"], data["audit"]["checks"], strict=True):
        assert (after["value"], after["status"]) == (before["value"], before["status"])
    for sc in data["scenarios"]:
        before = json.loads((ROOT / "results" / "scenarios" / f"{sc['key']}.json").read_text(),
                            parse_constant=lambda _: None)
        assert sc["question"] and sc["title"]
        assert sc == {**before, "question": sc["question"], "title": sc["title"]}


def test_reading_guide_tables_match_simulations(page):
    data = _data(page)
    scenarios = {s["key"]: s for s in data["scenarios"]}
    expected = []
    for key in ("published_null", "published_signal", "published_as_reported", "proposed_null", "proposed_signal"):
        methods = scenarios[key]["methods"]
        expected.append([methods[m]["reject"] for m in ("naive_two_stage", "latent_joint", "calibrated_two_stage")])
    for key in ("published_null", "published_hidden_moderator_small", "published_hidden_moderator",
                "published_hidden_moderator_large"):
        sc = scenarios[key]
        expected.append([sc["methods"]["latent_joint"]["reject"], sc["latent_joint_test_variants"]["p_lrt"],
                         sc["methods"]["calibrated_two_stage"]["reject"]])
    for key in ("proposed_null", "proposed_primary_signal"):
        decision = scenarios[key]["decision"]
        expected.append([decision[k] for k in ("condition_1_primary_negative_and_significant", "supported",
                                              "refuted", "neither_supported_nor_refuted")])
    rows = re.findall(r"<tr><td>.*?</tr>", data["docs"]["results"]["html"])
    for row, rates in zip(rows, expected, strict=True):
        assert re.findall(r"[\d.]+%", row) == [f"{r['rate']:.1%}" for r in rates], row
