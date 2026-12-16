+++
group = "native"
order = 5
ask = ["cpu", "counters", "timeline"]
name = "Intel VTune"
kind = "native"
url = "https://www.intel.com/content/www/us/en/developer/tools/oneapi/vtune-profiler.html"
os = ["linux", "win"]
setup = 3
line = "Explains what is limiting the processor."
good = ["The deepest analysis of CPU behaviour available", "Support for Julia's JIT is built into the official x86-64 Linux builds"]
bad = ["Large and complicated", "Intel processors only, for the interesting parts"]
instead = [["linuxperf", "a few counters are enough"], ["uprof", "you have an AMD processor"]]
can = "ccode timeline waiting share"
partly = "names"
cost = "Low to moderate"
tested = "docs"
start = '''
$ ENABLE_JITPROFILING=1 vtune -collect hotspots -- julia script.jl
'''
+++

Use [IntelITT.jl](t:intelitt) to skip warm-up. There is a long [Discourse thread](https://discourse.julialang.org/t/34327) about using it with Julia.
