+++
group = "compile"
order = 2
ask = ["latency"]
name = "@time_imports"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/stdlib/InteractiveUtils/#InteractiveUtils.@time_imports"
line = "How long each dependency takes to load."
good = ["Points straight at the slow dependency", "Separates out slow __init__ functions"]
bad = ["Needs a fresh session each time", "Load time only: not the first call after it"]
instead = [["snoopcompile", "loading the package makes other code compile again"]]
can = "compile counts ssh"
cost = "None"
tested = "yes"
start = '''
julia> @time_imports using TimerOutputs
      0.7 ms  ExprTools
      7.0 ms  Dates
      3.7 ms  Tables
               ┌ 0.0 ms Crayons.__init__()
      2.1 ms  Crayons
     30.0 ms  PrettyTables
      7.6 ms  TimerOutputs
'''
+++

Look for one slow dependency, a slow `__init__`, or a `% compilation time` note, which means the precompiled code wasn't enough.
