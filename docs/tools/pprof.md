+++
group = "time"
order = 3
ask = ["cpu", "alloc", "wait"]
name = "PProf.jl"
kind = "package"
url = "https://github.com/JuliaPerf/PProf.jl"
line = "Google's profile browser: call graph, rankings, source and comparison."
good = ["The deepest analysis of any viewer here", "One box per function, however many callers it has", "Can compare two profiles", "Shows your source with counts on each line"]
bad = ["No colours for dispatch or GC", "A large download", "Idle threads fill half of an unfiltered profile"]
instead = [["profilecanvas", "you want the colours, or something quick"], ["perfetto", "you need to know when, not only where"]]
can = "names lines ccode allocs waiting share"
cost = "Low"
tested = "yes"
start = '''
using Profile, PProf
@profile pipeline(200_000)
pprof(from_c = false)        # leave the option out to see C frames
'''
shot = ["pprof_graph.png", "The call graph. Boxes are sized by self time.", "PProf call graph with boxes sized by self time"]
+++

To get rid of idle threads, search for your top-level function and choose **Refine, Focus**.

![PProf source view with sample counts beside each line](img/pprof_source.png "Source view. Two lines stand out: the slice in `smooth` and the string in `histogram`.")

![PProf flame graph](img/pprof_flame.png "It has a flame graph as well, with search by regular expression.")

To compare two runs, save both with `pprof(web = false, out = "old.pb.gz")` and use `pprof -diff_base old.pb.gz new.pb.gz`.
