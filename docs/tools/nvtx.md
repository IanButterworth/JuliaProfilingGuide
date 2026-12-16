+++
group = "waiting"
order = 8
ask = ["timeline", "gpu"]
name = "NVTX.jl"
kind = "package"
url = "https://github.com/JuliaGPU/NVTX.jl"
os = ["linux", "win"]
line = "Labels your code on the Nsight Systems timeline. For CPU code as well as GPU."
good = ["Almost free when nothing is listening, so you can leave it in", "Can show Julia's GC", "Handles MPI well"]
bad = ["Needs Nsight Systems to see anything", "You only see what you label"]
instead = [["timeroutputs", "a table is enough"], ["tracy", "you want to watch it live"]]
can = "timeline counts share"
cost = "Almost none when off"
tested = "docs"
setup = 3
code = true
start = '''
using NVTX

NVTX.@range "smooth" begin
    ys = smooth(xs, window)
end

NVTX.@annotate function rank(xs)
    sort(xs; by = abs, rev = true)
end
'''
+++

```bash
nsys profile --trace=nvtx julia script.jl
```
