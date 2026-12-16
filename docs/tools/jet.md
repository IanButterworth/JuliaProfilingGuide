+++
group = "types"
order = 1
ask = ["static"]
name = "JET.jl"
kind = "package"
url = "https://github.com/aviatesk/JET.jl"
line = "Lists dynamic dispatches without running your code."
good = ["Gives you a list, with the line and the types", "Easy to put in tests"]
bad = ["Noisy on large programs unless you limit it to your modules", "Can't say whether a problem matters for speed"]
instead = [["cthulhu", "you want to explore one problem"], ["profilecanvas", "you need to know which ones cost time"]]
can = "names lines types ssh"
cost = "Doesn't run your code"
tested = "yes"
start = '''
julia> using JET

julia> @report_opt Demo.score(rand(3), Demo.Config(2.0, 1))
═════ 2 possible errors found ═════
┌ score(xs::Vector{Float64}, cfg::Main.Demo.Config) @ Main.Demo examples/demo.jl:26
│ runtime dispatch detected: (%39::Any Main.Demo.:* %36::Float64)::Any
└────────────────────
'''
+++

To limit it: `@report_opt target_modules = (MyPackage,) f(x)`.
