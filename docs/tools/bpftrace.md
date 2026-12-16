+++
group = "waiting"
order = 7
ask = ["wait", "live", "counters"]
name = "bpftrace / DTrace"
kind = "native"
url = "https://docs.julialang.org/en/v1/devdocs/probes/"
os = ["linux", "mac"]
setup = 3
line = "Questions for the kernel: files, disk waits, scheduling."
good = ["Answers questions nothing else can", "Works on a process that is already running"]
bad = ["You write a small program for each question", "Needs root", "Julia's own probes need a source build"]
instead = [["jtop", "you only want to know whether it is busy"], ["perf", "you want to know where the CPU time goes"]]
can = "waiting timeline live counts ssh"
cost = "Depends on the probe"
tested = "docs"
start = '''
$ sudo bpftrace -e 'tracepoint:syscalls:sys_enter_openat /comm == "julia"/
    { printf("%s\n", str(args->filename)); }'
'''
+++

On Linux, `strace -c -f julia script.jl` is a simpler way to count system calls.

Julia has [probes](https://docs.julialang.org/en/v1/devdocs/probes/) for GC phases and task switching. They need a build with `WITH_DTRACE=1`, which the official 1.13.4 Linux build doesn't have.
