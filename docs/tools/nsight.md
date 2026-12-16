+++
group = "native"
order = 6
ask = ["cpu", "timeline", "wait", "gpu"]
name = "Nsight Systems"
kind = "native"
url = "https://developer.nvidia.com/nsight-systems"
os = ["linux", "win"]
setup = 3
line = "NVIDIA's timeline of a whole program. Good for CPU code too, not just GPUs."
good = ["CPU samples, thread states, OS library calls and GPU work on one timeline", "Follows MPI programs", "Shows the ranges you label with NVTX"]
bad = ["A separate, large program to install", "On Linux, CPU sampling needs `perf_event_paranoid` at 2 or lower"]
instead = [["perf", "you only need a CPU profile"], ["tracy", "you want to watch it live"], ["nsightcompute", "you need the inside of one GPU kernel"]]
can = "ccode timeline waiting counts share"
partly = "names"
cost = "Low"
tested = "docs"
start = '''
$ nsys profile --trace=osrt,nvtx julia script.jl
'''
+++

This samples the CPU and records when each thread runs or waits. NVIDIA's guide lists no GPU requirement for that. We
haven't tested whether it names Julia's JIT-compiled functions, so add [NVTX](t:nvtx) ranges to find your own phases.

For GPU work, start Julia under it and use `CUDA.@profile external=true` in the session:

```bash
nsys launch julia
```

For MPI:

```bash
nsys profile --trace=nvtx,mpi --mpi-impl=openmpi mpiexec -n 2 julia --project script.jl
```
