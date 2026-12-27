// The page: the tab shell, the gallery route and the seven views. Figures come from the registry (fig_*.js).
(function () {
  "use strict";
  const { DATA, C, h, s, pct, num, int, cite } = WB;
  const view = document.getElementById("view");
  const PUB = DATA.designs.published, PRO = DATA.designs.proposed, PLAN = DATA.constants.planning;
  const minutesOf = (epochs, design) => (epochs * design.epoch_seconds) / 60;

  // Document HTML is built by workbench.py from the repository's Markdown, with every text run escaped there.
  function docHtml(markup) {
    const el = h("div", { class: "doc" });
    el.innerHTML = markup;
    return el;
  }
  function tile(label, value, note) {
    return h("div", { class: "tile" }, h("div", { class: "tile-label" }, label), h("div", { class: "tile-value" }, value), h("div", { class: "tile-note" }, note));
  }
  function goto(tab, label) {
    return h("button", { class: "linkbtn", type: "button", onclick: () => {
      select(tab);
      view.focus({ preventScroll: true });
    } }, label);
  }

  // A registered figure, numbered when it sits in the overview's sequence.
  function fig(name, opts, number) {
    const el = WB.fig(name, opts || {});
    const meta = el.querySelector(".fig-meta");
    if (number != null && meta) meta.prepend(h("span", { class: "fig-num" }, `Figure ${number}`));
    return el;
  }
  // One step of the overview: a heading and a paragraph in the reading column, then the figure at full width.
  function step(title, text, figure) {
    return h("section", { class: "step" }, h("div", { class: "reading" }, h("h2", {}, title), h("p", { class: "prose" }, text)), figure);
  }

  // ---------------------------------------------------------------- overview
  function overview() {
    const scenario = WB.scenario;
    const findings = DATA.claims.filter((c) => c.kind === "finding");
    const matched = findings.filter((c) => DATA.log[c.id] && DATA.log[c.id].status === "match").length;
    const pv = DATA.published.values, pvOk = pv.filter((v) => v.status === "match").length;
    const cohorts = DATA.scenarios.reduce((a, x) => a + x.replicates + ((x.permutation || {}).replicates || 0), 0) + DATA.grid.cells.reduce((a, x) => a + x.replicates, 0);
    const d = DATA.audit ? DATA.audit.derived : null;
    const sig = scenario("published_signal"), hid = scenario("published_hidden_moderator"), prop = scenario("proposed_signal");
    const lrt = hid && hid.latent_joint_test_variants && hid.latent_joint_test_variants.p_lrt ? hid.latent_joint_test_variants.p_lrt.rate : null;
    const chk = DATA.optimizer_check ? DATA.optimizer_check.total : null;
    const steps = [
      step("What counts as moving together?",
        [`Lan and colleagues divided three minutes of play into ${int(PUB.n_epochs)} time windows of ${PUB.epoch_seconds} seconds each. Compare the two lines below. When the mother's RSA rises, does the baby's tend to rise too? The researchers used the slope of a line to give each pair a synchrony score. A steeper upward slope means a larger rise in the baby's RSA for the same rise in the mother's. `, cite("C-LAN-02")],
        fig("dyad-trace", {}, 1)),
      step("What did the study find?",
        ["When their babies were six months old, mothers reported their own symptoms of depression. When the children turned two, mothers rated their emotional difficulties, such as anxiety or withdrawal. Researchers call these internalizing problems. The link between the two scores was weaker in pairs with higher synchrony. ",
          cite("C-LAN-01"), " ", cite("C-LAN-07"),
          " Researchers call a change in the strength of a link an interaction. Here, one possible explanation is that synchrony helps protect children. We call this idea buffering. ", goto("published", "Explore the study results")],
        fig("published-fan", {}, 2)),
      d ? step("Would a longer recording help?",
        [`A baby might look away just as the recording starts. With so few time windows, a brief change can shift a pair's score. Reliability tells us how much of the variation in scores reflects differences between pairs. Our estimate is ${d.reliability_score.toFixed(2)} on a scale of 0 to 1. Other reasonable assumptions give ${d.reliability_range[0].toFixed(2)} to ${d.reliability_range[1].toFixed(2)}. The paper did not measure this directly. Try extending the recording to about ${Math.round(minutesOf(d.epochs_for_half, PUB))} minutes. `, cite("C-AUD-03")],
        fig("reliability-cloud", {}, 3)) : null,
      sig && prop ? step("How often would we spot a real pattern?",
        [`In a simulation, we can choose the answer in advance. We set a modest buffering effect of ${num(sig.target_interaction)} on a common scale. The minus sign means the link weakens as synchrony increases. We count a result as statistically significant when it passes a test for how surprising it would be if the interaction were zero. The joint model estimates synchrony and the child's score together. We simulated the published design with ${int(sig.params.n_dyads)} pairs and ${num(minutesOf(sig.params.n_epochs, PUB), 0)} minutes of play. Our version of the model found a significant interaction in ${pct(sig.methods.latent_joint.reject.rate, 1)} of those studies. Among those results, ${pct(sig.methods.latent_joint.wrong_sign.rate)} pointed in the wrong direction. `, goto("stress", "Compare the simulations")],
        fig("cohort-rain", { scenario: "published_signal", compare: "proposed_signal", method: "latent_joint", controls: true }, 4)) : null,
      hid ? step("Could something else explain the pattern?",
        [`We kept the same study design but gave a hidden factor an interaction of ${num(hid.params.effect_hidden_moderator_interaction)}. In this example, the hidden factor weakens the link between the scores. Synchrony plays no part. Even so, the main test in the joint model flagged synchrony in ${pct(hid.methods.latent_joint.reject.rate, 1)} of simulated studies. A test working as intended would give about 5% false alarms.`,
          lrt != null ? ` A different test of the same model flagged it in ${pct(lrt, 1)}. That test also gives extra false alarms without a hidden factor.` : "",
          ` A method that predicts only the average child score flagged it in ${pct(hid.methods.calibrated_two_stage.reject.rate, 1)}. It tends to overestimate uncertainty with short recordings. `, cite("C-AUD-08")],
        fig("hidden-dose", {}, 5)) : null,
      step("Does it matter who plays together?",
        ["Imagine matching each baby's recording with a different mother's. If the link stays just as strong, the play activity itself might explain it. A second check asks whether one person's usual RSA level explains the pattern. ", goto("design", "See how a new study could test these ideas")],
        fig("impostors", {}, 6)),
      prop ? step("What if we had more time and more families?",
        [`We simulated a study with ${int(prop.params.n_dyads)} pairs and ${num(minutesOf(prop.params.n_epochs, PRO), 0)} minutes of play per pair. Using mothers' ratings, the average score model detected the modest interaction in ${pct(prop.methods.calibrated_two_stage.reject.rate)} of simulated studies. Its average estimate was ${num(prop.methods.calibrated_two_stage.mean)}. The chance of detecting a real effect is called statistical power. `, goto("calculator", "Try planning your own study")],
        fig("power-landscape", {}, 7)) : null,
      step("What would count as convincing evidence?",
        ["Before looking at results, researchers can agree on a rule for deciding what they mean. Our proposed rule asks whether several checks agree, including a second person's rating of the child. We tested a shorter version of the rule in simulations with and without buffering. Sometimes the evidence is too weak to decide. ", goto("documents", "Read the study guides")],
        fig("decision-rule", {}, 8)),
    ];
    return [
      h("section", { class: "reading" },
        h("p", { class: "lede" }, "A mother and her baby play together. As each breathes in and out, their heart rate speeds up and slows down. What might it mean if these changes follow a similar pattern?"),
        h("p", { class: "prose" }, "Researchers call the change in heart rate with breathing ", h("strong", {}, "respiratory sinus arrhythmia (RSA)"), ". The size of that change can vary during play. When it rises and falls together in a mother and baby, researchers call that ", h("strong", {}, "RSA synchrony"), ". Their hearts can still beat at different speeds."),
        h("p", { class: "prose" }, "In a 2024 study, mothers’ depression symptoms were less closely linked to their children’s later emotional difficulties when synchrony was higher. Could synchrony help protect children? Follow the eight figures to explore other explanations. Select a reference like ", cite("C-LAN-01"), " to read the evidence.")),
      ...steps,
      h("section", {}, h("div", { class: "reading" }, h("h2", {}, "How we checked the evidence"),
        h("p", { class: "prose" }, "We compared quotes and numbers with the original publications. Finding the right words in a paper still leaves room to disagree about what they mean.")),
        h("div", { class: "tiles" },
          tile("Sources", int(Object.keys(DATA.sources).length), "Studies and public records"),
          tile("Matching quotes", `${matched} of ${findings.length}`, "Checked " + DATA.checked_at),
          tile("Matching numbers", `${pvOk} of ${pv.length}`, "Checked against the study"),
          tile("Our interpretations and open questions", int(DATA.claims.length - findings.length), "Listed separately from findings"),
          tile("Simulated studies", int(cohorts), "Computer-generated examples")),
        h("div", { class: "reading" },
          chk ? h("p", { class: "prose" }, `The computer tried several starting points when fitting the joint model. Some attempts ended at different answers. In ${int(chk.wider_search_best_is_improper)} of ${int(chk.cohorts)} simulated studies, the best fit reached or tied a limit we set to prevent an unreliable answer. We counted these cases as having no usable estimate. Starting the search only once missed a better fit in ${int(chk.single_start_short_of_wider_search)} cases. `, cite("C-AUD-09")) : null,
          h("p", { class: "prose" }, "One of our own predictions failed. We thought that having most child scores near one end of the scale could create a false signal on its own. Our simulation did not support that idea. We also found too little evidence to make a firm prediction about brain scans. ", cite("C-AUD-06"), " ", cite("C-NEU-11")))),
      h("section", { class: "reading" }, h("h2", {}, "What remains open?"), h("ul", { class: "prose limits" },
        h("li", {}, "Does synchrony protect children? Observing families cannot establish cause and effect on its own."),
        h("li", {}, "How accurate was the original estimate? Our simulations cannot show that the published finding was wrong."),
        h("li", {}, "Would the original software give the same answers? We built our own version of the model and have not compared the two programs."),
        h("li", {}, "Do existing studies include all the measurements a new test would need? Public descriptions alone cannot tell us.")),
        h("p", {}, goto("evidence", "Explore the evidence for each explanation"))),
    ];
  }

  // ---------------------------------------------------------------- evidence
  const filter = { node: null, stance: "", kind: "", text: "" };
  function evidence() {
    const list = h("div", {}), reset = h("span", {});
    let map = null;
    function pickNode(id) {
      filter.node = filter.node === id ? null : id;
      if (map.update) map.update({ node: filter.node });
      draw();
    }
    function draw() {
      const q = filter.text.toLowerCase();
      const shown = DATA.claims.filter((c) => (!filter.node || c.nodes.includes(filter.node)) && (!filter.stance || c.stance === filter.stance) && (!filter.kind || c.kind === filter.kind) &&
        (!q || (c.statement + " " + (c.quote || "") + " " + c.id + " " + (c.sources || []).map((x) => DATA.sources[x] ? DATA.sources[x].citation : "").join(" ")).toLowerCase().includes(q)));
      reset.replaceChildren(...(filter.node ? [h("button", { class: "btn", type: "button", onclick: () => pickNode(filter.node) }, "Clear topic")] : []));
      list.replaceChildren(h("p", { class: "sub", "aria-live": "polite" }, `${shown.length} of ${DATA.claims.length} entries` + (filter.node && DATA.nodes[filter.node] ? ` for ${filter.node} · ${DATA.nodes[filter.node].title}` : "")), ...shown.map((c) => h("article", { class: "claim" }, WB.claimBody(c, true))));
    }
    map = WB.fig("claim-map", { node: filter.node, onNode: pickNode });
    const sel = (key, options) => h("select", { onchange: (e) => { filter[key] = e.target.value; draw(); } }, options.map(([v, t]) => h("option", { value: v, selected: filter[key] === v }, t)));
    const controls = h("div", { class: "controls" },
      h("label", {}, "How it relates to buffering", sel("stance", [["", "All views"], ...Object.entries(WB.STANCE)])),
      h("label", {}, "Type of evidence", sel("kind", [["", "All types"], ...Object.entries(WB.KIND)])),
      h("label", {}, "Search", h("input", { type: "search", value: filter.text, placeholder: "Author, topic or reference", oninput: (e) => { filter.text = e.target.value; draw(); } })),
      reset);
    draw();
    return [h("section", {}, h("h2", {}, "What supports the buffering idea?"),
      h("p", { class: "prose" }, "When a mother's and baby's breathing-related heart rate changes follow a similar pattern, researchers call it RSA synchrony. Could that synchrony weaken the link between a mother's depression symptoms and her child's later emotional difficulties? This idea is called buffering."),
      h("p", { class: "sub" }, "The first row shows the buffering idea (H1). The next five offer other explanations. A single study can contribute to several rows, so counting marks cannot settle the question. Choose a mark to read one entry or select a topic to filter the list below. Each published finding includes the authors' exact words."),
      map),
      h("section", {}, h("h3", {}, "Find a study or explanation"), controls, list)];
  }

  // -------------------------------------------------------- published numbers
  function published() {
    const where = (w) => w.text ? `“${w.text}”` : `${w.table}, row “${w.row}”` + (w.occurrence ? ` (entry ${w.occurrence + 1})` : "") + `, column ${w.column}`;
    const rows = DATA.published.values.map((v) => h("tr", {}, h("th", { scope: "row" }, v.label), h("td", { class: "num" }, String(v.value).replace("-", "−")), h("td", {}, where(v.where)),
      h("td", {}, h("span", { class: v.status === "match" ? "verified" : "unverified" }, v.status === "match" ? "Matches" : v.status))));
    const STATUS = { consistent: ["ok", "Matches the paper"], derived: ["weak", "Our calculation"], flag: ["bad", "Reason for caution"] };
    const checks = (DATA.audit ? DATA.audit.checks : []).map((c) => h("tr", {}, h("th", { scope: "row" }, c.label), h("td", {}, c.value), h("td", {}, c.how), h("td", {}, h("span", { class: "flag " + STATUS[c.status][0] }, STATUS[c.status][1]))));
    const d = DATA.audit && DATA.audit.derived;
    const paper = DATA.sources[DATA.published.source];
    return [
      h("section", {}, h("h2", {}, "What did the researchers find?"),
        h("p", { class: "prose" }, `Lan and colleagues enrolled ${int(PUB.n_dyads)} mothers and babies. When the babies were six months old, the team measured how closely each pair's RSA changed together during play. RSA measures how heart rate varies with breathing. At age two, ${int(DATA.published.values.find(v => v.key === "n_outcome").value)} children had a follow-up score. `, cite("C-LAN-03")),
        h("p", { class: "prose" }, "Among pairs with less synchrony, mothers who reported more depression symptoms also tended to report more emotional difficulties in their children. That link was weaker at higher synchrony. We call this difference an interaction. ", cite("C-LAN-01")),
        h("p", { class: "sub" }, "We used the numbers in the paper to draw these figures. We did not have the families' individual records."),
        DATA.audit ? WB.fig("published-fan", {}) : null),
      d ? h("section", {}, h("h2", {}, "How big was the difference?"),
        h("p", { class: "prose" }, `To compare different scales, we measure changes in standard deviations (SDs). One SD describes a typical distance from the average. For every extra SD of synchrony, the estimated link between the scores changed by ${num(d.standardized_interaction)} on this common scale. That means the slope becomes less positive and can even turn negative. `, cite("C-AUD-01")),
        WB.fig("retrodesign", {})) : null,
      d ? h("section", {}, h("h2", {}, "What would we expect to see in the child scores?"),
        h("p", { class: "prose" }, `Under our assumptions, the interaction alone would account for about ${pct(d.variance_share)} of the variation in child scores. At the end of the uncertainty range closest to zero, that falls to ${pct(d.variance_share_lower, 1)}. These are predictions based on the model. We cannot tell how closely the actual scores followed them. `, cite("C-AUD-02")),
        WB.fig("variance-u", {})) : null,
      h("section", {}, h("h2", {}, "Check the calculations"),
        h("p", { class: "sub" }, "The standard error (SE) describes uncertainty in an estimate. A p value asks how often we would see a result at least this extreme if there were no effect and the test's assumptions held. We call a result statistically significant when p is below 0.05. This tells us little about the size of the effect."),
        h("div", { class: "table-scroll" }, h("table", {}, h("thead", {}, h("tr", {}, h("th", {}, "Question"), h("th", {}, "Result"), h("th", {}, "How to read it"), h("th", {}, "What we know"))), h("tbody", {}, checks)))),
      h("section", {}, h("h2", {}, "Find each number in the paper"),
        h("p", { class: "sub" }, "The Edinburgh Postnatal Depression Scale (EPDS) measures mothers' symptoms. The Child Behavior Checklist (CBCL) includes the child score. The table keeps the paper's original wording so you can find each value."),
        h("p", { class: "sub" }, h("a", { href: paper.url, rel: "noopener" }, paper.citation)),
        h("div", { class: "table-scroll" }, h("table", {}, h("thead", {}, h("tr", {}, h("th", {}, "What the number means"), h("th", { class: "num" }, "Value"), h("th", {}, "Location or exact wording"), h("th", {}, "Source check"))), h("tbody", {}, rows)))),
    ];
  }

  // ------------------------------------------------------------------- design
  const ROLE = { target: ["series-1", "Link we want to test"], confounding: ["series-2", "Other pathways"], measurement: ["series-3", "How we measure it"], selection: ["series-5", "Who comes back"], bias: ["series-4", "Hidden factor"] };
  function dagSvg() {
    const W = 1120, colW = 224, rowH = 62, bw = 200, bh = 46, pad = 10;
    const pos = {};
    DATA.dag.nodes.forEach((n) => { pos[n.id] = { x: pad + n.col * colW, y: 34 + n.row * rowH, n }; });
    const H = 34 + (Math.max(...DATA.dag.nodes.map((n) => n.row)) + 1) * rowH;
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: "dag wb-svg", role: "img", "aria-label": "Possible links between family circumstances, symptoms and child scores. The table below explains each arrow." });
    const defs = s("defs", {});
    Object.entries(ROLE).forEach(([role, [token]]) => defs.append(s("marker", { id: "arr-" + role, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, s("path", { d: "M0 0 L10 5 L0 10 z", fill: `var(--${token})` }))));
    svg.append(defs);
    [[0, "Before birth"], [1, "At 6 months"], [3, "At 24 months"], [4, "Recorded at age two"]].forEach(([i, w]) => svg.append(s("text", { class: "strong", x: pad + i * colW, y: 16 }, w)));
    function anchor(a, b) {
      const ax = a.x + bw / 2, ay = a.y + bh / 2, bx = b.x + bw / 2, by = b.y + bh / 2, dx = bx - ax, dy = by - ay;
      const t = Math.min(Math.abs((bw / 2) / (dx || 1e-9)), Math.abs((bh / 2) / (dy || 1e-9)));
      return [ax + dx * t, ay + dy * t];
    }
    DATA.dag.edges.forEach((e) => {
      const a = pos[e.source], b = pos[e.target], [x1, y1] = anchor(a, b), [x2, y2] = anchor(b, a);
      const line = s("line", { x1, y1, x2, y2, stroke: `var(--${ROLE[e.role][0]})`, "stroke-width": e.role === "target" ? 2.5 : 1.6, "marker-end": `url(#arr-${e.role})`, "stroke-dasharray": e.role === "bias" ? "5 3" : null });
      const hit = s("line", { x1, y1, x2, y2, stroke: "transparent", "stroke-width": 12 });
      WB.tip.bind(hit, WB.tipText(`${a.n.label} → ${b.n.label}`, ROLE[e.role][1], e.note), { focusable: false });
      svg.append(line, hit);
    });
    Object.values(pos).forEach(({ x, y, n }) => {
      const latent = n.indirect;
      const g = s("g", {}, s("rect", { x, y, width: bw, height: bh, rx: 6, class: "nodebox" + (latent ? " latent" : "") }));
      const words = n.label.split(" "), lines = [""];
      words.forEach((w) => { if ((lines[lines.length - 1] + " " + w).length > 27) lines.push(w); else lines[lines.length - 1] = (lines[lines.length - 1] + " " + w).trim(); });
      g.append(s("text", { class: "nid", x: x + 9, y: y + (lines.length > 1 ? 19 : 28) }, n.id));
      lines.slice(0, 2).forEach((l, i) => g.append(s("text", { x: x + 34, y: y + (lines.length > 1 ? 19 : 28) + i * 15 }, l + (i === 1 && lines.length > 2 ? "…" : ""))));
      WB.tip.bind(g, WB.tipText(`${n.id}: ${n.label}`, n.wave, n.status), { focusable: false });
      svg.append(g);
    });
    return svg;
  }
  function design() {
    const nodeLabel = Object.fromEntries(DATA.dag.nodes.map((n) => [n.id, n.label]));
    const edgeRow = (e) => [`${e.source} → ${e.target}`, `${nodeLabel[e.source]} → ${nodeLabel[e.target]}`, ROLE[e.role][1], e.note];
    const rows = DATA.dag.edges.map((e) => { const r = edgeRow(e); return h("tr", {}, h("td", {}, r[0]), h("td", {}, r[1]),
      h("td", {}, h("span", { class: "tag" }, r[2])), h("td", {}, r[3]), h("td", {}, e.claims.map((c) => [cite(c), " "]))); });
    const diagram = WB.figure({
      id: "causal-diagram", basis: "assumption",
      title: "What else could link a mother’s symptoms to her child’s difficulties?",
      deck: DATA.dag.note + " A dashed box marks something we cannot observe directly or that the study did not measure. Follow the arrow from the mother’s symptoms (D) to the child’s difficulties (Y). The buffering idea predicts a weaker link when synchrony (S) is higher.",
      body: h("div", { class: "table-scroll dag-scroll" }, dagSvg()),
      legend: WB.legend(Object.values(ROLE).map(([token, label]) => ({ label, color: `var(--${token})`, shape: "line" }))),
      table: () => ({ columns: ["Arrow", "Possible link", "Type", "Why it might matter"], rows: DATA.dag.edges.map(edgeRow) }),
    });
    return [
      h("section", {}, h("h2", {}, "How could a new study test buffering?"),
        h("p", { class: "sub" }, "For example, family stress might affect both a mother and her child. If we measure only their symptoms, we could miss that shared cause. Each arrow shows a possible influence. Hover over a box or arrow for details, or use the table below."),
        diagram),
      h("section", {}, h("h3", {}, "What each arrow means"),
        h("div", { class: "table-scroll" }, h("table", {}, h("thead", {}, h("tr", {}, h("th", {}, "Arrow"), h("th", {}, "Possible link"), h("th", {}, "Type"), h("th", {}, "Why it might matter"), h("th", {}, "Evidence"))), h("tbody", {}, rows)))),
      DATA.docs.study_design ? h("section", {}, docHtml(DATA.docs.study_design.html)) : null,
    ];
  }

  // ------------------------------------------------------------- stress test
  const chosen = { key: "published_signal", method: "latent_joint" };
  function stress() {
    if (!DATA.scenarios.length) return [h("section", {}, h("h2", {}, "Stress test"), h("p", { class: "sub" }, "Simulation results are not available in this copy."))];
    const detail = h("div", { class: "world-detail", id: "world-detail", tabindex: -1 });
    function drawDetail(animate) {
      if (!WB.scenario(chosen.key)) chosen.key = DATA.scenarios[0].key;
      const sc = WB.scenario(chosen.key);
      if (sc.draws && !sc.draws[chosen.method]) chosen.method = "latent_joint";
      const methods = Object.entries(sc.methods).map(([k, m]) => h("tr", {}, h("th", { scope: "row" }, WB.METHOD[k].label), h("td", { class: "num" }, num(m.mean, 3)), h("td", { class: "num" }, num(m.empirical_sd, 3)), h("td", { class: "num" }, num(m.mean_se, 3)),
        h("td", { class: "num" }, pct(m.reject.rate, 1)), h("td", { class: "num" }, m.coverage ? pct(m.coverage.rate, 0) : "Different target"), h("td", { class: "num" }, m.median_significant_abs == null ? "–" : num(m.median_significant_abs)), h("td", { class: "num" }, m.wrong_sign ? pct(m.wrong_sign.rate, 0) : "–"), h("td", { class: "num" }, int(m.failed)), h("td", { class: "num" }, m.failed_reasons ? `${m.failed_reasons.improper} / ${m.failed_reasons.boundary} / ${m.failed_reasons.singular + (m.failed_reasons.not_converged || 0)}` : "–")));
      const perm = sc.permutation;
      const tests = sc.latent_joint_test_variants;
      const rule = sc.decision;
      const extras = h("ul", { class: "plain" },
        h("li", {}, `Reliability averaged ${sc.reliability_hat.mean.toFixed(2)} across studies, with a standard deviation of ${sc.reliability_hat.sd.toFixed(2)}. A value closer to 1 means less noise in each pair's synchrony score.`),
        tests && tests.p_lrt ? h("li", {}, `A Wald test compares an estimate with its uncertainty. Our main test uses the interaction in its original units. We also tested the same model’s interaction in standard deviation units. This second Wald test flagged ${pct(tests.p_standardized_robust.rate, 1)} of studies. A likelihood ratio test compares how well the model fits with and without an interaction. It flagged ${pct(tests.p_lrt.rate, 1)}.`) : null,
        perm ? h("li", {}, `We shuffled recordings between families ${int(perm.n_permutations)} times in each of ${int(perm.usable)} studies. This test flagged ${pct(perm.permutation.rate, 1)} of studies, with a simulation standard error of ${pct(perm.permutation.mc_se, 1)}. For those same studies, the Wald test flagged ${pct(perm.wald.rate, 1)} and the likelihood ratio test flagged ${pct(perm.lrt_chi2.rate, 1)}.`) : null,
        sc.variance_trend_reject ? h("li", {}, `In ${pct(sc.variance_trend_reject.rate)} of studies, we detected a change in the spread of child scores as the mother's symptoms increased.`) : null,
        rule && rule.supported ? h("li", {}, `On a second person's rating scale, the true interaction was ${num(sc.target_on_informant_scale)}. The main test found a significant negative interaction in ${pct(rule.condition_1_primary_negative_and_significant.rate, 1)} of studies. Our rule supported buffering in ${pct(rule.supported.rate, 1)}, ruled out a meaningful effect in ${pct(rule.refuted.rate, 1)} and left ${pct(rule.neither_supported_nor_refuted.rate, 1)} undecided. We shortened the proposed test to ${int(rule.n_permutations)} shuffles instead of 999 and switched mothers once.`) : null,
        sc.cv_gain ? h("li", {}, `When predicting scores for families left out of the analysis, adding synchrony changed the fraction of variation explained (R²) by ${num(sc.cv_gain.mean, 3)} on average.`) : null,
        sc.main_mother ? h("li", {}, `The estimated link between symptoms and child difficulties was ${num(sc.main_mother.maternal)} when mothers rated their children and ${num(sc.main_observer.maternal)} when someone else did. A comparison using fathers' symptoms gave a significant result in ${pct(sc.main_mother.paternal_reject.rate)} of studies.`) : null);
      detail.replaceChildren(
        h("h2", {}, sc.title), h("p", { class: "prose" }, sc.question),
        h("p", { class: "sub" }, `We set the interaction to ${num(sc.target_interaction)} and ran ${int(sc.replicates)} studies. Each one had ${int(sc.params.n_dyads)} pairs and ${int(sc.params.n_epochs)} time windows per pair before any missing measurements.`,
          sc.params.effect_hidden_moderator_interaction ? ` The hidden factor's interaction was ${num(sc.params.effect_hidden_moderator_interaction)}.` : ""),
        sc.draws ? WB.fig("cohort-rain", { scenario: sc.key, compare: null, method: chosen.method, controls: true, animate: animate !== false, onMethod: (m) => { chosen.method = m; } }) : null,
        h("div", { class: "panel" }, h("h3", {}, "What else did we learn?"), extras),
        h("h3", {}, "Compare methods for this scenario"),
        h("p", { class: "sub" }, "Compare the spread of estimates across studies with the uncertainty each method reports. A 95% confidence interval should contain the true value about 95% of the time across repeated studies. We show that check only when a method aims to measure the interaction we set."),
        h("div", { class: "table-scroll" }, h("table", {}, h("thead", {}, h("tr", {}, h("th", {}, "Method"), h("th", { class: "num" }, "Average estimate"), h("th", { class: "num" }, "Spread across studies (SD)"), h("th", { class: "num" }, "Average standard error"), h("th", { class: "num" }, "Significant results"), h("th", { class: "num" }, "95% interval included true value"), h("th", { class: "num" }, "Median size if significant"), h("th", { class: "num" }, "Wrong direction if significant"), h("th", { class: "num" }, "No estimate"), h("th", { class: "num" }, "Reasons A / B / C"))), h("tbody", {}, methods))),
        h("details", {}, h("summary", {}, "Why do some studies have no estimate?"),
          h("p", {}, "The joint model needs a lower limit on the variation in children's scores that it cannot explain. Otherwise, fitting one family almost perfectly can keep improving the model's score without limit. We set the minimum at 1% of the total variation."),
          h("ol", { type: "A" }, h("li", {}, "The fit reached that limit or tied a fit at the limit."), h("li", {}, "The model found no difference in synchrony across pairs."), h("li", {}, "The search could not confirm a stable best fit.")),
          h("p", {}, `Studies without an estimate count as having no significant result. To repeat this simulation, use random seed ${sc.seed}. `, cite("C-AUD-09"))));
    }
    drawDetail();
    const matrix = WB.fig("world-matrix", { selected: chosen.key, onSelect: (key) => { chosen.key = key; drawDetail(); } });
    return [
      h("section", {}, h("h2", {}, "Can the tests find the right answer?"),
        h("p", { class: "prose" }, "In each row we decide whether synchrony changes the link between a mother's depression symptoms and her child's later difficulties. We call that change an interaction. A negative interaction means the link weakens as synchrony increases. Zero means it stays the same."),
        h("p", { class: "sub" }, "We repeat each study with computer-generated families. Each percentage shows how often a test flagged an interaction as statistically significant (p below 0.05). With no interaction, a test working as intended should give about 5% false alarms. Select a row for details."),
        h("details", { class: "method-key" }, h("summary", {}, "How the methods differ"), h("dl", { class: "kv" }, Object.values(WB.METHOD).map((m) => [h("dt", {}, m.label), h("dd", {}, m.description)]))),
        matrix,
        h("p", { class: "sub" }, "Try switching mothers. If the test still finds the pattern often, it may have little to do with the original pair. The joint model can also give different answers depending on where the search begins. With short recordings, the average score model tends to overstate uncertainty and flag too few results. ", cite("C-AUD-09"))),
      h("section", {}, detail),
      h("section", {}, h("h2", {}, "What changes across scenarios?"),
        h("p", { class: "sub" }, "Compare what happens when a hidden factor gets stronger, when we switch partners and when we require several tests to agree."),
        WB.fig("hidden-dose", {})),
      h("section", {}, WB.fig("impostors", {})),
      h("section", {}, WB.fig("decision-rule", {})),
    ];
  }

  // -------------------------------------------------------------- calculator
  const designPreset = (d) => ({ dyads: d.n_dyads, attrition: Math.round(d.attrition_rate * 100), minutes: minutesOf(d.n_epochs, d), epochSeconds: d.epoch_seconds, direct: false });
  const PRESETS = {
    "Published design": designPreset(PUB),
    "Proposed design": designPreset(PRO),
    "30-second windows": { ...designPreset(PRO), epochSeconds: 30 },
    "Try a known reliability": { dyads: 100, attrition: 20, direct: true, reliability: 0.15 },
  };
  // The default effect is the modest true buffering the stress test simulates; the association is the planning one.
  const modest = -WB.scenario("published_signal").target_interaction, association = Math.sqrt(DATA.constants.other_r2);
  const large = WB.scenario("published_as_reported");
  const calc = { ...PRESETS["Published design"], effect: modest, syncSd: PLAN.sync_sd, motherSd: PLAN.mother_within_sd, infantSd: PLAN.infant_resid_sd, reliability: 0.15 };
  function calculator() {
    const readings = Object.values(DATA.audit.derived.sync_sd_readings);
    const tiles = h("div", { class: "tiles" });
    const variances = () => ({ epochSeconds: calc.epochSeconds, syncSd: calc.syncSd, motherSd: calc.motherSd, infantSd: calc.infantSd });
    const mapInputs = () => ({ ...variances(), effect: calc.effect, attrition: calc.attrition / 100, current: { dyads: calc.dyads, minutes: calc.minutes } });
    const panel = h("div", { class: "panel calc-panel" });
    // A design picked on the map, or a length set on the cloud, moves the sliders; the sliders move both figures.
    const landscape = WB.fig("power-landscape", { ...mapInputs(), onPick: ({ dyads, minutes }) => {
      calc.dyads = Math.min(3000, Math.max(40, Math.round(dyads)));
      calc.minutes = Math.min(60, Math.max(1.5, Math.round(minutes * 2) / 2));
      drawPanel(); draw();
    } });
    const cloud = WB.fig("reliability-cloud", { ...variances(), minutes: calc.minutes, controls: false, onMinutes: (m) => { calc.minutes = Math.min(60, Math.max(1.5, m)); drawPanel(); draw(); } });
    const charts = h("div", { class: "calc-charts" }, landscape, cloud);
    function draw() {
      const epochs = (calc.minutes * 60) / calc.epochSeconds;
      const rel = calc.direct ? calc.reliability : C.scoreReliability(epochs, calc.syncSd, calc.motherSd, calc.infantSd);
      if (rel === 0) {
        tiles.replaceChildren(h("p", { role: "status" }, "This recording has too few time windows to estimate power. Record more play time or shorten each window."));
        charts.hidden = true;
        return;
      }
      const nOut = calc.dyads * (1 - calc.attrition / 100), se = C.interactionSe(nOut, rel, DATA.constants.other_r2), pw = C.power(calc.effect, se), retro = C.retrodesign(calc.effect, se);
      const need = C.nForPower(calc.effect, rel, 0.8, 0.05, DATA.constants.other_r2), needEnrolled = Math.ceil(need / (1 - calc.attrition / 100));
      tiles.replaceChildren(
        tile("Score reliability", rel.toFixed(2), calc.direct ? "Your assumption" : `About ${Math.round(epochs)} time windows per pair`),
        tile("Chance of detection", pct(pw), `Power for an interaction of ${num(-calc.effect)}`),
        tile("Significance cutoff", num(1.96 * se), "Minimum size in either direction for p below 0.05"),
        tile("Average size of significant results", retro.exaggeration.toFixed(1) + "×", `the true size. ${pct(retro.wrongSign, 1)} point the wrong way.`),
        tile("Pairs needed for 80% power", int(needEnrolled), `${int(need)} need follow-up scores`));
      // Both figures plot recording length, so neither applies to a reliability that was typed in.
      charts.hidden = calc.direct;
      if (!calc.direct) {
        if (landscape.update) landscape.update(mapInputs());
        if (cloud.update) cloud.update({ ...variances(), minutes: calc.minutes });
      }
    }
    const field = (key, label, min, max, step, format, hint) => WB.slider({ id: "f-" + key, label, min, max, step, value: calc[key], format, hint, onInput: (v) => { calc[key] = v; draw(); } });
    function drawPanel() {
      // replaceChildren stringifies arrays, so the conditional group of sliders is flattened first.
      panel.replaceChildren(...[
        h("div", { class: "presets" }, Object.entries(PRESETS).map(([name, p]) => h("button", { class: "btn", type: "button", onclick: () => { Object.assign(calc, p); drawPanel(); draw(); } }, name))),
        field("dyads", "Mother and baby pairs", 40, 3000, 1, (v) => int(v)),
        field("attrition", "Missing a follow-up score", 0, 60, 1, (v) => v + "%"),
        field("effect", "Assumed interaction", 0.05, 0.6, 0.01, (v) => num(-v), `For example, ${num(-modest)} means the link drops from ${num(association)} to ${num(association - modest)} when synchrony rises one standard deviation above average.`),
        h("div", { class: "field field-check" }, h("input", { type: "checkbox", id: "f-direct", checked: calc.direct, onchange: (e) => { calc.direct = e.target.checked; drawPanel(); draw(); } }),
          h("label", { for: "f-direct" }, "Set reliability yourself"),
          h("small", {}, "Use this if you already know how reliable a score is. The recording charts will be hidden.")),
        calc.direct ? field("reliability", "Reliability", 0.05, 1, 0.01, (v) => v.toFixed(2)) : [
          field("minutes", "Play time recorded per pair", 1.5, 60, 0.5, (v) => v + " min"),
          field("epochSeconds", "Length of one time window", 10, 60, 5, (v) => v + " s", "Shorter windows give more readings, but each reading may be less precise. The calculator assumes equal precision."),
          field("syncSd", "How much pairs differ in synchrony (SD)", 0.03, 0.3, 0.01, (v) => v.toFixed(2),
            `We use ${num(PLAN.sync_sd)}. The paper suggests ${readings.length} possible estimates between ${num(Math.min(...readings), 3)} and ${num(Math.max(...readings), 3)}.`),
          field("motherSd", "Variation in the mother's RSA during play (SD)", 0.3, 1.2, 0.05, (v) => v.toFixed(2)),
          field("infantSd", "Unexplained variation in the baby's RSA (SD)", 0.3, 1.2, 0.05, (v) => v.toFixed(2))]].flat());
    }
    drawPanel(); draw();
    return [h("section", {}, h("h2", {}, "How many pairs would your study need?"),
      h("p", { class: "prose" }, "Suppose synchrony really does weaken the link between a mother's symptoms and her child's difficulties. How often would a study detect that change? That chance is called power. Try doubling the recording time, then double the number of pairs. Which makes a bigger difference?"),
      h("p", { class: "sub" }, "RSA measures how heart rate changes with breathing. Synchrony describes how closely the mother's and baby's RSA change together. A standard deviation (SD) describes how spread out the measurements are. We estimated the starting values from the paper. ", cite("C-AUD-03")),
      h("div", { class: "calc" }, panel, h("div", { class: "calc-out" }, tiles, charts,
        h("h3", {}, "What the calculator assumes"),
        h("p", { class: "sub" }, `The calculator predicts the average child score. It starts with a link of ${num(association)} between the mother's and child's scores on a common scale. It assumes that symptoms and synchrony are independent and that families miss follow-up at random. Reliability here describes a single play session. It cannot tell us how similar a pair will look on another day.`),
        h("p", { class: "sub" }, `The formula allows for error in the synchrony score only. It works best for small effects. For a large effect like ${num(large.target_interaction)} with just ${int(large.params.n_epochs)} time windows, it overstates the chance of detection. `, goto("stress", "Check against simulated studies")))))];
  }

  // --------------------------------------------------------------- documents
  let docName = Object.keys(DATA.docs)[0];
  function documents() {
    return [h("section", {},
      h("h2", {}, "Reading guides"),
      h("p", { class: "sub" }, "Choose a guide. Select a reference in the text to see its evidence and limits. Each guide links to the full technical document."),
      h("div", { class: "docnav" }, Object.entries(DATA.docs).map(([name, doc]) => h("button", { class: "btn", type: "button", "aria-pressed": String(name === docName), onclick: () => { docName = name; select("documents"); } }, doc.title))),
      docHtml(DATA.docs[docName].html),
      h("a", { href: `${REPOSITORY}/blob/main/docs/${docName}.md`, rel: "noopener" }, "Read the full technical document on GitHub"))];
  }

  // ----------------------------------------------------------------- gallery
  // Every registered figure with its default options, and every error any figure or script raised.
  function gallery() {
    const status = h("section", { class: "gallery-errors", "aria-live": "polite" });
    function drawErrors(errors) {
      status.replaceChildren(h("p", { class: "gallery-count" }, `${errors.length} figure error${errors.length === 1 ? "" : "s"}`),
        h("ul", {}, errors.map((e) => h("li", {}, h("code", {}, e.name), " ", e.message))));
    }
    const figures = WB.names().map((name, i) => h("section", { class: "gallery-item" }, h("h2", { class: "gallery-name" }, `Figure ${i + 1}`), WB.fig(name, {})));
    drawErrors(WB.errors);
    const stop = WB.onError(drawErrors);
    status.__cleanup = stop;
    return [h("section", {}, h("h2", {}, "Figure gallery"), h("p", { class: "sub" }, `Explore all ${figures.length} figures. Choose “View as table” below a figure to read the values.`), status), ...figures];
  }

  // -------------------------------------------------------------------- tabs
  const TABS = [["overview", "Start here", overview], ["evidence", "Evidence", evidence], ["published", "Study results", published], ["design", "Study design", design], ["stress", "Simulations", stress], ["calculator", "Calculator", calculator], ["documents", "Reading guides", documents]];
  const ROUTES = [...TABS, ["gallery", "Figure gallery", gallery]];
  const tabs = document.getElementById("tabs");
  function select(id) {
    const route = ROUTES.find((t) => t[0] === id) || ROUTES[0];
    [...tabs.children].forEach((b, i) => {
      const active = b.dataset.tab === route[0];
      b.setAttribute("aria-selected", String(active));
      b.tabIndex = active || (route[0] === "gallery" && i === 0) ? 0 : -1;
    });
    view.setAttribute("aria-label", route[1]);
    WB.tip.hide();
    view.querySelectorAll(".gallery-errors").forEach((el) => el.__cleanup && el.__cleanup());
    view.dataset.route = route[0];
    view.replaceChildren(...route[2]().filter(Boolean));
    if (location.hash.slice(1) !== route[0]) history.replaceState(null, "", location.pathname + location.search + "#" + route[0]);
    window.scrollTo(0, 0);
  }
  TABS.forEach(([id, label]) => tabs.append(h("button", { role: "tab", type: "button", "data-tab": id, "aria-controls": "view", onclick: () => select(id) }, label)));
  tabs.addEventListener("keydown", (event) => {
    const i = [...tabs.children].indexOf(event.target);
    const n = TABS.length;
    const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[event.key];
    if (next == null) return;
    event.preventDefault();
    tabs.children[next].focus();
    tabs.children[next].click();
  });
  window.addEventListener("hashchange", () => select(location.hash.slice(1)));
  const REPOSITORY = "https://github.com/samuelkahessay/sync-stress";
  const foot = document.getElementById("foot");
  foot.textContent = `Updated ${DATA.built_at}. This guide works offline. The researchers cited here were not contacted and have not endorsed the project. `;
  foot.appendChild(h("a", { href: REPOSITORY, rel: "noopener" }, "Explore the code, sources and results on GitHub"));
  select(location.hash.slice(1) || "overview");
  window.__workbench = { select, DATA };
})();
