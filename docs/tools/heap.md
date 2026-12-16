+++
group = "memory"
order = 2
ask = ["leak"]
name = "Heap snapshot"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/stdlib/Profile/#Heap-Snapshots"
line = "Everything that is alive, and what keeps it alive."
good = ["Finds leaks: it shows the chain of references holding an object", "Chrome DevTools is a capable viewer, with comparison of two snapshots"]
bad = ["Stops the process while it writes", "Large files: 170 MB for a nearly empty session", "Sees only Julia's own objects, not memory held by C libraries"]
instead = [["allocs", "the problem is speed, not growth"], ["valgrind", "the snapshot looks far smaller than the process"]]
can = "allocs share ssh live"
cost = "A pause of seconds or more"
tested = "yes"
start = '''
using Profile
Profile.take_heap_snapshot("leak.heapsnapshot")
# Then in Chrome or Edge: DevTools, Memory, Load profile
'''
shot = ["heap.png", "A test program with a forgotten global cache. A `Dict` of 0.1 kB **retains** 40 MB. That is the leak.", "Chrome DevTools heap snapshot sorted by retained size"]
+++

## How to read it

- **Shallow size** is the object alone. **Retained size** is what would be freed with it. Sort by retained.
- Methods, modules and bindings are always there. Look for your own types and containers.
- Select an object to see its **Retainers**: the references that keep it alive.
- For a slow leak, take two snapshots a while apart and use the **Comparison** view.

For a big heap use `streaming = true`, which writes four smaller files, and join them later with `Profile.HeapSnapshot.assemble_snapshot("leak", "leak.heapsnapshot")`. String contents are left out by default, but type and field names are included, so think before you share one.
