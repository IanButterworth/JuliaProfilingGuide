+++
group = "gpu"
order = 7
ask = ["timeline", "wait"]
name = "Score-P / Extrae"
kind = "native"
url = "https://github.com/JuliaPerf/ScoreP.jl"
os = ["linux"]
setup = 3
line = "Traces across MPI ranks, for Vampir, Cube and Paraver."
good = ["Shows how ranks wait for each other", "Made for large clusters"]
bad = ["Experimental Julia support", "A lot of software to set up"]
instead = [["nsight", "all ranks are on a few machines"], ["timeroutputs", "a table from each rank is enough"]]
can = "timeline waiting counts share ssh"
cost = "Moderate"
tested = "docs"
code = true
+++

[ScoreP.jl](https://github.com/JuliaPerf/ScoreP.jl) isn't registered. [Extrae.jl](https://github.com/bsc-quantic/Extrae.jl) records for BSC's Paraver, with MPI, CUDA and hardware counters.

## Start smaller

Often it is enough to let each rank write its own profile:

```julia
using MPI, Profile, PProf
MPI.Init()
rank = MPI.Comm_rank(MPI.COMM_WORLD)
@profile main()
pprof(web = false, out = "rank$rank.pb.gz")
```

With `Distributed`, run the profiler on the worker and bring the result back:

```julia
@everywhere using Profile
@everywhere workers() Profile.clear()
pmap(f, xs)            # where `f` wraps its work in `@profile`
data, lidict = fetch(@spawnat 2 Profile.retrieve())
Profile.print(data, lidict)
```
