+++
group = "time"
order = 10
ask = ["cpu"]
name = "OwnTime.jl"
kind = "package"
url = "https://github.com/DevJac/OwnTime.jl"
line = "A short list of the lines that were themselves running."
good = ["Often all you need", "Can filter to your own files"]
bad = ["No context: it doesn't show who called the line"]
instead = [["pprof", "you want rankings and callers together"]]
can = "names lines ssh"
cost = "Low"
tested = "yes"
start = '''
julia> using Profile, OwnTime
julia> @profile pipeline(200_000)
julia> owntime()
 [1]   9% => Array at boot.jl:649 [inlined]
 [2]   4% => score(xs::Vector{Float64}, cfg::Main.Demo.Config) at demo.jl:26
 [3]   4% => unsafe_wrap at string.jl:147 [inlined]
'''
+++
