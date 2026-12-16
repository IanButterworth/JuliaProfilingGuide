# Writes the saved viewer output used by the docs.
# Usage: julia --project=capture capture/viewers.jl <output dir>
using Profile, ProfileCanvas, ProfileSVG, StatProfilerHTML, ProfilePerfetto, PProf, FlameGraphs, OwnTime
using SnoopCompileCore
cd(joinpath(@__DIR__, ".."))
include("../examples/demo.jl")
out = mkpath(abspath(ARGS[1]))
run_demo() = for _ in 1:30 pipeline(200_000) end

tinf = @snoop_inference pipeline(100)
using SnoopCompile
open(joinpath(out, "inference.txt"), "w") do io
    show(io, MIME"text/plain"(), tinf); println(io)
    foreach(x -> println(io, x), last(flatten(tinf), 8))
end
ProfileSVG.save(joinpath(out, "inference.svg"), flamegraph(tinf); maxdepth = 40)

Profile.clear(); Profile.init(delay = 0.001)
run_demo()
@profile run_demo()
open(io -> Profile.print(IOContext(io, :displaysize => (200, 110)); mincount = 60, noisefloor = 2.0, maxdepth = 22), joinpath(out, "profile_tree.txt"), "w")
open(io -> Profile.print(IOContext(io, :displaysize => (200, 110)); format = :flat, sortedby = :count, mincount = 60), joinpath(out, "profile_flat.txt"), "w")
open(io -> show(io, MIME"text/plain"(), owntime()), joinpath(out, "owntime.txt"), "w")
ProfileCanvas.html_file(joinpath(out, "profilecanvas.html"))
ProfileSVG.save(joinpath(out, "profilesvg.svg"); maxdepth = 40)
statprofilehtml(path = joinpath(out, "statprofilerhtml"))
pprof(web = false, from_c = false, out = joinpath(out, "cpu.pb.gz"))
Profile.clear()

Profile.Allocs.clear()
Profile.Allocs.@profile sample_rate = 0.01 pipeline(200_000)
open(io -> Profile.Allocs.print(IOContext(io, :displaysize => (200, 110)); mincount = 200, maxdepth = 16), joinpath(out, "allocs_tree.txt"), "w")
PProf.Allocs.pprof(web = false, out = joinpath(out, "allocs.pb.gz"))
ProfileCanvas.html_file(joinpath(out, "profilecanvas_allocs.html"), ProfileCanvas.view_allocs())

Profile.clear()
@profile pipeline(200_000)
@profile pipeline(200_000)
write(joinpath(out, "perfetto.json"), perfetto_json())
Profile.take_heap_snapshot(joinpath(out, "demo.heapsnapshot"))

# Saved pages embed absolute paths; don't publish the home directory.
for (dir, _, files) in walkdir(out), f in files
    endswith(f, r"\.(html|svg|txt|json)") || continue
    path = joinpath(dir, f)
    write(path, replace(read(path, String), homedir() => "~"))
end
