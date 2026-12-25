import { useEffect,useState } from "react";
import type { AppInfo } from "../types/info.types";
import { getAppInfo } from "../services/api";
import type { ConnectionStatus } from "../types/health.types";

function AppInfoCard(){
    const [info,setInfo] = useState<AppInfo | null>(null);
    const [error,setError] = useState<string>("");
     const [status, setStatus] = useState<ConnectionStatus>("loading");
    useEffect(()=>{
        const controller = new AbortController();
      async function checkInfo() {
        try{
             const result = await getAppInfo(controller.signal);
            if(controller.signal.aborted)
            {
                return; 
            }
            setInfo(result);
            setStatus("connected");
        } 
        catch(err:unknown){
             if (controller.signal.aborted) return;
             const message = err instanceof Error ? err.message : "An unexpected error occurred";
             setError(message);
             setStatus("error");
        }
    }
    void checkInfo();

    return ()=>{
        controller.abort();
   };
    },[]);

     if (status ==="loading") {
    return (
      <section className="status-card">
        <p className="loading">Loading application information...</p>
      </section>
    );
   }
   if (error) {
    return (
      <section className="status-card">
        <p role="alert" className="error">{error}</p>
      </section>
    );
  }
    return (
    <section className="status-card">
      <h2>Application Information</h2>

      <div className="status-row">
        <span>Application Name</span>
        <strong>{info.data.name}</strong>
      </div>

      <div className="status-row">
        <span>Version</span>
        <strong>{info.data.version}</strong>
      </div>

      <div className="health-details">
        <p>{info.data.description}</p>
      </div>
    </section>
  );
}

export default AppInfoCard;