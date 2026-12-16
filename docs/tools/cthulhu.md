+++
group = "types"
order = 3
ask = ["static"]
name = "Cthulhu.jl"
kind = "package"
url = "https://github.com/JuliaDebug/Cthulhu.jl"
line = "Walk down through calls and see where the types get lost."
good = ["Inferred types beside your own source code", "Follows the problem as deep as it goes"]
bad = ["One path at a time", "You need to know where to start"]
instead = [["jet", "you don't know where the problem is"], ["warntype", "it's a single function"]]
can = "names lines types ssh"
cost = "Doesn't run your code"
tested = "docs"
start = '''
using Cthulhu
@descend pipeline(200_000)
'''
+++
