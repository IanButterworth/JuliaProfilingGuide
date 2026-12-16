+++
group = "types"
order = 4
ask = ["static"]
name = "@code_warntype"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/manual/performance-tips/#man-code-warntype"
line = "Shows the types Julia inferred, with the bad ones in red."
good = ["Always there", "Definitive for one function"]
bad = ["Only looks at one function, not what it calls", "Hard to read at first"]
instead = [["cthulhu", "the problem starts several calls further down"], ["jet", "you want a list of problems, not a listing to search"]]
can = "types ssh"
cost = "Doesn't run your code"
tested = "yes"
start = '''
julia> @code_warntype Demo.score(rand(3), Demo.Config(2.0, 1))
Body::ANY
│   %14 = Base.getproperty(cfg, :scale)::ANY
│   %16 = (%13)(%14, %15)::ANY
'''
+++
