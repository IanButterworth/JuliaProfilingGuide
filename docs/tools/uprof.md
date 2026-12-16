+++
group = "native"
order = 8
ask = ["cpu", "counters"]
name = "AMD uProf"
kind = "native"
url = "https://www.amd.com/en/developer/uprof.html"
os = ["linux", "win"]
setup = 3
line = "AMD's counterpart to VTune."
good = ["Knows the details of AMD processors, including power"]
bad = ["We found little experience with Julia, and haven't tested it"]
instead = [["linuxperf", "a few counters are enough"], ["perf", "you mainly want to see where the time goes"]]
can = "ccode share"
cost = "Low to moderate"
tested = "docs"
+++

To record only the part you care about, start uProf paused and use [AMDuProf.jl](https://github.com/JuliaPerf/AMDuProf.jl), which isn't registered:

```julia
using AMDuProf
warm_up()
AMDuProf.@collect pipeline(200_000)
```
