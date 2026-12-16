+++
group = "time"
order = 2
ask = ["cpu", "alloc"]
name = "VS Code @profview"
kind = "package"
url = "https://www.julia-vscode.org/docs/stable/userguide/profiler/"
line = "A flame graph beside your code, with a bar on every line."
good = ["The shortest path from a wide bar to the line of code", "Allocation profiles too", "Nothing to install beyond the Julia extension"]
bad = ["Can't add up one function over all its callers", "Only inside VS Code"]
instead = [["pprof", "the same function is called from many places"], ["profilecanvas", "you don't use VS Code: it is the same viewer"]]
can = "names lines types allocs"
partly = "ccode"
cost = "Low"
tested = "docs"
setup = 1
start = '''
@profview pipeline(200_000)
@profview_allocs pipeline(200_000) sample_rate = 0.01
'''
+++

Ctrl-click a bar (Cmd-click on macOS) to open the code. The extension defines its own `@profview`, so write `ProfileView.@profview` to use another package's.

Pictures are in [the extension's documentation](https://www.julia-vscode.org/docs/stable/userguide/profiler/).
