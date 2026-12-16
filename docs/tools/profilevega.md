+++
group = "time"
order = 16
ask = ["cpu"]
name = "ProfileVega.jl"
kind = "package"
url = "https://github.com/davidanthoff/ProfileVega.jl"
line = "Vega-Lite flame graphs for Jupyter."
good = ["Fits a notebook that already uses Vega-Lite"]
bad = ["Hasn't changed since 2023"]
instead = [["profilecanvas", "you just want a flame graph in Jupyter"]]
can = "names lines share"
partly = "types"
cost = "Low"
tested = "docs"
start = '''
using ProfileVega
@profview pipeline(200_000)
'''
+++
