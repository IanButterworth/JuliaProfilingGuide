+++
group = "gpu"
order = 1
ask = ["gpu", "timeline"]
name = "CUDA.@profile"
kind = "gpu"
url = "https://cuda.juliagpu.org/stable/development/profiling/"
os = ["linux", "win"]
line = "What the NVIDIA GPU did, and how long it sat idle."
good = ["Built into CUDA.jl", "Shows idle time first, which is the usual problem", "Can export to Perfetto, and read hardware metrics for each kernel"]
bad = ["Less detail than NVIDIA's own tools", "The newest features need a recent CUDA.jl"]
instead = [["nsight", "you need the whole application"], ["nsightcompute", "you need the inside of one kernel"]]
can = "names timeline counts share ssh"
cost = "Low"
tested = "docs"
start = '''
julia> CUDA.@profile sin.(a)
Profiler ran for 11.93 ms, capturing 8 events.

Host-side activity: calling CUDA APIs took 437.26 µs (3.67% of the trace)
Device-side activity: GPU was busy for 11.48 ms (96.20% of the trace)
'''
+++

Warm up first, so that you don't profile kernel compilation. Don't use `@time`: GPU calls return before the work is done. `CUDA.@elapsed` waits for it.

**Look at the idle time first.** If the GPU is often idle, the problem is on the CPU side: too many small kernels, copies or synchronization. If it is always busy, look at the kernels.

- `CUDA.@profile trace=true` lists events in order.
- `CUDA.@metrics` shows whether each kernel is limited by compute or by memory.
- `CUDA.Profile.write_trace("trace.json", p)` saves a trace for [Perfetto](https://ui.perfetto.dev).
