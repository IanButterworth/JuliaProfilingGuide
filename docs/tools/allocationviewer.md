+++
group = "memory"
order = 5
ask = ["alloc"]
name = "AllocationViewer.jl"
kind = "package"
url = "https://github.com/matthias314/AllocationViewer.jl"
line = "A small REPL menu for narrow questions about allocations."
good = ["Powerful filters: by function, package, file or type", "Very few dependencies"]
bad = ["Version 0.1.0 fails outside an interactive REPL", "No overview picture"]
instead = [["allocs", "you want to see the whole program"]]
can = "names lines allocs ssh"
cost = "Records every allocation by default"
tested = "docs"
problem = "AllocationViewer-in-scripts"
start = '''
julia> using AllocationViewer, Combinatorics

julia> @track_allocs sum(permutations(1:3)) "@Combinatorics" && :iterate && !Memory
     33 allocs: 1296 bytes at 3 source locations (ignoring 39 allocs: 1544 bytes)
   +  12 allocs: 576 bytes at @Combinatorics/src/permutations.jl:37 iterate
      9 allocs: 336 bytes at @Combinatorics/src/permutations.jl:28 iterate
'''
+++

The example is from its README: what do `iterate` methods in one package allocate, other than `Memory`?
