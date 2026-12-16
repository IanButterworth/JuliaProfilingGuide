+++
group = "memory"
order = 7
ask = ["alloc", "leak", "counters"]
name = "heaptrack / Valgrind"
kind = "native"
url = "https://github.com/KDE/heaptrack"
os = ["linux"]
setup = 3
line = "Memory used by C libraries, which Julia's tools can't see."
good = ["Finds leaks outside Julia's heap"]
bad = ["Doesn't describe ordinary Julia objects", "Valgrind is very slow, often 20 to 50 times", "Valgrind needs some care with Julia"]
instead = [["heap", "the memory belongs to Julia objects: check this first"]]
can = "ccode allocs share ssh"
cost = "High"
tested = "docs"
start = '''
$ heaptrack julia script.jl
$ valgrind --smc-check=all-non-file --tool=massif julia script.jl
'''
+++

See [the Julia notes on Valgrind](https://docs.julialang.org/en/v1/devdocs/valgrind/). From Julia 1.15 the GC no longer uses `malloc` for large objects on Linux and Windows; a build with `WITH_MIMALLOC=0` brings that back.

[Valgrind.jl](https://github.com/JuliaPerf/Valgrind.jl) sends requests to Valgrind from Julia code. It isn't registered and has no documentation.
