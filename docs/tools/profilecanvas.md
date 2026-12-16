+++
group = "time"
order = 1
ask = ["cpu", "alloc"]
name = "ProfileCanvas.jl"
kind = "package"
url = "https://github.com/pfitzseb/ProfileCanvas.jl"
line = "A quick flame graph in the browser. The best first choice outside VS Code."
good = ["Small and fast, even with big profiles", "Red for dynamic dispatch, yellow for GC", "Works in Pluto and Jupyter, and saves one HTML file"]
bad = ["Viewing only: no search, totals or source code"]
instead = [["pprof", "you need to search, rank or compare"], ["terminalscope", "you only have a terminal"], ["profileview", "you want to jump from a red bar to its types"]]
can = "names lines types allocs share"
partly = "ccode"
cost = "Low"
tested = "yes"
live = ["live/profilecanvas.html", "The real viewer, running on the demo. Tap a bar to zoom, scroll to move. `score` is in red."]
start = '''
using ProfileCanvas
@profview pipeline(200_000)
@profview_allocs pipeline(200_000)

ProfileCanvas.html_file("profile.html")      # save the last profile
'''
+++
