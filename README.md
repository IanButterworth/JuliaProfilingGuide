# Profiling Julia

A guide to the profiling tools for Julia: what each is for, how to start, and the trade-offs. It covers the
standard library, packages, native OS profilers, hardware counters and GPUs.

**Read it at <https://ianbutterworth.github.io/JuliaProfilingGuide/>**

## Build it locally

```bash
julia --project=docs -e 'using Pkg; Pkg.instantiate()'
julia --project=docs docs/make.jl
python3 -m http.server -d docs/build
```

## Layout

| Path | Contents |
|:--|:--|
| `docs/tools/` | One file per tool: makes its page, its library card and its picker entry |
| `docs/templates/` | The home page and tool library, with the cards left out |
| `docs/showcase.toml` | The gallery on the home page |
| `docs/src/` | The other pages, images and scripts. `make.jl` adds the generated pages here |
| `examples/` | The demo program that the guide profiles, and its fixed version |
| `capture/` | Scripts that produced the profiles and screenshots |

Written with Claude Code (Claude Opus 5.5).
