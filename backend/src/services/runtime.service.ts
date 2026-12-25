import os from "node:os";
import { monitorEventLoopDelay , performance } from "node:perf_hooks";
import type { RuntimeInfo } from "../types/runtime.types.ts";
const eventLoopMonitor = monitorEventLoopDelay(
    {
        resolution:20
    }
)

eventLoopMonitor.enable();

function bytesToMB(bytes: number): number {
    return Number(
        (bytes / 1024 ** 2).toFixed(2)
    );
}

function nanosecondsToMS(nanoseconds:number):number | null {
    return Number.isFinite(nanoseconds) ? Number((nanoseconds/1e6).toFixed(2)) : null;
}

export function getRuntimeInfo():RuntimeInfo{
    const memory = process.memoryUsage();
    const cpu = process.cpuUsage();
    const utilization = performance.eventLoopUtilization();
     const hasSamples = eventLoopMonitor.count > 0;
    return {
        runtime:{
            nodeVersion:process.version,
            v8Version:process.versions.v8,
            libuvVersion:process.versions.uv,
            uptimeSeconds:Number(process.uptime().toFixed(2))
        },
        system:{
            platform:os.platform(),
            architecture:os.arch(),
            availableParallelism:os.availableParallelism(),
        },
        memory: {
            rssMB: bytesToMB(memory.rss),
            heapTotalMB: bytesToMB(memory.heapTotal),
            heapUsedMB: bytesToMB(memory.heapUsed),
            externalMB: bytesToMB(memory.external)
        },

        cpu: {
            userMicroseconds: cpu.user,
            systemMicroseconds: cpu.system
        },

        eventLoop: {
            utilizationPercent: Number(
                (utilization.utilization * 100).toFixed(2)
            ),

            meanDelayMS: hasSamples
            ?nanosecondsToMS(
                eventLoopMonitor.mean
            ):null,

            maxDelayMS: hasSamples?
            nanosecondsToMS(
                eventLoopMonitor.max
            ):null,

            p99DelayMS: hasSamples
            ?nanosecondsToMS(
                eventLoopMonitor.percentile(99)
            ):null,
    }
};
}

