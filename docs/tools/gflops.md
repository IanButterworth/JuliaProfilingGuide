+++
group = "native"
order = 12
ask = ["counters"]
name = "GFlops.jl"
kind = "gpu"
url = "https://github.com/triscale-innov/GFlops.jl"
line = "Counts the floating-point operations in Julia code."
good = ["Works on any system, without hardware counters"]
bad = ["Doesn't see calls to BLAS", "Hasn't changed since early 2024, so check your Julia version"]
instead = [["likwid", "you want the rate the hardware reached"]]
can = "counts ssh"
cost = "High: it runs your code in a special mode"
tested = "docs"
start = '''
julia> using GFlops
julia> x = rand(1000);
julia> @count_ops sum($x)
Flop Counter: 999 flop
'''
+++
