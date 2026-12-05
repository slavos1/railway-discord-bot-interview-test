import useSWRSubscription from "swr/subscription";

export function useUpdates() {
  return useSWRSubscription("/api/ws", (key, { next }) => {
    const ws = new WebSocket(key);
    let disposed = false;

    const stateNames = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    const logState = (event) => {
      console.log("WebSocket state", {
        event,
        state: stateNames[ws.readyState],
        readyState: ws.readyState,
        key,
      });
    };

    logState("created");

    ws.addEventListener("open", () => {
      logState("open");
      if (disposed) {
        ws.close();
        logState("close requested after cleanup");
      }
    });

    ws.addEventListener("message", (event) => {
      next(null, event.data);

      //   try {
      //     next(null, JSON.parse(event.data));
      //   } catch (error) {
      //     next(error);
      //   }
    });
    ws.addEventListener("error", (event) =>
      {
        logState("error");
        next(event.error ?? new Error("WebSocket connection failed"));
      },
    );
    ws.addEventListener("close", (event) => {
      logState("close");
      console.log("WebSocket close details", {
        code: event.code,
        reason: event.reason,
        wasClean: event.wasClean,
      });
    });

    return () => {
      disposed = true;

      if (ws.readyState === WebSocket.OPEN) {
        logState("cleanup before close");
        ws.close();
        logState("cleanup after close");
      }
    };
  });
}
