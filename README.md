# Recognizing Symplectic Graphs from Affine Designs

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25136068-blue.svg)](https://doi.org/10.5281/zenodo.25136068) · Originally published 2026-12-12 ([10.5281/zenodo.25136069](https://doi.org/10.5281/zenodo.25136069))

Tavis Rudd · Working notes · December 2026

[Read the paper (PDF)](https://tavisrudd.github.io/symplectic-graph-reconstruction/main.pdf) · [Recognition guide](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf) · [Fano proof](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf) · [Build instructions](#build) · [GitHub repository](https://github.com/tavisrudd/symplectic-graph-reconstruction)

Two rings of order four give graphs on 120 vertices. Each vertex has 92 neighbours, and even the common-neighbour counts agree. Can you tell which ring was used?

The graph remembers a partition into fifteen affine spaces. Between two spaces over orthogonal points, adjacency records how their parallel hyperplanes were matched. This description works for both graph constructions of Bhowmik and Goryainov over every finite commutative ring with three ideals. In symplectic rank at least two, either graph distinguishes the dual numbers from the length-two Witt ring.

## What if we choose the matchings ourselves?

Start with ordinary affine fibres on the symplectic design. Assign the directions and match their levels arbitrarily. In rank at least three, one count detects when coordinates can be chosen so that the matchings become translations satisfying a linearity condition on isotropic lines.

For either adjacency rule, the graphs passing the test have exactly two isomorphism types in odd characteristic. In characteristic two there is one split type and a projective line of further types modulo field automorphisms. Over the binary field this gives four types.

When the field has more than two elements we can restrict the test to matched pairs. Over the binary field a separate example explains the restriction. Checking only matched pairs can miss a graph with **six** double perpendiculars for matched pairs and **four** for unmatched pairs over the same two points.

Sections 1–3 give the construction, recognition proof and classification. Sections 4–6 prove the algebraic results used to count the types.

## Recognizing symplectic graphs from affine matchings

[Open the recognition guide (PDF)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf). Try covering the last column on plate 3. The entries change, but the number of distinct rows stays the same. That small observation lets us recover a line the test never visits.

[![Cover. The third box can lose both of its vertices.](visual_proof/pages/page-1.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf)

<p>
<a id="recognition-thumbnails" name="recognition-thumbnails"></a><a name="user-content-recognition-thumbnails"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=2"><img src="visual_proof/pages/page-2.png" width="110" alt="Go to recognition plate 1"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=3"><img src="visual_proof/pages/page-3.png" width="110" alt="Go to recognition plate 2"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=4"><img src="visual_proof/pages/page-4.png" width="110" alt="Go to recognition plate 3"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=5"><img src="visual_proof/pages/page-5.png" width="110" alt="Go to recognition plate 4"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=6"><img src="visual_proof/pages/page-6.png" width="110" alt="Go to recognition plate 5"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=7"><img src="visual_proof/pages/page-7.png" width="110" alt="Go to recognition plate 6"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=8"><img src="visual_proof/pages/page-8.png" width="110" alt="Go to recognition plate 7"></a>
</p>

<details>
<summary><strong>Show or hide all 7 plates</strong></summary>

<a id="recognition-plate-1" name="recognition-plate-1"></a><a name="user-content-recognition-plate-1"></a>[↑ Thumbnails](#user-content-recognition-thumbnails)

[![Plate 1. Matching parallel levels determines the edge blocks in each graph.](visual_proof/pages/page-2.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=2)

<a id="recognition-plate-2" name="recognition-plate-2"></a><a name="user-content-recognition-plate-2"></a>[↑ Thumbnails](#user-content-recognition-thumbnails)

[![Plate 2. Two cuts leave at most q survivors per point of a line.](visual_proof/pages/page-3.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=3)

<a id="recognition-plate-3" name="recognition-plate-3"></a><a name="user-content-recognition-plate-3"></a>[↑ Thumbnails](#user-content-recognition-thumbnails)

[![Plate 3. Hiding one column leaves four distinct triples on both sides, so both ranks are two.](visual_proof/pages/page-4.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=4)

<a id="recognition-plate-4" name="recognition-plate-4"></a><a name="user-content-recognition-plate-4"></a>[↑ Thumbnails](#user-content-recognition-thumbnails)

[![Plate 4. Intersecting two planes recovers a missing line.](visual_proof/pages/page-5.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=5)

<a id="recognition-plate-5" name="recognition-plate-5"></a><a name="user-content-recognition-plate-5"></a>[↑ Thumbnails](#user-content-recognition-thumbnails)

[![Plate 5. Comparing slopes around triangles leaves shifts whose defects must be linear.](visual_proof/pages/page-6.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=6)

<a id="recognition-plate-6" name="recognition-plate-6"></a><a name="user-content-recognition-plate-6"></a>[↑ Thumbnails](#user-content-recognition-thumbnails)

[![Plate 6. The binary example passes every matched test and fails the unmatched ones.](visual_proof/pages/page-7.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=7)

<a id="recognition-plate-7" name="recognition-plate-7"></a><a name="user-content-recognition-plate-7"></a>[↑ Thumbnails](#user-content-recognition-thumbnails)

[![Plate 7. Squaring folds the four-element field into three orbits, giving five graph types with the split type and infinity.](visual_proof/pages/page-8.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf#page=8)

</details>

## Two nonisomorphic symplectic graphs on 120 vertices

[Open the Fano proof (PDF)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf). Return to the two 120-vertex graphs. An isomorphism would have to solve seven equations. Add them by point instead of by line and every unknown disappears.

[![Cover. The Fano plane on the seven nonzero binary triples.](visual_proof/fano-pages/page-1.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf)

<p>
<a id="fano-thumbnails" name="fano-thumbnails"></a><a name="user-content-fano-thumbnails"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf#page=2"><img src="visual_proof/fano-pages/page-2.png" width="150" alt="Go to Fano plate 1"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf#page=3"><img src="visual_proof/fano-pages/page-3.png" width="150" alt="Go to Fano plate 2"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf#page=4"><img src="visual_proof/fano-pages/page-4.png" width="150" alt="Go to Fano plate 3"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf#page=5"><img src="visual_proof/fano-pages/page-5.png" width="150" alt="Go to Fano plate 4"></a>
<a href="https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf#page=6"><img src="visual_proof/fano-pages/page-6.png" width="150" alt="Go to Fano plate 5"></a>
</p>

<details>
<summary><strong>Show or hide all 5 plates</strong></summary>

<a id="fano-plate-1" name="fano-plate-1"></a><a name="user-content-fano-plate-1"></a>[↑ Thumbnails](#user-content-fano-thumbnails)

[![Plate 1. The pairing digit decides which four-by-four blocks are edges.](visual_proof/fano-pages/page-2.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf#page=2)

<a id="fano-plate-2" name="fano-plate-2"></a><a name="user-content-fano-plate-2"></a>[↑ Thumbnails](#user-content-fano-thumbnails)

[![Plate 2. Common-neighbour counts of 76 and 70 recover the fibres.](visual_proof/fano-pages/page-3.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf#page=3)

<a id="fano-plate-3" name="fano-plate-3"></a><a name="user-content-fano-plate-3"></a>[↑ Thumbnails](#user-content-fano-thumbnails)

[![Plate 3. Three independent tests force a translation of the binary heights.](visual_proof/fano-pages/page-4.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf#page=4)

<a id="fano-plate-4" name="fano-plate-4"></a><a name="user-content-fano-plate-4"></a>[↑ Thumbnails](#user-content-fano-thumbnails)

[![Plate 4. The three equations on one line leave a single carry digit.](visual_proof/fano-pages/page-5.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf#page=5)

<a id="fano-plate-5" name="fano-plate-5"></a><a name="user-content-fano-plate-5"></a>[↑ Thumbnails](#user-content-fano-thumbnails)

[![Plate 5. Every height cancels and only the dashed line contributes a carry, forcing zero to equal one.](visual_proof/fano-pages/page-6.png)](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf#page=6)

</details>

## Build

With Nix flakes enabled and GNU Make installed, run `make check` in the repository root. It rebuilds the manuscript, both visual companions and all fourteen page images, then compares each file byte for byte with the checked-in copy.

## AI assistance

This project was developed with extensive assistance from OpenAI Codex and
Anthropic Claude. Under the author's direction, the systems assisted with
proof exploration, literature research, exact computation, verification,
and manuscript drafting and revision. The author checked the resulting
arguments, computations, code, and cited sources, reviewed and edited all
AI-assisted material, and assumes responsibility for all content.

## Citation

Tavis Rudd, *Recognizing Symplectic Graphs from Affine Designs*, working notes, December 2026, DOI [10.5281/zenodo.25136068](https://doi.org/10.5281/zenodo.25136068).

## License

Creative Commons Attribution 4.0 International. [License text](LICENSE)
