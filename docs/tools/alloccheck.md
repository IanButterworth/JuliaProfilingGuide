+++
group = "memory"
order = 3
ask = ["static", "alloc"]
name = "AllocCheck.jl"
kind = "package"
url = "https://github.com/JuliaLang/AllocCheck.jl"
line = "Proves that a function can't allocate, or shows where it might."
good = ["Covers every path, including those your test didn't take", "Great as a test for real-time code"]
bad = ["Strict: it reports allocations that may never happen", "Doesn't say how much"]
instead = [["allocs", "you want to know what really happens, and how much"]]
can = "names lines allocs types ssh"
cost = "Doesn't run your code"
tested = "yes"
start = '''
julia> using AllocCheck

julia> check_allocs(Demo.score, (Vector{Float64}, Demo.Config))[1]
Allocation of Float64 in examples/demo.jl:26
  | total += cfg.scale * x

julia> length(check_allocs(DemoFixed.score, (Vector{Float64}, DemoFixed.Config{Float64})))
0
'''
+++

It ignores allocations made only when throwing an error, unless you pass `ignore_throw = false`.
