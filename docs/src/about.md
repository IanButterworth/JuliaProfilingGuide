# About

## How it was made

Tools were checked in December 2026. Unless a page says otherwise, the output and screenshots are from real runs of
[`examples/demo.jl`](https://github.com/IanButterworth/JuliaProfilingGuide/blob/main/examples/demo.jl) on:

- Julia 1.13.5 on an Apple M5 Pro, macOS 27.2
- Julia 1.13.4 on an AMD Ryzen 9 5950X, Linux 7.0, for `perf`, samply and LinuxPerf

Long paths in text output were shortened. The scripts are in
[`capture/`](https://github.com/IanButterworth/JuliaProfilingGuide/tree/main/capture).

**Not everything was run.** The last line of each tool's page says whether we ran it or described it from its
documentation. We have no first-hand results for the GPU, cluster and Windows tools, VTune, uProf or Valgrind.

The list of tools came from the Julia manual, the General registry, GitHub, and what people recommend on
[Julia Discourse](https://discourse.julialang.org). Useful threads:

- [Alternatives to flame graphs](https://discourse.julialang.org/t/103328)
- [Line-by-line allocation analysis](https://discourse.julialang.org/t/74552)
- [Tracking the total memory of a process](https://discourse.julialang.org/t/91167)
- [How to profile Julia MPI code?](https://discourse.julialang.org/t/57136)
- [Which visualizers show type instability?](https://discourse.julialang.org/t/125376)

## Problems and fixes

Trying the tools for this guide turned up a few bugs. This section follows each one until it is fixed.

| Problem | Where | Status |
|:--|:--|:--|
| [`@profile_walltime` crashes or hangs](#Wall-time-profiler-crashes) | Julia 1.13 and later | [Fix submitted: #65739](https://github.com/JuliaLang/julia/pull/65739) |
| [The manual says `perf` needs a custom build](#perf-and-the-manual) | Julia manual | [Fix submitted: #65740](https://github.com/JuliaLang/julia/pull/65740) |
| [No details when you hover over the flame graph](#StatProfilerHTML-hover-details) | StatProfilerHTML 1.6.2 | [Fix submitted: #38](https://github.com/tkluck/StatProfilerHTML.jl/pull/38) |
| [An error outside an interactive REPL](#AllocationViewer-in-scripts) | AllocationViewer 0.1.0 | Fixed by its author, not released yet |

### Wall-time profiler crashes

With 500 tasks blocked on a channel and 4 threads, all 7 runs worked on Julia 1.12.7. On a Mac with 1.13.5, 2 of 4 runs
crashed and 1 hung. On Linux with 1.13.4, 1 of 3 crashed. The test is
[`capture/walltime_check.jl`](https://github.com/IanButterworth/JuliaProfilingGuide/blob/main/capture/walltime_check.jl).

The profiler marks a task while it reads its stack. Since 1.13 the scheduler could mistake that mark for a thread
number, and read far outside an array. With the fix, the same test passed 30 of 30 runs on a Mac and 20 of 20 on Linux.
The same version without it crashed in 12 of 12 and 8 of 20.

We also found a rarer, older problem that this doesn't fix: `wait` can fail with "cannot switch to task running on
another thread" while this profiler is on.

**Until then:** use Julia 1.12 for [`@profile_walltime`](tools/walltime.md).

### perf and the manual

The manual tells you to compile Julia with `USE_PERF_JITEVENTS=1`. That has long been the default on Linux, and the
official 1.13.4 download already names Julia functions in [`perf`](tools/perf.md). The fix corrects the text.

**Until then:** follow the commands in this guide with the Julia you have.

### StatProfilerHTML hover details

The flame graph contains a script that should show the method under the pointer. It was wrapped in CDATA markers
twice, which is a syntax error, so nothing happened. The fix removes the extra pair, and we checked in Chrome that the
details then appear.

**Until then:** the rest of [the report](tools/statprofilerhtml.md) works, including the links.

### AllocationViewer in scripts

It looked up the last command in the REPL history, which doesn't exist in a script. The fix is on its main branch.

**Until then:** use [AllocationViewer](tools/allocationviewer.md) from the normal Julia prompt, or run
`pkg> add AllocationViewer#master`.

## Disclosure

The guide's owner, Ian Butterworth, also wrote LiveCodeMap.jl and ProcessMonitor.jl. The text was written with
Claude Code (Claude Opus 5.5).

## Contributing

Each tool is one file in
[`docs/tools/`](https://github.com/IanButterworth/JuliaProfilingGuide/tree/main/docs/tools), which makes its page, its
card in the [tool library](library.md) and its entry in the picker. Corrections are welcome, above all for tools we
didn't run.

Images credited to other projects remain under those projects' licences.
