---
title: "I tried to teach a model to write papers. It learned to rewrite them."
description: "Fine-tuning a 27B open model on my research group's papers, and settling for a smaller goal."
date: 2026-12-02
tags: [LLM, fine-tuning, academic writing]
---

<div class="rnw">
<p class="rnw-dek">Fine-tuning a 27B model on my group's papers, and settling for a smaller goal.</p>
<figure>
<div class="pipes">
<div class="pipe">
<div class="lbl">Attempt 1: generate <span>outline in, paper out</span></div>
<div class="flow">
<div class="box"><b>Input</b>Argument map + paragraph-by-paragraph plan</div>
<div class="arr">→</div>
<div class="box model">Fine-tuned model</div>
<div class="arr">→</div>
<div class="box"><b>Output</b>The whole paper, written from scratch</div>
</div>
<div class="page">
<div class="lbl">What I still had to fix</div>
<div class="lines">
<div class="ln r" style="width:96%"></div><div class="ln r" style="width:91%"></div><div class="ln" style="width:88%"></div><div class="ln r" style="width:94%"></div><div class="ln r" style="width:70%"></div>
</div>
</div>
</div>
<div class="pipe">
<div class="lbl">Attempt 2: rewrite <span>draft in, paper out</span></div>
<div class="flow">
<div class="box"><b>Input</b>Paper so far + an AI draft of the next section</div>
<div class="arr">→</div>
<div class="box model">Fine-tuned model</div>
<div class="arr">→</div>
<div class="box"><b>Output</b>Summary of changes + the section, in our voice</div>
</div>
<div class="page">
<div class="lbl">What I still had to fix</div>
<div class="lines">
<div class="ln w" style="width:96%"><i style="left:38%;width:6%"></i></div><div class="ln" style="width:91%"></div><div class="ln w" style="width:88%"><i style="left:12%;width:4%"></i><i style="left:70%;width:7%"></i></div><div class="ln" style="width:94%"></div><div class="ln w" style="width:70%"><i style="left:52%;width:5%"></i></div>
</div>
</div>
</div>
</div>
<figcaption>The shift in one picture. Red marks the parts I had to rework by hand. Generating a paper left me restructuring whole paragraphs; rewriting a draft left me changing individual sentences and words. (Illustration of my own experience, not a measurement.)</figcaption>
</figure>
<h2>The paper that sounded like a machine</h2>
<p>For a while I built <em>sci-skill</em>, a set of skills that helps an AI agent turn an argument map into a full manuscript. It works, in the sense that it produces a paper. But the paper reads like an AI wrote it. Anyone who has read enough model output knows the feeling within two paragraphs.</p>
<p>I tried to fix that the usual way: more instructions, better prompts, a stricter harness. One manuscript took 16 versions, about twenty automatic checks and a separate calibration agent before I found the text acceptable. Even then I was the one doing the last pass. At some point I stopped believing another prompt would solve it, and started thinking about changing the model instead.</p>
<figure class="panel">
<div class="fighead">Before the fixes, the agents' prose missed the habits of real papers</div>
<div class="key"><span><i style="background:var(--claret)"></i>sci-skill manuscript</span><span><i style="background:var(--teal)"></i>42 published papers</span></div>
<div class="dumb"><div><div style="margin-bottom:4px">Sentences opening with a linking word</div><div class="t">
<div style="position:absolute;bottom:-1px;height:3px;left:28.125%;width:59.375%;background:var(--rule)"></div>
<div class="dot a" style="left:28.125%"></div><div class="dl" style="left:28.125%;color:var(--claret)">9%</div>
<div class="dot h" style="left:87.5%"></div><div class="dl" style="left:87.5%;color:var(--teal)">28%</div></div></div><div><div style="margin-bottom:4px">"X, not Y" corrections per 1,000 words</div><div class="t">
<div style="position:absolute;bottom:-1px;height:3px;left:18.749999999999996%;width:68.74999999999999%;background:var(--rule)"></div>
<div class="dot a" style="left:87.49999999999999%"></div><div class="dl" style="left:87.49999999999999%;color:var(--claret)">1.4</div>
<div class="dot h" style="left:18.749999999999996%"></div><div class="dl" style="left:18.749999999999996%;color:var(--teal)">0.3</div></div></div><div><div style="margin-bottom:4px">Sentences with a hedge</div><div class="t">
<div style="position:absolute;bottom:-1px;height:3px;left:7.5%;width:77.5%;background:var(--rule)"></div>
<div class="dot a" style="left:7.5%"></div><div class="dl" style="left:7.5%;color:var(--claret)">0.6%</div>
<div class="dot h" style="left:85%"></div><div class="dl" style="left:85%;color:var(--teal)">6.8%</div></div></div></div>
<figcaption>Three counts from my own audit. Real authors open far more sentences with linking words and hedge far more often; the model loved the "X, not Y" correction. Each row has its own scale.</figcaption>
</figure>
<h2>What was actually wrong</h2>
<p>Before training anything, I read the output carefully. The first thing I noticed was encouraging: with sci-skill guiding it, the AI made essentially no errors of fact or logic. The science was right. That is what made the project seem feasible. If the content is already correct, what I need to change is the writing, and writing style is exactly what fine-tuning is good at.</p>
<p>The problems sorted into three groups.</p>
<p><strong>Level of detail.</strong> The model spent its words in the wrong places. Where a piece of reasoning was simple, it was generous. Where it was complicated, it compressed. Instead of walking through the steps, it put a few adjectives in a row and moved on: a method became "robust, self-consistent and efficient", a result "significant and broadly consistent with previous work". Each adjective is a claim, and each claim needs an argument behind it, which never came.</p>
<p>A human author does the opposite. The hard step is where a paper slows down: why this assumption holds, what it costs, which term dominates and when. That step can take a full paragraph, because that is where a referee will stop and where a student reading it later will get stuck. The model seemed to treat length as a cost to minimise, so the parts that most needed space were the ones it shortened. The word count went down; the explanation disappeared. The text still read smoothly, which made the gap easy to miss and hard to fix: I could not edit a sentence into shape, I had to rebuild the argument the adjectives were standing in for.</p>
<p><strong>Word choice and sentence craft.</strong> The model had no method for writing a paper. Its sentences were grammatical and its vocabulary was large, but it chose words the way a general-purpose assistant does, not the way a researcher in our field does. A good author has a craft that is rarely written down: how a paragraph opens, when the passive voice is the honest choice, how strongly to state a claim the data only partly support, how to hand the reader from one result to the next, which technical term is standard and which only sounds technical.</p>
<p>The audit above shows how this plays out in numbers. Published papers open more than a quarter of their sentences with a linking word such as "however", "thus" or "in contrast", which is how an argument carries the reader along. The agents' text did so in fewer than one in ten. Real authors qualify about one sentence in fifteen; the model almost never did, so every statement came out equally certain. And it kept reaching for the same rhetorical moves, such as correcting an imagined misreading ("this is a feature of the orbit, not of the potential"), several times more often than any author in the corpus. None of these is wrong on its own. Together they make text that is correct and still does not read like a paper.</p>
<p><strong>It knows too much, in the wrong way.</strong> This one surprised me. The model kept explaining textbook material that any reader of our journals already knows, and then went quickly past the step a referee would actually stop at.</p>
<p>My guess is that this comes from what it was trained on. Most of the text a large model reads about any scientific topic is explanatory: lecture notes, textbooks, encyclopedia entries, answers to questions. Whenever a basic concept appears in that text, it is being explained, so the model learned that a basic concept is something you explain. A research paper is written for a narrower reader, and it leaves those things out on purpose.</p>
<p>The deeper problem is the kind of knowledge. The model's knowledge is broad, not deep. It knows a little about almost everything, so it cannot tell which facts are common ground in a small field and which are its open, difficult points. An expert knows this without thinking, because the expert knows what the field takes for granted, what is still argued about, and what only this paper adds. That is what decides where a paper should explain and where it can assume. The model had read about our field but never belonged to it, so it got this boundary wrong in both directions.</p>
<h2>The corpus: one research circle's papers</h2>
<p>If the model should write like my group, it should read my group. I collected papers from my supervisor, my supervisor's former students, and the collaborators my supervisor trusts, together with their groups. After removing papers that could not be obtained or checked, that came to 549 papers spanning 1960 to 2026. I later added 150 refereed papers in the same field from arXiv, but the model in this post has not seen them yet.</p>
<div class="stats">
<div class="stat"><b>549</b>papers from my supervisor's circle</div>
<div class="stat"><b>+150</b>same-field arXiv papers, not yet trained on</div>
<div class="stat"><b>19.4M</b>tokens in the reading stage</div>
<div class="stat"><b>0.52</b>transcription errors per 1,000 words</div>
</div>
<p>Every paper was converted into clean LaTeX. Most training pipelines convert documents to Markdown, but LaTeX is what we actually write papers in: the equations, citations, cross-references and section structure all live there. I wanted the model to write output I could drop straight into a manuscript, so it had to read and write LaTeX from the start.</p>
<p>But raw LaTeX is messy, and that mess is a trap. Every author writes it differently: private shortcuts like <code>\msun</code>, hand-tuned spacing and page breaks, font tricks, journal stamps and headers. Even papers with arXiv source could not be used as they were, because no automatic parser could bring them into one consistent form. Left in, all of that would teach the model each author's typing habits instead of their writing. So I defined a "clean" form and converted every paper into it, the arXiv ones included. Each paper uses the same six packages. Personal shortcuts are replaced by what they print, so <code>\msun</code> becomes <code>$M_\odot$</code>. Layout commands, journal stamps, affiliations and emails are removed. The authors' words are kept exactly, even their typos, and section, equation, figure and table numbers match the printed version. A script rejects anything outside these rules. Most papers had to be rebuilt from the published PDF, because only a minority had usable source: a layout-reading tool extracted text, formulas and tables, a fixed program turned that into clean LaTeX, and an AI proofreader compared each page against the PDF, with any edit undone if the paper stopped passing the checks.</p>
<p>Some things I kept on purpose, because they are part of writing a paper. Citations stay as real citation commands, and every cited work has the same key in every paper: its ADS bibcode, the identifier astronomers already use. That gave the model one consistent way to cite, and gave me a simple way to catch invented references, since any key that is not in the input is a red flag. Equations, cross-references and section structure stay too. The point of all this cleaning was simple: I wanted the model to learn how to write a paper, not how to write LaTeX.</p>
<p>I audited a sample of the converted papers against the originals: roughly one content error every two thousand words. The test set is everything from 2024 onward.</p>
<h2>The recipe</h2>
<p>Remember what I saw at the start: the facts were already right. The model did not need to learn more physics. It needed to unlearn the voice of a helpful assistant, which is what its chat training had given it, and pick up the voice of a researcher in my field instead. So I kept one question in mind for every decision that followed: does this change <em>how</em> the model writes, without touching <em>what</em> it knows?</p>
<div class="stages">
<div class="stg"><b>Base model</b>Qwen3.8-27B, open licence, 262K-token context.<em>A whole paper fits in one window.</em></div>
<div class="stg"><b>Stage 1: read</b>452 papers, 1,822 documents, one epoch.<em>Sections reordered: body first, introduction and abstract last.</em></div>
<div class="stg"><b>Attempt 1: generate</b>342 papers, each paired with an outline.<em>Write the whole paper from the plan.</em></div>
<div class="stg hi"><b>Attempt 2: rewrite</b>1,302 sections from 99 papers.<em>Turn an AI draft into the original text.</em></div>
</div>
<p><strong>LoRA in full precision.</strong> Instead of updating all 27 billion weights, I trained a small add-on (rank 64) on the language layers. I kept it in bf16 rather than the popular 4-bit setup, because style is a fine-grained target and I did not want rounding noise to blur it. A larger rank gave no better validation score, and an even larger one diverged.</p>
<p><strong>Reading in the writer's order.</strong> In the first stage the model simply reads the corpus. But I reordered each paper so the body comes before the introduction and abstract, and added fill-in-the-section copies. A writer knows the results before writing the introduction; I wanted the model to learn the same dependency.</p>
<p><strong>Separable stages.</strong> Each later stage puts a fresh LoRA on top of the merged earlier model, so I can always compare stage against stage and throw one away without losing the rest.</p>
<h2>Attempt one: write the paper from the outline</h2>
<p>For the first real task, I had Claude read each paper backwards into an argument map and a paragraph-by-paragraph plan. The model receives that plan and has to write the full paper. The loss is computed only on the paper itself.</p>
<p>By the numbers, it worked. Training loss fell from 0.78 to about 0.62. Validation perplexity dropped at every stage. The format rules that the untuned model failed on all ten validation papers, the trained model passed on nine.</p>
<figure class="panel">
<div class="fighead">Each stage made the model less surprised by real papers</div>
<div class="rows"><div class="row"><div>Untuned Qwen</div><div class="track"><div class="bar " style="width:79.49999999999984%"></div></div><div class="v">2.159</div></div><div class="row"><div>After reading</div><div class="track"><div class="bar " style="width:52.99999999999989%"></div></div><div class="v">2.106</div></div><div class="row"><div>After outline training</div><div class="track"><div class="bar hi" style="width:18.99999999999989%"></div></div><div class="v">2.038</div></div></div>
<figcaption>Validation perplexity on held-out papers, lower is better. Note the axis starts at 2.0 to make the differences visible.</figcaption>
</figure>
<p>Then I read the output. The three problems were smaller. The sentences sounded more like us. But I still was not satisfied. Paragraphs came out shorter than planned, about 60 to 90 percent of the intended length, which is the compression problem again. Across ten papers the model invented 148 numbers, mostly in tables. Sometimes it got stuck repeating itself. I was still rebuilding whole paragraphs, just slightly better ones.</p>
<h2>Change the target</h2>
<p>Looking back, the goal was too big. A 27B model has limited ability to follow the logic of an entire paper. Asking it to understand that logic completely and then produce every paragraph from a plan may simply not be realistic. And it was asking the model to do the thing it is worst at, holding a long argument together, while the thing I actually needed was the thing it is best at: sounding like someone.</p>
<p>So I turned the task around. Instead of <em>generating</em>, the model would <em>rewrite</em>. A strong model writes a draft that has the facts right, as sci-skill already does. My fine-tuned model receives the paper so far plus that draft of the next section, and returns a short summary of what it changed followed by the section in our group's voice. The training target is the original human text.</p>
<p>The hard part was making the drafts. They had to look like real AI drafts and keep the facts, but must not leak the original wording, or the model would only learn to swap words. The solution was a blind draft: one model writes a complete outline of the original section, and another writes the draft from that outline without ever seeing the original. Half of the drafts came from Sonnet and half from Opus. These lost only 2 percent of the numbers, compared with 11 to 31 percent for drafts made from the argument map alone. Five small pilots before the real run also taught me that papers from before about 2000 teach outdated habits, and that the smallest model quietly changes numbers.</p>
<h2>What the numbers say</h2>
<p>Training went as expected: loss fell from about 0.85 to under 0.4. Validation loss told a more interesting story.</p>
<div class="pair">
<figure class="panel">
<div class="fighead">Validation loss bottomed out after one epoch</div>
<div class="key"><span><i style="background:var(--teal)"></i>full run (1,302 samples)</span><span><i style="background:var(--mute)"></i>half run (664 samples)</span></div>
<div class="fig"><svg viewBox="0 0 700 280" role="img" aria-label="Validation loss by epoch for the full and half rewrite runs"><line x1="48" x2="684" y1="246" y2="246" stroke="var(--rule)"></line><text x="40" y="250" text-anchor="end">0.64</text><line x1="48" x2="684" y1="188.49999999999991" y2="188.49999999999991" stroke="var(--rule)"></line><text x="40" y="192.49999999999991" text-anchor="end">0.66</text><line x1="48" x2="684" y1="130.99999999999983" y2="130.99999999999983" stroke="var(--rule)"></line><text x="40" y="134.99999999999983" text-anchor="end">0.68</text><line x1="48" x2="684" y1="73.50000000000009" y2="73.50000000000009" stroke="var(--rule)"></line><text x="40" y="77.50000000000009" text-anchor="end">0.70</text><line x1="48" x2="684" y1="16" y2="16" stroke="var(--rule)"></line><text x="40" y="20" text-anchor="end">0.72</text><text x="48" y="268" text-anchor="middle">0.5</text><text x="175.2" y="268" text-anchor="middle">1</text><text x="302.4" y="268" text-anchor="middle">1.5</text><text x="429.59999999999997" y="268" text-anchor="middle">2</text><text x="556.8" y="268" text-anchor="middle">2.5</text><text x="684" y="268" text-anchor="middle">3</text><text x="684" y="268" text-anchor="end" style="fill:var(--mute)">epoch</text><path d="M48.0 148.2L175.2 182.7L302.4 131.0L429.6 142.5L556.8 62.0L684.0 47.6" fill="none" stroke="var(--mute)" stroke-width="2.5"></path><path d="M48.0 182.7L175.2 211.5L302.4 179.9L429.6 177.0" fill="none" stroke="var(--teal)" stroke-width="3.5"></path><circle cx="48" cy="148.24999999999986" r="3.5" fill="var(--mute)"></circle><circle cx="175.2" cy="182.74999999999991" r="3.5" fill="var(--mute)"></circle><circle cx="302.4" cy="130.99999999999983" r="3.5" fill="var(--mute)"></circle><circle cx="429.59999999999997" cy="142.49999999999986" r="3.5" fill="var(--mute)"></circle><circle cx="556.8" cy="62.000000000000064" r="3.5" fill="var(--mute)"></circle><circle cx="684" cy="47.62500000000004" r="3.5" fill="var(--mute)"></circle><circle cx="48" cy="182.74999999999991" r="4.5" fill="var(--teal)"></circle><circle cx="175.2" cy="211.49999999999994" r="4.5" fill="var(--teal)"></circle><circle cx="302.4" cy="179.87499999999991" r="4.5" fill="var(--teal)"></circle><circle cx="429.59999999999997" cy="176.99999999999991" r="4.5" fill="var(--teal)"></circle><line x1="175.2" x2="175.2" y1="219.49999999999994" y2="228.74999999999997" stroke="var(--ink)"></line><text x="181.2" y="231.62499999999997">lowest</text><text x="684" y="37.62500000000004" text-anchor="end">rising</text></svg></div>
<figcaption>So I picked checkpoints by reading their output, not by loss.</figcaption>
</figure>
<figure class="panel">
<div class="fighead">Only the rewrite models learned the reply format</div>
<div class="scroll">
<table>
<thead><tr><th>Model</th><th class="n">Adds nothing</th><th class="n">Right format</th></tr></thead>
<tbody><tr class=""><td>Untuned Qwen</td><td class="n">59</td><td class="n">0</td></tr><tr class=""><td>After reading</td><td class="n">63</td><td class="n">0</td></tr><tr class=""><td>Outline model</td><td class="n">64</td><td class="n">0</td></tr><tr class=""><td>Claude Sonnet</td><td class="n">60</td><td class="n">50</td></tr><tr class=""><td>Rewrite, half run</td><td class="n">67</td><td class="n">64</td></tr><tr class=""><td>Rewrite, full, epoch 1</td><td class="n">65</td><td class="n">65</td></tr><tr class="hi"><td>Rewrite, full, epoch 1.5</td><td class="n">65</td><td class="n">66</td></tr></tbody>
</table>
</div>
<figcaption>Out of 67 validation sections. "Adds nothing" means no number, citation or reference that was not in the draft.</figcaption>
</figure>
</div>
<figure class="panel">
<div class="fighead">The rewrites sit inside the range of real papers more often than the original does</div>
<div class="rows"><div class="row"><div>Claude Sonnet</div><div class="track"><div class="bar ai" style="width:56.41025641025641%"></div><div class="ref" style="left:82.05128205128204%"></div></div><div class="v">22 / 39</div></div><div class="row"><div>Untuned Qwen</div><div class="track"><div class="bar " style="width:56.41025641025641%"></div><div class="ref" style="left:82.05128205128204%"></div></div><div class="v">22 / 39</div></div><div class="row"><div>AI draft (input)</div><div class="track"><div class="bar ai" style="width:61.53846153846154%"></div><div class="ref" style="left:82.05128205128204%"></div></div><div class="v">24 / 39</div></div><div class="row"><div>Outline model</div><div class="track"><div class="bar " style="width:74.35897435897436%"></div><div class="ref" style="left:82.05128205128204%"></div></div><div class="v">29 / 39</div></div><div class="row"><div>Rewrite, full, ep. 1</div><div class="track"><div class="bar hi" style="width:74.35897435897436%"></div><div class="ref" style="left:82.05128205128204%"></div></div><div class="v">29 / 39</div></div><div class="row"><div>Rewrite, half, ep. 2</div><div class="track"><div class="bar hi" style="width:87.17948717948718%"></div><div class="ref" style="left:82.05128205128204%"></div></div><div class="v">34 / 39</div></div><div class="row"><div>Rewrite, full, ep. 1.5</div><div class="track"><div class="bar hi" style="width:89.74358974358975%"></div><div class="ref" style="left:82.05128205128204%"></div></div><div class="v">35 / 39</div></div><div class="row" style="color:var(--mute)"><div>Original text</div><div></div><div class="v">32 / 39</div></div></div>
<figcaption>Out of 39 countable sentence features (length, linking words, passives and more), how many fall inside the range of the 99 training papers. Dashed line: the original human text.</figcaption>
</figure>
<div class="limits">
<strong class="sans" style="font-size:15px">What the numbers do not say</strong>
<ul>
<li>The validation set is small: 67 sections from 5 papers, one random seed.</li>
<li>No rewrite is, on average, closer word-for-word to the original than the draft was. The model writes <em>like</em> us, not <em>what</em> we wrote.</li>
<li>It sometimes drops content. In a hand check, 9 of 30 flagged drops were real losses.</li>
<li>General science knowledge dipped slightly after training (quiz score 0.853 to 0.838).</li>
</ul>
</div>
<h2>What the vibe says</h2>
<p>Metrics tell me the model is moving in the right direction. But the reason I started this was a feeling, and the honest test is whether the feeling changed. I used the model on my own sections for a while. My verdict:</p>
<blockquote>It still cannot do the work end to end. I would not paste its output into a paper unread. But its rewrites are easier for me to follow, and they need very few edits to reach something I am happy with, far fewer than text written directly by Claude.</blockquote>
<p>The kind of editing changed. Before, I restructured whole paragraphs. Now I change a sentence here and a word there. A few real examples from a published paper held out for validation, shortened:</p>
<div class="ex">
<div class="d"><div class="lbl">AI draft</div>First, we assume that the UCDs are free of gas during their entire evolution. … Second, we assume that the only mass loss is the gas expelled by stellar evolution…</div>
<div class="m"><div class="lbl">Rewrite</div><mark>If we assume</mark> that the UCDs are <mark>gas-free</mark> over their entire evolution, <mark>our predictions are valid for pure stellar populations.</mark> We <mark>further</mark> assume that the only mass-loss mechanism is stellar evolution…</div>
</div>
<p class="exnote">A numbered checklist becomes an argument: the assumption now says what it buys.</p>
<div class="ex">
<div class="d"><div class="lbl">AI draft</div>…largest within the first ≈100 Myr, which is the period in which the most massive stars evolve into dark remnants.</div>
<div class="m"><div class="lbl">Rewrite</div>…largest <mark>in</mark> the first ≈100 Myr, <mark>when</mark> the most massive stars <mark>turn into remnants</mark>.</div>
</div>
<p class="exnote">The same content in half the words.</p>
<div class="ex">
<div class="d"><div class="lbl">AI draft</div>A massive UCD would then form within one intense starburst, and the first UCDs would appear together with the first massive galaxies…</div>
<div class="m"><div class="lbl">Rewrite</div>A massive UCD <mark>thus forms in a single</mark> intense starburst, and the first UCDs <mark>thus</mark> formed would appear <mark>at the same time as</mark> the first massive galaxies…</div>
</div>
<p class="exnote">Better, but now there are two "thus" in one sentence. This is exactly the word-level edit I still make by hand.</p>
<h2>What I learned</h2>
<p>The target was wrong from the beginning. I set out to have the model take over the writing. Luckily I noticed early enough and revised it. AI cannot fully take over this work, at least not now and not at this size. The reasonable goal is to have it remove as much of my work as possible, and leave me the part where my judgment actually matters.</p>
<p>That is also what sci-skill does, when I am honest about it. It does not write my papers. It gets the facts and the structure right so I start from a correct draft instead of a blank page. This model takes the next step: it turns that correct draft into something that sounds like a person in my field, so my edits shrink from paragraphs to words. Neither one is end to end. Together they change what my job looks like.</p>
<h2>AI should speak our language</h2>
<p>The last thing is the one I care about most, and it was the real reason I started this project. For months I adapted to the model. I learned which prompts it liked, which phrasings it understood, which checks catch its habits. That is backwards. AI output should not be scripture that has to be studied and interpreted before you can use it. It should be direct and easy to read.</p>
</div>
