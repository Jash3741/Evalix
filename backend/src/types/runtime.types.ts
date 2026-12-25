export interface RuntimeInfo{
    runtime:{
        nodeVersion:string,
        v8Version:string,
        libuvVersion:string,
        uptimeSeconds:number,
    },
    system:{
        platform: string,
        architecture:string,
        availableParallelism:number,
    },
    memory:{
        rssMB:       number,
        heapTotalMB: number,
        heapUsedMB:  number,
        externalMB:  number,
    },
    cpu: {
        userMicroseconds: number;
        systemMicroseconds: number;
    },
    eventLoop: {
        utilizationPercent: number;
        meanDelayMS: number | null;
        maxDelayMS: number | null;
        p99DelayMS: number | null;
    };
}