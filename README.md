# Recognizing Symplectic Graphs from Affine Designs

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25136068-blue.svg)](https://doi.org/10.5281/zenodo.25136068) · Originally published 2026-12-12 ([10.5281/zenodo.25136069](https://doi.org/10.5281/zenodo.25136069))

Tavis Rudd · Working notes · December 2026

[Read the paper (PDF)](main.pdf) · [Build instructions](#build) · [GitHub repository](https://github.com/tavisrudd/symplectic-graph-reconstruction)

Two rings of order four give graphs on 120 vertices. Each vertex has 92 neighbours, and even the common-neighbour counts agree. Can you tell which ring was used?

The graph remembers a partition into fifteen affine spaces. Between two spaces over orthogonal points, adjacency records how their parallel hyperplanes were matched. This description works for both graph constructions of Bhowmik and Goryainov over every finite commutative ring with three ideals. In symplectic rank at least two, either graph distinguishes the dual numbers from the length-two Witt ring.

## What if we choose the matchings ourselves?

Start with ordinary affine fibres on the symplectic design. Assign the directions and match their levels arbitrarily. In rank at least three, one count detects when coordinates can be chosen so that the matchings become translations satisfying a linearity condition on isotropic lines.

For either adjacency rule, the graphs passing the test have exactly two isomorphism types in odd characteristic. In characteristic two there is one split type and a projective line of further types modulo field automorphisms. Over the binary field this gives four types.

When the field has more than two elements we can restrict the test to matched pairs. Over the binary field a separate example explains the restriction. Checking only matched pairs can miss a graph with **six** double perpendiculars for matched pairs and **four** for unmatched pairs over the same two points.

Sections 1–3 give the construction, recognition proof and classification. Sections 4–6 prove the algebraic results used to count the types.

## Build

With Nix flakes enabled and GNU Make installed, run `make check` in the repository root. It rebuilds the manuscript and compares the PDF byte for byte with `main.pdf`.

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
