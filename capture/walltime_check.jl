using Base.Threads, Profile
function wait_for_item(ch) take!(ch) end
function produce(ch, n); for i in 1:n; t0=time_ns(); while time_ns()-t0 < 2_000_000 end; put!(ch, i); end end
function main(); ch = Channel{Int}(1); @sync begin for _ in 1:500; @spawn wait_for_item(ch) end; @spawn produce(ch, 500) end end
main(); Profile.init(n=10^7, delay=0.01); Profile.@profile_walltime main(); println("ok ", length(Profile.fetch()))
