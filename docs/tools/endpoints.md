+++
group = "time"
order = 13
ask = ["cpu", "alloc", "leak", "live"]
name = "ProfileEndpoints.jl"
kind = "package"
url = "https://github.com/JuliaPerf/ProfileEndpoints.jl"
line = "Profiles a running service over HTTP."
good = ["The process stays up", "One port for CPU, allocations, heap and stuck tasks"]
bad = ["You have to add it before you need it", "Anyone who can reach the port can slow or pause your service"]
instead = [["signal", "you can log in to the machine"], ["perf", "you didn't add it in time, on Linux"]]
can = "names lines allocs live share ssh"
partly = "waiting"
cost = "None until asked"
tested = "docs"
start = '''
using ProfileEndpoints
t = @async ProfileEndpoints.serve_profiling_server()     # port 16825
'''
+++

```bash
curl '127.0.0.1:16825/profile?duration=3'         --output cpu.pb.gz
curl '127.0.0.1:16825/allocs_profile?duration=3'  --output allocs.pb.gz
curl '127.0.0.1:16825/heap_snapshot'              --output heap.heapsnapshot
curl '127.0.0.1:16825/task_backtraces'            --output tasks.txt
```

```julia
using PProf
PProf.refresh(file = "cpu.pb.gz")
```

Keep it on localhost or behind authentication.
