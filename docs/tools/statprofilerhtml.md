+++
group = "time"
order = 8
ask = ["cpu"]
name = "StatProfilerHTML.jl"
kind = "package"
url = "https://github.com/tkluck/StatProfilerHTML.jl"
line = "A report made of plain HTML files, with annotated source."
good = ["Easy to zip, host or attach to CI", "Source, callers and callees are linked together"]
bad = ["The flame colours mean nothing", "The report contains your source code and file paths"]
instead = [["profilecanvas", "one small file is enough"], ["pprof", "the other person has pprof too"]]
can = "names lines share"
cost = "Low"
tested = "yes"
problem = "StatProfilerHTML-hover-details"
start = '''
using StatProfilerHTML
@profilehtml pipeline(200_000)        # writes statprof/index.html
'''
live = ["live/statprofilerhtml/index.html", "The real report for the demo. Tap a method to see its source."]
+++
