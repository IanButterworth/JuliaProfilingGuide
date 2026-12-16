+++
group = "memory"
order = 1
ask = ["alloc"]
name = "Profile.Allocs"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/manual/profile/#allocation-profiler"
line = "Which code allocates, how much, and of what type."
good = ["Names the type as well as the line, which often explains the cause", "Works in several viewers", "Sampling keeps it usable on big programs"]
bad = ["At a low rate it can miss a few huge arrays", "Very slow at a rate of 1", "Types are sometimes unknown before Julia 1.11"]
instead = [["heap", "the question is what stays alive, not what allocates"], ["alloccheck", "you want a guarantee of no allocations"], ["track-allocation", "you need exact bytes for each line"]]
can = "names lines allocs share ssh"
cost = "Depends on sample_rate. Don't read times from it"
tested = "yes"
start = '''
using Profile, ProfileCanvas
pipeline(1000)                        # compile first
Profile.Allocs.clear()
Profile.Allocs.@profile sample_rate = 0.01 pipeline(200_000)
ProfileCanvas.view_allocs()           # or PProf.Allocs.pprof(), or Profile.Allocs.print()
'''
shot = ["profilecanvas_allocs.png", "By number of allocations. The orange bars name the type: `score` creates boxed `Float64`s, the signature of a type instability.", "Allocation flame graph by count, with orange leaf bars naming the types"]
+++

## Choosing a sample rate

Aim for 1,000 to 10,000 samples. `@time` gives you the total. For 1.6 million allocations, 0.001 is enough. Every allocation has the same chance of being picked, whatever its size, so use `sample_rate = 1` if you care about bytes and can wait.
