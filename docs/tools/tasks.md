+++
group = "waiting"
order = 2
ask = ["wait"]
name = "Task metrics"
kind = "builtin"
url = "https://docs.julialang.org/en/v1/base/multi-threading/"
line = "How long each task ran, and how long it existed."
good = ["Exact, not sampled", "Separates computing from waiting for a single task"]
bad = ["Gives two totals, not a reason", "Needs a startup flag and Julia 1.12 or later", "Experimental API"]
instead = [["walltime", "you need to know what the task was waiting for"], ["locks", "you suspect a lock"]]
can = "waiting ssh"
cost = "Very low"
tested = "yes"
start = '''
$ julia --task-metrics=yes

julia> t = Threads.@spawn (pipeline(200_000); sleep(0.2)); wait(t)

julia> Base.Experimental.task_running_time_ns(t) / 1e6
283.859126

julia> Base.Experimental.task_wall_time_ns(t) / 1e6
486.51975
'''
+++

The gap of about 200 ms is the `sleep`. (Most of the running time here is compilation.) A large gap you can't explain means the task was blocked, or waiting for a free thread.

For threads rather than tasks, use `Profile.print(groupby = :thread)`. One busy thread and several idle ones means the work isn't being shared out.
