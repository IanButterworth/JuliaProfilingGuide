+++
group = "memory"
order = 4
ask = ["alloc", "leak"]
name = "GC logging"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/base/base/#Base.GC.enable_logging"
line = "One line per garbage collection: how long it stopped you, and how big the heap is."
good = ["Shows pauses as they happen", "Tells temporary garbage from a large live heap"]
bad = ["Doesn't say who allocated", "Noisy output"]
instead = [["allocs", "you want to know which code allocates"], ["heap", "memory keeps growing"]]
can = "allocs timeline live ssh"
cost = "None"
tested = "yes"
start = '''
julia> GC.enable_logging(true)

julia> pipeline(200_000);
GC: pause 2.88ms. collected 27.593643MB. incr
Heap stats: bytes_mapped 192.00 MB, bytes_resident 164.09 MB,
heap_size 143.07 MB, heap_target 166.71 MB, Fragmentation 0.363
'''
+++

Many short pauses point to lots of small temporary objects. Long pauses, or `full` collections, point to a large live heap.

## Is it Julia's memory at all?

```julia
Sys.maxrss()              # highest memory use of the process so far, in bytes
Base.gc_live_bytes()      # what Julia's GC knows about now
Base.summarysize(x)       # one object and everything it refers to
```

If the first is far above the second, the memory may belong to a C library, to compiled code, or to pages the GC has kept for later.
