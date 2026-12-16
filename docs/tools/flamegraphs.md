+++
group = "time"
order = 15
ask = ["cpu"]
name = "FlameGraphs.jl"
kind = "package"
url = "https://github.com/timholy/FlameGraphs.jl"
line = "Turns a profile into a tree you can analyse with your own code."
good = ["The base of several viewers here", "Marks dispatch and GC for you", "This site's flame graphs were made with it"]
bad = ["Not a viewer: you write the analysis"]
instead = [["profilecanvas", "you want to look at a profile, not compute with it"]]
can = "names lines types"
partly = "ccode"
cost = "Low"
tested = "yes"
start = '''
using Profile, FlameGraphs
@profile pipeline(200_000)
g = flamegraph()
'''
+++
