+++
group = "native"
order = 1
ask = ["cpu", "counters", "live", "latency"]
name = "perf"
kind = "native"
url = "https://perfwiki.github.io/"
os = ["linux"]
setup = 2
line = "The Linux profiler. Sees Julia, C, the GC and the kernel together."
good = ["Sees everything, from the first instruction", "Follows child processes, so it can profile precompilation", "Reads hardware counters", "Names your Julia functions with official builds"]
bad = ["Linux only", "Inlined Julia calls are mostly lost", "Three commands to get a report"]
instead = [["samply", "you want a better picture of the same data"], ["profile", "the time is in Julia code"]]
can = "names ccode live compile share ssh"
partly = "waiting timeline"
cost = "Low"
tested = "yes"
problem = "perf-and-the-manual"
start = '''
$ export ENABLE_JITPROFILING=1
$ perf record -k 1 -g -F 999 -o perf.data julia script.jl
$ perf inject --jit -i perf.data -o perf.jit.data
$ perf report -i perf.jit.data --no-children
'''
+++

If it says you lack permission: `sudo sysctl kernel.perf_event_paranoid=1`. The `-k 1` is needed to match the JIT code to the samples.

```text
# Overhead  Shared Object                Symbol
    13.65%  sys.so                       [.] julia_writeshortest_17065.2
     9.64%  jitted-525687-53.so          [.] julia_partition!_140
     6.16%  libjulia-internal.so.1.13.4  [.] ijl_gc_small_alloc
     5.96%  libjulia-internal.so.1.13.4  [.] gc_mark_objarray.constprop.0
     5.77%  libjulia-internal.so.1.13.4  [.] ijl_apply_generic
     3.88%  jitted-525687-37.so          [.] julia_smooth_184
```

## Names to know

| Symbol | Means |
|:--|:--|
| `julia_name_123`, `jitted-*.so` | Your code, compiled in this session |
| `sys.so` | Base, from the system image |
| `ijl_apply_generic` | Dynamic dispatch. High in the list, look for type instability |
| `gc_mark_*`, `gc_sweep_*` | Garbage collection |
| `*gc_small_alloc*`, `*gc_alloc*` | Allocation |
| `libLLVM`, `jl_compile*` | Compilation |
| `blas_thread_server` | OpenBLAS threads waiting for work |

## More to try

`perf stat julia script.jl` summarises the counters, `perf top -p $PID` is a live view, and `perf record -g -p $PID -- sleep 5` records a process that is already running. Each run leaves files in `~/.debug/jit`; clear it now and then.
