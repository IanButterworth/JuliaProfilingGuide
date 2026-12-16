# How profilers work

## Sampling, instrumenting and counting

A **sampling** profiler interrupts the program at regular intervals and writes down the stack. `Profile`,
`perf`, samply and Instruments work this way. It costs little and needs no code changes, but it is a
statistical estimate: it can tell you that a function took 30% of the time, not how often it was called.

An **instrumenting** profiler records when labelled sections start and end. TimerOutputs, Tracy and NVTX
work this way. It gives exact counts and durations for what you labelled, and nothing about the rest.

A **counting** tool reads the processor's own counters, for example cache misses. It tells you why code is
slow at the hardware level. LinuxPerf and LIKWID work this way.

## CPU time is not wall time

Suppose a program computes for 1 second and waits on a download for 9. A CPU profile describes only that
1 second. If `@time` reports far more time than the profile has samples for, the program was waiting, and
you need [a wall-time profile](tools/walltime.md).

## Reading a flame graph

- **Width** is the share of samples. It is the only thing that matters at first.
- **Vertical position** is call depth. Some viewers grow upwards (flame), others downwards (icicle).
- **Left to right is not time**, except in timeline viewers such as Perfetto. Neighbours are just
  neighbours.
- **Self time** is the part of a bar with nothing stacked on it. That code was itself running.

In the Julia viewers based on FlameGraphs.jl, and in VS Code:

- **Red** marks runtime dispatch: Julia couldn't work out the method in advance. A red `eval` near the root
  is normal. Red in the middle of your code is worth fixing.
- **Yellow or orange** marks allocation that triggered garbage collection.

```@raw html
<figure class="shot">
<a href="../assets/live/profilesvg.svg"><img src="../assets/live/profilesvg.svg" alt="Flame graph of the demo: smooth, score, rank and histogram side by side. score is red, and the allocations inside smooth and histogram are orange."></a>
<figcaption>The demo in ProfileSVG. <code>score</code> is red, because of an untyped struct field. The orange tips are allocations in <code>smooth</code> and <code>histogram</code>. The tall tower is <code>sort</code>: deep, but not the widest.</figcaption>
</figure>
```

## Six ways to fool yourself

1. **Profiling compilation.** The first call compiles. Run once before profiling, unless compilation is what
   you want to see.
2. **Too few samples.** With `N` samples the error is about `√N`. A line with 9 samples could just as
   well have had 6 or 12. Loop the call until you have a few hundred samples where you care.
3. **A full buffer.** A long run can fill the sample buffer, and the rest is lost. Julia warns you. Raise it
   with `Profile.init(n = 10^8)`.
4. **Old samples.** `@profile` adds to what is already there. Call `Profile.clear()` first. The
   `@profview` macros do it for you.
5. **Idle threads.** Julia samples all its threads, including those with nothing to do. `wait` and
   `poptask` at the top of a profile, or `__psynch_cvwait` in C, usually mean an idle thread.
6. **Blaming the messenger.** A wide `getindex` or `sort` may be fine code called too often. Read up the
   stack until you reach your own.

Profile code that looks like the real workload, too. A small input can fit in cache and hide the problem.
