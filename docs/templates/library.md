# Tool library

All {{n}} tools, grouped by the question they answer. The ones to try first come first in each group. Open a tool for a
quick start, its strengths and weaknesses, and when to use something else.

To compare approaches rather than tools, go to [the side-by-side tables](#Side-by-side).

## Where the time goes

Start with a flame graph, and only then look closer. Nearly all of these draw the samples of Julia's own
[`Profile`](tools/profile.md), so choose by where you work.

{{time}}

## Type problems

You found a red bar in a flame graph, which means dynamic dispatch. These find the cause.

{{types}}

## Waiting and order

The program is slow, but the processor isn't busy. An ordinary profile shows only running code, so it can't explain
this. The last few show *when* things happen, which helps when several tasks or threads depend on each other.

{{waiting}}

## Memory

There are two different questions. *What allocates?* is about speed. *What is still alive?* is about leaks and large
footprints. They need different tools.

{{memory}}

## Compilation and load time

Why is the first call slow? Why does `using` take so long? A CPU profile of a first call is mostly compiler internals.
These name your methods instead. Precompilation runs in separate processes, so use [perf](tools/perf.md) or
[samply](tools/samply.md) for that, or `Pkg.precompile(timing = true)` for the time per package.

{{compile}}

## Native code and hardware

These look at the whole process from outside: Julia code, the runtime, BLAS and the kernel. Julia compiles code while
running, so a native profiler needs help to name your functions. This is what we saw with official builds:

| | Names your functions | Names Base and the runtime |
|:--|:--|:--|
| `perf` on Linux | Yes, with `ENABLE_JITPROFILING=1` and `perf inject` | Yes |
| samply on Linux | Yes, with `ENABLE_JITPROFILING=1` | Yes |
| VTune on x86-64 Linux | Support is built in; not tested by us | Not tested |
| samply, Instruments and `sample` on macOS | **No** | Yes |
| Nsight Systems | Not tested by us | Not tested |
| Windows tools | Support is not built in; not tested by us | Not tested |

{{native}}

## GPUs and clusters

A CPU profiler shows only the CPU side: submitting work, then waiting. GPU calls return before the work is done, so
`@time` can be badly wrong. For threads on one machine, start with `Profile.print(groupby = :thread)`,
[`@lock_conflicts`](tools/locks.md) and [LIKWID](tools/likwid.md), and check `BLAS.get_num_threads()`.

[Nsight Systems](tools/nsight.md) and [NVTX.jl](tools/nvtx.md) cover GPU work too, but are listed above because they
also work for CPU code.

{{gpu}}

## Checking a change

A profiler tells you *where*. A benchmark tells you *whether your change helped*.

{{change}}

## Side by side

### Built in, instrumented or native?

| | Julia's `Profile` | Native profiler (`perf`, samply, Instruments) | Labels in your code (TimerOutputs, Tracy, NVTX) |
|:--|:--|:--|:--|
| Names Julia functions | Yes, with line numbers and inlined calls | Linux: yes, with a setting. macOS: not JIT code | You choose the names |
| Shows C and runtime code | Optional (`C = true`) | Yes, its strong point | Only what you label |
| Marks dynamic dispatch and GC | Yes, in most viewers | You have to know the runtime's function names | No |
| Sees startup and precompilation | Not easily | Yes, from the first instruction | Not easily |
| Code changes | Wrap a call | None | Yes |
| Exact call counts | No | No | Yes |

**Our advice:** use Julia's own profiler until it leaves a question open. Go native when the time is inside C code, the
runtime or the kernel. Add labels when you need exact counts, a timeline, or numbers that stay comparable between runs.

### Which viewer?

| You are | Use | But |
|:--|:--|:--|
| In VS Code | [`@profview`](tools/vscode.md) | The time of a function called from many places is split up |
| In a plain REPL | [ProfileCanvas](tools/profilecanvas.md) | Few analysis features |
| Over ssh | [TerminalScope](tools/terminalscope.md) | New, with many dependencies |
| Asking "who calls this?" | [PProf](tools/pprof.md) | No colours for dispatch or GC |
| Asking "when?" | [ProfilePerfetto](tools/perfetto.md) | Runs your code several times by default |
| Fixing type problems | [ProfileView](tools/profileview.md) | Needs a working GTK |
| Sending results to someone | [StatProfilerHTML](tools/statprofilerhtml.md) | Includes your source code and paths |

### What each approach costs

| Approach | Effect on your program | Can you trust the times? |
|:--|:--|:--|
| CPU sampling at 1 ms | Usually a few percent or less | Yes, for anything with enough samples |
| LiveCodeMap | 1 to 3% in its authors' single-threaded test | Yes, with a rolling average |
| Allocation profiling | Depends on `sample_rate`; at 1.0 it is very slow | Use it for counts and sizes, not for time |
| `--track-allocation` | Slow, and it changes the generated code | No. Read the byte counts only |
| TimerOutputs | Well under a microsecond per section | Yes, if each section is much longer than that |
| Heap snapshot | Pauses the process, for seconds or more | Not a timing tool |
| Valgrind | Often 20 to 50 times slower | Only the simulated counts |
