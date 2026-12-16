+++
group = "waiting"
order = 4
ask = ["cpu", "timeline"]
name = "ProfilePerfetto.jl"
kind = "package"
url = "https://github.com/fonsp/ProfilePerfetto.jl"
line = "Keeps the samples in time order, so left to right really is time."
good = ["Shows phases, warm-up and pauses that other viewers merge away", "Finds a suitable sampling rate by itself", "SQL queries on your profile"]
bad = ["Runs your code several times to find that rate, unless you pass max_rounds = 1", "No colours for dispatch or GC", "The viewer is loaded from ui.perfetto.dev"]
instead = [["profilecanvas", "you only care about totals"], ["tracy", "you need exact start and end times"]]
can = "names lines timeline share"
cost = "Several runs of your code"
tested = "yes"
start = '''
using ProfilePerfetto
@perfetto_open pipeline(200_000)
'''
shot = ["perfetto.png", "Two calls to `pipeline`, one after the other.", "Perfetto timeline with smooth, score, rank and histogram following one another, twice"]
+++
